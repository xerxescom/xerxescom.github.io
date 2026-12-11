import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import AxeBuilder from "@axe-core/playwright";
import { preview } from "astro";
import { chromium } from "playwright";

let server;
let browser;
let origin;

before(async () => {
  server = await preview({
    logLevel: "silent",
    server: { host: "127.0.0.1", port: 0 },
  });
  origin = `http://127.0.0.1:${server.port}`;
  browser = await chromium.launch();
});

after(async () => {
  await browser?.close();
  await server?.stop();
});

async function openPage(t, options) {
  const context = await browser.newContext(options);
  t.after(() => context.close());
  return context.newPage();
}

async function checkAccessibility(page) {
  const { violations } = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
    .analyze();
  assert.deepEqual(
    violations.flatMap(({ id, nodes }) =>
      nodes.map(({ target }) => `${id}: ${target.join(" ")}`),
    ),
    [],
  );
}

for (const [colorScheme, width] of [
  ["light", 1280],
  ["dark", 320],
]) {
  test(`首页通过无障碍检查（${colorScheme}，${width}px）`, async (t) => {
    const page = await openPage(t, {
      colorScheme,
      viewport: { width, height: 850 },
    });
    await page.goto(origin);
    await checkAccessibility(page);

    const nav = page.getByRole("navigation");
    assert.equal(await nav.getByRole("link").count(), 5);
    const boxes = await nav.getByRole("link").evaluateAll((links) =>
      links.map((link) => ({
        left: link.getBoundingClientRect().left,
        right: link.getBoundingClientRect().right,
        top: link.getBoundingClientRect().top,
      })),
    );
    assert.ok(
      boxes.every(
        ({ left, right, top }) =>
          left >= 0 && right <= width && top === boxes[0].top,
      ),
    );
    assert.equal(
      await page.evaluate(() => document.documentElement.scrollWidth),
      width,
    );
  });
}

test("404 页保留 404 状态并可直达首页章节", async (t) => {
  const page = await openPage(t);
  const response = await page.goto(`${origin}/missing-page`);
  assert.equal(response.status(), 404);
  await checkAccessibility(page);
  await page.getByRole("link", { name: "经历" }).click();
  await page.waitForURL(`${origin}/#experience`);
  assert.equal(
    await page.getByRole("heading", { name: "工程经历" }).count(),
    1,
  );
});

test("手机端跳转到章节后，头部滚出视口并更新导航高亮", async (t) => {
  const page = await openPage(t, {
    viewport: { width: 390, height: 850 },
    reducedMotion: "reduce",
  });
  await page.goto(origin);
  const projects = page
    .getByRole("navigation")
    .getByRole("link", { name: "项目" });
  await projects.click();
  await page.waitForURL(`${origin}/#projects`);
  await page.waitForFunction(() =>
    document
      .querySelector('nav a[href="#projects"]')
      ?.matches('[aria-current="location"]'),
  );
  const header = await page.getByRole("banner").boundingBox();
  const section = await page.locator("#projects").boundingBox();
  assert.ok(header.y + header.height <= 0, "头部应随页面滚出视口");
  assert.ok(section.y >= 0 && section.y <= 24, "章节应紧靠视口顶部");
});

test("sitemap 和 robots 使用首页 canonical，分享图尺寸与元数据一致", async (t) => {
  const page = await openPage(t);
  await page.goto(origin);
  const canonical = await page
    .locator('link[rel="canonical"]')
    .getAttribute("href");
  const sitemap = await page.request.get(`${origin}/sitemap.xml`);
  assert.equal(sitemap.status(), 200);
  assert.deepEqual(
    [...(await sitemap.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map(
      (match) => match[1],
    ),
    [canonical],
  );
  const robots = await page.request.get(`${origin}/robots.txt`);
  assert.equal(robots.status(), 200);
  assert.ok(
    (await robots.text()).includes(
      `Sitemap: ${new URL("sitemap.xml", canonical)}`,
    ),
  );

  const imageURL = await page
    .locator('meta[property="og:image"]')
    .getAttribute("content");
  const image = await page.request.get(
    new URL(new URL(imageURL).pathname, origin).href,
  );
  assert.equal(image.status(), 200);
  const png = await image.body();
  assert.equal(png.toString("ascii", 12, 16), "IHDR");
  for (const [dimension, offset] of [
    ["width", 16],
    ["height", 20],
  ]) {
    const declared = await page
      .locator(`meta[property="og:image:${dimension}"]`)
      .getAttribute("content");
    assert.equal(Number(declared), png.readUInt32BE(offset));
  }
});

import assert from "node:assert/strict";
import { mkdir, mkdtemp, rm } from "node:fs/promises";
import { join } from "node:path";
import { after, before, test } from "node:test";
import { fileURLToPath } from "node:url";
import AxeBuilder from "@axe-core/playwright";
import { build, preview } from "astro";
import { chromium } from "playwright";
import { profile } from "../src/data/profile.ts";
import { themeColors, themeStorageKey } from "../src/data/theme.ts";

const previewOptions = {
  logLevel: "silent",
  server: { host: "127.0.0.1", port: 0 },
};
let server;
let browser;
let homepage;

function previewHomepage(server) {
  return new URL(server.urls.local[0].replace(/\/?$/, "/"));
}

before(async () => {
  server = await preview(previewOptions);
  homepage = previewHomepage(server);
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
    await page.goto(homepage.href);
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

async function checkNotFoundPage(page, home) {
  const response = await page.goto(new URL("missing-page", home).href);
  assert.equal(response.status(), 404);
  await checkAccessibility(page);
  assert.equal(
    await page
      .getByRole("link", { name: profile.notFound.home })
      .getAttribute("href"),
    home.pathname,
  );
  await page.getByRole("link", { name: "经历" }).click();
  await page.waitForURL(new URL("#experience", home).href);
  assert.equal(
    await page.getByRole("heading", { name: "工程经历" }).count(),
    1,
  );
}

test("404 页保留 404 状态并可直达首页章节", async (t) => {
  await checkNotFoundPage(await openPage(t), homepage);
});

test("子路径部署的 404 链接回到同一子路径", async (t) => {
  // Astro 会移动构建产物，临时目录需要与工作区位于同一磁盘。
  const testCache = fileURLToPath(new URL("../.npm-cache/", import.meta.url));
  await mkdir(testCache, { recursive: true });
  const outDir = await mkdtemp(join(testCache, "test-site-"));
  const options = { ...previewOptions, base: "/portfolio/", outDir };
  let subpathServer;
  t.after(async () => {
    await subpathServer?.stop();
    await rm(outDir, { recursive: true, force: true });
  });
  await build(options);
  subpathServer = await preview(options);
  const subpathHome = previewHomepage(subpathServer);
  assert.equal(subpathHome.pathname, options.base);
  await checkNotFoundPage(await openPage(t), subpathHome);
});

test("手机端跳转到章节后，头部滚出视口并更新导航高亮", async (t) => {
  const page = await openPage(t, {
    viewport: { width: 390, height: 850 },
    reducedMotion: "reduce",
  });
  await page.goto(homepage.href);
  const projects = page
    .getByRole("navigation")
    .getByRole("link", { name: "项目" });
  await projects.click();
  await page.waitForURL(new URL("#projects", homepage).href);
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

test("每张项目截图都能加载，声明尺寸与文件一致", async (t) => {
  const page = await openPage(t);
  await page.goto(homepage.href);
  const projects = [profile.featured.project, ...profile.projects];
  const previews = projects.flatMap(({ preview }) =>
    preview ? [preview] : [],
  );
  const images = await page.locator(".project-preview img").all();
  assert.equal(images.length, previews.length);

  for (const [index, image] of images.entries()) {
    const { src, width, height, avif } = previews[index];
    const fallback = new URL(src.replace(/^\//, ""), homepage);
    const variants = (avif?.candidates ?? []).map((candidate) => ({
      url: new URL(candidate.src.replace(/^\//, ""), homepage),
      width: candidate.width,
      height: Math.round((candidate.width * height) / width),
    }));
    await image.scrollIntoViewIfNeeded();
    const actual = await image.evaluate(async (node) => {
      await node.decode();
      return {
        fallback: node.src,
        selected: node.currentSrc,
        declared: [
          Number(node.getAttribute("width")),
          Number(node.getAttribute("height")),
        ],
      };
    });
    assert.equal(actual.fallback, fallback.href);
    assert.deepEqual(actual.declared, [width, height], src);

    if (avif) {
      const source = image.locator("..").locator('source[type="image/avif"]');
      const expectedSrcset = variants
        .map(({ url, width }) => `${url.pathname} ${width}w`)
        .join(", ");
      assert.equal(await source.getAttribute("srcset"), expectedSrcset);
      assert.equal(await source.getAttribute("sizes"), avif.sizes);
      assert.ok(variants.some(({ url }) => url.href === actual.selected));
    } else {
      assert.equal(actual.selected, fallback.href);
    }

    for (const asset of [{ url: fallback, width, height }, ...variants]) {
      const pixels = await page.evaluate(async (url) => {
        const bitmap = new Image();
        bitmap.src = url;
        await bitmap.decode();
        return [bitmap.naturalWidth, bitmap.naturalHeight];
      }, asset.url.href);
      assert.deepEqual(pixels, [asset.width, asset.height], asset.url.pathname);
    }
  }
});

async function checkTheme(page, theme, override = null) {
  const nextAction =
    theme === "dark" ? profile.actions.themeLight : profile.actions.themeDark;
  await page.getByRole("button", { name: nextAction }).waitFor();
  const state = await page.evaluate(
    (key) => ({
      scheme: getComputedStyle(document.documentElement).colorScheme,
      override: document.documentElement.dataset.theme ?? null,
      stored: localStorage.getItem(key),
      themeColors: Object.fromEntries(
        Array.from(
          document.querySelectorAll('meta[name="theme-color"]'),
          (meta) => [meta.media, meta.content],
        ),
      ),
    }),
    themeStorageKey,
  );
  assert.deepEqual(state, {
    scheme: theme,
    override,
    stored: override,
    themeColors: {
      "(prefers-color-scheme: light)": themeColors[override ?? "light"],
      "(prefers-color-scheme: dark)": themeColors[override ?? "dark"],
    },
  });
}

test("主题跟随系统，手动选择跨刷新保留，恢复后清除覆盖", async (t) => {
  const page = await openPage(t, { colorScheme: "light" });
  await page.goto(homepage.href);
  await checkTheme(page, "light");
  await page.emulateMedia({ colorScheme: "dark" });
  await checkTheme(page, "dark");

  await page.getByRole("button", { name: profile.actions.themeLight }).click();
  await checkTheme(page, "light", "light");
  await page.reload();
  await checkTheme(page, "light", "light");

  await page.getByRole("button", { name: profile.actions.themeDark }).click();
  await checkTheme(page, "dark");
  await page.emulateMedia({ colorScheme: "light" });
  await checkTheme(page, "light");
  await page.getByRole("button", { name: profile.actions.themeDark }).click();
  await checkTheme(page, "dark", "dark");
});

for (const [shouldReject, label, announcement] of [
  [false, profile.contact.copiedLabel, profile.contact.copySuccess],
  [true, profile.contact.copyFailedLabel, profile.contact.copyFailure],
]) {
  test(`复制邮箱显示「${label}」并清除反馈`, async (t) => {
    const page = await openPage(t, { reducedMotion: "reduce" });
    await page.clock.install();
    await page.addInitScript((reject) => {
      const writes = [];
      Object.defineProperty(navigator, "clipboard", {
        value: {
          writes,
          async writeText(text) {
            writes.push(text);
            if (reject)
              throw new DOMException(
                "Clipboard permission denied",
                "NotAllowedError",
              );
          },
        },
      });
    }, shouldReject);
    await page.goto(homepage.href);

    const button = page.getByRole("button", {
      name: profile.contact.copyLabel,
    });
    const status = page.getByRole("status");
    const emailLink = page.locator('#contact a[href^="mailto:"]');
    const address = (await emailLink.getAttribute("href"))
      .slice("mailto:".length)
      .split("?")[0];
    await button.click();
    await button.getByText(label, { exact: true }).waitFor();
    await status
      .filter({ hasText: announcement })
      .waitFor({ state: "attached" });
    assert.equal(await status.textContent(), announcement);
    assert.deepEqual(
      await page.evaluate(() => Reflect.get(navigator.clipboard, "writes")),
      [address],
    );

    await page.clock.fastForward(2500);
    await button
      .getByText(profile.contact.copyLabel, { exact: true })
      .waitFor();
    assert.equal(await status.textContent(), "");
  });
}

test("sitemap 和 robots 使用首页 canonical，分享图尺寸与元数据一致", async (t) => {
  const page = await openPage(t);
  await page.goto(homepage.href);
  const canonical = await page
    .locator('link[rel="canonical"]')
    .getAttribute("href");
  const sitemap = await page.request.get(new URL("sitemap.xml", homepage).href);
  assert.equal(sitemap.status(), 200);
  assert.deepEqual(
    [...(await sitemap.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map(
      (match) => match[1],
    ),
    [canonical],
  );
  const robots = await page.request.get(new URL("robots.txt", homepage).href);
  assert.equal(robots.status(), 200);
  assert.deepEqual((await robots.text()).split(/\r?\n/), [
    "User-agent: *",
    "Allow: /",
    "",
    `Sitemap: ${new URL("sitemap.xml", canonical)}`,
    "",
  ]);

  const imageURL = await page
    .locator('meta[property="og:image"]')
    .getAttribute("content");
  const image = await page.request.get(
    new URL(new URL(imageURL).pathname, homepage.origin).href,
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

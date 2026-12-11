# Xerxes 个人主页

使用 Astro 和原生 CSS 构建的中文单页网站，部署产物为静态文件。

## 本地开发

使用 Node.js 24（本地验证版本见 `.node-version`）。

```bash
npm ci
npx playwright install --only-shell chromium
npm run dev
npm run verify
npm run preview
```

生产文件位于 `dist/`。`npm run verify` 依次执行格式检查、类型检查、生产构建和浏览器检查。浏览器检查覆盖首页深浅主题、窄屏导航，以及 404 页的无障碍和导航。改动后可用 `npm run format` 自动格式化。

## 更新内容

编辑 `src/data/profile.ts` 可更新个人介绍、工程经历、项目、技术栈和公开联系方式。项目可填写 `source`、`demo`、`npm` 和 `store`，填写地址后即显示相应链接。项目截图放在 `public/projects/`，通过项目的 `preview` 字段设置。确认可公开发布的邮箱可用 `mailto:` 地址加入 `contact.links`。图标和分享预览图位于 `public/`。

主站为 [GitHub Pages](https://xerxescom.github.io)。`astro.config.mjs` 中的主站地址同时用于 canonical、Open Graph、结构化数据、`/sitemap.xml` 和 `/robots.txt`。

公开项目来自 GitHub 账号 `xerxescom`。工程经历使用通用的业务场景和技术职责描述。添加内容时，仅使用可公开发布的资料及已经可访问的链接。

## GitHub Pages 主站

使用仓库 `xerxescom.github.io`，在仓库的 Settings → Pages 把来源设为 GitHub Actions。推送 `main` 或在 Actions 手动运行「发布 GitHub Pages」。发布前须通过 `npm run verify`。提交到 `main` 的拉取请求也会执行同一组检查。

[Astro 的 GitHub Pages 部署说明](https://docs.astro.build/en/guides/deploy/github/)

## Cloudflare Pages 备份

需要启用备份时，使用通过 GitHub Actions 校验的版本，将 `npm run build` 生成的 `dist/` 上传至 Cloudflare Pages。备份沿用 GitHub Pages 的 canonical 和 sitemap。

[Cloudflare Pages 部署说明](https://developers.cloudflare.com/pages/get-started/direct-upload/)

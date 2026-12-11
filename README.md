# Xerxes 个人主页

使用 Astro 和原生 CSS 构建的中文单页网站，部署产物为静态文件。

## 本地开发

使用 Node.js 24。请在本地使用 `.node-version` 指定的版本，与 GitHub Actions 一致。

```bash
npm ci
npx playwright install --only-shell chromium
npm run dev
npm run verify
npm run preview
```

生产文件位于 `dist/`。`npm run verify` 依次执行格式检查、类型检查、生产构建和浏览器检查。浏览器检查覆盖无障碍、窄屏导航、子路径 404 跳转、图片尺寸、主题切换和邮箱复制反馈。改动后可用 `npm run format` 自动格式化。

## 更新内容

编辑 `src/data/profile.ts` 可更新个人介绍、工程经历、项目、技术栈和公开联系方式。项目可填写 `source`、`demo`、`npm` 和 `store`，填写地址后即显示相应链接。项目截图放在 `public/projects/`，通过项目的 `preview` 字段设置。确认可公开发布的邮箱可用 `mailto:` 地址加入 `contact.links`。图标和分享预览图位于 `public/`。

构建时的站点地址按 `SITE_URL`、`CF_PAGES_URL`、[GitHub Pages 默认地址](https://xerxescom.github.io) 的顺序选取。站点地址用于 canonical、Open Graph、结构化数据和 sitemap，也用于生成 `robots.txt` 中的 sitemap 链接。如果部署在子路径，在 `astro.config.mjs` 中设置 `base`，例如 `/portfolio`。

公开项目来自 GitHub 账号 `xerxescom`。工程经历使用通用的业务场景和技术职责描述。添加内容时，仅使用可公开发布的资料及已经可访问的链接。

## GitHub Pages 主站

使用仓库 `xerxescom.github.io`，在仓库的 Settings → Pages 把来源设为 GitHub Actions。推送 `main` 或在 Actions 手动运行「发布 GitHub Pages」。发布前须通过 `npm run verify`。提交到 `main` 的拉取请求也会执行同一组检查。

[Astro 的 GitHub Pages 部署说明](https://docs.astro.build/en/guides/deploy/github/)

## Cloudflare Pages 备份

需要启用备份时，使用通过 GitHub Actions 校验的版本。通过 Cloudflare Pages 构建时，可用 `SITE_URL` 指定正式域名，否则使用 Cloudflare 提供的 `CF_PAGES_URL`。手动上传 `dist/` 时，在运行 `npm run build` 前设置 `SITE_URL` 为本次部署使用的地址。

[Cloudflare Pages 部署说明](https://developers.cloudflare.com/pages/get-started/direct-upload/)

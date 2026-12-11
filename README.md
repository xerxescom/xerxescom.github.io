# Xerxes 个人主页

使用 Astro 和原生 CSS 构建的中文单页网站，部署产物为静态文件。

## 本地开发

使用 Node.js 24（本地验证版本见 `.node-version`）。

```bash
npm ci
npm run dev
npm run verify
npm run preview
```

生产文件位于 `dist/`。`npm run verify` 依次执行格式检查、类型检查和生产构建。改动后可用 `npm run format` 自动格式化。

## 更新内容

编辑 `src/data/profile.ts` 可更新个人介绍、工程经历、项目、技术栈和公开联系方式。项目可填写 `source`、`demo`、`npm` 和 `store`，填写地址后即显示相应链接。确认可公开发布的邮箱可用 `mailto:` 地址加入 `contact.links`。图标和分享预览图位于 `public/`。

站点网址按 `SITE_URL`、`CF_PAGES_URL`、`https://xerxescom.github.io` 的顺序选取，用于 canonical、Open Graph 和结构化数据。

公开项目来自 GitHub 账号 `xerxescom`。工程经历使用通用的业务场景和技术职责描述。添加内容时，仅使用可公开发布的资料及已经可访问的链接。

## Cloudflare Pages

将独立公开仓库 `xerxes-homepage` 接入 Cloudflare Pages 的 Git 集成。生产分支选 `main`，构建命令填 `npm run verify`，输出目录填 `dist`，设置 `NODE_VERSION=24`。生产环境建议将 `SITE_URL` 设为固定站点地址。以后推送 `main` 即可更新。

推送 `main` 时，GitHub Actions 也会执行 `npm run verify`。

[Cloudflare Pages Git 集成说明](https://developers.cloudflare.com/pages/get-started/git-integration/)

## GitHub Pages

使用独立公开仓库 `xerxescom.github.io`，在仓库的 Settings → Pages 把来源设为 GitHub Actions。推送 `main` 或在 Actions 手动运行「发布 GitHub Pages」。发布前须通过 `npm run verify`。提交到 `main` 的拉取请求也会执行同一组检查。

[Astro 的 GitHub Pages 部署说明](https://docs.astro.build/en/guides/deploy/github/)

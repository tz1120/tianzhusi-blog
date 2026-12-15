# tianzhusi-blog

天柱的个人网站 — 基于 Cloudflare Workers + Static Assets 的静态个人站。

- **线上地址**：https://tianzhusi.ccwu.cc
- **技术栈**：Cloudflare Workers（静态站点）、HTML/CSS/JS 原生实现
- **域名**：`tianzhusi.ccwu.cc`，NS 托管于 Cloudflare，免费 HTTPS
- **功能**：首页、关于、作品（软件下载）、博客、联系（邮箱点击复制），明暗主题切换，移动端适配
- **软件下载**：通过绿联 NAS 外链分享（`ug.link`）提供，见 `NAS外链分享下载配置清单.md`

## 本地结构

- `public/` — 网站源码（`index.html` / `styles.css` / `script.js`），日常改这里
- `wrangler.jsonc` — Workers 部署配置（项目名、自定义域名、静态目录）
- `deploy.cmd` — Windows 一键部署脚本，双击即可上线
- `完整部署与修改说明.md` — **完整部署流程与后期修改指南，先看这个**
- `部署操作清单.md` — 早期精简版部署清单
- `历史归档/` — 作废的旧方案存档（初始静态站、Vercel、R2），不用管

## 快速开始

改完 `public/index.html` 后：

```bash
# Windows：双击 deploy.cmd，或命令行：
npx wrangler deploy
```

新机器首次使用：安装 Node.js → `npm install` → `npx wrangler login` → `npx wrangler deploy`。
详细步骤见 `完整部署与修改说明.md`。

## 备注

`node_modules/`（wrangler 依赖）未纳入版本控制，克隆后需执行 `npm install` 生成。

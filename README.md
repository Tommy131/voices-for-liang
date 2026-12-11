# 为梁杰财发声
中文民间声援与纪念网站。公开时间线附来源，访客可提交线下活动、请愿和留言，志愿者审核后公开。
## 本地运行
安装 Node.js 24 或更新版本与 Python 3。在项目根目录运行：
```powershell
npm ci
node scripts/prepare-preview.mjs
npx wrangler d1 migrations apply voices-for-liang --local
npm run dev
```
在第二个终端运行 `python -m http.server 4173 --bind 127.0.0.1 --directory .preview`，打开 http://127.0.0.1:4173/ 。仅在自己的设备打开 .dev.vars 读取本地审核密钥。更新前端后重新执行 prepare-preview。Demo 留在浏览器中的测试投稿不会自动上传。
## 发布与验证
[GitHub、域名与 Cloudflare 上线指南](docs/DEPLOY.md) · [项目设计](docs/DESIGN.md)
运行 `npm test` 执行接口与数据库测试。本地两项服务启动后，安装 Playwright Python 包，在已安装 Microsoft Edge 的机器运行 `python tests/browser_smoke.py`。测试会创建并撤下带验收标记的本地记录。

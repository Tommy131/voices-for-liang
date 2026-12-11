# 发布到 GitHub Pages 与 Cloudflare
下文以 `www.example.org` 和 `api.example.org` 为例。将两处主机名替换成自己的域名。部署工具使用仓库锁定的 Wrangler，命令从项目根目录执行。
## 1. 建立 GitHub 仓库
登录 GitHub，选择 New repository，建议命名为 `voices-for-liang`。免费账户选 Public。保持仓库空白（不勾选 README、许可证或 .gitignore）。本项目已经有本地 Git 历史。
仓库 Settings → Pages → Build and deployment 中选择 **GitHub Actions**。Settings → Secrets and variables → Actions → Variables 新建仓库变量 `API_ORIGIN`，值为 `https://api.example.org`，末尾不加斜杠。这是公开 API 地址。
## 2. 准备域名与 DNS
已有域名可直接使用。在 Cloudflare 添加该域名，确认导入的 A、CNAME、MX、TXT 等记录与原服务一致，再到注册商把权威 nameserver 改为 Cloudflare 分配的两条。已有 DNSSEC 的域名按注册商与 Cloudflare 的迁移步骤处理 DS 记录。等待 Cloudflare 显示 Active。
在 **GitHub 账户或组织**的 Settings → Pages 验证域名，按页面提示在 Cloudflare DNS 添加 TXT 验证记录并保留。仓库 Settings → Pages → Custom domain 填 `www.example.org` 并保存。然后在 Cloudflare DNS 增加 CNAME：名称 `www`，目标 `你的GitHub用户名.github.io`（组织账号填组织名），代理状态选 **DNS only**。目标不含仓库路径。待 GitHub 证书就绪，勾选 Enforce HTTPS。此配置使用 www 子域名；如果还希望裸域名可访问，再按 GitHub 文档配置 apex 记录。
[GitHub Pages 自定义域名](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site) · [Cloudflare 完整 DNS 设置](https://developers.cloudflare.com/dns/zone-setups/full-setup/setup/)
## 3. 创建投稿服务和数据库
安装 Node.js 24 LTS，然后在 PowerShell 运行：
```powershell
npm ci
npx wrangler login
npx wrangler d1 create voices-for-liang
Copy-Item wrangler.jsonc wrangler.production.jsonc
```
若提示自动更新配置，请选择手动配置，以保留本地开发绑定。打开 `wrangler.production.jsonc`：将 database_id 换成创建结果的 UUID，将 SITE_ORIGIN 改为 `https://www.example.org`（不含路径和末尾斜杠）。保留绑定名 DB 和 POST_LIMIT。生产配置被 Git 排除。运行：
```powershell
npx wrangler d1 migrations apply voices-for-liang --remote --config wrangler.production.jsonc
npx wrangler deploy --config wrangler.production.jsonc
npx wrangler secret put ADMIN_TOKEN --config wrangler.production.jsonc
```
最后一条命令会交互式读取密钥。用密码管理器生成至少 32 字节的随机值并保存，粘贴到命令行提示中。志愿者用它登录审核页。该共享密钥授权公开和撤下所有投稿，人员变动时用相同命令轮换。密钥只录入 Cloudflare 和审核页，不填入 GitHub Variables、前端代码或聊天。
Cloudflare → Workers & Pages → voices-for-liang → Settings → Domains & Routes → Add → Custom Domain，输入 `api.example.org`。Cloudflare 会为这个主机名创建 DNS 和证书。该主机名应空闲。验证 `https://api.example.org/api/submissions?type=message` 返回含 items 的 JSON。
[Cloudflare D1](https://developers.cloudflare.com/d1/get-started/) · [Worker 自定义域名](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/)
## 4. 推送已验收的版本
把下方 URL 换成空仓库的实际 HTTPS 克隆地址。首次发布时，将本地实现分支快进合入 main 后推送。如果仓库已有内容，先核对远端历史。
```powershell
git remote add origin https://github.com/YOUR-ACCOUNT/voices-for-liang.git
git switch main
git merge --ff-only feature/production-site
git push -u origin main
```
Actions 中查看 Check and deploy Pages 的测试、构建和部署结果。Pages 只包含 dist 中的网页资源。后续通过功能分支提交 PR，合并前要求 check 成功。
## 5. 验收、维护与回滚
用普通访客窗口提交一条内容，确认提示已收到但列表尚未公开。在独立窗口打开 /review.html，使用审核密钥登录，检查来源、隐私与表述后通过。刷新访客窗口确认可见，再从已公开队列撤下测试内容。核对留言、活动与请愿各一次。
时间线和编辑精选内容在 assets/content.js 中维护，每条事实保留对应来源。当前为案件节点节选。社区投稿与精选内容分别显示。投稿不收集邮箱或私密联系信息；请在正式开放前确定志愿者值班安排与纠错联系渠道。
若读取正常而提交提示来源错误，核对浏览器实际 origin 和 Worker 的 SITE_ORIGIN，修改后重新部署。Pages 调错 API 时检查仓库变量并重新运行 Actions。限流为 Cloudflare 按客户端 IP、边缘位置计数，每分钟 8 次。
网页回滚可 revert 对应提交后重新部署。Worker 可在 Cloudflare 的部署历史选择上一兼容版本。数据库迁移前保留备份，优先使用兼容旧代码的增量迁移。
## 尚未购买域名时
可以先使用 GitHub Pages 项目网址与 Worker 的 workers.dev 地址。API_ORIGIN 填 Worker HTTPS 来源；SITE_ORIGIN 填 `https://用户名.github.io`，不含仓库名。审核页访问项目网址下的 review.html。之后绑定自定义域名时同步更新两个来源并重新部署。

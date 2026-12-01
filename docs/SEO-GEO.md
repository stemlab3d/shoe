# SEO与GEO发布说明

正式域名：**https://www.huidongshoes.com**。本文件描述代码与构建行为，不代表云部署、站长账户验证或搜索引擎收录已经完成。

## 已落实的修复

- `site.config.json`提供真实域名与正式构建默认索引设置，避免遗漏环境变量时再次输出 `.example`。
- `src/seo.ts`逐页面判断收录资格；演示目录不会拖累其他真实内容，也不会因全局开放而被误收录。
- 首页、产业介绍、OEM和批准的英语文章可收录。当前无真实入驻企业，因此公开首页和OEM不推荐示例企业或产品。
- 产品、品牌、供应商需具备真实数据、当前语言名称/描述与正确归属关系；空分类、演示详情、搜索页、未完善法律/联系页面保持noindex。
- hreflang只连接真实可收录的译文；英文文章的其他语言回退canonical到英文且不生成语言关联。
- Sitemap只包含可收录页面，文章lastmod采用实际内容更新日期，不采用每次构建时间。
- Schema按可见内容添加WebSite、Article、BreadcrumbList；正式实体可输出Product/Organization/Brand，不生成无依据的价格、评分或官方背书。
- 10篇新增英文GEO文章使用公开一手来源，展示外部企业、具体产品与政府产业资料；不将引用企业变成平台认证或已入驻企业。
- robots允许Google等普通搜索机器人以及OAI-SearchBot抓取，并保持API不抓取；GPTBot训练抓取保持拒绝。noindex页面必须可被抓取，才能让搜索系统读取排除指令。

## 构建与验证

```sh
npm test
npm run build
npm run seo:audit
npm run test:e2e
npm run format:check
```

Windows可以使用 `npm.cmd`；已有Edge时运行测试前设置 `$env:PLAYWRIGHT_CHANNEL='msedge'`。`.seo/build-report.json`记录本次实际域名、可索引清单和排除清单，该目录不提交Git。

Cloudflare生产环境如果遗留 `SITE_URL=https://huidong-shoes.example`，构建会拒绝；改为真实www域名或移除旧变量使用配置默认值。若遗留 `PUBLIC_INDEXING=false`，须调整为true或移除。非main分支预览即使收到true也不会开放索引。

## 部署和线上验证

在具有正确Cloudflare权限的环境部署现有Pages项目，不创建另一个临时项目。确认项目名称及production branch与现有域名绑定一致：

```sh
npm run build
npx wrangler pages project list
npm run deploy -- --project-name <实际现有项目名> --branch main
npm run seo:audit:live
```

也可使用现有Git连接的自动部署。`seo:audit:live`读取真实HTTPS页面，检查robots、站点地图、canonical、noindex、JSON-LD及演示内容隔离。没有成功部署之前，不应把本地通过当成线上已经修复。

Cloudflare控制台仍需检查Search类爬虫访问策略、安全事件中的拦截和挑战；代码修改不能覆盖Cloudflare账号级WAF规则。www与非www、HTTP与HTTPS统一到正式HTTPS www域名的永久跳转也在DNS/边缘配置中核验，不对未知云配置做假设。

## Google与Bing

优先采用域名DNS验证。也支持构建时 `GOOGLE_SITE_VERIFICATION` 与 `BING_SITE_VERIFICATION` HTML验证值，来自实际站长账户，不是API密钥。

验证后提交 `https://www.huidongshoes.com/sitemap.xml`，检查英语首页、产业介绍与10篇新文的URL。关注Google Search Console的收录/展示/点击和Bing AI Performance的引用；提交不等于收录，更不等于排名或引用保证。

## IndexNow

`site.config.json`中的IndexNow key是公开的站点所有权验证字符串，不是账户密码。构建会生成相应根目录 `.txt` 文件。

```sh
npm run seo:indexnow                 # 默认只预览，不向外部发送请求
npm run seo:indexnow -- --submit     # 正式部署成功后执行
```

脚本仅通知相对上次已接受提交有内容变化的页面，以及被删除/改为noindex的页面；首次通知当前全部可索引页面。提交前验证真实站点上的key文件、页面HTTP/索引/canonical及HTML摘要与本地构建匹配，防止在部署前通知旧版本。Cloudflare若改写HTML，摘要检查会停止，需核对CDN转换后再处理，不会跳过验证。

预览分支、关闭索引的构建、域名不匹配和未部署版本均禁止提交。`.seo/indexnow-submitted.json`保存已接受提交的摘要；CI要保留该状态才能持续做增量，否则下次会重新通知全部可索引页。HTTP200/202只表示通知被接受，不表示已经收录。

## 后续需要真实资料的工作

- 企业与产品授权资料、品牌归属和真实联系方式。
- 实际运营主体、隐私联系渠道、数据保留期限和邮件服务验收。
- 搜索平台账户与Cloudflare部署权限。
- 企业官网、协会或展会目录的真实链接合作。此轮没有替用户发送联络消息，也不生成虚假合作或外链。

## 规则依据

- Google AI features: https://developers.google.com/search/docs/appearance/ai-features
- OpenAI搜索与训练爬虫说明: https://platform.openai.com/docs/bots
- IndexNow: https://www.indexnow.org/documentation
- Cloudflare AI爬虫策略: https://developers.cloudflare.com/bots/additional-configurations/block-ai-bots/
- 具体企业、产品与产业资料出处见文章页面和 `src/data/geo-sources.ts`。

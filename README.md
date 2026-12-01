# Huidong Shoes Global

惠东女鞋产业海外展示与采购门户。按用户最新附件实现，采用 **React 19 + TypeScript + Vite + 构建时静态预渲染 + Cloudflare Pages Functions**。所有公开页面先生成完整HTML，再由React补充搜索、筛选、语言切换与表单交互。没有引入在线交易、AI、CRM、登录体系或复杂后台。

## 本地运行

需要 Node.js 22.12+。Windows PowerShell若限制脚本执行，使用 `npm.cmd` / `npx.cmd` 代替 `npm` / `npx`，不需要修改系统策略。

```sh
npm install
npm run dev
```

前端开发地址：<http://localhost:5173/en/>。Vite仅运行前端，真实询盘接口需要下面的Cloudflare本地运行方式。

```sh
npm run build
npm run dev:cloudflare
```

完整本地预览：<http://localhost:8788/en/>。未配置邮件与Turnstile时，接口明确返回503，表单保留输入并显示服务暂不可用，不模拟发送成功。

```sh
npm test             # 接口与内容数据测试，外部发送全部隔离
npm run typecheck    # TypeScript严格检查
npx playwright install chromium
npm run test:e2e     # 启动静态预览，验证浏览器流程
npm run format:check
```

Windows已有Edge时，可使用 `$env:PLAYWRIGHT_CHANNEL='msedge'` 后运行 `npm.cmd run test:e2e`，避免重复下载测试浏览器。浏览器测试中的成功邮件响应为显式mock，不代表真实邮件送达。

## 已实现

- 首页：编辑式主视觉、分类、产品精选、产业介绍、企业推荐、采购引导、资讯。
- 企业列表与详情：名称、品类和合作方式筛选，企业与品牌及产品关联，授权联系信息的可选展示。
- 产品目录：分类、企业、品牌、关键词与型号筛选，URL保存筛选条件，空结果恢复与分批展示。
- 产品详情：独立地址、相册、可选规格、供应企业与品牌链接、关联款式、复制链接和WhatsApp分享。
- 品牌列表及详情、产业介绍、OEM/ODM合作步骤、资讯列表及正文。
- 全站搜索：浏览器静态目录搜索企业、品牌、产品、分类与型号。
- 询盘：通用、产品和企业场景；自动带入关联对象；前后端校验；隐私同意；Turnstile；固定运营邮箱通知。
- 8种语言：英语、西班牙语、葡萄牙语、法语、阿拉伯语、德语、俄语、意大利语。独立语言地址，阿语RTL。
- 静态SEO：独立标题与描述、canonical、hreflang、Open Graph、面包屑结构化数据、robots、sitemap、真实404文件。
- 响应式布局、键盘焦点、跳过导航、表单错误反馈、减少动画偏好、隐私与Cookie页面。

目录当前包含3家演示企业、2个演示品牌和6款摄影示例，**不代表已核验的真实供应商或可供货商品**。公开首页、产业介绍和OEM页面不再推荐这些演示记录。采购指南包含原有3篇与新增10篇英文GEO文章，新增文章关联经公开网页核验的企业、具体产品和惠东县政府产业资料；外部引用不等于平台入驻或供应商审计。

正式规范域名固定在 `site.config.json` 为 **https://www.huidongshoes.com**。默认正式构建按页面开放索引：首页、产业介绍、OEM和批准的英文采购指南可先收录；演示记录、空目录、搜索、未完成法律/联系页面和非英语文章回退继续 `noindex`。其他企业的演示状态不再阻挡已准备好的真实内容。robots允许搜索抓取以识别页面的noindex，sitemap只列可收录页面。Cloudflare非main预览分支始终禁止索引。

## 文件结构

```text
src/
  App.tsx               页面与目录交互
  components.tsx        导航、页脚、卡片和通用组件
  InquiryForm.tsx       询盘表单和Turnstile
  data/catalog.ts       结构化目录与运营联系信息
  i18n.ts               八语种完整界面字典
  routing.ts            路由与静态路径清单
  entry-server.tsx      React静态HTML与SEO元信息
  main.tsx              客户端水合
  styles.css            设计令牌、响应式与RTL样式
functions/api/
  inquiry.ts            Cloudflare邮件询盘接口
scripts/prerender.mjs   生成静态页面、404、sitemap和robots
tests/                 数据与浏览器测试
public/                本地图片、图标、安全响应头
docs/                  内容、翻译、图片来源和部署说明
```

## Cloudflare Pages部署

1. 把代码推送到自己的Git仓库，Cloudflare Pages连接该仓库。若仓库根目录就是当前目录，构建根保持默认。
2. 构建命令：`npm run build`；输出目录：`dist`；Node版本：22.12或以上。`functions/` 保持位于项目根，Pages会构建询盘接口。
3. 配置构建变量 `SITE_URL`、`VITE_OPERATOR_NAME`、`VITE_CONTACT_EMAIL` 和公开的 `VITE_TURNSTILE_SITE_KEY`。本地示例见 `.env.example`。
4. 在Functions运行环境配置 `RESEND_API_KEY`、`INQUIRY_TO`、`INQUIRY_FROM`、`TURNSTILE_SECRET_KEY`。密钥不得使用 `VITE_` 前缀或提交Git。测试与生产分别配置。
5. 验证发信域名，确认收件邮箱，给Turnstile配置真实域名，并在边缘启用对 `/api/inquiry` 的限流规则。
6. 绑定域名和HTTPS，替换所有演示内容，完成隐私责任与数据保留规则，审核全部核心语言译文。
7. 使用默认 `site.config.json` 或设置 `PUBLIC_INDEXING=true`，重新构建。旧Cloudflare环境若仍配置 `PUBLIC_INDEXING=false` 会覆盖默认值，须调整；旧 `.example` 域名会导致构建失败，必须改为真实域名。每条企业、产品、品牌须经过事实审核且对应语言资料完整后才可索引，不能仅修改demo标记。
8. 使用真实采购测试数据验证通知邮件、产品企业关联、响应速度、移动端、阿语、未知路径404及目标市场访问。之后再提交站点地图至搜索平台。

也可在已登录Cloudflare账号的环境执行 `npm run deploy`。本次开发未创建云资源、配置域名或向外部邮箱发送邮件。

## 内容与运行边界

- [设计规范](DESIGN.md)
- [企业产品维护与模板](docs/CONTENT.md)
- [八语种翻译维护](docs/TRANSLATION.md)
- [询盘接口和Secrets配置](docs/INQUIRY.md)
- [图片来源与使用边界](docs/ASSETS.md)
- [SEO/GEO修复、发布及搜索提交](docs/SEO-GEO.md)

资讯正文当前为英语，其他语言显示明确说明，规范地址指向原始英语文章，不伪装成完成翻译或生成虚假的语言关联。企业与产品按实际完成的语言逐页开放，不要求一次完成全部八语种。未提供真实运营主体和数据保留期限，因此当前隐私页面是透明的预览说明，不能作为正式运营法律文本。

真实邮件送达、公开部署、搜索引擎账户验证及海外网络性能验收需真实账号和域名配置；当前代码、静态构建与隔离测试不等同于这些外部步骤已经完成。

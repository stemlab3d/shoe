# 内容维护

当前目录包含3家**虚构演示企业**、2个演示品牌和6款摄影示例，用于验证目录与采购流程，不能作为惠东实际供货、品牌归属、工厂能力或畅销证明。演示目录不进入sitemap，公开首页不推荐示例供应商。另有13篇英文采购指南，其中新增10篇引用真实公开企业、产品及产业资料；这些引用不是入驻或商标授权声明。附件中的10—20家企业、100—200款产品需运营方提供授权资料，不凭空补足。

## 数据与维护入口

- `src/data/catalog.ts`：企业、品牌、产品、文章及公开运营联系信息。
- `src/i18n.ts`：八语种页面文案；`docs/TRANSLATION.md`说明维护与审校。
- `public/images/`：本地图片，引用以 `/images/` 开头。
- 每次更新后执行 `npm run test` 和 `npm run build`，预览对应语言页面。正式部署前再次验证询盘。
- 资料提交入口使用联系页，选择 Other 并说明企业、产品编号及需要更新的内容。首期不建设企业登录后台。

## 企业模板

以下为结构示例，不可直接作为真实企业发布。企业联系资料只有获得授权才填写；没有资料的字段保持省略。

```ts
{
  id: 'approved-supplier-slug',
  name: '企业核准英文名称',
  monogram: 'AB',
  categories: ['pumps', 'high-heels'],
  services: ['OEM', 'ODM'],
  region: '经确认的惠东区域',
  image: '/images/approved-supplier.jpg',
  description: { en: 'Approved English profile', es: 'Perfil aprobado' },
  website: 'https://approved.example',
  email: 'authorized-contact@approved.example',
  address: '已核准的公开地址',
  demo: false,
}
```

主体证照、惠东关联、品牌授权、素材权利、联系方式、能力和事实核验日期由运营在受限的审核档案中保存；**不要将内部证照、客户订单、授权合同或私人联系人上传公开仓库**。企业正式发布时至少完成拟发布语言介绍，不把通用演示介绍当成真实企业描述。缺失译文的语言页面不索引，不纳入hreflang。

## 产品模板

```ts
{
  id: 'approved-model-slug', series: 'Collection name', model: '真实企业型号',
  category: 'pumps', manufacturerId: 'approved-supplier-slug',
  brandId: 'authorized-brand-id', // 无品牌时省略，不把代工客户品牌当成自有品牌
  image: '/images/model-main.jpg',
  images: ['/images/model-main.jpg', '/images/model-side.jpg'],
  name: { en: 'Approved product name', es: 'Nombre aprobado' },
  description: { en: 'Confirmed design and material details', es: 'Descripción aprobada' },
  specifications: {
    materials: { en: 'Confirmed materials', es: 'Materiales confirmados' },
    sizes: 'Supplier-approved size range',
    colors: { en: 'Confirmed colour options', es: 'Colores confirmados' },
    moq: 'Only publish if authorized',
  },
  tag: 'featured', tone: '#c6b8a8', demo: false,
}
```

产品必须关联实际供应企业，品牌必须与该供应企业有授权关系。材质、尺码、MOQ、认证不可从图片推测。图片比例建议4:5或1:1，同款不同角度放入相册，不能为了增加数量重复建款。

标签目前支持 Featured、New arrival、Seasonal edit。没有销售证据，因此没有启用 Best Sellers。若后续需要畅销标签，应先增加证据字段（市场、时间范围、来源与审核人）和校验，再开放展示。

## 文章

原有三篇是采购知识文章，并非企业新闻或展会公告。新增10篇GEO内容在 `src/data/geo-articles.ts`，核验过的外部来源在 `src/data/geo-sources.ts`。文章以 `approved` 控制索引，显示作者、实际更新日期、FAQ、外部关联与来源说明。正文为英语，其他语言显示明确提示，保留LTR并canonical到英文；后续翻译后须同步调整SEO策略，不能只移除提示。

## 公开发布条件

1. 对准备公开的记录替换演示资料，核验经营信息、商标及图片权利；无需等待无关记录全部准备完成。
2. 为该记录计划发布的语言补齐名称和独立描述，尤其品牌、规格与询盘服务。未完成语言暂不收录。
3. 设置真实 `SITE_URL`、公开运营主体和联系邮箱，补充真实的隐私责任主体、保留期限与请求方式。
4. 对完成核验的记录设置 `demo: false`。产品还要求供应企业与可选品牌通过相同语言的发布检查，且品牌归属与产品供应企业一致。其他演示记录不影响此条内容。
5. 正式构建默认允许页面级索引；`PUBLIC_INDEXING=false`可临时关闭，Cloudflare预览分支自动关闭。构建只将符合条件的页面加入sitemap；`npm run seo:audit`检查完整链路。
6. 以真实域名完成邮件、Turnstile、移动端和海外访问验收。

已生成页面通过Git修改与构建发布，回退使用已验证的部署或Git版本。暂不提供可被误用的复杂后台。

# GINT B2B Website Rebuild

这是以 `www.gintstar.com` 为信息架构参考重新开发的 GINT B2B 工厂官网原型，不是原站源码打包。

## 查看方式

在项目目录运行：

```powershell
python -m http.server 8788
```

打开：

```text
http://127.0.0.1:8788/
```

## 已实现页面

- `index.html`：双首屏、公司介绍、工厂数据、发展历史、产品切换、服务体系、可持续制造、优势、新闻和询盘入口
- `products.html`：当前 12 款杯具产品、筛选和搜索
- `product-<id>.html`：每款产品的静态 SEO 详情、规格、FAQ、相关产品和询盘
- `about.html`：品牌起源、发展时间线和制造理念
- `factory.html`：工厂规模、国际布局、生产和质量能力
- `customization.html`：ODM/OEM 流程、CMF、材料和质量控制
- `news.html`：新闻列表
- `news-<id>.html`：可直接索引的静态新闻文章
- `contact.html`：联系方式、产品分类询盘表单和地址

## 交互

- 首页双 Banner 自动轮播
- 产品搜索
- 产品分类筛选
- 产品详情动态读取
- 静态新闻文章
- 移动端菜单
- ODM/OEM 询盘表单
- 询盘数据保存在浏览器 `localStorage` 的 `gint-demo-inquiries` 键中
- 站内 English / 中文 / 한국어 切换，不会跳回原站
- 语言参数 `lang=zh-CN` 或 `lang=ko` 会保留在当前站的产品分类和详情链接中

目前没有真实发送邮件、写入 CRM 或处理登录。上线前需要接入后端表单接口。

## 素材来源

- 原站：<https://www.gintstar.com/>
- 公司介绍：<https://www.gintstar.com/about-us>
- 产品：<https://www.gintstar.com/products>
- 联系页面：<https://www.gintstar.com/contact-us>

原始图片保存在 `assets/images/source/`，网页版本保存在 `assets/images/web/`。下载和格式转换逻辑在 `scripts/fetch_assets.py`。

## 上线前必须确认

1. 获得 Zhejiang GINT Vacuum Flask Technology Co., Ltd. 对 GINT 名称、Logo、产品图、工厂图和新闻图片的使用授权。
2. 核实产品规格、MOQ、认证、交期、工厂数据和联系信息；当前页面用于结构与视觉原型。
3. 将演示询盘表单接入企业邮箱、CRM 或后端 API，并添加反垃圾验证和隐私同意。
4. 部署正式隐私政策、Cookie 政策、条款和表单数据保留规则。
5. 如需直接替换原品牌官网，先完成域名、DNS、SEO 301 规则和旧链接映射。

## SEO 与 GEO

- 公共页面均生成 Canonical、hreflang、Open Graph、Twitter 和 robots 元数据
- 产品与新闻使用静态 HTML，搜索引擎和 AI 爬虫无需执行 JavaScript 即可读取正文
- 结构化数据包括 Organization、WebSite、Product、FAQPage、Article 和 BreadcrumbList
- `sitemap.xml`、`feed.xml`、`robots.txt`、`llms.txt`、`ai.txt` 和 `site.webmanifest` 已生成
- `robots.txt` 明确允许 GPTBot、OAI-SearchBot、PerplexityBot、ClaudeBot、Bingbot 等搜索与 AI 爬虫

产品、新闻或公开域名变更后重新生成：

```powershell
python scripts/build_gint_seo.py
```

公开域名配置位于 `scripts/build_gint_seo.py` 的 `BASE_URL`，切换到正式域名时需同步修改。

## 文件结构

```text
gintstar_b2b_site/
├─ index.html
├─ products.html
├─ product-<id>.html
├─ news-<id>.html
├─ about.html
├─ factory.html
├─ customization.html
├─ news.html
├─ contact.html
├─ data.js
├─ app.js
├─ styles.css
├─ sitemap.xml
├─ robots.txt
├─ llms.txt
├─ assets/
│  └─ images/
│     ├─ source/
│     └─ web/
└─ scripts/
   └─ fetch_assets.py
```

(() => {
  const SUPPORTED = ["en", "zh-CN", "ko"];
  const STORAGE_KEY = "gint-language";
  const result = new URLSearchParams(location.search);
  const requested = result.get("lang");
  const saved = localStorage.getItem(STORAGE_KEY);
  const language = SUPPORTED.includes(requested)
    ? requested
    : SUPPORTED.includes(saved)
      ? saved
      : "en";

  const zh = {
    Home: "首页",
    Products: "产品中心",
    "About Us": "关于我们",
    "Our Factory": "工厂实力",
    Customization: "定制服务",
    News: "新闻动态",
    Contact: "联系我们",
    "Contact Us": "联系我们",
    "Send inquiry": "发送询盘",
    "Product portfolio": "产品体系",
    "Made for daily use, built for global programs.": "为日常而生，为全球项目而造。",
    "Explore drinkware, cooling and food-storage platforms across five core categories.":
      "浏览覆盖五大核心品类的饮水、保温与食物储存产品平台。",
    "View all products": "查看全部产品",
    "sample products": "个示例产品",
    Company: "公司",
    "About us": "关于我们",
    "Our factory": "工厂实力",
    "ODM & OEM": "ODM 与 OEM",
    "Get in touch": "联系方式",
    "A manufacturing partner for insulated drinkware, coolers and everyday lifestyle products. Built around in-house design, tooling, quality control and global supply experience.":
      "专注保温饮水产品、保温箱与日常生活用品的制造伙伴，具备自有设计、模具、品控和全球供应经验。",
    "Privacy · Terms · Sitemap": "隐私政策 · 使用条款 · 网站地图",
    "Global manufacturing · Since 1973": "全球制造 · 始于 1973",
    "Made with precision.": "精工制造。",
    "Built for everyday.": "服务日常。",
    "A manufacturing partner for insulated drinkware, coolers and lifestyle products, with ODM/OEM development, in-house tooling and global supply experience.":
      "面向保温杯、保温箱与生活用品的制造伙伴，提供 ODM/OEM 开发、自有模具与全球供应服务。",
    "Explore products": "浏览产品",
    "Start a custom project": "启动定制项目",
    "Engineering · Quality · Partnership": "工程 · 品质 · 合作",
    "Five decades of": "五十余年",
    "making better objects.": "持续做好每一件产品。",
    "From a small Jiangnan workshop to an international manufacturing group, GINT combines product design, tooling, quality control and scalable production.":
      "从江南小镇工坊发展为国际化制造集团，GINT 将产品设计、模具、品控与规模化生产融为一体。",
    "Our story": "品牌故事",
    "Inside the factory": "走进工厂",
    "Manufacturing footprint": "制造规模",
    "Professional employees": "专业员工",
    "Drinkware and cooling": "饮水与保温产品",
    "Export markets": "出口市场",
    "Years of making": "制造经验",
    "Who we are": "关于我们",
    "Manufacturing depth,": "深厚制造能力，",
    "without losing sight": "始终关注",
    "of the details.": "每一处细节。",
    "Zhejiang GINT Vacuum Flask Technology Co., Ltd. develops and manufactures insulated drinkware, coolers and food-storage products for distributors, retailers and consumer brands worldwide.":
      "浙江嘉特保温科技股份有限公司为全球分销商、零售商和消费品牌开发并制造保温饮水产品、保温箱和食物储存产品。",
    "ODM and OEM development support": "提供 ODM 与 OEM 开发支持",
    "In-house design and mold engineering": "自有设计与模具工程能力",
    "Dedicated quality-control team": "专职质量控制团队",
    "Scalable production with supplier-controlled materials": "以受控材料体系支撑规模化生产",
    "More about GINT": "进一步了解 GINT",
    Capabilities: "制造能力",
    "Your reliable cooling and drinkware manufacturing partner.": "值得信赖的保温与饮水产品制造伙伴。",
    "Strong factory infrastructure, engineering resources and category experience support products from early concept through repeat production.":
      "完善的工厂基础设施、工程资源与品类经验，支持产品从概念到重复量产。",
    "Square meters built": "建筑面积",
    "Automated production lines": "自动化生产线",
    "Exporting countries": "出口国家与地区",
    "Development history": "发展历程",
    "A long view of manufacturing.": "以长期视角做制造。",
    "Platforms ready for your market.": "面向你所在市场的产品平台。",
    "Cup platforms ready for your market.": "面向市场的杯子产品平台。",
    "Four colours. One everyday silhouette.": "四色选择，一种日常杯型。",
    Coolers: "保温箱",
    Drinkware: "饮水器具",
    "Cups & Tumblers": "杯子与随行杯",
    "500ml Four-Colour Collection": "500ml 四色系列",
    "A manufacturing partner for insulated cups, tumblers and titanium drinkware, with ODM/OEM development, in-house tooling and global supply experience.":
      "面向保温杯、随行杯与纯钛饮水产品的制造伙伴，提供 ODM/OEM 开发、自有模具和全球供应经验。",
    "6 Series": "6 个系列",
    "8 Series": "8 个系列",
    "10 Products": "10 款产品",
    "12 Products": "12 款产品",
    "Cup and tumbler collection": "杯子与随行杯产品系列",
    "GINT began as a small workshop in a Jiangnan town and grew into an integrated manufacturer of insulated cups, tumblers and titanium drinkware. The business has developed through category expansion, factory investment and continuous learning from customers and international markets.":
      "GINT 从江南小镇的一间小型工坊起步，发展成为集保温杯、随行杯与纯钛饮水产品于一体的制造商。公司通过品类拓展、工厂投入以及持续学习客户与国际市场需求不断成长。",
    "Six cup and tumbler series for premium and everyday programs": "面向高端与日常使用的 6 个杯具系列",
    "Eight cup and tumbler series from the current product library, including pure titanium and stainless steel.":
      "当前产品库中的 8 个杯具系列，包括纯钛与不锈钢款式。",
    "Ten cup and tumbler products from the current product library, including pure titanium and stainless steel.":
      "当前产品库中的 10 款杯具产品，包括纯钛与不锈钢款式。",
    "Twelve cup and tumbler products from the current product library, including pure titanium and stainless steel.":
      "当前产品库中的 12 款杯具产品，包括纯钛、不锈钢与礼盒系列。",
    "Cup and tumbler series": "杯子与随行杯系列",
    "From early manufacturing experience to vacuum drinkware and specialist cup development, each phase added capabilities that still support the business today.":
      "从早期制造经验到真空饮水产品与专业杯具开发，每个阶段积累的能力至今仍支撑公司发展。",
    "Your reliable cup and tumbler manufacturing partner.": "值得信赖的杯具与随行杯制造伙伴。",
    "Automated lines and dedicated workshops support scalable cup and tumbler production.":
      "自动化产线与专用车间支持杯具和随行杯的规模化生产。",
    "GINT's facilities cover cup and tumbler manufacturing and supporting operations, with space and equipment designed for both established programs and new product introductions.":
      "GINT 的工厂涵盖杯具与随行杯制造及相关配套工序，其空间和设备可同时支持成熟项目与新产品导入。",
    "GINT's Thailand operation supports drinkware production in Southeast Asia, complementing the group's established manufacturing resources in Zhejiang, China.":
      "GINT 泰国工厂支持东南亚市场的饮水产品生产，并与中国浙江的成熟制造资源形成互补。",
    "Product development, CMF, tooling, packaging and production support for private-label and brand-owned cup and tumbler programs.":
      "为自有品牌和品牌客户提供杯子与随行杯的产品开发、CMF、模具、包装及生产支持。",
    "Talk to our team about a new cup or tumbler program.": "与我们的团队沟通新的杯子或随行杯项目。",
    "A manufacturing partner for premium cups, titanium tumblers and everyday drinkware. Built around in-house design, tooling, quality control and global supply experience.":
      "专注高端杯子、纯钛随行杯与日常饮水产品的制造伙伴，具备自有设计、模具、品控和全球供应经验。",
    "Six cup and tumbler series from the current product library, including pure titanium and stainless steel.":
      "当前产品库中的 6 个杯具系列，包括纯钛与不锈钢款式。",
    "Product details": "产品细节",
    "Material, form and daily use.": "材质、造型与日常使用。",
    "Selected images from the current GINT product library.":
      "来自当前 GINT 产品库的精选图片。",
    "Insulated cups, travel tumblers and office mugs for wholesale and ODM/OEM programs.":
      "适用于批发及 ODM/OEM 项目的保温杯、随行杯和办公杯。",
    "Explore insulated cups, travel tumblers and office mugs for wholesale and ODM/OEM programs.":
      "探索适用于批发及 ODM/OEM 项目的保温杯、随行杯和办公杯。",
    "Coffee Carafe": "咖啡壶",
    "Food Storage": "食物储存",
    "Glass Lined Flask": "玻璃内胆保温瓶",
    "Service support": "服务支持",
    "Built to support brands and distributors.": "为品牌与分销商提供持续支持。",
    "From product selection to packaging and market launch, GINT supports a practical range of wholesale, private-label and channel-specific requirements.":
      "从选品、包装到市场启动，GINT 为批发、自有品牌及不同渠道提供务实支持。",
    "R&D team for customization": "定制研发团队",
    "Product quality control": "产品质量控制",
    "Market protection": "市场保护",
    "Inspection of goods": "验货服务",
    "Product selection suggestions": "选品建议",
    "Product photography and video": "产品图片与视频拍摄",
    "Use-scenario product matching": "使用场景产品匹配",
    "Marketing assistance": "营销支持",
    Distributors: "分销商",
    "Reliable category supply, packaging support and practical product planning for regional distribution.":
      "为区域分销提供稳定品类供应、包装支持与务实的产品规划。",
    "B2C sellers": "B2C 卖家",
    "Support for marketplace and direct-to-consumer product programs across multiple channels.":
      "支持电商平台及多渠道直面消费者产品项目。",
    "Sustainable development": "可持续发展",
    "Better production is a long-term project.": "更好的生产是一项长期工程。",
    "GINT has continued to invest in solar power, waste-gas treatment, water-based coating processes and water recycling as part of its manufacturing development.":
      "GINT 持续投入太阳能、废气处理、水性涂装与水循环，推动制造体系升级。",
    "Solar panel area": "太阳能板面积",
    "Average daily generation": "日均发电量",
    "Industrial water treatment": "工业水处理能力",
    "Solar system installation": "太阳能系统启用",
    "Our advantages": "核心优势",
    "From idea to repeatable production.": "从创意到稳定量产。",
    "Quality, innovation and service are supported by dedicated teams, process discipline and a mature manufacturing base.":
      "专业团队、流程管理与成熟制造基础共同支撑品质、创新与服务。",
    "Strong ODM & OEM ability": "强大的 ODM 与 OEM 能力",
    "Design, engineering and mold resources support product customization and confidential development.":
      "设计、工程与模具资源支持产品定制和保密开发。",
    "Quality assurance": "品质保障",
    "Dedicated QC teams support in-process inspection, patrol checks and final shipment review.":
      "专职 QC 团队负责制程检验、巡检和出货前终检。",
    "Responsive service": "快速响应服务",
    "Sales and project teams coordinate details from pricing and sampling through logistics.":
      "销售与项目团队协同处理报价、打样和物流细节。",
    "Large production capacity": "大规模生产能力",
    "Automated lines and dedicated workshops support scalable drinkware and cooler production.":
      "自动化产线与专用车间支持饮水与保温产品的规模化生产。",
    "Latest news": "最新新闻",
    "Inside GINT.": "走进 GINT。",
    "All news": "全部新闻",
    "Let’s make the next product together.": "一起打造下一款产品。",
    "Share your category, target market, quantity and customization requirements. Our team will help shape a practical production plan.":
      "告诉我们品类、目标市场、数量和定制要求，我们的团队将协助制定可落地的生产方案。",
    "Contact our team": "联系我们的团队",
    "Product development": "产品开发",
    "One library, many market positions.": "一个产品库，多种市场定位。",
    "Use these platforms as a starting point for product selection. Our team can support material, finish, packaging and accessory changes based on target price, market and volume.":
      "可将这些产品平台作为选品起点。团队能够根据目标价格、市场和数量调整材料、表面、包装与配件。",
    "Discuss your product brief": "沟通产品需求",
    "All products": "全部产品",
    "30 products": "30 个产品",
    "Product systems": "产品体系",
    "for everyday use.": "服务日常使用。",
    "Explore our cup and tumbler collection. Every range can be adapted for private label, color, packaging and channel-specific requirements.":
      "探索我们的杯子与随行杯系列，每个系列均可按自有品牌、颜色、包装和渠道要求调整。",
    "Explore representative platforms across five categories. Every range can be adapted for private label, color, packaging and channel-specific requirements.":
      "浏览五大品类的代表性产品平台，每个系列均可根据自有品牌、颜色、包装和渠道要求调整。",
    "A manufacturing story": "一段制造历程",
    "that began in 1973.": "始于 1973 年。",
    "Built through decades of product development, factory investment and long-term customer relationships.":
      "数十年产品开发、工厂投入与长期客户关系共同塑造了今天。",
    "Founded in Jiangnan": "创立于江南",
    "Built around making.": "以制造为本。",
    "Shaped by trust.": "以信任塑形。",
    "Today, GINT supports distributors, retail brands and online sellers with product development, manufacturing and export-oriented service.":
      "今天，GINT 通过产品开发、制造与出口服务支持分销商、零售品牌和线上卖家。",
    "Product design and mold development": "产品设计与模具开发",
    "Multiple drinkware and cooling categories": "覆盖多个饮水与保温品类",
    "In-process and final quality control": "制程与终检质量控制",
    "Export experience across more than 100 markets": "覆盖 100 多个市场的出口经验",
    "Our foundation": "我们的基础",
    "Capacity is useful when it supports consistency.": "能够支撑稳定交付的产能才有价值。",
    "Manufacturing scale, engineering resources and quality systems work together to support repeatable products and reliable delivery planning.":
      "制造规模、工程资源与质量体系协同，保障产品可复制与交付计划可靠。",
    "Company origin": "公司起点",
    "Years of development": "发展年限",
    "Core product categories": "核心产品品类",
    Milestones: "发展里程碑",
    "Decades of steady expansion.": "数十年稳步扩展。",
    "Ways of working": "工作方式",
    "Long-term thinking, practical execution.": "长期思考，务实执行。",
    "Looking for a long-term manufacturing partner?": "正在寻找长期制造伙伴？",
    "Contact GINT": "联系 GINT",
    "Production depth.": "制造深度。",
    "Quality in the process.": "品质源于过程。",
    "Factory at a glance": "工厂概览",
    "International production": "国际生产布局",
    "Production capabilities": "生产能力",
    "Environmental systems": "环境体系",
    "Plan a factory visit or project review.": "安排验厂或项目评审。",
    "Arrange a conversation": "预约沟通",
    "Your brief.": "你的需求。",
    "Our making.": "我们的制造。",
    "Development process": "开发流程",
    "Five stages, one shared brief.": "五个阶段，共享同一份需求。",
    "CMF development": "CMF 开发",
    "Color and material carry the brand.": "色彩与材质承载品牌。",
    "Make the product feel right.": "让产品拥有恰当的手感与气质。",
    "Quality support": "质量支持",
    "Inspection built into the process.": "把检验融入制造过程。",
    "Inside production": "生产现场",
    "See the making behind the product.": "看见产品背后的制造。",
    "Discuss a custom brief": "沟通定制需求",
    "Latest updates": "最新动态",
    "Notes from the factory": "来自工厂的记录",
    "and the field.": "与一线观察。",
    "Have a product story to build?": "想打造一个新的产品故事？",
    "Contact us": "联系我们",
    "Contact information": "联系信息",
    "Direct to our team.": "直接联系我们的团队。",
    Email: "邮箱",
    Phone: "电话",
    "Mobile / WhatsApp": "手机 / WhatsApp",
    "Factory address": "工厂地址",
    "Send a message": "发送消息",
    "Start with a short brief.": "从简短需求开始。",
    Name: "姓名",
    "Work email": "工作邮箱",
    Country: "国家",
    "Product interest": "感兴趣的产品",
    "Select a category": "选择品类",
    "Project details": "项目详情",
    "Submit inquiry": "提交询盘",
    "Open in Google Maps": "在 Google 地图中打开",
    "Need this product adapted for your market?": "需要针对你的市场调整这款产品？",
    "Start an inquiry": "开始询盘",
    "Project inquiry": "项目询盘",
    "Tell us what you want to make.": "告诉我们你想开发的产品。",
    "Search products": "搜索产品",
    "Close menu": "关闭菜单",
    "Close search": "关闭搜索",
    "Close panel": "关闭面板",
    "Close article": "关闭文章",
    "Close inquiry form": "关闭询盘表单",
    "Search tumblers, coolers, carafes...": "搜索保温杯、保温箱、咖啡壶……",
    "Search cups, mugs and tumblers...": "搜索杯子、办公杯和随行杯……",
    "SEARCH THE GINT PRODUCT LIBRARY": "搜索 GINT 产品库",
    "Manufacturing partner": "制造合作伙伴",
    Model: "型号",
    Capacity: "容量",
    Material: "材质",
    "Logo · color · packaging": "标识 · 颜色 · 包装",
    Options: "可选配置",
    "Use case": "使用场景",
    "Order type": "订单类型",
    "Wholesale / ODM / OEM": "批发 / ODM / OEM",
    "Request a quote": "获取报价",
    "Ask a question": "咨询问题",
    "Related products": "相关产品",
    "More from": "查看更多",
    "View category": "查看品类",
    "Skip to content": "跳至主要内容",
    "Drinkware & cooling solutions": "饮水与保温解决方案",
    "5 Categories": "5 大品类",
    About: "关于",
    "Read story": "阅读全文",
    "Pinghu · Zhejiang · China": "中国 · 浙江 · 平湖",
    "GINT. Rebuilt concept site.": "GINT · 网站重构演示版",
    "The GINT story begins in a small Jiangnan workshop founded by Mr. Qiu.":
      "GINT 的故事始于邱先生创立的一间江南小工坊。",
    "Early manufacturing experience is built around plastic and household products.":
      "早期制造经验围绕塑料与日用产品建立。",
    "The business reorganizes as Pinghu Huaxing Container Co., Ltd.":
      "企业重组为平湖华兴容器有限公司。",
    "Pinghu Mega Vacuum Flask Industries is registered and a Hangzhou office opens.":
      "注册平湖美嘉保温容器工业有限公司，并设立杭州办公室。",
    "Car refrigerator development begins, expanding the product platform.":
      "启动车载冰箱研发，进一步拓展产品平台。",
    "A dedicated vacuum flask manufacturing company is established.":
      "成立专业保温容器制造公司。",
    "ERP systems are introduced to support a larger manufacturing operation.":
      "引入 ERP 系统，支持更大规模的制造运营。",
    "A new large-scale factory enters operation.": "新的大型工厂投入使用。",
    "GINT expands into the domestic Chinese market.": "GINT 进入中国国内市场。",
    "Additional auto-parts and glassware capabilities are established.":
      "进一步建立汽车零部件与玻璃制品能力。",
    "The company becomes Zhejiang GINT Vacuum Flask Technology Co., Ltd.":
      "公司更名为浙江嘉特保温科技股份有限公司。",
    "The first China Centennial Thermos Exhibition Hall and factory store open.":
      "中国百年保温容器展览馆与工厂店首次开放。",
    "Clear project communication": "清晰的项目沟通",
    "Measurement at each production stage": "每个生产阶段均可测量",
    "Continuous investment in equipment and processes": "持续投入设备与工艺",
    "Attention to material use and environmental impact": "关注材料使用与环境影响",
    "Tell us about your category, market and product goals. We will help identify the right starting point.":
      "告诉我们你的品类、市场和产品目标，我们将协助确定合适的起点。",
    "A broad manufacturing base supported by automated lines, specialist workshops, material controls and dedicated inspection teams.":
      "由自动化产线、专业车间、材料管控与专职检验团队构成的完整制造基础。",
    "A manufacturing footprint built over decades.": "历经数十年建立的制造规模。",
    "Built area": "建筑面积",
    Employees: "员工",
    "Automated lines": "自动化产线",
    "Quality-control staff": "品控人员",
    "International footprint": "国际布局",
    "A wider base for global supply.": "更广泛的全球供应基础。",
    "For customers, a wider manufacturing footprint can support supply continuity, regional planning and category expansion.":
      "更广泛的制造布局可帮助客户提升供应连续性，支持区域规划与品类扩展。",
    "Discuss manufacturing requirements": "沟通制造需求",
    "Equipment, process and people.": "设备、工艺与团队。",
    "Dedicated resources support product development, pilot production, mass manufacturing and shipment inspection.":
      "专职资源支持产品开发、试产、量产与出货检验。",
    "Tooling & molds": "模具与工装",
    "In-house engineering supports concept development, structural review and mold preparation.":
      "自有工程团队支持概念开发、结构评审与模具准备。",
    "Automated production": "自动化生产",
    "Multiple automated lines improve consistency and support larger production volumes.":
      "多条自动化产线提升一致性并支持更大产量。",
    "Material control": "材料管控",
    "Input materials are coordinated with established suppliers and reviewed against specifications.":
      "原材料与成熟供应商协同，并依据规格进行审核。",
    "Final inspection": "最终检验",
    "Quality teams check products across process stages and before shipment release.":
      "质量团队在各生产阶段及出货前进行检验。",
    "Investing in the factory behind the product.": "持续投入产品背后的工厂体系。",
    "Environmental upgrades are part of GINT's long-term manufacturing plan, including renewable energy, waste-gas treatment and water recycling.":
      "环境升级是 GINT 长期制造规划的一部分，包括可再生能源、废气处理与水资源循环。",
    Solar: "太阳能",
    "On-site power generation": "园区发电",
    Water: "水资源",
    "50 t/day treatment capacity": "日处理能力 50 吨",
    Air: "空气",
    "Activated carbon and water filtration": "活性炭与水喷淋过滤",
    Process: "工艺",
    "Water-based coating conversion": "水性涂装转换",
    "Speak with our team about product categories, manufacturing requirements and the most suitable production site.":
      "与我们的团队沟通产品品类、制造要求与合适的生产基地。",
    "Product development, CMF, tooling, packaging and production support for private-label and brand-owned drinkware and cooling programs.":
      "为自有品牌与品牌客户的饮水、保温项目提供产品开发、CMF、模具、包装与生产支持。",
    "A clear path from concept to production.": "从概念到量产的清晰路径。",
    "Private label and existing-platform modification": "自有品牌及现有平台改款",
    "Structural design and mold development": "结构设计与模具开发",
    "Color, finish, logo and packaging development": "颜色、表面、标识与包装开发",
    "Sampling, testing and production validation": "打样、测试与量产验证",
    "Each stage turns assumptions into decisions that can be checked, sampled and manufactured.":
      "每个阶段都将设想转化为可检查、可打样、可制造的决定。",
    "Brief & selection": "需求与选型",
    "Define market, user, target price, capacity, packaging and customization needs.":
      "明确市场、用户、目标价格、容量、包装及定制需求。",
    "Design & CMF": "设计与 CMF",
    "Develop product structure, color, finish and branding direction.":
      "推进产品结构、颜色、表面与品牌方向。",
    "Tooling & sample": "模具与打样",
    "Prepare tooling, components and samples for physical review.":
      "准备模具、部件与样品供实物评审。",
    Validation: "验证",
    "Review fit, finish, performance and packaging before production release.":
      "量产前评审装配、表面、性能与包装。",
    "Production & QC": "生产与品控",
    "Run production with in-process checks and final pre-shipment inspection.":
      "执行生产、制程检查与出货前终检。",
    "CMF direction is developed alongside product structure and target-cost requirements.":
      "CMF 方向与产品结构及目标成本要求同步开发。",
    "Color · Material · Finish": "颜色 · 材质 · 表面",
    "304 stainless": "304 不锈钢",
    "316 stainless": "316 不锈钢",
    Titanium: "钛",
    Tritan: "Tritan",
    "Borosilicate glass": "高硼硅玻璃",
    "Product quality is managed through defined checkpoints, production patrols, internal review and final inspection before shipment.":
      "通过既定检查点、产线巡检、内部评审与出货前终检管理产品质量。",
    "Incoming materials": "来料",
    "Review material specifications and key incoming components.":
      "审核材料规格与关键来料部件。",
    "In-process checks": "制程检查",
    "Monitor production checks and patrol inspections along the line.":
      "监控产线制程检查与巡检。",
    "Performance review": "性能评审",
    "Validate functional requirements according to the approved sample and project brief.":
      "依据确认样与项目需求验证功能。",
    "Review appearance, function, packaging and shipment readiness.":
      "检查外观、功能、包装与出货状态。",
    "Use the product and factory media to understand construction, finishes and the level of detail available for a custom program.":
      "通过产品与工厂素材了解结构、表面与定制项目可达到的细节水平。",
    OEM: "OEM",
    "ODM capability": "ODM 能力",
    "Company updates, customer visits, manufacturing milestones and lessons from the wider housewares industry.":
      "公司动态、客户拜访、制造里程碑以及家居用品行业观察。",
    "Follow factory development, international collaboration and product-category learning.":
      "关注工厂发展、国际合作与品类学习。",
    "Talk to our team about a new drinkware, cooling or food-storage program.":
      "与我们的团队沟通新的饮水、保温或食物储存项目。",
    "Let’s talk about": "聊一聊",
    "what you need to make.": "你想制造的产品。",
    "Share your category, target market, quantity and customization requirements. Our team will respond with a practical next step.":
      "请告诉我们品类、目标市场、数量与定制要求，团队将回复可执行的下一步。",
    "Pinghu, Zhejiang": "浙江平湖",
    "A clean, portable tea and coffee mug for commuters, office gifting and retail drinkware ranges.":
      "面向通勤、办公礼赠与零售饮水产品的轻便茶咖杯。",
    Office: "办公",
    Vacuum: "真空",
    "Office / Vacuum": "办公 / 真空",
    "Program dependent": "根据项目而定",
    "We can discuss materials, colors, logo application, packaging, accessories and target quantity.":
      "我们可以讨论材料、颜色、标识工艺、包装、配件与目标数量。",
  };

  const ko = {
    Home: "홈",
    Products: "제품",
    "About Us": "회사 소개",
    "Our Factory": "공장",
    Customization: "맞춤 개발",
    News: "뉴스",
    Contact: "문의",
    "Contact Us": "문의하기",
    "Send inquiry": "문의 보내기",
    "Product portfolio": "제품 포트폴리오",
    "Made for daily use, built for global programs.": "일상 사용을 위해 설계하고 글로벌 프로젝트를 위해 만듭니다.",
    "Explore drinkware, cooling and food-storage platforms across five core categories.":
      "5개 핵심 카테고리의 드링크웨어, 보냉 및 식품 보관 제품 플랫폼을 살펴보세요.",
    "View all products": "전체 제품 보기",
    "sample products": "개 샘플 제품",
    Company: "회사",
    "About us": "회사 소개",
    "Our factory": "공장",
    "ODM & OEM": "ODM & OEM",
    "Get in touch": "문의처",
    "A manufacturing partner for insulated drinkware, coolers and everyday lifestyle products. Built around in-house design, tooling, quality control and global supply experience.":
      "보온 드링크웨어, 쿨러, 생활용품을 위한 제조 파트너입니다. 자체 디자인, 금형, 품질관리와 글로벌 공급 경험을 갖추고 있습니다.",
    "Privacy · Terms · Sitemap": "개인정보 · 이용약관 · 사이트맵",
    "Global manufacturing · Since 1973": "글로벌 제조 · 1973년부터",
    "Made with precision.": "정밀하게 만듭니다.",
    "Built for everyday.": "매일을 위해 만듭니다.",
    "A manufacturing partner for insulated drinkware, coolers and lifestyle products, with ODM/OEM development, in-house tooling and global supply experience.":
      "보온 드링크웨어, 쿨러, 라이프스타일 제품을 위한 제조 파트너로 ODM/OEM 개발, 자체 금형과 글로벌 공급 경험을 제공합니다.",
    "Explore products": "제품 보기",
    "Start a custom project": "맞춤 프로젝트 시작",
    "Engineering · Quality · Partnership": "엔지니어링 · 품질 · 파트너십",
    "Five decades of": "50여 년 동안",
    "making better objects.": "더 나은 제품을 만들어 왔습니다.",
    "From a small Jiangnan workshop to an international manufacturing group, GINT combines product design, tooling, quality control and scalable production.":
      "작은 장난 공방에서 글로벌 제조 그룹으로 성장한 GINT는 제품 디자인, 금형, 품질관리와 확장 가능한 생산을 결합합니다.",
    "Our story": "브랜드 스토리",
    "Inside the factory": "공장 살펴보기",
    "Manufacturing footprint": "제조 규모",
    "Professional employees": "전문 인력",
    "Drinkware and cooling": "드링크웨어 및 보냉 제품",
    "Export markets": "수출 시장",
    "Years of making": "제조 경력",
    "Who we are": "회사 소개",
    "Manufacturing depth,": "깊이 있는 제조 역량,",
    "without losing sight": "세부 사항을 놓치지 않고",
    "of the details.": "완성합니다.",
    "Zhejiang GINT Vacuum Flask Technology Co., Ltd. develops and manufactures insulated drinkware, coolers and food-storage products for distributors, retailers and consumer brands worldwide.":
      "Zhejiang GINT Vacuum Flask Technology Co., Ltd.는 전 세계 유통사, 리테일러와 소비자 브랜드를 위해 보온 드링크웨어, 쿨러, 식품 보관 제품을 개발하고 제조합니다.",
    "ODM and OEM development support": "ODM 및 OEM 개발 지원",
    "In-house design and mold engineering": "자체 디자인 및 금형 엔지니어링",
    "Dedicated quality-control team": "전담 품질관리 팀",
    "Scalable production with supplier-controlled materials": "검증된 소재 기반의 확장 가능한 생산",
    "More about GINT": "GINT 더 알아보기",
    Capabilities: "제조 역량",
    "Your reliable cooling and drinkware manufacturing partner.": "믿을 수 있는 보냉 및 드링크웨어 제조 파트너.",
    "Strong factory infrastructure, engineering resources and category experience support products from early concept through repeat production.":
      "탄탄한 공장 인프라, 엔지니어링 자원과 카테고리 경험이 초기 콘셉트부터 반복 생산까지 지원합니다.",
    "Square meters built": "건축 면적",
    "Automated production lines": "자동화 생산 라인",
    "Exporting countries": "수출 국가",
    "Development history": "성장 과정",
    "A long view of manufacturing.": "긴 시각으로 바라보는 제조.",
    "Platforms ready for your market.": "시장에 바로 적용할 수 있는 제품 플랫폼.",
    "Cup platforms ready for your market.": "시장에 맞춘 컵 제품 플랫폼.",
    "Four colours. One everyday silhouette.": "네 가지 컬러, 하나의 데일리 실루엣.",
    Coolers: "쿨러",
    Drinkware: "드링크웨어",
    "Cups & Tumblers": "컵 & 텀블러",
    "500ml Four-Colour Collection": "500ml 4컬러 컬렉션",
    "A manufacturing partner for insulated cups, tumblers and titanium drinkware, with ODM/OEM development, in-house tooling and global supply experience.":
      "보온 컵, 텀블러, 티타늄 드링크웨어를 위한 제조 파트너로 ODM/OEM 개발, 자체 금형, 글로벌 공급 경험을 제공합니다.",
    "6 Series": "6개 시리즈",
    "8 Series": "8개 시리즈",
    "10 Products": "10개 제품",
    "12 Products": "12개 제품",
    "Cup and tumbler collection": "컵 & 텀블러 컬렉션",
    "GINT began as a small workshop in a Jiangnan town and grew into an integrated manufacturer of insulated cups, tumblers and titanium drinkware. The business has developed through category expansion, factory investment and continuous learning from customers and international markets.":
      "GINT는 중국 장난 지역의 작은 공방에서 시작해 보온 컵, 텀블러, 티타늄 드링크웨어를 아우르는 통합 제조 기업으로 성장했습니다. 제품 카테고리 확장, 공장 투자, 고객과 글로벌 시장에 대한 지속적인 학습을 통해 발전해 왔습니다.",
    "Six cup and tumbler series for premium and everyday programs": "프리미엄 및 일상용 컵·텀블러 6개 시리즈",
    "Eight cup and tumbler series from the current product library, including pure titanium and stainless steel.":
      "순수 티타늄과 스테인리스 제품을 포함한 현재 제품 라이브러리의 컵·텀블러 8개 시리즈입니다.",
    "Ten cup and tumbler products from the current product library, including pure titanium and stainless steel.":
      "순수 티타늄과 스테인리스 제품을 포함한 현재 제품 라이브러리의 컵·텀블러 10개 제품입니다.",
    "Twelve cup and tumbler products from the current product library, including pure titanium and stainless steel.":
      "순수 티타늄과 스테인리스 제품을 포함한 현재 제품 라이브러리의 컵·텀블러 12개 제품입니다.",
    "Cup and tumbler series": "컵 & 텀블러 시리즈",
    "From early manufacturing experience to vacuum drinkware and specialist cup development, each phase added capabilities that still support the business today.":
      "초기 제조 경험에서 진공 드링크웨어와 전문 컵 개발로 이어지며, 각 단계에서 쌓은 역량이 오늘날 사업을 뒷받침하고 있습니다.",
    "Your reliable cup and tumbler manufacturing partner.": "믿을 수 있는 컵·텀블러 제조 파트너.",
    "Automated lines and dedicated workshops support scalable cup and tumbler production.":
      "자동화 라인과 전용 작업장이 컵과 텀블러의 대규모 생산을 지원합니다.",
    "GINT's facilities cover cup and tumbler manufacturing and supporting operations, with space and equipment designed for both established programs and new product introductions.":
      "GINT 공장은 컵·텀블러 제조와 관련 공정을 갖추고 있으며, 기존 프로그램과 신제품 도입을 모두 지원할 수 있는 공간과 설비를 운영합니다.",
    "GINT's Thailand operation supports drinkware production in Southeast Asia, complementing the group's established manufacturing resources in Zhejiang, China.":
      "GINT 태국 공장은 동남아시아 드링크웨어 생산을 지원하며 중국 저장성의 기존 제조 자원과 상호 보완합니다.",
    "Product development, CMF, tooling, packaging and production support for private-label and brand-owned cup and tumbler programs.":
      "PB 및 브랜드 고객을 위한 컵과 텀블러의 제품 개발, CMF, 금형, 포장 및 생산을 지원합니다.",
    "Talk to our team about a new cup or tumbler program.": "새로운 컵 또는 텀블러 프로젝트를 팀과 상담하세요.",
    "A manufacturing partner for premium cups, titanium tumblers and everyday drinkware. Built around in-house design, tooling, quality control and global supply experience.":
      "프리미엄 컵, 티타늄 텀블러, 일상 드링크웨어를 위한 제조 파트너입니다. 자체 디자인, 금형, 품질 관리, 글로벌 공급 경험을 갖추고 있습니다.",
    "Six cup and tumbler series from the current product library, including pure titanium and stainless steel.":
      "순수 티타늄과 스테인리스 제품을 포함한 현재 제품 라이브러리의 컵·텀블러 6개 시리즈입니다.",
    "Product details": "제품 상세",
    "Material, form and daily use.": "소재, 형태, 일상 사용.",
    "Selected images from the current GINT product library.":
      "현재 GINT 제품 라이브러리에서 선별한 이미지입니다.",
    "Insulated cups, travel tumblers and office mugs for wholesale and ODM/OEM programs.":
      "도매 및 ODM/OEM 프로그램을 위한 보온 컵, 텀블러, 사무용 머그입니다.",
    "Explore insulated cups, travel tumblers and office mugs for wholesale and ODM/OEM programs.":
      "도매 및 ODM/OEM 프로그램을 위한 보온 컵, 텀블러, 사무용 머그를 살펴보세요.",
    "Coffee Carafe": "커피 카라페",
    "Food Storage": "식품 보관",
    "Glass Lined Flask": "유리 진공 보온병",
    "Service support": "서비스 지원",
    "Built to support brands and distributors.": "브랜드와 유통사를 위해 설계된 지원.",
    "From product selection to packaging and market launch, GINT supports a practical range of wholesale, private-label and channel-specific requirements.":
      "제품 선정부터 패키징, 시장 출시까지 도매, PB 및 채널별 요구에 실질적으로 대응합니다.",
    "R&D team for customization": "맞춤 개발 R&D 팀",
    "Product quality control": "제품 품질관리",
    "Market protection": "시장 보호",
    "Inspection of goods": "검품 서비스",
    "Product selection suggestions": "제품 선정 제안",
    "Product photography and video": "제품 사진 및 영상 촬영",
    "Use-scenario product matching": "사용 장면별 제품 매칭",
    "Marketing assistance": "마케팅 지원",
    Distributors: "유통사",
    "Reliable category supply, packaging support and practical product planning for regional distribution.":
      "지역 유통을 위한 안정적인 카테고리 공급, 패키징과 실용적인 제품 기획을 제공합니다.",
    "B2C sellers": "B2C 판매자",
    "Support for marketplace and direct-to-consumer product programs across multiple channels.":
      "여러 채널의 마켓플레이스와 D2C 제품 프로젝트를 지원합니다.",
    "Sustainable development": "지속가능한 발전",
    "Better production is a long-term project.": "더 나은 생산은 장기 프로젝트입니다.",
    "GINT has continued to invest in solar power, waste-gas treatment, water-based coating processes and water recycling as part of its manufacturing development.":
      "GINT는 태양광, 배기가스 처리, 수성 도장과 용수 재활용에 지속적으로 투자하고 있습니다.",
    "Solar panel area": "태양광 패널 면적",
    "Average daily generation": "일평균 발전량",
    "Industrial water treatment": "산업용수 처리",
    "Solar system installation": "태양광 시스템 도입",
    "Our advantages": "핵심 경쟁력",
    "From idea to repeatable production.": "아이디어에서 반복 가능한 생산까지.",
    "Quality, innovation and service are supported by dedicated teams, process discipline and a mature manufacturing base.":
      "전담 팀, 공정 규율과 성숙한 제조 기반이 품질, 혁신과 서비스를 뒷받침합니다.",
    "Strong ODM & OEM ability": "강력한 ODM & OEM 역량",
    "Design, engineering and mold resources support product customization and confidential development.":
      "디자인, 엔지니어링, 금형 자원으로 제품 맞춤 개발과 비밀 유지 프로젝트를 지원합니다.",
    "Quality assurance": "품질 보증",
    "Dedicated QC teams support in-process inspection, patrol checks and final shipment review.":
      "전담 QC 팀이 공정 검사, 순회 점검과 출하 전 최종 검수를 수행합니다.",
    "Responsive service": "빠른 대응 서비스",
    "Sales and project teams coordinate details from pricing and sampling through logistics.":
      "영업 및 프로젝트 팀이 가격, 샘플부터 물류까지 세부 사항을 조율합니다.",
    "Large production capacity": "대규모 생산 능력",
    "Automated lines and dedicated workshops support scalable drinkware and cooler production.":
      "자동화 라인과 전용 작업장이 드링크웨어와 쿨러의 확장 생산을 지원합니다.",
    "Latest news": "최신 뉴스",
    "Inside GINT.": "GINT 소식.",
    "All news": "전체 뉴스",
    "Let’s make the next product together.": "다음 제품을 함께 만들어 보세요.",
    "Share your category, target market, quantity and customization requirements. Our team will help shape a practical production plan.":
      "카테고리, 목표 시장, 수량과 맞춤 요구를 알려주시면 실행 가능한 생산 계획을 함께 설계합니다.",
    "Contact our team": "팀에 문의하기",
    "Product development": "제품 개발",
    "One library, many market positions.": "하나의 제품 라이브러리, 다양한 시장 포지션.",
    "Use these platforms as a starting point for product selection. Our team can support material, finish, packaging and accessory changes based on target price, market and volume.":
      "이 제품 플랫폼을 선정의 출발점으로 활용하세요. 목표 가격, 시장, 수량에 맞춰 소재, 마감, 포장과 액세서리 변경을 지원합니다.",
    "Discuss your product brief": "제품 브리프 상담",
    "All products": "전체 제품",
    "30 products": "30개 제품",
    "Product systems": "제품 시스템",
    "for everyday use.": "일상 사용을 위해.",
    "Explore our cup and tumbler collection. Every range can be adapted for private label, color, packaging and channel-specific requirements.":
      "컵과 텀블러 컬렉션을 살펴보세요. 각 시리즈는 PB, 색상, 포장 및 채널 요구 사항에 맞게 조정할 수 있습니다.",
    "Explore representative platforms across five categories. Every range can be adapted for private label, color, packaging and channel-specific requirements.":
      "5개 카테고리의 대표 플랫폼을 살펴보세요. 모든 제품군은 PB, 컬러, 패키징과 채널별 요구에 맞게 조정할 수 있습니다.",
    "A manufacturing story": "제조의 이야기",
    "that began in 1973.": "1973년에 시작되었습니다.",
    "Built through decades of product development, factory investment and long-term customer relationships.":
      "수십 년의 제품 개발, 공장 투자와 장기 고객 관계가 오늘의 GINT를 만들었습니다.",
    "Founded in Jiangnan": "장난에서 시작",
    "Built around making.": "만들기 중심의 회사.",
    "Shaped by trust.": "신뢰로 성장했습니다.",
    "Today, GINT supports distributors, retail brands and online sellers with product development, manufacturing and export-oriented service.":
      "GINT는 제품 개발, 제조와 수출 서비스로 유통사, 리테일 브랜드와 온라인 판매자를 지원합니다.",
    "Product design and mold development": "제품 디자인 및 금형 개발",
    "Multiple drinkware and cooling categories": "다양한 드링크웨어 및 쿨링 카테고리",
    "In-process and final quality control": "공정 및 최종 품질관리",
    "Export experience across more than 100 markets": "100개 이상 시장의 수출 경험",
    "Our foundation": "우리의 기반",
    "Capacity is useful when it supports consistency.": "일관성을 뒷받침할 때 생산 능력은 의미가 있습니다.",
    "Manufacturing scale, engineering resources and quality systems work together to support repeatable products and reliable delivery planning.":
      "제조 규모, 엔지니어링과 품질 시스템이 반복 가능한 제품과 안정적인 납기 계획을 지원합니다.",
    "Company origin": "회사 시작",
    "Years of development": "개발 연혁",
    "Core product categories": "핵심 제품 카테고리",
    Milestones: "주요 연혁",
    "Decades of steady expansion.": "수십 년의 꾸준한 성장.",
    "Ways of working": "일하는 방식",
    "Long-term thinking, practical execution.": "장기적 사고, 실용적 실행.",
    "Looking for a long-term manufacturing partner?": "장기 제조 파트너를 찾고 계신가요?",
    "Contact GINT": "GINT에 문의",
    "Production depth.": "깊이 있는 생산.",
    "Quality in the process.": "공정에서 완성되는 품질.",
    "Factory at a glance": "공장 개요",
    "International production": "해외 생산",
    "Production capabilities": "생산 역량",
    "Environmental systems": "환경 시스템",
    "Plan a factory visit or project review.": "공장 방문 또는 프로젝트 리뷰를 계획하세요.",
    "Arrange a conversation": "상담 예약",
    "Your brief.": "고객의 브리프.",
    "Our making.": "GINT의 제조.",
    "Development process": "개발 프로세스",
    "Five stages, one shared brief.": "다섯 단계, 하나의 브리프.",
    "CMF development": "CMF 개발",
    "Color and material carry the brand.": "컬러와 소재가 브랜드를 전달합니다.",
    "Make the product feel right.": "제품의 감각을 완성합니다.",
    "Quality support": "품질 지원",
    "Inspection built into the process.": "공정에 내재된 검사.",
    "Inside production": "생산 현장",
    "See the making behind the product.": "제품 뒤의 제조를 확인하세요.",
    "Discuss a custom brief": "맞춤 브리프 상담",
    "Latest updates": "최신 업데이트",
    "Notes from the factory": "공장과 현장의 기록.",
    "and the field.": "",
    "Have a product story to build?": "새로운 제품 이야기를 만들고 싶으신가요?",
    "Contact us": "문의하기",
    "Contact information": "연락처",
    "Direct to our team.": "담당 팀에 직접 문의하세요.",
    Email: "이메일",
    Phone: "전화",
    "Mobile / WhatsApp": "휴대폰 / WhatsApp",
    "Factory address": "공장 주소",
    "Send a message": "메시지 보내기",
    "Start with a short brief.": "간단한 요구사항부터 시작하세요.",
    Name: "이름",
    "Work email": "업무 이메일",
    Country: "국가",
    "Product interest": "관심 제품",
    "Select a category": "카테고리 선택",
    "Project details": "프로젝트 내용",
    "Submit inquiry": "문의 제출",
    "Open in Google Maps": "Google 지도에서 열기",
    "Need this product adapted for your market?": "시장에 맞게 제품을 조정해야 하나요?",
    "Start an inquiry": "문의 시작",
    "Project inquiry": "프로젝트 문의",
    "Tell us what you want to make.": "만들고 싶은 제품을 알려주세요.",
    "Search products": "제품 검색",
    "Close menu": "메뉴 닫기",
    "Close search": "검색 닫기",
    "Close panel": "패널 닫기",
    "Close article": "기사 닫기",
    "Close inquiry form": "문의 양식 닫기",
    "Search tumblers, coolers, carafes...": "텀블러, 쿨러, 카라페 검색...",
    "Search cups, mugs and tumblers...": "컵, 머그, 텀블러 검색...",
    "SEARCH THE GINT PRODUCT LIBRARY": "GINT 제품 라이브러리 검색",
    "Manufacturing partner": "제조 파트너",
    Model: "모델",
    Capacity: "용량",
    Material: "소재",
    "Logo · color · packaging": "로고 · 컬러 · 포장",
    Options: "옵션",
    "Use case": "사용 장면",
    "Order type": "주문 유형",
    "Wholesale / ODM / OEM": "도매 / ODM / OEM",
    "Request a quote": "견적 요청",
    "Ask a question": "질문하기",
    "Related products": "관련 제품",
    "More from": "더 보기",
    "View category": "카테고리 보기",
    "Skip to content": "본문으로 이동",
    "Drinkware & cooling solutions": "드링크웨어 & 쿨링 솔루션",
    "5 Categories": "5개 카테고리",
    About: "회사 소개",
    "Read story": "기사 읽기",
    "Pinghu · Zhejiang · China": "중국 · 저장성 · 핑후",
    "GINT. Rebuilt concept site.": "GINT · 웹사이트 리빌드 데모",
    "The GINT story begins in a small Jiangnan workshop founded by Mr. Qiu.":
      "GINT의 이야기는 추(邱) 회장이 세운 작은 장난 공방에서 시작되었습니다.",
    "Early manufacturing experience is built around plastic and household products.":
      "초기 제조 경험은 플라스틱과 생활용품을 중심으로 쌓았습니다.",
    "The business reorganizes as Pinghu Huaxing Container Co., Ltd.":
      "회사를 Pinghu Huaxing Container Co., Ltd.로 재편했습니다.",
    "Pinghu Mega Vacuum Flask Industries is registered and a Hangzhou office opens.":
      "Pinghu Mega Vacuum Flask Industries를 등록하고 항저우 사무소를 열었습니다.",
    "Car refrigerator development begins, expanding the product platform.":
      "차량용 냉장고 개발을 시작하며 제품 플랫폼을 확장했습니다.",
    "A dedicated vacuum flask manufacturing company is established.":
      "전문 진공 보온병 제조 법인을 설립했습니다.",
    "ERP systems are introduced to support a larger manufacturing operation.":
      "대규모 제조 운영을 지원하기 위해 ERP 시스템을 도입했습니다.",
    "A new large-scale factory enters operation.": "새로운 대형 공장을 가동했습니다.",
    "GINT expands into the domestic Chinese market.": "GINT가 중국 내수 시장에 진출했습니다.",
    "Additional auto-parts and glassware capabilities are established.":
      "자동차 부품과 유리 제품 역량을 추가로 구축했습니다.",
    "The company becomes Zhejiang GINT Vacuum Flask Technology Co., Ltd.":
      "회사명을 Zhejiang GINT Vacuum Flask Technology Co., Ltd.로 변경했습니다.",
    "The first China Centennial Thermos Exhibition Hall and factory store open.":
      "중국 진공 보온병 100년 전시관과 공장 매장을 처음 개관했습니다.",
    "Clear project communication": "명확한 프로젝트 커뮤니케이션",
    "Measurement at each production stage": "각 생산 단계의 측정과 관리",
    "Continuous investment in equipment and processes": "설비와 공정에 대한 지속적 투자",
    "Attention to material use and environmental impact": "소재 사용과 환경 영향에 대한 관심",
    "Tell us about your category, market and product goals. We will help identify the right starting point.":
      "카테고리, 시장과 제품 목표를 알려주시면 적합한 시작점을 함께 찾겠습니다.",
    "A broad manufacturing base supported by automated lines, specialist workshops, material controls and dedicated inspection teams.":
      "자동화 라인, 전문 작업장, 소재 관리와 전담 검사팀을 갖춘 폭넓은 제조 기반입니다.",
    "A manufacturing footprint built over decades.": "수십 년에 걸쳐 구축한 제조 기반.",
    "Built area": "건축 면적",
    Employees: "직원",
    "Automated lines": "자동화 라인",
    "Quality-control staff": "품질관리 인력",
    "International footprint": "글로벌 생산 거점",
    "A wider base for global supply.": "글로벌 공급을 위한 더 넓은 기반.",
    "For customers, a wider manufacturing footprint can support supply continuity, regional planning and category expansion.":
      "더 넓은 제조 거점은 고객의 공급 연속성, 지역 계획과 카테고리 확장을 지원할 수 있습니다.",
    "Discuss manufacturing requirements": "제조 요구사항 상담",
    "Equipment, process and people.": "설비, 공정과 사람.",
    "Dedicated resources support product development, pilot production, mass manufacturing and shipment inspection.":
      "전담 자원이 제품 개발, 시생산, 양산과 출하 검사를 지원합니다.",
    "Tooling & molds": "금형과 툴링",
    "In-house engineering supports concept development, structural review and mold preparation.":
      "자체 엔지니어링이 콘셉트 개발, 구조 검토와 금형 준비를 지원합니다.",
    "Automated production": "자동화 생산",
    "Multiple automated lines improve consistency and support larger production volumes.":
      "다수의 자동화 라인이 일관성을 높이고 더 큰 생산량을 지원합니다.",
    "Material control": "소재 관리",
    "Input materials are coordinated with established suppliers and reviewed against specifications.":
      "원자재를 검증된 공급사와 조율하고 사양에 따라 검토합니다.",
    "Final inspection": "최종 검사",
    "Quality teams check products across process stages and before shipment release.":
      "품질팀이 공정 단계와 출하 전 제품을 검사합니다.",
    "Investing in the factory behind the product.": "제품 뒤의 공장에 투자합니다.",
    "Environmental upgrades are part of GINT's long-term manufacturing plan, including renewable energy, waste-gas treatment and water recycling.":
      "환경 개선은 재생에너지, 배기가스 처리와 용수 재활용을 포함한 GINT의 장기 제조 계획입니다.",
    Solar: "태양광",
    "On-site power generation": "사내 발전",
    Water: "용수",
    "50 t/day treatment capacity": "일일 50톤 처리 능력",
    Air: "공기",
    "Activated carbon and water filtration": "활성탄 및 수세정 필터",
    Process: "공정",
    "Water-based coating conversion": "수성 도장 전환",
    "Speak with our team about product categories, manufacturing requirements and the most suitable production site.":
      "제품 카테고리, 제조 요구와 적합한 생산 거점을 팀과 상담하세요.",
    "Product development, CMF, tooling, packaging and production support for private-label and brand-owned drinkware and cooling programs.":
      "PB와 브랜드 소유 드링크웨어 및 쿨링 프로젝트를 위한 제품 개발, CMF, 금형, 포장과 생산을 지원합니다.",
    "A clear path from concept to production.": "콘셉트에서 양산까지 명확한 경로.",
    "Private label and existing-platform modification": "PB 및 기존 플랫폼 변경",
    "Structural design and mold development": "구조 설계와 금형 개발",
    "Color, finish, logo and packaging development": "컬러, 마감, 로고와 포장 개발",
    "Sampling, testing and production validation": "샘플, 테스트와 양산 검증",
    "Each stage turns assumptions into decisions that can be checked, sampled and manufactured.":
      "각 단계는 가정을 확인, 샘플링, 제조 가능한 결정으로 바꿉니다.",
    "Brief & selection": "브리프와 선정",
    "Define market, user, target price, capacity, packaging and customization needs.":
      "시장, 사용자, 목표 가격, 용량, 포장과 맞춤 요구를 정의합니다.",
    "Design & CMF": "디자인 & CMF",
    "Develop product structure, color, finish and branding direction.":
      "제품 구조, 컬러, 마감과 브랜딩 방향을 개발합니다.",
    "Tooling & sample": "금형과 샘플",
    "Prepare tooling, components and samples for physical review.":
      "실물 검토를 위한 금형, 부품과 샘플을 준비합니다.",
    Validation: "검증",
    "Review fit, finish, performance and packaging before production release.":
      "양산 전 조립, 마감, 성능과 포장을 검토합니다.",
    "Production & QC": "생산 & QC",
    "Run production with in-process checks and final pre-shipment inspection.":
      "공정 검사와 출하 전 최종 검사를 포함해 생산합니다.",
    "CMF direction is developed alongside product structure and target-cost requirements.":
      "CMF 방향은 제품 구조 및 목표 원가 요구와 함께 개발됩니다.",
    "Color · Material · Finish": "컬러 · 소재 · 마감",
    "304 stainless": "304 스테인리스",
    "316 stainless": "316 스테인리스",
    Titanium: "티타늄",
    Tritan: "트리탄",
    "Borosilicate glass": "붕규산 유리",
    "Product quality is managed through defined checkpoints, production patrols, internal review and final inspection before shipment.":
      "정의된 검사점, 생산 순회, 내부 검토와 출하 전 최종 검사를 통해 품질을 관리합니다.",
    "Incoming materials": "입고 소재",
    "Review material specifications and key incoming components.":
      "소재 사양과 주요 입고 부품을 검토합니다.",
    "In-process checks": "공정 검사",
    "Monitor production checks and patrol inspections along the line.":
      "생산 라인의 공정 검사와 순회 점검을 모니터링합니다.",
    "Performance review": "성능 검토",
    "Validate functional requirements according to the approved sample and project brief.":
      "승인된 샘플과 프로젝트 브리프에 따라 기능 요구를 검증합니다.",
    "Review appearance, function, packaging and shipment readiness.":
      "외관, 기능, 포장과 출하 준비 상태를 검토합니다.",
    "Use the product and factory media to understand construction, finishes and the level of detail available for a custom program.":
      "제품과 공장 자료를 통해 구조, 마감과 맞춤 프로젝트의 디테일 수준을 확인하세요.",
    OEM: "OEM",
    "ODM capability": "ODM 역량",
    "Company updates, customer visits, manufacturing milestones and lessons from the wider housewares industry.":
      "회사 소식, 고객 방문, 제조 마일스톤과 홈웨어 업계 인사이트입니다.",
    "Follow factory development, international collaboration and product-category learning.":
      "공장 개발, 국제 협업과 제품 카테고리 학습 소식을 확인하세요.",
    "Talk to our team about a new drinkware, cooling or food-storage program.":
      "새로운 드링크웨어, 쿨링 또는 식품 보관 프로젝트를 팀과 상담하세요.",
    "Let’s talk about": "이야기해 보세요",
    "what you need to make.": "만들고 싶은 제품에 대해.",
    "Share your category, target market, quantity and customization requirements. Our team will respond with a practical next step.":
      "카테고리, 목표 시장, 수량과 맞춤 요구를 알려주시면 실행 가능한 다음 단계를 안내합니다.",
    "Pinghu, Zhejiang": "저장성 핑후",
    "A clean, portable tea and coffee mug for commuters, office gifting and retail drinkware ranges.":
      "통근, 오피스 기프트와 리테일 드링크웨어를 위한 깔끔하고 휴대성 좋은 티·커피 머그입니다.",
    Office: "오피스",
    Vacuum: "진공",
    "Office / Vacuum": "오피스 / 진공",
    "Program dependent": "프로젝트별 상이",
    "We can discuss materials, colors, logo application, packaging, accessories and target quantity.":
      "소재, 컬러, 로고 적용, 포장, 액세서리와 목표 수량을 상담할 수 있습니다.",
  };

  const dictionaries = { "zh-CN": zh, ko };
  const languageLabels = {
    en: "English ▾",
    "zh-CN": "中文 ▾",
    ko: "한국어 ▾",
  };
  const titleMap = {
    "GINT | Drinkware, Coolers & Custom Manufacturing": {
      "zh-CN": "GINT | 饮水器具、保温箱与定制制造",
      ko: "GINT | 드링크웨어, 쿨러 및 맞춤 제조",
    },
    "GINT | Cups, Tumblers & Custom Manufacturing": {
      "zh-CN": "GINT | 杯子、随行杯与定制制造",
      ko: "GINT | 컵, 텀블러 및 맞춤 제조",
    },
    "Products | GINT Manufacturing": {
      "zh-CN": "产品中心 | GINT 制造",
      ko: "제품 | GINT 제조",
    },
    "Product Detail | GINT": {
      "zh-CN": "产品详情 | GINT",
      ko: "제품 상세 | GINT",
    },
    "About GINT | Manufacturing Since 1973": {
      "zh-CN": "关于 GINT | 始于 1973 年的制造",
      ko: "GINT 소개 | 1973년부터 이어온 제조",
    },
    "Our Factory | GINT Manufacturing": {
      "zh-CN": "工厂实力 | GINT 制造",
      ko: "공장 | GINT 제조",
    },
    "Customization | GINT ODM & OEM": {
      "zh-CN": "定制服务 | GINT ODM 与 OEM",
      ko: "맞춤 개발 | GINT ODM & OEM",
    },
    "News | GINT Manufacturing": {
      "zh-CN": "新闻动态 | GINT 制造",
      ko: "뉴스 | GINT 제조",
    },
    "Contact GINT | Product & OEM Inquiries": {
      "zh-CN": "联系 GINT | 产品与 OEM 询盘",
      ko: "GINT 문의 | 제품 및 OEM 문의",
    },
  };

  if (language !== "en") {
    localStorage.setItem(STORAGE_KEY, language);
  }

  function normalized(value) {
    return value.replace(/\s+/g, " ").trim();
  }

  function translateValue(value) {
    if (language === "en") return value;
    const key = normalized(value);
    const dictionary = dictionaries[language];
    if (dictionary[key]) return dictionary[key];

    let match = key.match(/^(\d+) sample products$/);
    if (match) return language === "ko" ? `${match[1]}개 샘플 제품` : `${match[1]} 个示例产品`;
    match = key.match(/^(\d+) products$/);
    if (match) return language === "ko" ? `${match[1]}개 제품` : `${match[1]} 个产品`;
    match = key.match(/^More from (.+)\.$/);
    if (match) return language === "ko" ? `${match[1]} 더 보기` : `更多 ${match[1]} 产品`;
    return value;
  }

  function translateTextNodes() {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) {
      const node = walker.currentNode;
      const parent = node.parentElement;
      if (!parent || parent.closest("script, style, noscript, textarea, [data-no-i18n]")) continue;
      if (normalized(node.nodeValue || "")) nodes.push(node);
    }
    nodes.forEach((node) => {
      const raw = node.nodeValue || "";
      const translated = translateValue(raw);
      if (translated !== raw) node.nodeValue = translated;
    });
  }

  function translateAttributes() {
    const attributes = ["aria-label", "title", "placeholder"];
    document.querySelectorAll(attributes.map((name) => `[${name}]`).join(",")).forEach((element) => {
      attributes.forEach((name) => {
        const value = element.getAttribute(name);
        if (!value) return;
        const translated = translateValue(value);
        if (translated !== value) element.setAttribute(name, translated);
      });
    });
  }

  function decorateLinks() {
    document.querySelectorAll("a[href]").forEach((anchor) => {
      if (anchor.hasAttribute("data-language-switch")) return;
      const href = anchor.getAttribute("href");
      if (!href || href.startsWith("#") || /^(mailto:|tel:|javascript:)/i.test(href)) return;
      let url;
      try {
        url = new URL(href, location.href);
      } catch {
        return;
      }
      if (url.origin !== location.origin) return;
      if (language === "en") url.searchParams.delete("lang");
      else url.searchParams.set("lang", language);
      const relative = url.origin === location.origin
        ? `${url.pathname.split("/").pop() || "index.html"}${url.search}${url.hash}`
        : url.href;
      anchor.setAttribute("href", relative);
    });
  }

  function updateLanguageControls() {
    document.documentElement.lang = language;
    const label = document.querySelector("[data-language-label]");
    if (label) label.textContent = languageLabels[language];
    document.querySelectorAll("[data-language-switch]").forEach((link) => {
      const active = link.getAttribute("data-language-switch") === language;
      link.classList.toggle("is-active", active);
      if (active) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  }

  function updateTitle() {
    const originalTitle = document.documentElement.dataset.originalTitle || document.title;
    document.documentElement.dataset.originalTitle = originalTitle;
    const titleTranslation = titleMap[originalTitle]?.[language];
    if (titleTranslation) document.title = titleTranslation;
  }

  function apply() {
    updateLanguageControls();
    translateTextNodes();
    translateAttributes();
    decorateLinks();
    updateTitle();
  }

  document.addEventListener("click", (event) => {
    const link = event.target.closest("[data-language-switch]");
    if (!link) return;
    event.preventDefault();
    const nextLanguage = link.getAttribute("data-language-switch");
    if (!SUPPORTED.includes(nextLanguage)) return;
    localStorage.setItem(STORAGE_KEY, nextLanguage);
    const url = new URL(location.href);
    if (nextLanguage === "en") url.searchParams.delete("lang");
    else url.searchParams.set("lang", nextLanguage);
    location.href = url.href;
  });

  document.addEventListener("DOMContentLoaded", () => {
    apply();
    const observer = new MutationObserver(() => window.requestAnimationFrame(apply));
    observer.observe(document.body, { childList: true, subtree: true, characterData: true });
  });

  window.GINT_I18N = {
    language,
    apply,
    translate: translateValue,
  };
})();

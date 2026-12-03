(() => {
  const data = window.GINT_DATA;
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
  const productMap = new Map(data.products.map((product) => [product.id, product]));
  const categoryMap = new Map(data.categories.map((category) => [category.id, category]));
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const currentFile = location.pathname.split("/").pop() || "index.html";
  const imagePath = (name, small = false) =>
    `assets/images/web/${name}${small ? "" : ""}.webp`;

  const icons = {
    arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M14 6l6 6-6 6"/></svg>',
    close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>',
    search: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/></svg>',
    menu: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7h18M3 17h18"/></svg>',
    mail: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14"/><path d="m4 7 8 6 8-6"/></svg>',
    phone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h3l1.2 5-2.1 1.5a14 14 0 0 0 5.4 5.4l1.5-2.1 5 1.2v3c0 1.7-1.3 3-3 3C10 20 4 14 4 6c0-1.7 1.3-3 3-3Z"/></svg>',
    left: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H5M10 6l-6 6 6 6"/></svg>',
  };

  const isActive = (file) => (file === currentFile ? ' aria-current="page"' : "");

  function headerMarkup() {
    return `
      <div class="topbar">
        <div class="container topbar-inner">
          <div class="top-contact">
            <span>${icons.phone}<a href="tel:+8615151005188">15151005188</a></span>
            <span>${icons.mail}<a href="mailto:GINTCUP@OUTLOOK.COM">GINTCUP@OUTLOOK.COM</a></span>
          </div>
          <div class="top-links">
            <a href="https://api.whatsapp.com/send?phone=8615151005188" target="_blank" rel="noopener">WhatsApp</a>
            <details class="language-menu">
              <summary data-language-label>English ▾</summary>
              <div class="language-options">
                <a href="#" data-language-switch="en">English</a>
                <a href="#" data-language-switch="zh-CN">中文</a>
                <a href="#" data-language-switch="ko">한국어</a>
              </div>
            </details>
          </div>
        </div>
      </div>
      <header class="site-header">
        <div class="container nav-inner">
          <a class="site-logo" href="index.html" aria-label="GINT home">
            <img src="assets/images/web/logo-main.webp" alt="Gint" width="43" height="43">
            <span class="logo-copy">
              <strong>GINT</strong>
              <span>Cups &amp; Tumblers</span>
            </span>
          </a>
          <nav class="main-nav" aria-label="Primary navigation">
            <ul class="nav-list">
              <li class="nav-item"><a class="nav-link" href="index.html"${isActive("index.html")}>Home</a></li>
              <li class="nav-item">
                <a class="nav-link" href="products.html"${isActive("products.html")}>Products <i class="nav-caret"></i></a>
                <div class="mega-menu">
                  <div class="mega-intro">
                    <p class="eyebrow">Product portfolio</p>
                    <h2>Made for daily use, built for global programs.</h2>
                    <p>Explore insulated cups, travel tumblers and office mugs for wholesale and ODM/OEM programs.</p>
                    <a class="text-link" href="products.html">View all products ${icons.arrow}</a>
                  </div>
                  <div class="mega-links">
                    ${data.categories
                      .map(
                        (category) => `
                          <a href="products.html?category=${category.id}">
                            ${category.name}
                            <span>${data.products.filter((product) => product.category === category.id).length} sample products</span>
                          </a>
                        `,
                      )
                      .join("")}
                  </div>
                </div>
              </li>
              <li class="nav-item"><a class="nav-link" href="about.html"${isActive("about.html")}>About Us</a></li>
              <li class="nav-item"><a class="nav-link" href="factory.html"${isActive("factory.html")}>Our Factory</a></li>
              <li class="nav-item"><a class="nav-link" href="customization.html"${isActive("customization.html")}>Customization</a></li>
              <li class="nav-item"><a class="nav-link" href="news.html"${isActive("news.html")}>News</a></li>
              <li class="nav-item"><a class="nav-link" href="contact.html"${isActive("contact.html")}>Contact</a></li>
            </ul>
          </nav>
          <div class="nav-actions">
            <button class="search-button" type="button" data-open-search aria-label="Search products">${icons.search}</button>
            <a class="header-cta" href="contact.html">Send inquiry ${icons.arrow}</a>
            <button class="menu-button" type="button" data-open-menu aria-label="Open menu">${icons.menu}</button>
          </div>
        </div>
      </header>
    `;
  }

  function footerMarkup() {
    return `
      <footer class="site-footer">
        <div class="footer-top">
          <div class="footer-brand">
            <img src="assets/images/web/logo-light.webp" alt="Gint" width="112" height="110">
            <p>
              A manufacturing partner for premium cups, titanium tumblers and everyday drinkware.
              Built around in-house design, tooling, quality control and global supply experience.
            </p>
          </div>
          <div class="footer-column">
            <h3>Company</h3>
            <a href="about.html">About us</a>
            <a href="factory.html">Our factory</a>
            <a href="customization.html">ODM &amp; OEM</a>
            <a href="news.html">News</a>
            <a href="contact.html">Contact</a>
          </div>
          <div class="footer-column">
            <h3>Products</h3>
            ${data.categories
              .map((category) => `<a href="products.html?category=${category.id}">${category.name}</a>`)
              .join("")}
          </div>
          <div class="footer-column footer-contact">
            <h3>Get in touch</h3>
            <p>No. 1389, Xinggang Road, Dushangang Town, Pinghu, Zhejiang, China</p>
            <p><a href="mailto:GINTCUP@OUTLOOK.COM">GINTCUP@OUTLOOK.COM</a></p>
            <p><a href="tel:+8615151005188">15151005188</a></p>
            <div class="footer-social">
              <a href="https://www.linkedin.com/company/zhejiang-gint-vacuum-flask-technology-co-ltd/" target="_blank" rel="noopener" aria-label="LinkedIn">in</a>
              <a href="https://www.instagram.com/gintstar73" target="_blank" rel="noopener" aria-label="Instagram">ig</a>
              <a href="https://www.youtube.com/channel/UCc7UQ4vOiD7fuCFWVnyNXmg/" target="_blank" rel="noopener" aria-label="YouTube">yt</a>
            </div>
          </div>
        </div>
        <div class="footer-bottom">
          <span>© <span data-year></span> GINT. Rebuilt concept site.</span>
          <span>Privacy · Terms · Sitemap</span>
        </div>
      </footer>
    `;
  }

  function globalMarkup() {
    return `
      <div class="mobile-menu" data-mobile-menu aria-hidden="true">
        <div class="mobile-menu-head">
          <a class="site-logo" href="index.html">
            <img src="assets/images/web/logo-light.webp" alt="" width="42" height="42">
            <span class="logo-copy"><strong>GINT</strong><span>Manufacturing partner</span></span>
          </a>
          <button class="close-button" type="button" data-close-menu aria-label="Close menu">${icons.close}</button>
        </div>
        <nav class="mobile-nav" aria-label="Mobile navigation">
          <a href="index.html">Home</a>
          <a href="products.html">Products</a>
          <a href="about.html">About</a>
          <a href="customization.html">Customization</a>
          <a href="news.html">News</a>
          <a href="contact.html">Contact</a>
        </nav>
        <div class="mobile-menu-foot"><span>Pinghu · Zhejiang · China</span><span>EN</span></div>
      </div>

      <section class="search-panel" data-search-panel aria-hidden="true" role="dialog" aria-modal="true" aria-label="Search products">
        <div class="search-panel-head">
          <span>SEARCH THE GINT PRODUCT LIBRARY</span>
          <button class="close-button" type="button" data-close-search aria-label="Close search">${icons.close}</button>
        </div>
        <form class="search-form" role="search">
          <input type="search" data-search-input placeholder="Search cups, mugs and tumblers..." aria-label="Search products" autocomplete="off">
        </form>
        <div class="search-results" data-search-results></div>
      </section>

      <button class="overlay" type="button" data-global-overlay aria-label="Close panel"></button>

      <aside class="article-panel" data-article-panel aria-hidden="true" role="dialog" aria-modal="true" aria-labelledby="article-title">
        <div class="article-head">
          <span>GINT JOURNAL</span>
          <button class="close-button" type="button" data-close-article aria-label="Close article">${icons.close}</button>
        </div>
        <div class="article-body">
          <img src="assets/images/web/logo-main.webp" alt="" data-article-image>
          <div class="article-copy">
            <p class="eyebrow" data-article-date></p>
            <h1 id="article-title" data-article-title></h1>
            <div data-article-content></div>
          </div>
        </div>
      </aside>

      <section class="inquiry-modal" data-inquiry-modal aria-hidden="true" role="dialog" aria-modal="true" aria-labelledby="inquiry-title">
        <div class="inquiry-modal-head">
          <div>
            <p class="eyebrow">Project inquiry</p>
            <h2 id="inquiry-title">Tell us what you want to make.</h2>
          </div>
          <button class="close-button" type="button" data-close-inquiry aria-label="Close inquiry form">${icons.close}</button>
        </div>
        <form class="inquiry-form" data-inquiry-form>
          <div class="form-field"><label for="inq-name">Name</label><input id="inq-name" name="name" required></div>
          <div class="form-field"><label for="inq-email">Work email</label><input id="inq-email" name="email" type="email" required></div>
          <div class="form-field"><label for="inq-company">Company</label><input id="inq-company" name="company"></div>
          <div class="form-field"><label for="inq-country">Country</label><input id="inq-country" name="country"></div>
          <div class="form-field form-field--full"><label for="inq-product">Product interest</label><input id="inq-product" name="product" data-inquiry-product></div>
          <div class="form-field form-field--full"><label for="inq-message">Project details</label><textarea id="inq-message" name="message" required placeholder="Quantity, target market, customization, packaging and target date"></textarea></div>
          <button class="button" type="submit">Submit inquiry ${icons.arrow}</button>
        </form>
      </section>

      <div class="toast" data-toast role="status" aria-live="polite"></div>
    `;
  }

  function productCard(product, index = 0) {
    return `
      <article class="product-card reveal ${index % 3 === 1 ? "reveal-delay-1" : index % 3 === 2 ? "reveal-delay-2" : ""}" data-category="${product.category}">
        <a class="product-image" href="product.html?id=${product.id}">
          <span class="product-index">${String(index + 1).padStart(2, "0")}</span>
          <img src="${imagePath(product.image)}" alt="${product.name}" loading="lazy" width="700" height="700">
          <span class="product-arrow">${icons.arrow}</span>
        </a>
        <div class="product-info">
          <span class="product-category">${categoryMap.get(product.category).name}</span>
          <h3><a href="product.html?id=${product.id}">${product.name}</a></h3>
          <div class="product-meta"><span>${product.model}</span><span>${product.capacity}</span></div>
        </div>
      </article>
    `;
  }

  function newsCard(article, index = 0) {
    return `
      <article class="news-card reveal ${index % 2 ? "reveal-delay-1" : ""}">
        <button class="news-image" type="button" data-article="${article.id}" aria-label="Read ${article.title}">
          <img src="${imagePath(article.image)}" alt="" width="720" height="540" loading="lazy">
          <span class="news-date">${article.date}</span>
        </button>
        <div class="news-copy">
          <h3>${article.title}</h3>
          <p>${article.excerpt}</p>
          <button class="text-link" type="button" data-article="${article.id}">Read story ${icons.arrow}</button>
        </div>
      </article>
    `;
  }

  function initChrome() {
    const headerSlot = $("[data-site-header]");
    const footerSlot = $("[data-site-footer]");
    if (headerSlot) headerSlot.innerHTML = headerMarkup();
    if (footerSlot) footerSlot.innerHTML = footerMarkup();
    document.body.insertAdjacentHTML("beforeend", globalMarkup());
    $$("[data-year]").forEach((element) => {
      element.textContent = new Date().getFullYear();
    });
  }

  function renderHomeProducts(categoryId = "drinkware") {
    const container = $("[data-home-products]");
    if (!container) return;
    const products = data.products.filter(
      (product) =>
        product.category === categoryId && product.homepage !== false,
    );
    container.innerHTML = products.map(productCard).join("");
    $$(".category-tab").forEach((button) => {
      button.classList.toggle("is-active", button.dataset.categoryTab === categoryId);
      button.setAttribute("aria-pressed", String(button.dataset.categoryTab === categoryId));
    });
    initReveals();
  }

  function renderProductsPage() {
    const grid = $("[data-products-grid]");
    if (!grid) return;
    const requested = new URLSearchParams(location.search).get("category");
    const initial = categoryMap.has(requested) ? requested : "all";
    grid.innerHTML = data.products.map(productCard).join("");
    applyProductFilter(initial);

    $$("[data-product-filter]").forEach((button) => {
      button.addEventListener("click", () => {
        const category = button.dataset.productFilter;
        applyProductFilter(category);
        const nextUrl = category === "all" ? "products.html" : `products.html?category=${category}`;
        history.replaceState({}, "", nextUrl);
      });
    });
  }

  function applyProductFilter(category) {
    let visible = 0;
    $$("[data-products-grid] .product-card").forEach((card) => {
      const show = category === "all" || card.dataset.category === category;
      card.hidden = !show;
      if (show) visible += 1;
    });
    $$("[data-product-filter]").forEach((button) => {
      const active = button.dataset.productFilter === category;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    $$("[data-product-count]").forEach((element) => {
      element.textContent = `${String(visible).padStart(2, "0")} products`;
    });
    const title = $("[data-filter-title]");
    const copy = $("[data-filter-copy]");
    if (title && copy) {
      if (category === "all") {
        title.textContent = "One library, many market positions.";
        copy.textContent =
          "Use these platforms as a starting point for product selection. Our team can support material, finish, packaging and accessory changes based on target price, market and volume.";
      } else {
        const categoryInfo = categoryMap.get(category);
        title.textContent = categoryInfo.name;
        copy.textContent = categoryInfo.short;
      }
    }
    initReveals();
  }

  function renderProductDetail() {
    const slot = $("[data-product-detail]");
    if (!slot) return;
    const id = new URLSearchParams(location.search).get("id") || data.products[0].id;
    const product = productMap.get(id) || data.products[0];
    const category = categoryMap.get(product.category);
    const detailGallery = (product.detailImages || [])
      .map(
        (image, index) => `
          <figure class="product-story-card reveal ${index % 3 === 1 ? "reveal-delay-1" : index % 3 === 2 ? "reveal-delay-2" : ""}">
            <img src="${imagePath(image)}" alt="${product.name} detail ${index + 1}" width="900" height="1200" loading="lazy">
            <figcaption>${String(index + 1).padStart(2, "0")} / ${product.model}</figcaption>
          </figure>
        `,
      )
      .join("");
    document.title = `${product.name} | GINT`;
    $("[data-product-breadcrumb]").innerHTML = `<a href="index.html">Home</a><span>/</span><a href="products.html?category=${category.id}">${category.name}</a><span>/</span><span>${product.name}</span>`;
    slot.innerHTML = `
      <div class="product-detail">
        <div class="product-detail-image reveal">
          <img src="${imagePath(product.image)}" alt="${product.name}" width="900" height="900">
        </div>
        <div class="product-detail-copy">
          <p class="eyebrow reveal">${category.name} · ${product.model}</p>
          <h1 class="reveal reveal-delay-1">${product.name}</h1>
          <p class="product-description reveal reveal-delay-2">${product.description}</p>
          <div class="product-badges reveal reveal-delay-2">${product.badges.map((badge) => `<span>${badge}</span>`).join("")}</div>
          <div class="spec-table reveal reveal-delay-3">
            <div class="spec-cell"><span>Model</span><strong>${product.model}</strong></div>
            <div class="spec-cell"><span>Capacity</span><strong>${product.capacity}</strong></div>
            <div class="spec-cell"><span>Material</span><strong>${product.material}</strong></div>
            <div class="spec-cell"><span>Options</span><strong>Logo · color · packaging</strong></div>
            <div class="spec-cell"><span>Use case</span><strong>${product.badges.join(" / ")}</strong></div>
            <div class="spec-cell"><span>Order type</span><strong>Wholesale / ODM / OEM</strong></div>
          </div>
          <div class="product-actions reveal reveal-delay-3">
            <button class="button" type="button" data-open-inquiry data-product-name="${product.name}">Request a quote ${icons.arrow}</button>
            <button class="button button--outline" type="button" data-open-inquiry data-product-name="${product.name}">Ask a question</button>
          </div>
        </div>
      </div>
      ${
        detailGallery
          ? `
            <section class="product-story">
              <div class="section-head">
                <div>
                  <p class="eyebrow">Product details</p>
                  <h2>Material, form and daily use.</h2>
                </div>
                <p>Selected images from the current GINT product library.</p>
              </div>
              <div class="product-story-grid">${detailGallery}</div>
            </section>
          `
          : ""
      }
      <section class="related-products">
        <div class="section-head">
          <div><p class="eyebrow">Related products</p><h2>More from ${category.name}.</h2></div>
          <a class="text-link" href="products.html?category=${category.id}">View category ${icons.arrow}</a>
        </div>
        <div class="product-grid">
          ${data.products.filter((item) => item.category === product.category && item.id !== product.id).slice(0, 3).map(productCard).join("")}
        </div>
      </section>
    `;
    initReveals();
  }

  function renderNews() {
    const home = $("[data-home-news]");
    const all = $("[data-news-grid]");
    if (home) home.innerHTML = data.news.map(newsCard).join("");
    if (all) all.innerHTML = data.news.map(newsCard).join("");
  }

  function populateProductSelects() {
    $$("[data-product-select]").forEach((select) => {
      select.insertAdjacentHTML(
        "beforeend",
        data.categories
          .map((category) => `<option value="${category.name}">${category.name}</option>`)
          .join(""),
      );
    });
  }

  function renderTimeline() {
    $$("[data-timeline]").forEach((slot) => {
      slot.innerHTML = data.timeline
        .map(
          ([year, description]) => `
            <article class="timeline-row reveal">
              <strong>${year}</strong>
              <div><p>${description}</p></div>
            </article>
          `,
        )
        .join("");
    });
    $$("[data-history-track]").forEach((slot) => {
      slot.innerHTML = data.timeline
        .map(
          ([year, description]) => `
            <article class="history-item">
              <span>${year}</span>
              <p>${description}</p>
            </article>
          `,
        )
        .join("");
    });
  }

  function initHeroSlider() {
    const hero = $("[data-hero-slider]");
    if (!hero) return;
    const slides = $$(".hero-slide", hero);
    const dots = $$(".hero-dot", hero);
    let active = 0;
    let timer;

    const show = (index) => {
      active = (index + slides.length) % slides.length;
      slides.forEach((slide, slideIndex) => slide.classList.toggle("is-active", slideIndex === active));
      dots.forEach((dot, dotIndex) => dot.classList.toggle("is-active", dotIndex === active));
    };

    const start = () => {
      window.clearInterval(timer);
      if (!reducedMotion && slides.length > 1) {
        timer = window.setInterval(() => show(active + 1), 6500);
      }
    };

    dots.forEach((dot, index) =>
      dot.addEventListener("click", () => {
        show(index);
        start();
      }),
    );
    show(0);
    start();
  }

  function openGlobalPanel(panel) {
    closeMenu(false);
    closeSearch(false);
    closeArticle(false);
    closeInquiry(false);
    $("[data-global-overlay]").classList.add("is-open");
    panel.classList.add("is-open");
    panel.setAttribute("aria-hidden", "false");
    document.body.classList.add("is-locked");
  }

  function closeGlobalPanels() {
    $("[data-global-overlay]").classList.remove("is-open");
    $$(".article-panel, .inquiry-modal").forEach((panel) => {
      panel.classList.remove("is-open");
      panel.setAttribute("aria-hidden", "true");
    });
    if (!$(".search-panel.is-open") && !$("[data-mobile-menu]").classList.contains("is-open")) {
      document.body.classList.remove("is-locked");
    }
  }

  function openMenu() {
    closeSearch(false);
    closeGlobalPanels();
    const menu = $("[data-mobile-menu]");
    menu.classList.add("is-open");
    menu.setAttribute("aria-hidden", "false");
    document.body.classList.add("is-locked");
    window.setTimeout(() => $("[data-close-menu]").focus(), 60);
  }

  function closeMenu(restore = true) {
    const menu = $("[data-mobile-menu]");
    if (!menu.classList.contains("is-open")) return;
    menu.classList.remove("is-open");
    menu.setAttribute("aria-hidden", "true");
    if (!$(".search-panel.is-open")) document.body.classList.remove("is-locked");
    if (restore) $("[data-open-menu]")?.focus();
  }

  function openSearch() {
    closeMenu(false);
    closeGlobalPanels();
    const panel = $("[data-search-panel]");
    panel.classList.add("is-open");
    panel.setAttribute("aria-hidden", "false");
    document.body.classList.add("is-locked");
    renderSearchResults("");
    window.setTimeout(() => $("[data-search-input]").focus(), 80);
  }

  function closeSearch(restore = true) {
    const panel = $("[data-search-panel]");
    if (!panel.classList.contains("is-open")) return;
    panel.classList.remove("is-open");
    panel.setAttribute("aria-hidden", "true");
    if (!$("[data-mobile-menu]").classList.contains("is-open")) document.body.classList.remove("is-locked");
    if (restore) $("[data-open-search]")?.focus();
  }

  function renderSearchResults(query) {
    const normalized = query.trim().toLowerCase();
    const matches = data.products
      .filter((product) => {
        const haystack = `${product.name} ${product.model} ${product.material} ${categoryMap.get(product.category).name}`.toLowerCase();
        return !normalized || haystack.includes(normalized);
      })
      .slice(0, 6);
    $("[data-search-results]").innerHTML = matches
      .map(
        (product) => `
          <a class="search-result" href="product.html?id=${product.id}">
            <img src="${imagePath(product.image)}" alt="" width="68" height="82">
            <span><strong>${product.name}</strong><span>${categoryMap.get(product.category).name} · ${product.model}</span></span>
          </a>
        `,
      )
      .join("");
  }

  function openArticle(id) {
    const article = data.news.find((item) => item.id === id);
    if (!article) return;
    $("[data-article-title]").textContent = article.title;
    $("[data-article-date]").textContent = article.date;
    $("[data-article-image]").src = imagePath(article.image);
    $("[data-article-image]").alt = article.title;
    $("[data-article-content]").innerHTML = article.body.map((paragraph) => `<p>${paragraph}</p>`).join("");
    openGlobalPanel($("[data-article-panel]"));
  }

  function closeArticle() {
    const panel = $("[data-article-panel]");
    if (!panel.classList.contains("is-open")) return;
    panel.classList.remove("is-open");
    panel.setAttribute("aria-hidden", "true");
    closeGlobalPanels();
  }

  function openInquiry(productName = "") {
    const modal = $("[data-inquiry-modal]");
    $("[data-inquiry-product]").value = productName;
    openGlobalPanel(modal);
    window.setTimeout(() => $("#inq-name").focus(), 80);
  }

  function closeInquiry() {
    const modal = $("[data-inquiry-modal]");
    if (!modal.classList.contains("is-open")) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    closeGlobalPanels();
  }

  let toastTimer;
  function toast(message) {
    const element = $("[data-toast]");
    element.textContent = message;
    element.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => element.classList.remove("is-visible"), 3200);
  }

  function handleInquirySubmit(form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const payload = Object.fromEntries(new FormData(form));
      const inquiries = JSON.parse(localStorage.getItem("gint-demo-inquiries") || "[]");
      inquiries.push({ ...payload, createdAt: new Date().toISOString() });
      localStorage.setItem("gint-demo-inquiries", JSON.stringify(inquiries));
      form.reset();
      closeInquiry();
      toast("Inquiry saved in this demo. Connect the form to email or CRM before launch.");
    });
  }

  function initReveals() {
    const elements = $$(".reveal:not(.is-visible)");
    if (reducedMotion || !("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -5% 0px" },
    );
    elements.forEach((element) => observer.observe(element));
  }

  function initHeader() {
    const header = $(".site-header");
    const update = () => header.classList.toggle("is-scrolled", window.scrollY > 30);
    update();
    window.addEventListener("scroll", update, { passive: true });
  }

  function bindEvents() {
    document.addEventListener("click", (event) => {
      const target = event.target.closest("button, a");
      if (!target) return;

      if (target.matches("[data-open-menu]")) openMenu();
      if (target.matches("[data-close-menu]")) closeMenu();
      if (target.matches("[data-open-search]")) openSearch();
      if (target.matches("[data-close-search]")) closeSearch();
      if (target.matches("[data-global-overlay]")) closeGlobalPanels();
      if (target.matches("[data-close-article]")) closeArticle(true);
      if (target.matches("[data-close-inquiry]")) closeInquiry(true);
      if (target.matches("[data-open-inquiry]")) openInquiry(target.dataset.productName || "");
      if (target.matches("[data-article]")) openArticle(target.dataset.article);
      if (target.matches("[data-category-tab]")) renderHomeProducts(target.dataset.categoryTab);
      if (target.matches("[data-scroll-history]")) {
        $("[data-history-track]")?.scrollBy({
          left: Number(target.dataset.scrollHistory) * Math.min(window.innerWidth * 0.72, 780),
          behavior: reducedMotion ? "auto" : "smooth",
        });
      }
      if (target.matches("[data-mobile-menu] a")) closeMenu(false);
    });

    document.addEventListener("input", (event) => {
      if (event.target.matches("[data-search-input]")) renderSearchResults(event.target.value);
    });

    document.addEventListener("submit", (event) => {
      if (event.target.matches(".search-form")) event.preventDefault();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key !== "Escape") return;
      closeMenu();
      closeSearch();
      closeGlobalPanels();
    });
  }

  initChrome();
  renderTimeline();
  renderNews();
  populateProductSelects();
  renderHomeProducts();
  renderProductsPage();
  renderProductDetail();
  $$("[data-inquiry-form]").forEach(handleInquirySubmit);
  bindEvents();
  initHeroSlider();
  initHeader();
  initReveals();
})();

const endpoint = "http://127.0.0.1:9225";
const base = "http://127.0.0.1:8788";

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function target() {
  for (let i = 0; i < 30; i += 1) {
    try {
      const targets = await fetch(`${endpoint}/json/list`).then((response) => response.json());
      const page = targets.find((item) => item.type === "page");
      if (page) return page;
    } catch {}
    await sleep(250);
  }
  throw new Error("No Chrome target.");
}

const pageTarget = await target();
const socket = new WebSocket(pageTarget.webSocketDebuggerUrl);
const pending = new Map();
const errors = [];
let sequence = 0;

socket.addEventListener("message", (event) => {
  const message = JSON.parse(event.data);
  if (message.id && pending.has(message.id)) {
    const handlers = pending.get(message.id);
    pending.delete(message.id);
    if (message.error) handlers.reject(new Error(message.error.message));
    else handlers.resolve(message.result);
    return;
  }
  if (message.method === "Runtime.exceptionThrown") errors.push(message.params.exceptionDetails.text);
  if (message.method === "Log.entryAdded" && message.params.entry.level === "error") {
    errors.push(message.params.entry.text);
  }
});

await new Promise((resolve, reject) => {
  socket.addEventListener("open", resolve, { once: true });
  socket.addEventListener("error", reject, { once: true });
});

function send(method, params = {}) {
  return new Promise((resolve, reject) => {
    const id = ++sequence;
    pending.set(id, { resolve, reject });
    socket.send(JSON.stringify({ id, method, params }));
  });
}

async function evaluate(expression) {
  const result = await send("Runtime.evaluate", {
    expression,
    awaitPromise: true,
    returnByValue: true,
    userGesture: true,
  });
  if (result.exceptionDetails) throw new Error(result.exceptionDetails.text);
  return result.result.value;
}

async function navigate(path) {
  await send("Page.navigate", { url: `${base}${path}` });
  await sleep(1000);
  await evaluate("document.fonts.ready.then(() => true)");
  await evaluate(`(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 650) {
      window.scrollTo(0, y);
      await new Promise((resolve) => setTimeout(resolve, 25));
    }
    await new Promise((resolve) => setTimeout(resolve, 250));
    window.scrollTo(0, 0);
  })()`);
}

await send("Page.enable");
await send("Runtime.enable");
await send("Log.enable");

const pages = [];
for (const path of [
  "/",
  "/products.html",
  "/product.html?id=420ml-office-travel-mug",
  "/about.html",
  "/factory.html",
  "/customization.html",
  "/news.html",
  "/contact.html",
]) {
  await navigate(path);
  pages.push(
    await evaluate(`(() => ({
      path: ${JSON.stringify(path)},
      title: document.title,
      h1: document.querySelector("h1")?.textContent.trim().replace(/\\s+/g, " "),
      horizontalOverflow: document.documentElement.scrollWidth > window.innerWidth + 1,
      images: document.images.length,
      brokenImages: [...document.images].filter((image) => !image.complete || image.naturalWidth === 0).map((image) => image.src),
      defaultHeader: Boolean(document.querySelector(".site-header")),
      footer: Boolean(document.querySelector(".site-footer"))
    }))()`),
  );
}

await navigate("/");
const homeInteraction = await evaluate(`(async () => {
  document.querySelector('[data-category-tab="drinkware"]').click();
  await new Promise((resolve) => setTimeout(resolve, 100));
  const homeCards = [...document.querySelectorAll("[data-home-products] .product-card")];
  document.querySelector("[data-open-search]").click();
  await new Promise((resolve) => setTimeout(resolve, 80));
  const input = document.querySelector("[data-search-input]");
  input.value = "carafe";
  input.dispatchEvent(new Event("input", { bubbles: true }));
  await new Promise((resolve) => setTimeout(resolve, 60));
  return {
    homeCards: homeCards.length,
    firstDrinkware: homeCards[0]?.querySelector("h3")?.textContent,
    searchOpen: document.querySelector("[data-search-panel]").classList.contains("is-open"),
    searchResults: document.querySelectorAll("[data-search-results] .search-result").length
  };
})()`);

await navigate("/products.html");
const productInteraction = await evaluate(`(async () => {
  document.querySelector('[data-product-filter="coolers"]').click();
  await new Promise((resolve) => setTimeout(resolve, 100));
  const cards = [...document.querySelectorAll("[data-products-grid] .product-card")];
  document.querySelector("[data-open-inquiry]").click();
  await new Promise((resolve) => setTimeout(resolve, 100));
  return {
    visibleProducts: cards.filter((card) => !card.hidden).length,
    countLabel: document.querySelector("[data-product-count]").textContent,
    title: document.querySelector("[data-filter-title]").textContent,
    inquiryOpen: document.querySelector("[data-inquiry-modal]").classList.contains("is-open")
  };
})()`);

await send("Emulation.setDeviceMetricsOverride", {
  width: 390,
  height: 844,
  deviceScaleFactor: 1,
  mobile: true,
});
await navigate("/");
const mobile = await evaluate(`(async () => {
  document.querySelector("[data-open-menu]").click();
  await new Promise((resolve) => setTimeout(resolve, 80));
  return {
    width: window.innerWidth,
    scrollWidth: document.documentElement.scrollWidth,
    horizontalOverflow: document.documentElement.scrollWidth > window.innerWidth + 1,
    menuOpen: document.querySelector("[data-mobile-menu]").classList.contains("is-open"),
    heroHeight: Math.round(document.querySelector(".hero").getBoundingClientRect().height)
  };
})()`);

console.log(
  JSON.stringify(
    {
      pages,
      homeInteraction,
      productInteraction,
      mobile,
      consoleErrors: [...new Set(errors)],
    },
    null,
    2,
  ),
);

socket.close();

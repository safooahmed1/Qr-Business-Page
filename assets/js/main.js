import {
  applyBusinessProfile,
  getPageElements,
  hasRequiredElements,
  normalizeLinks,
  renderLinks,
} from "./render.js";

const DATA_URLS = Object.freeze({
  business: "data/business.json",
  links: "data/links.json",
});

const STATUS_MESSAGES = Object.freeze({
  loading: "جارٍ تحميل الروابط...",
  empty: "لا توجد روابط متاحة حالياً.",
  businessError: "تعذر تحميل بيانات النشاط.",
  linksError: "تعذر تحميل الروابط. حاول مرة أخرى لاحقاً.",
});

async function fetchJson(url) {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}: ${url}`);
  }

  return response.json();
}

async function loadPage(elements) {
  elements.pageStatus.textContent = STATUS_MESSAGES.loading;

  const [businessResult, linksResult] = await Promise.allSettled([
    fetchJson(DATA_URLS.business),
    fetchJson(DATA_URLS.links),
  ]);

  if (businessResult.status === "fulfilled") {
    applyBusinessProfile(businessResult.value, elements);
  } else {
    console.error("QR Business Page: failed to load business profile.", businessResult.reason);
    applyBusinessProfile(null, elements);
  }

  if (linksResult.status === "rejected") {
    console.error("QR Business Page: failed to load links.", linksResult.reason);
    renderLinks([], elements.linksContainer);
    elements.pageStatus.textContent = STATUS_MESSAGES.linksError;
    return;
  }

  const rawLinks = linksResult.value;

  if (!Array.isArray(rawLinks)) {
    console.error("QR Business Page: links data must be an array.");
    renderLinks([], elements.linksContainer);
    elements.pageStatus.textContent = STATUS_MESSAGES.linksError;
    return;
  }

  const links = normalizeLinks(rawLinks);

  if (links.length !== rawLinks.length) {
    console.warn(
      `QR Business Page: skipped ${rawLinks.length - links.length} hidden or invalid link item(s).`
    );
  }

  if (links.length === 0) {
    renderLinks([], elements.linksContainer);
    elements.pageStatus.textContent =
      businessResult.status === "rejected"
        ? STATUS_MESSAGES.businessError
        : STATUS_MESSAGES.empty;
    return;
  }

  renderLinks(links, elements.linksContainer);
  elements.pageStatus.textContent =
    businessResult.status === "rejected" ? STATUS_MESSAGES.businessError : "";
}

function initPage() {
  const elements = getPageElements();

  if (!hasRequiredElements(elements)) {
    console.error("QR Business Page: required page containers are missing.");
    return;
  }

  loadPage(elements);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initPage, { once: true });
} else {
  initPage();
}

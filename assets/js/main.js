import { getPageElements, hasRequiredElements, renderLinks } from "./render.js";

const LINKS_DATA_URL = "data/links.json";

const STATUS_MESSAGES = Object.freeze({
  loading: "جارٍ تحميل الروابط...",
  empty: "لا توجد روابط متاحة حالياً.",
  error: "تعذر تحميل الروابط. حاول مرة أخرى لاحقاً.",
});

async function loadLinks(elements) {
  elements.pageStatus.textContent = STATUS_MESSAGES.loading;

  try {
    const response = await fetch(LINKS_DATA_URL);

    if (!response.ok) {
      throw new Error(`Links request failed with status ${response.status}`);
    }

    const links = await response.json();

    if (!Array.isArray(links)) {
      throw new Error("Links data must be an array");
    }

    if (links.length === 0) {
      renderLinks([], elements.linksContainer);
      elements.pageStatus.textContent = STATUS_MESSAGES.empty;
      return;
    }

    renderLinks(links, elements.linksContainer);
    elements.pageStatus.textContent = "";
  } catch (error) {
    console.error("QR Business Page: failed to load links.", error);
    renderLinks([], elements.linksContainer);
    elements.pageStatus.textContent = STATUS_MESSAGES.error;
  }
}

function initPage() {
  const elements = getPageElements();

  if (!hasRequiredElements(elements)) {
    console.error("QR Business Page: required page containers are missing.");
    return;
  }

  loadLinks(elements);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initPage, { once: true });
} else {
  initPage();
}

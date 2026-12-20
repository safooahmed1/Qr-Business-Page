import { getPageElements, hasRequiredElements } from "./render.js";

function initPage() {
  const elements = getPageElements();

  if (!hasRequiredElements(elements)) {
    console.error("QR Business Page: required page containers are missing.");
    return;
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initPage, { once: true });
} else {
  initPage();
}

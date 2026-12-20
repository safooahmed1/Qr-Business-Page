export const PAGE_ELEMENT_IDS = Object.freeze({
  app: "app",
  brandLogo: "brand-logo",
  businessName: "business-name",
  businessTagline: "business-tagline",
  pageStatus: "page-status",
  linksContainer: "links-container",
});

export function getPageElements() {
  return {
    app: document.getElementById(PAGE_ELEMENT_IDS.app),
    brandLogo: document.getElementById(PAGE_ELEMENT_IDS.brandLogo),
    businessName: document.getElementById(PAGE_ELEMENT_IDS.businessName),
    businessTagline: document.getElementById(PAGE_ELEMENT_IDS.businessTagline),
    pageStatus: document.getElementById(PAGE_ELEMENT_IDS.pageStatus),
    linksContainer: document.getElementById(PAGE_ELEMENT_IDS.linksContainer),
  };
}

export function hasRequiredElements(elements) {
  return Object.values(elements).every(Boolean);
}

export function createLinkCard(item) {
  const card = document.createElement("a");
  card.className = "link-card reveal-card";
  card.dataset.linkId = item.id;
  card.dataset.linkType = item.type;

  const icon = document.createElement("span");
  icon.className = "link-icon";
  icon.setAttribute("aria-hidden", "true");
  icon.textContent = "↗";

  const content = document.createElement("span");
  content.className = "link-content";

  const title = document.createElement("span");
  title.className = "link-title";
  title.textContent = item.title;
  content.append(title);

  const arrow = document.createElement("span");
  arrow.className = "link-arrow";
  arrow.setAttribute("aria-hidden", "true");
  arrow.textContent = "←";

  card.append(icon, content, arrow);
  return card;
}

export function renderLinks(items, container) {
  if (!container) {
    return [];
  }

  const cards = items.map((item) => createLinkCard(item));
  container.replaceChildren(...cards);
  return cards;
}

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

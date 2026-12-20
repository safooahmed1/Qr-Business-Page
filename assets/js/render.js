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

const DEFAULT_LOGO_SRC = "assets/images/logo.png";
const DEFAULT_LOGO_ALT = "شعار النشاط";

const DEFAULT_THEME = Object.freeze({
  primaryColor: "#0f766e",
  backgroundColor: "#f8fafc",
  textColor: "#0f172a",
});

function normalizeText(value) {
  return typeof value === "string" ? value.trim() : "";
}

function isSafeLogoSrc(value) {
  if (!value) {
    return false;
  }

  return !/^[a-z][a-z0-9+.-]*:/i.test(value) && !value.startsWith("//");
}

function isValidCssColor(value) {
  const candidate = normalizeText(value);

  if (!candidate || /var\s*\(/i.test(candidate)) {
    return false;
  }

  if (typeof CSS !== "undefined" && typeof CSS.supports === "function") {
    return CSS.supports("color", candidate);
  }

  return /^(#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})|(?:rgba?|hsla?)\([^)]*\)|[a-z]+)$/i.test(candidate);
}

function resolveThemeColor(value, fallback) {
  return isValidCssColor(value) ? normalizeText(value) : fallback;
}

export function applyBusinessProfile(profile, elements = getPageElements()) {
  const source =
    profile && typeof profile === "object" && !Array.isArray(profile) ? profile : {};
  const businessName = normalizeText(source.name);

  if (businessName) {
    elements.businessName.textContent = businessName;
  }

  const resolvedName =
    businessName || normalizeText(elements.businessName.textContent) || "";
  const tagline = normalizeText(source.tagline);
  elements.businessTagline.textContent = tagline;

  const logoSource =
    source.logo && typeof source.logo === "object" && !Array.isArray(source.logo)
      ? source.logo
      : {};
  const rawLogoSrc = normalizeText(logoSource.src);
  const logoSrc = isSafeLogoSrc(rawLogoSrc) ? rawLogoSrc : DEFAULT_LOGO_SRC;
  const logoAlt = normalizeText(logoSource.alt) || resolvedName || DEFAULT_LOGO_ALT;

  elements.brandLogo.setAttribute("src", logoSrc);
  elements.brandLogo.setAttribute("alt", logoAlt);

  const themeSource =
    source.theme && typeof source.theme === "object" && !Array.isArray(source.theme)
      ? source.theme
      : {};
  const theme = {
    primaryColor: resolveThemeColor(themeSource.primaryColor, DEFAULT_THEME.primaryColor),
    backgroundColor: resolveThemeColor(
      themeSource.backgroundColor,
      DEFAULT_THEME.backgroundColor
    ),
    textColor: resolveThemeColor(themeSource.textColor, DEFAULT_THEME.textColor),
  };

  const rootStyle = document.documentElement.style;
  rootStyle.setProperty("--color-primary", theme.primaryColor);
  rootStyle.setProperty("--color-bg", theme.backgroundColor);
  rootStyle.setProperty("--color-text", theme.textColor);

  return {
    name: resolvedName,
    tagline,
    logo: { src: logoSrc, alt: logoAlt },
    theme,
  };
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

export interface RouteMetadata {
  title: string;
  description: string;
  canonicalUrl: string;
  ogUrl: string;
  ogTitle?: string;
  ogDescription?: string;
  twitterTitle?: string;
  twitterDescription?: string;
  ogImage?: string;
  twitterImage?: string;
  imageAlt?: string;
  imageWidth?: string;
  imageHeight?: string;
  ogType?: string;
  twitterCard?: string;
  robots?: string;
}

export function updateRouteMetadata(config: RouteMetadata) {
  document.title = config.title;

  const setMeta = (attrName: 'name' | 'property', attrValue: string, content: string) => {
    let el = document.querySelector(`meta[${attrName}="${attrValue}"]`);
    if (!el) {
      el = document.createElement("meta");
      el.setAttribute(attrName, attrValue);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  };

  const removeMeta = (attrName: 'name' | 'property', attrValue: string) => {
    const el = document.querySelector(`meta[${attrName}="${attrValue}"]`);
    if (el && el.parentNode) {
      el.parentNode.removeChild(el);
    }
  };

  const setLink = (rel: string, href: string) => {
    let el = document.querySelector(`link[rel="${rel}"]`);
    if (!el) {
      el = document.createElement("link");
      el.setAttribute("rel", rel);
      document.head.appendChild(el);
    }
    el.setAttribute("href", href);
  };

  setLink("canonical", config.canonicalUrl);
  setMeta("name", "description", config.description);

  if (config.robots) {
    setMeta("name", "robots", config.robots);
  } else {
    removeMeta("name", "robots");
  }

  setMeta("property", "og:type", config.ogType || "website");
  setMeta("property", "og:url", config.ogUrl);
  setMeta("property", "og:title", config.ogTitle || config.title);
  setMeta("property", "og:description", config.ogDescription || config.description);
  setMeta("property", "og:image", config.ogImage || "https://www.tapline.services/tapline-social.png");
  setMeta("property", "og:image:alt", config.imageAlt || "TapLine 24/7 AI Receptionist");
  setMeta("property", "og:image:width", config.imageWidth || "1200");
  setMeta("property", "og:image:height", config.imageHeight || "630");

  setMeta("name", "twitter:card", config.twitterCard || "summary_large_image");
  setMeta("name", "twitter:title", config.twitterTitle || config.title);
  setMeta("name", "twitter:description", config.twitterDescription || config.description);
  setMeta("name", "twitter:image", config.twitterImage || "https://www.tapline.services/tapline-social.png");
  setMeta("name", "twitter:image:alt", config.imageAlt || "TapLine 24/7 AI Receptionist");
}

export const HOME_ROUTE_META: RouteMetadata = {
  title: "TapLine | AI Receptionist for Small Businesses",
  description: "TapLine’s 24/7 AI receptionist answers calls, handles common questions and takes callback details for US small businesses. Try the live demo.",
  canonicalUrl: "https://www.tapline.services/",
  ogUrl: "https://www.tapline.services/",
  ogTitle: "TapLine | AI Receptionist for Small Businesses",
  ogDescription: "TapLine’s 24/7 AI receptionist answers calls, handles common questions and takes callback details for US small businesses. Try the live demo.",
  twitterTitle: "TapLine | AI Receptionist for Small Businesses",
  twitterDescription: "TapLine’s 24/7 AI receptionist answers calls, handles common questions and takes callback details for US small businesses. Try the live demo.",
  ogImage: "https://www.tapline.services/tapline-social.png",
  twitterImage: "https://www.tapline.services/tapline-social.png",
  imageAlt: "TapLine 24/7 AI Receptionist",
  imageWidth: "1200",
  imageHeight: "630",
  ogType: "website",
  twitterCard: "summary_large_image"
};

export const ABOUT_ROUTE_META: RouteMetadata = {
  title: "About TapLine | AI Receptionists for Small Businesses",
  description: "Meet TapLine, a Bay Area team offering 24/7 AI receptionists across the US. Learn how we handle calls and what happens after a callback request.",
  canonicalUrl: "https://www.tapline.services/about",
  ogUrl: "https://www.tapline.services/about",
  ogTitle: "About TapLine | AI Receptionists for Small Businesses",
  ogDescription: "Meet TapLine, a Bay Area team offering 24/7 AI receptionists across the US. Learn how we handle calls and what happens after a callback request.",
  twitterTitle: "About TapLine | AI Receptionists for Small Businesses",
  twitterDescription: "Meet TapLine, a Bay Area team offering 24/7 AI receptionists across the US. Learn how we handle calls and what happens after a callback request.",
  ogImage: "https://www.tapline.services/tapline-social.png",
  twitterImage: "https://www.tapline.services/tapline-social.png",
  imageAlt: "TapLine 24/7 AI Receptionist",
  imageWidth: "1200",
  imageHeight: "630",
  ogType: "website",
  twitterCard: "summary_large_image"
};

export const THANK_YOU_ROUTE_META: RouteMetadata = {
  title: "Thank you | Tapline",
  description: "One last step to personalize your Google Review Cards from TapLine.",
  canonicalUrl: "https://www.tapline.services/thank-you",
  ogUrl: "https://www.tapline.services/thank-you",
  ogTitle: "Thank you | Tapline",
  ogDescription: "One last step to personalize your Google Review Cards from TapLine.",
  twitterTitle: "Thank you | Tapline",
  twitterDescription: "One last step to personalize your Google Review Cards from TapLine.",
  ogImage: "https://www.tapline.services/tapline-social.png",
  twitterImage: "https://www.tapline.services/tapline-social.png",
  imageAlt: "TapLine 24/7 AI Receptionist",
  imageWidth: "1200",
  imageHeight: "630",
  ogType: "website",
  twitterCard: "summary_large_image",
  robots: "noindex"
};

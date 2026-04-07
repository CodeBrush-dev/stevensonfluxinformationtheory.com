// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.stevensonfluxinformationtheory.com",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.stevensonfluxinformationtheory.com/","title_tag":"Quantum Gravity St. George & Quantum Heartbeat | SFIT","meta_description":"Explore SFIT in St. George: a testable bridge between GR and Quantum Mechanics with a 1.2 mHz resonance and Quantum Heartbeat gravity flux model."},{"page_url":"https://www.stevensonfluxinformationtheory.com/download-print-pdf","title_tag":"Information Theory St. George Downloads | SFIT","meta_description":"Access SFIT theory PDFs, data, and code from St. George, covering quantum gravity, information theory, non-reciprocal metrics, and experimental predictions."},{"page_url":"https://www.stevensonfluxinformationtheory.com/theory-overview","title_tag":"Non-Reciprocal Metric St. George Theory | SFIT","meta_description":"Review the SFIT non-reciprocal metric framework in St. George, explaining the 1.2 mHz Quantum Heartbeat resonance bridging GR and Quantum Mechanics."},{"page_url":"https://www.stevensonfluxinformationtheory.com/blog","title_tag":"Quantum Gravity St. George Blog Updates | SFIT","meta_description":"Read SFIT blog updates from St. George on quantum gravity, GR and Quantum Theory, information flux, and the 1.2 mHz Quantum Heartbeat resonance."},{"page_url":"https://www.stevensonfluxinformationtheory.com/portfolio","title_tag":"Gravity Flux St. George Research Portfolio | SFIT","meta_description":"Browse SFIT research projects in St. George on gravity flux, quantum gravity, and information theory, featuring ultra-cold neutron and resonance studies."},{"page_url":"https://www.stevensonfluxinformationtheory.com/blank","title_tag":"SFIT St. George Privacy Policy | Information Theory","meta_description":"View the SFIT St. George privacy policy describing how visitor data is handled while accessing quantum gravity and information theory resources."},{"page_url":"https://www.stevensonfluxinformationtheory.com/blank-1","title_tag":"SFIT St. George Accessibility Statement","meta_description":"Read the SFIT St. George accessibility statement outlining efforts to make quantum gravity and information theory content usable for all visitors."}],"keywords":["SFIT St. George","Quantum Gravity St. George","Information Theory St. George","Non-Reciprocal Metric St. George","Quantum Mechanics St. George","Gravity Flux St. George","1.2 mHz Resonance St. George","Ultra-Cold Neutron Experiment St. George","Quantum Heartbeat St. George","GR and Quantum Theory St. George"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://www.stevensonfluxinformationtheory.com/#website",
  "url": "https://www.stevensonfluxinformationtheory.com/",
  "name": "Stevenson-Flux Information Theory (SFIT)",
  "alternateName": "Stevenson-Flux Information Theory | quantum gravity",
  "description": "Stevenson-Flux Information Theory (SFIT) is a non-reciprocal metric framework that treats gravity as a dynamic information-carrying flux, quantitatively reproducing ultra-cold neutron qBounce residuals and providing a testable bridge between General Relativity and Quantum Mechanics.",
  "publisher": {
    "@type": "Organization",
    "@id": "https://www.stevensonfluxinformationtheory.com/#organization",
    "name": "Stevenson-Flux Information Theory",
    "description": "An independent theoretical physics initiative developing Stevenson-Flux Information Theory (SFIT), a testable framework unifying quantum mechanics and gravity via a dynamic information-carrying gravitational flux.",
    "url": "https://www.stevensonfluxinformationtheory.com/",
    "logo": {
      "@type": "ImageObject",
      "url": "https://static.wixstatic.com/media/e8c12f_2151b0f43ae14563871a5c72906f4c91%7Emv2.jpg/v1/fill/w_192%2Ch_192%2Clg_1%2Cusm_0.66_1.00_0.01/e8c12f_2151b0f43ae14563871a5c72906f4c91%7Emv2.jpg"
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "contactType": "customer support",
      "telephone": "+1-615-339-6294",
      "email": "stevensonflux@outlook.com",
      "areaServed": "US",
      "availableLanguage": "en"
    },
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "St. George",
      "addressRegion": "UT",
      "postalCode": "84770",
      "addressCountry": "US"
    },
    "sameAs": [
      "https://www.stevensonfluxinformationtheory.com/"
    ]
  },
  "inLanguage": "en",
  "potentialAction": {
    "@type": "SearchAction",
    "target": "https://www.stevensonfluxinformationtheory.com/search?q={search_term_string}",
    "query-input": "required name=search_term_string"
  }
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();

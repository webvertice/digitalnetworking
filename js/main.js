/* =========================================================
   VÉRTICE — Script principal
   Cabeçalho, menu completo, rodapé e assistente são criados aqui
   (editar uma vez → muda em todas as páginas).
   ========================================================= */
(function () {
  "use strict";

  var CFG = window.VERTICE_CONFIG || {};
  var I18N = window.VERTICE_I18N || {};
  var DATA = window.VERTICE_DATA || {};
  var POSTS = window.VERTICE_POSTS || [];
  var LANGS = ["pt", "en", "es"];
  var LOCALE = { pt: "pt-PT", en: "en-GB", es: "es-ES" };
  var PAGE = document.body.getAttribute("data-page") || "home";
  var lang = "pt";

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (v) { return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var t = function (k) { var d = I18N[lang] || {}; return d[k] != null ? d[k] : (I18N.pt[k] != null ? I18N.pt[k] : k); };
  var L = function (o) { return o == null ? "" : (typeof o === "string" ? o : (o[lang] != null ? o[lang] : o.pt)); };
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- páginas do menu ---------- */
  var PAGES = [
    { id: "home", href: "index.html" },
    { id: "services", href: "servicos.html" },
    { id: "pricing", href: "precos.html" },
    { id: "examples", href: "exemplos.html" },
    { id: "brand", href: "brand-kit.html" },
    { id: "blog", href: "blog.html" },
    { id: "about", href: "sobre.html" },
    { id: "contact", href: "contacto.html" }
  ];
  var current = PAGE === "article" ? "blog" : PAGE;

  var MARK = '<svg class="logo__mark" viewBox="0 0 46 36" aria-hidden="true"><path d="M3 5h8.5l9.5 23.5L30.5 5H33L21.6 33h-2.4Z" fill="currentColor"/><path d="M38 3q.8 5 5.5 5.8Q38.8 9.6 38 14.6q-.8-5-5.5-5.8Q37.2 8 38 3Z" fill="currentColor"/></svg>';
  function logoHTML() {
    return '<a href="index.html" class="logo" aria-label="VÉRTICE — Digital Studio">' + MARK +
      '<span class="logo__txt"><span class="logo__name">VÉRTICE</span><span class="logo__sub">DIGITAL STUDIO</span></span></a>';
  }
  function langSelect(id) {
    return '<label class="lang"><span class="sr">' + esc(t("nav.lang")) + '</span><select id="' + id + '" data-lang-select>' +
      LANGS.map(function (l) { return '<option value="' + l + '"' + (l === lang ? " selected" : "") + ">" + l.toUpperCase() + "</option>"; }).join("") + "</select></label>";
  }
  var cur = function (id) { return id === current ? ' aria-current="page"' : ""; };
  var waHref = function () { return "https://wa.me/" + (CFG.whatsapp || "") + "?text=" + encodeURIComponent(t("contact.waMsg")); };
  var ph = CFG.placeholder ? ' ph' : '';

  /* ---------- cabeçalho, menu, faixa de contacto, rodapé ---------- */
  function renderLayout() {
    var hdr = $("#site-header");
    if (hdr) {
      hdr.innerHTML =
        '<a class="skip" href="#main">' + esc(t("a11y.skip")) + "</a>" +
        '<header class="hdr"><div class="hdr__in">' + logoHTML() +
        '<nav class="nav" aria-label="Principal"><ul>' +
        PAGES.slice(1).map(function (p) { return '<li><a href="' + p.href + '"' + cur(p.id) + ">" + esc(t("nav." + p.id)) + "</a></li>"; }).join("") +
        "</ul></nav>" +
        '<div class="hdr__right">' + langSelect("lang-top") +
        '<a href="contacto.html" class="btn btn--blue btn--sm hdr__cta">' + esc(t("cta.quote")) + "</a>" +
        '<button type="button" class="menu-btn" aria-expanded="false" aria-controls="menu-panel"><i></i><span>' + esc(t("nav.menu")) + "</span></button>" +
        "</div></div></header>" +
        '<div class="panel" id="menu-panel" role="dialog" aria-modal="true" aria-label="' + esc(t("nav.menu")) + '">' +
        '<div class="panel__top">' + logoHTML() + '<button type="button" class="panel__close" aria-label="' + esc(t("nav.close")) + '">✕</button></div>' +
        '<nav class="panel__grid" aria-label="' + esc(t("nav.menu")) + '">' +
        PAGES.map(function (p) { return '<a class="panel__link" href="' + p.href + '"' + cur(p.id) + "><b>" + esc(t("nav." + p.id)) + "</b><span>" + esc(t("navd." + p.id)) + "</span></a>"; }).join("") +
        "</nav>" +
        '<div class="panel__foot"><div><div class="small muted">' + esc(t("band.label")) + '</div><a class="link' + ph + '" href="mailto:' + esc(CFG.quoteEmail) + '">' + esc(CFG.quoteEmail) + "</a></div>" +
        '<div class="ctas">' + langSelect("lang-panel") + '<a href="contacto.html" class="btn btn--blue">' + esc(t("cta.quote")) + "</a></div></div></div>";
    }

    var ftr = $("#site-footer");
    if (ftr) {
      var band = PAGE === "contact" ? "" :
        '<section class="cta-band" aria-labelledby="band-title"><div class="wrap cta-band__in">' +
        '<div><p class="eyebrow">' + esc(t("nav.contact")) + '</p><h2 id="band-title">' + esc(t("band.title")) + "</h2><p>" + esc(t("band.lead")) + "</p></div>" +
        '<div class="cta-box"><span class="cta-box__label">' + esc(t("band.label")) + '</span>' +
        '<a class="cta-box__email' + ph + '" href="mailto:' + esc(CFG.quoteEmail) + "?subject=" + encodeURIComponent(t("form.subject")) + '">' + esc(CFG.quoteEmail) + "</a>" +
        '<div class="cta-box__row"><a href="contacto.html" class="btn btn--blue">' + esc(t("cta.quote")) + '</a>' +
        '<a href="' + waHref() + '" class="btn btn--wa" target="_blank" rel="noopener">' + esc(t("band.wa")) + " ↗</a></div></div></div></section>";
      ftr.innerHTML = band +
        '<footer class="ftr"><div class="wrap"><div class="ftr__grid">' +
        "<div>" + logoHTML() + '<p style="margin-top:16px;max-width:34ch">' + esc(t("ftr.tag")) + '</p><ul class="ctas" style="gap:16px">' +
        (CFG.socials || []).filter(function (s) { return s.url; }).map(function (s) { return '<li><a class="' + ph.trim() + '" href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.name) + "</a></li>"; }).join("") + "</ul></div>" +
        "<div><h3>" + esc(t("ftr.pages")) + "</h3><ul>" + PAGES.map(function (p) { return '<li><a href="' + p.href + '">' + esc(t("nav." + p.id)) + "</a></li>"; }).join("") + "</ul></div>" +
        "<div><h3>" + esc(t("ftr.svc")) + "</h3><ul>" + (DATA.services || []).map(function (s) { return '<li><a href="servicos.html#' + s.id + '">' + esc(L(s.title)) + "</a></li>"; }).join("") +
        '<li><a href="precos.html">' + esc(t("nav.pricing")) + '</a></li><li><a href="brand-kit.html">Brand Kit</a></li></ul></div>' +
        "<div><h3>" + esc(t("ftr.contact")) + "</h3><ul>" +
        '<li><a class="' + ph.trim() + '" href="mailto:' + esc(CFG.quoteEmail) + '">' + esc(CFG.quoteEmail) + "</a></li>" +
        '<li><a class="' + ph.trim() + '" href="mailto:' + esc(CFG.email) + '">' + esc(CFG.email) + "</a></li>" +
        '<li class="' + ph.trim() + '">' + esc(CFG.phoneDisplay) + "</li><li>" + esc(t("contact.whereVal")) + "</li></ul></div>" +
        '</div><div class="ftr__bottom"><p style="margin:0">© ' + new Date().getFullYear() + " VÉRTICE. " + esc(t("ftr.rights")) + "</p><ul>" +
        '<li><a href="legal.html#privacidade">' + esc(t("ftr.privacy")) + '</a></li><li><a href="legal.html#cookies">' + esc(t("ftr.cookies")) + '</a></li><li><a href="#top">' + esc(t("ftr.top")) + "</a></li></ul></div></div></footer>" +
        assistantHTML();
    }
    bindLayout();
  }

  function bindLayout() {
    var hdr = $(".hdr"), btn = $(".menu-btn"), panel = $("#menu-panel");
    var onScroll = function () { if (hdr) hdr.classList.toggle("is-scrolled", window.scrollY > 6); };
    window.removeEventListener("scroll", window.__vOnScroll || function () {});
    window.__vOnScroll = onScroll;
    window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
    function toggle(open) {
      if (!panel) return;
      panel.classList.toggle("is-open", open);
      btn.setAttribute("aria-expanded", String(open));
      document.body.style.overflow = open ? "hidden" : "";
      if (open) $(".panel__close", panel).focus(); else btn.focus();
    }
    if (btn) btn.addEventListener("click", function () { toggle(true); });
    if (panel) {
      $(".panel__close", panel).addEventListener("click", function () { toggle(false); });
      panel.addEventListener("keydown", function (e) { if (e.key === "Escape") toggle(false); });
    }
    $$("[data-lang-select]").forEach(function (s) { s.addEventListener("change", function () { setLang(s.value); }); });
    bindAssistant();
  }

  /* ---------- assistente VTX ---------- */
  function assistantHTML() {
    return '<div class="vtx"><div class="vtx__panel" id="vtx-panel" role="dialog" aria-label="' + esc(t("bot.name")) + '" hidden>' +
      '<div class="vtx__head"><img src="assets/img/avatar.jpg" alt=""><div><b>' + esc(t("bot.name")) + '</b><small><span class="dot"></span>' + esc(t("bot.status")) + "</small></div>" +
      '<button type="button" class="vtx__x" aria-label="' + esc(t("nav.close")) + '">✕</button></div>' +
      '<div class="vtx__log" aria-live="polite"></div><div class="vtx__chips"></div></div>' +
      '<button type="button" class="vtx__btn" aria-expanded="false" aria-controls="vtx-panel"><img src="assets/img/avatar.jpg" alt="' + esc(t("bot.open")) + '"></button></div>';
  }
  function bindAssistant() {
    var btn = $(".vtx__btn"), panel = $("#vtx-panel");
    if (!btn) return;
    var log = $(".vtx__log", panel), chips = $(".vtx__chips", panel), busy = false;
    function say(html, who) {
      var p = document.createElement("p");
      p.className = "msg msg--" + who;
      log.appendChild(p);
      if (who === "me") { p.textContent = html; log.scrollTop = log.scrollHeight; return Promise.resolve(); }
      p.innerHTML = '<span class="typing"><i></i><i></i><i></i></span>';
      log.scrollTop = log.scrollHeight;
      return new Promise(function (r) { setTimeout(function () { p.innerHTML = html; log.scrollTop = log.scrollHeight; r(); }, reduce ? 0 : 600); });
    }
    function open(v) {
      panel.hidden = !v;
      btn.setAttribute("aria-expanded", String(v));
      if (v && !log.children.length) {
        say(esc(t("bot.hello")), "bot");
        chips.innerHTML = ["q1", "q2", "q3", "q4"].map(function (q) { return '<button type="button" class="chip" data-q="' + q + '">' + esc(t("bot." + q)) + "</button>"; }).join("") +
          '<a class="chip" href="' + waHref() + '" target="_blank" rel="noopener">' + esc(t("bot.wa")) + " ↗</a>";
      }
    }
    btn.addEventListener("click", function () { open(panel.hidden); });
    $(".vtx__x", panel).addEventListener("click", function () { open(false); btn.focus(); });
    chips.addEventListener("click", function (e) {
      var c = e.target.closest("[data-q]");
      if (!c || busy) return;
      busy = true;
      var q = c.getAttribute("data-q");
      say(t("bot." + q), "me").then(function () {
        return say(t("bot.a" + q.slice(1)).replace("{email}", '<a href="mailto:' + esc(CFG.quoteEmail) + '">' + esc(CFG.quoteEmail) + "</a>"), "bot");
      }).then(function () { busy = false; });
    });
  }

  /* ---------- preços ---------- */
  function money(v) {
    try { return new Intl.NumberFormat(LOCALE[lang], { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(v); }
    catch (e) { return v + " €"; }
  }
  var UNIT = { month: { pt: "/mês", en: "/month", es: "/mes" } };
  var minPrice = function (tab) { return Math.min.apply(null, (DATA.pricing[tab] || []).map(function (p) { return p.price; })); };

  function planHTML(p) {
    return '<article class="plan' + (p.popular ? " plan--pop" : "") + '">' +
      (p.popular ? '<span class="plan__flag">' + esc(t("price.popular")) + "</span>" : "") +
      "<h3>" + esc(L(p.name)) + '</h3><p class="plan__desc">' + esc(L(p.desc)) + "</p>" +
      '<div class="plan__price"><span class="plan__from">' + esc(t("price.from")) + '</span><span class="plan__val">' + money(p.price) + "</span>" +
      '<span class="plan__unit">' + (p.unit === "month" ? esc(L(UNIT.month)) + " · " : "") + (lang === "en" ? "+ VAT" : "+ IVA") + "</span></div>" +
      '<ul class="ticks">' + L(p.feat).map(function (f) { return "<li>" + esc(f) + "</li>"; }).join("") + "</ul>" +
      '<a href="contacto.html?plano=' + p.id + '" class="btn ' + (p.popular ? "btn--blue" : "btn--line") + ' btn--block">' + esc(t("cta.choose")) + "</a></article>";
  }
  var activeTab = "web";
  function renderPricing() {
    $$("[data-pricing]").forEach(function (box) {
      var tabs = ["web", "brand", "mgmt"];
      box.innerHTML = '<div class="tabs" role="tablist">' + tabs.map(function (k) {
        return '<button type="button" role="tab" data-tab="' + k + '" aria-selected="' + (k === activeTab) + '">' + esc(t("price.tab." + k)) + "</button>";
      }).join("") + '</div><div class="price-grid">' + (DATA.pricing[activeTab] || []).map(planHTML).join("") + "</div>" +
        '<p class="price-note">' + esc(t("price.note")) + "</p>";
    });
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-tab]");
    if (b) { activeTab = b.getAttribute("data-tab"); renderPricing(); var nb = $('[data-tab="' + activeTab + '"]'); if (nb) nb.focus(); }
  });

  /* ---------- serviços ---------- */
  function renderServices() {
    $$("[data-services]").forEach(function (box) {
      var full = box.getAttribute("data-services") === "full";
      box.innerHTML = DATA.services.map(function (s) {
        if (!full) {
          return '<a class="card card--link reveal" href="servicos.html#' + s.id + '"><span class="icon">' + s.icon + '</span><h3 class="h3">' + esc(L(s.title)) + "</h3><p>" + esc(L(s.desc)) + "</p>" +
            '<ul class="ticks">' + s.items.slice(0, 3).map(function (i) { return "<li>" + esc(L(i)[0]) + "</li>"; }).join("") + "</ul>" +
            '<div class="card__foot"><span class="tag tag--blue">' + esc(t("price.from")) + " " + money(minPrice(s.priceTab)) + '</span></div></a>';
        }
        return '<section class="sec" id="' + s.id + '" style="border-top:1px solid var(--line)"><div class="wrap custom" style="align-items:start">' +
          '<div><span class="icon">' + s.icon + '</span><h2 class="h2" style="margin:18px 0 14px">' + esc(L(s.title)) + '</h2><p class="lead">' + esc(L(s.desc)) + "</p>" +
          '<p><span class="tag tag--blue">' + esc(t("price.from")) + " " + money(minPrice(s.priceTab)) + '</span></p><div class="ctas">' +
          '<a href="contacto.html" class="btn btn--blue">' + esc(t("cta.quote")) + '</a><a href="precos.html" class="btn btn--line">' + esc(t("cta.pricing")) + "</a></div></div>" +
          '<div class="grid">' + s.items.map(function (i) { var x = L(i); return '<div class="card"><h3 class="h3">' + esc(x[0]) + "</h3><p>" + esc(x[1]) + "</p></div>"; }).join("") + "</div></div></section>";
      }).join("");
    });
  }

  /* ---------- exemplos de sites ---------- */
  function miniHTML(x) {
    var th = x.theme, links = L(x.pages).split("·").slice(1, 4);
    var style = "--mbg:" + th.bg + ";--mink:" + th.ink + ";--macc:" + th.acc + ";--mbtn:" + th.btn + ";--mcard:" + th.card + ";--mh:" + th.h + ";--mart:" + th.art + ";--mrad:" + th.rad + ";--mrad2:" + th.rad2;
    return '<div class="browser"><div class="browser__bar"><i></i><i></i><i></i><span class="browser__url">' + esc(x.url) + '</span></div>' +
      '<div class="mini" style="' + esc(style) + '"><div class="mini__nav"><span class="mini__brand">' + esc(x.name) + '</span><span class="mini__links">' +
      links.map(function (l) { return "<span>" + esc(l.trim()) + "</span>"; }).join("") + '</span></div>' +
      '<div class="mini__hero"><div><div class="mini__kick">' + esc(L(x.kick)) + '</div><div class="mini__h">' + esc(L(x.h)) + '</div><div class="mini__p">' + esc(L(x.p)) + '</div><span class="mini__btn">' + esc(L(x.btn)) + "</span></div>" +
      '<div class="mini__art"></div></div><div class="mini__cards"><span></span><span></span><span></span></div></div></div>';
  }
  var exFilter = "all";
  function renderExamples() {
    $$("[data-examples]").forEach(function (box) {
      var limit = +box.getAttribute("data-examples") || 99;
      box.innerHTML = DATA.examples.slice(0, limit).map(function (x) {
        return '<button type="button" class="ex reveal' + (exFilter !== "all" && x.cat !== exFilter ? " is-hidden" : "") + '" data-ex="' + x.id + '">' + miniHTML(x) +
          '<div class="ex__meta"><div><h3>' + esc(x.name) + '</h3><span class="ex__label">' + esc(L(x.type)) + " · " + esc(t("ex.label")) + '</span></div><span class="link arrow"></span></div></button>';
      }).join("");
    });
    var f = $("#ex-filters");
    if (f) f.innerHTML = ["all", "food", "beauty", "health", "shop", "pro"].map(function (k) {
      return '<button type="button" class="chip" data-exf="' + k + '" aria-pressed="' + (k === exFilter) + '">' + esc(t("ex." + k)) + "</button>";
    }).join("");
  }
  document.addEventListener("click", function (e) {
    var f = e.target.closest && e.target.closest("[data-exf]");
    if (f) { exFilter = f.getAttribute("data-exf"); renderExamples(); reveal(); return; }
    var ex = e.target.closest && e.target.closest("[data-ex]");
    if (ex) openExample(ex.getAttribute("data-ex"));
  });
  function openExample(id) {
    var x = DATA.examples.filter(function (e) { return e.id === id; })[0];
    var m = $("#ex-modal");
    if (!x || !m) return;
    $(".modal__body", m).innerHTML = miniHTML(x) +
      '<div class="head--row head" style="margin:0"><div><span class="tag">' + esc(L(x.type)) + " · " + esc(t("ex.label")) + '</span><h2 class="h2" style="margin-top:10px">' + esc(x.name) + "</h2></div>" +
      '<a href="contacto.html" class="btn btn--blue">' + esc(t("ex.want")) + "</a></div>" +
      '<div class="modal__info"><div><h4>' + esc(t("ex.style")) + "</h4><p>" + esc(L(x.style)) + "</p></div><div><h4>" + esc(t("ex.pages")) + "</h4><p>" + esc(L(x.pages)) + "</p></div><div><h4>" + esc(t("ex.features")) + "</h4><p>" + esc(L(x.feat)) + "</p></div></div>" +
      '<p class="small muted" style="margin:0">' + esc(t("ex.disclaimer")) + "</p>";
    if (m.showModal) m.showModal(); else m.setAttribute("open", "");
  }

  /* ---------- blogue ---------- */
  var CAT_STYLE = { ai: ["#2E3224", "#F3EDE4"], web: ["#2556E8", "#FFFFFF"], mkt: ["#E8DED1", "#2E3224"], tech: ["#1E1D1A", "#E8DED1"] };
  function coverSVG(cat) {
    var c = CAT_STYLE[cat] || CAT_STYLE.ai;
    return '<svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="400" height="250" fill="' + c[0] + '"/>' +
      '<g fill="' + c[1] + '" opacity=".9" transform="translate(150 70) scale(2.4)"><path d="M3 5h8.5l9.5 23.5L30.5 5H33L21.6 33h-2.4Z"/><path d="M38 3q.8 5 5.5 5.8Q38.8 9.6 38 14.6q-.8-5-5.5-5.8Q37.2 8 38 3Z"/></g>' +
      '<text x="24" y="226" font-family="Inter, sans-serif" font-size="14" font-weight="600" fill="' + c[1] + '" opacity=".8">' + esc(t("blog." + cat)) + "</text></svg>";
  }
  function fmtDate(d) { try { return new Date(d + "T12:00:00").toLocaleDateString(LOCALE[lang], { day: "numeric", month: "long", year: "numeric" }); } catch (e) { return d; } }
  function renderPosts() {
    $$("[data-posts]").forEach(function (box) {
      var limit = +box.getAttribute("data-posts") || 99;
      box.innerHTML = POSTS.slice(0, limit).map(function (p) {
        var x = p[lang] || p.pt;
        return '<a class="post reveal" href="artigo.html#' + p.slug + '"><div class="post__img">' + coverSVG(p.cat) + '</div>' +
          '<div class="post__meta"><span class="tag">' + esc(t("blog." + p.cat)) + "</span><span>" + fmtDate(p.date) + "</span><span>· " + p.min + " " + esc(t("blog.min")) + "</span></div>" +
          "<h3>" + esc(x.title) + "</h3><p>" + esc(x.excerpt) + '</p><span class="link arrow">' + esc(t("blog.read")) + " </span></a>";
      }).join("");
    });
  }
  function renderArticle() {
    var box = $("#article");
    if (!box) return;
    var slug = decodeURIComponent((location.hash || "").slice(1));
    var p = POSTS.filter(function (x) { return x.slug === slug; })[0] || null;
    if (!p) { box.innerHTML = '<p class="lead">' + esc(t("blog.notFound")) + '</p><a class="link" href="blog.html">' + esc(t("blog.back")) + "</a>"; return; }
    var x = p[lang] || p.pt;
    document.title = x.title + " — VÉRTICE";
    box.innerHTML = '<a class="link" href="blog.html">' + esc(t("blog.back")) + '</a><div class="post__meta" style="margin-top:28px"><span class="tag">' + esc(t("blog." + p.cat)) + "</span><span>" + fmtDate(p.date) + "</span><span>· " + p.min + " " + esc(t("blog.min")) + "</span></div>" +
      "<h1>" + esc(x.title) + '</h1><p class="lead">' + esc(x.excerpt) + '</p><div class="article__cover">' + coverSVG(p.cat) + '</div><div class="article__body">' +
      x.body.map(function (b) {
        if (b[0] === "h") return "<h2>" + esc(b[1]) + "</h2>";
        if (b[0] === "ul") return "<ul>" + b[1].map(function (li) { return "<li>" + esc(li) + "</li>"; }).join("") + "</ul>";
        return "<p>" + esc(b[1]) + "</p>";
      }).join("") + "</div>";
  }
  window.addEventListener("hashchange", function () { if (PAGE === "article") { renderArticle(); scrollTo(0, 0); } });

  /* notícias automáticas */
  var news = { lang: null, items: null, state: "idle", cat: "all" };
  function ago(iso) {
    if (!iso) return "";
    var m = Math.max(1, Math.round((Date.now() - new Date(iso).getTime()) / 60000));
    if (m < 60) return t("blog.ago.m").replace("{n}", m);
    var h = Math.round(m / 60);
    if (h < 48) return t("blog.ago.h").replace("{n}", h);
    return t("blog.ago.d").replace("{n}", Math.round(h / 24));
  }
  function renderNews() {
    var box = $("#news");
    if (!box) return;
    var f = $("#news-filters");
    if (f) f.innerHTML = ["all", "ai", "tech", "mkt"].map(function (k) {
      return '<button type="button" class="chip" data-newsf="' + k + '" aria-pressed="' + (k === news.cat) + '">' + esc(t("blog." + k)) + "</button>";
    }).join("");
    if (news.lang !== lang) { loadNews(); }
    if (news.state === "loading") { box.innerHTML = '<p class="news__state">' + esc(t("blog.loading")) + "</p>"; return; }
    if (news.state === "error") { box.innerHTML = '<p class="news__state">' + esc(t("blog.offline")) + "</p>"; return; }
    var list = (news.items || []).filter(function (i) { return news.cat === "all" || i.cat === news.cat; }).slice(0, +box.getAttribute("data-limit") || 30);
    if (!list.length) { box.innerHTML = '<p class="news__state">' + esc(t("blog.empty")) + "</p>"; return; }
    box.innerHTML = '<div class="news">' + list.map(function (i) {
      return '<a class="news__item" href="' + esc(i.link) + '" target="_blank" rel="noopener"><span class="news__time">' + esc(ago(i.date)) + "</span>" +
        "<h3>" + esc(i.title) + '</h3><span class="news__src">' + esc(t("blog.via")) + " " + esc(i.source) + " ↗</span></a>";
    }).join("") + "</div>";
  }
  function loadNews() {
    news.lang = lang; news.state = "loading";
    var url = (CFG.newsEndpoint || "/api/news") + "?lang=" + lang;
    var done = false;
    var fail = function () { if (done) return; done = true; news.state = "error"; renderNews(); };
    setTimeout(fail, 9000);
    try {
      fetch(url).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (j) {
        if (done) return; done = true;
        news.items = (j && j.items) || []; news.state = "ok"; renderNews();
      }).catch(fail);
    } catch (e) { fail(); }
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-newsf]");
    if (b) { news.cat = b.getAttribute("data-newsf"); renderNews(); }
  });

  /* ---------- brand kit ---------- */
  function renderPalette() {
    var box = $("#palette");
    if (!box) return;
    box.innerHTML = DATA.palette.map(function (c) {
      var n = parseInt(c.hex.slice(1), 16);
      return '<button type="button" class="swatch" data-hex="' + c.hex + '"><div class="swatch__c" style="background:' + c.hex + '"></div><div class="swatch__i"><b>' + esc(L(c.name)) +
        "</b><code>" + c.hex + " · RGB " + [(n >> 16) & 255, (n >> 8) & 255, n & 255].join(", ") + "</code><span class=\"muted\">" + esc(L(c.use)) + "</span></div></button>";
    }).join("");
  }
  document.addEventListener("click", function (e) {
    var s = e.target.closest && e.target.closest("[data-hex]");
    if (!s) return;
    var hex = s.getAttribute("data-hex");
    var ok = function () { s.classList.add("copied"); setTimeout(function () { s.classList.remove("copied"); }, 1500); };
    try { navigator.clipboard.writeText(hex).then(ok, ok); } catch (err) { ok(); }
  });

  /* ---------- formulário ---------- */
  var rules = {
    name: function (v) { return v.trim().length >= 2; },
    email: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()); },
    business: function (v) { return v.trim().length >= 2; },
    service: function (v) { return v !== ""; }
  };
  function initForm() {
    var form = $("#quote-form");
    if (!form || form.__bound) return;
    form.__bound = true;
    // pré-selecionar serviço a partir de ?plano=
    try {
      var plan = new URLSearchParams(location.search).get("plano");
      var map = { landing: "landing", essential: "site", pro: "site", shop: "shop", logo: "brand", identity: "brand", kit: "brand", care: "mgmt", carepro: "mgmt", social: "social" };
      if (plan && map[plan]) { form.elements.service.value = map[plan]; form.elements.plan.value = plan; }
    } catch (e) {}
    function setErr(n, msg) {
      var el = form.elements[n], box = $("#e-" + n);
      box.textContent = msg || "";
      if (msg) { el.setAttribute("aria-invalid", "true"); el.setAttribute("aria-describedby", "e-" + n); } else { el.removeAttribute("aria-invalid"); el.removeAttribute("aria-describedby"); }
    }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var status = $("#form-status"); status.className = "form__status"; status.textContent = "";
      if (form.elements.company_website.value) return;
      var first = null;
      Object.keys(rules).forEach(function (n) { var ok = rules[n](form.elements[n].value); setErr(n, ok ? "" : t("form.err." + n)); if (!ok && !first) first = form.elements[n]; });
      var c = form.elements.consent.checked; setErr("consent", c ? "" : t("form.err.consent")); if (!c && !first) first = form.elements.consent;
      if (first) { first.focus(); return; }
      var f = form.elements, txt = function (s) { return s.options[s.selectedIndex].text; };
      var data = { name: f.name.value.trim(), email: f.email.value.trim(), business: f.business.value.trim(), service: txt(f.service), budget: f.budget.value ? txt(f.budget) : "", plan: f.plan.value, message: f.message.value.trim(), language: lang };
      if (CFG.formEndpoint) {
        status.textContent = t("form.sending");
        fetch(CFG.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(data) })
          .then(function (r) { if (!r.ok) throw 0; status.textContent = t("form.ok"); status.classList.add("is-ok"); form.reset(); })
          .catch(function () { status.textContent = t("form.fail") + " " + CFG.quoteEmail; });
        return;
      }
      var body = [t("form.name") + ": " + data.name, t("form.email") + ": " + data.email, t("form.business") + ": " + data.business, t("form.service") + ": " + data.service + (data.plan ? " (" + data.plan + ")" : ""), t("form.budget") + ": " + (data.budget || "—"), "", data.message].join("\n");
      try { location.href = "mailto:" + CFG.quoteEmail + "?subject=" + encodeURIComponent(t("form.subject") + " — " + data.business) + "&body=" + encodeURIComponent(body); } catch (err) {}
      status.textContent = t("form.mailto") + " " + CFG.quoteEmail;
    });
  }
  function fillContacts() {
    $$("[data-cfg]").forEach(function (el) {
      var k = el.getAttribute("data-cfg"), v = CFG[k] || "";
      el.textContent = v;
      if (el.tagName === "A") el.href = k.toLowerCase().indexOf("email") > -1 ? "mailto:" + v : waHref();
      if (CFG.placeholder) el.classList.add("ph");
    });
    $$("[data-wa]").forEach(function (a) { a.href = waHref(); });
    $$("[data-href-email]").forEach(function (a) { a.href = "mailto:" + (CFG.quoteEmail || "") + "?subject=" + encodeURIComponent(t("form.subject")); });
  }

  /* ---------- reveal ---------- */
  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (es) {
    es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } });
  }, { threshold: 0.1, rootMargin: "0px 0px -5% 0px" }) : null;
  function reveal() { $$(".reveal:not(.is-in)").forEach(function (el) { if (io && !reduce) io.observe(el); else el.classList.add("is-in"); }); }

  /* ---------- idioma ---------- */
  function setLang(next) {
    lang = LANGS.indexOf(next) > -1 ? next : "pt";
    store.set("vertice-lang", lang);
    document.documentElement.lang = LOCALE[lang].slice(0, 2) === "pt" ? "pt-PT" : lang;
    var key = document.body.getAttribute("data-title");
    document.title = PAGE === "home" ? t("meta.home") : t(key || "meta.home") + " — VÉRTICE";
    var md = $('meta[name="description"]'); if (md) md.content = t("meta.desc");

    $$("[data-i18n]").forEach(function (el) { el.textContent = t(el.getAttribute("data-i18n")); });
    $$("[data-i18n-ph]").forEach(function (el) { el.placeholder = t(el.getAttribute("data-i18n-ph")); });
    $$("[data-i18n-list]").forEach(function (el) { el.innerHTML = t(el.getAttribute("data-i18n-list")).split("|").map(function (x) { return "<li>" + esc(x) + "</li>"; }).join(""); });

    renderLayout();
    renderServices(); renderPricing(); renderExamples(); renderPosts(); renderArticle(); renderNews(); renderPalette();
    fillContacts(); initForm(); reveal();
  }

  function initialLang() {
    var q = null;
    try { q = new URLSearchParams(location.search).get("lang"); } catch (e) {}
    if (LANGS.indexOf(q) > -1) return q;
    var s = store.get("vertice-lang");
    return LANGS.indexOf(s) > -1 ? s : "pt";
  }

  // fechar modais
  document.addEventListener("click", function (e) {
    var m = e.target.closest && e.target.closest("dialog");
    if (e.target.matches && e.target.matches("[data-close]") && m) m.close();
    if (e.target.tagName === "DIALOG") e.target.close();
  });

  setLang(initialLang());
})();

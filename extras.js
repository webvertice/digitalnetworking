(function () {
  "use strict";
  var EMAIL = "luxuriasculpt@gmail.com", TEL = "+351931861152", TEL_TXT = "931 861 152";

  /* PORTEFÓLIO: acrescente uma linha por site
     { nome: "Café Central", url: "https://...", imagem: "assets/img/cafe.jpg" } */
  var PORTFOLIO = [
    { nome: "Boca Alegre", imagem: "assets/img/boca-alegre.jpg", url: "", insta: "https://www.instagram.com/bocaalegre/" },
    { nome: "Recheio Crocante", imagem: "assets/img/recheio-crocante.jpg", url: "", insta: "https://www.instagram.com/recheio_crocante_/" },
    { nome: "Café Século XXI", imagem: "assets/img/cafe-seculo-xxi.jpg", url: "", insta: "" }
  ];

  var TXT = {
    pt: { week: "Um site totalmente funcional em 1 semana.", note: "Prazo contado após recebermos todos os conteúdos. Projetos complexos podem exigir mais tempo.", port: "Portefólio", soon: "Os exemplos serão publicados em breve.", see: "Ver site", kind: "Proposta de design", contact: "Contactos", cur: "Moeda", place: "Local", other: "Outro", approx: "Valores convertidos são aproximados." },
    en: { week: "A fully working website in 1 week.", note: "Timeline starts once we receive all content. Complex projects may take longer.", port: "Portfolio", soon: "Examples coming soon.", see: "Visit site", kind: "Design proposal", contact: "Contact", cur: "Currency", place: "Location", other: "Other", approx: "Converted prices are approximate." },
    es: { week: "Un sitio web totalmente funcional en 1 semana.", note: "El plazo empieza cuando recibimos todo el contenido. Los proyectos complejos pueden tardar más.", port: "Portafolio", soon: "Pronto publicaremos ejemplos.", see: "Ver sitio", kind: "Propuesta de diseño", contact: "Contacto", cur: "Moneda", place: "Ubicación", other: "Otro", approx: "Los precios convertidos son aproximados." }
  };

  function load(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function save(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  /* Geolocalização pelo fuso horário: não pede permissão nem envia dados */
  var tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
  var br = /America\/(Sao_Paulo|Bahia|Fortaleza|Recife|Belem|Manaus|Cuiaba|Campo_Grande|Porto_Velho|Boa_Vista|Rio_Branco|Maceio|Araguaina|Santarem|Noronha|Eirunepe)/.test(tz);
  var pt = /Europe\/Lisbon|Atlantic\/(Azores|Madeira)/.test(tz);
  var country = br ? "Brasil" : pt ? "Portugal" : null;
  var currency = load("vx-cur") || (br ? "BRL" : /^Europe\/|Atlantic\/(Azores|Madeira|Canary)/.test(tz) ? "EUR" : "USD");

  /* Câmbio de reserva (aprox., dez. 2026); é atualizado online quando possível */
  var RATE = { EUR: 1, USD: 1.1, BRL: 6.15 };

  function lang() {
    var l = (document.documentElement.lang || "pt").slice(0, 2);
    return TXT[l] ? l : "pt";
  }
  function el(tag, text, cls) {
    var e = document.createElement(tag);
    if (text) e.textContent = text;
    if (cls) e.className = cls;
    return e;
  }
  function link(href, text) { var a = el("a", text); a.href = href; return a; }

  /* Preços: os valores do site são em euros */
  var PRICE = /€\s?(\d+(?:[.,\s]\d{3})*(?:[.,]\d{1,2})?)|(\d+(?:[.,\s]\d{3})*(?:[.,]\d{1,2})?)\s?€/g;
  var seen = new WeakMap();
  function num(s) {
    s = s.replace(/\s/g, "").replace(/[.,](?=\d{3}(\D|$))/g, "").replace(",", ".");
    return parseFloat(s);
  }
  function convert(text) {
    if (currency === "EUR") return text;
    return text.replace(PRICE, function (m, a, b) {
      return new Intl.NumberFormat(currency === "BRL" ? "pt-BR" : "en-US",
        { style: "currency", currency: currency, maximumFractionDigits: 0 }).format(num(a || b) * RATE[currency]);
    });
  }
  function prices() {
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), n;
    while ((n = w.nextNode())) {
      if (/SCRIPT|STYLE/.test(n.parentNode.nodeName)) continue;
      var s = seen.get(n);
      if (!s || s.shown !== n.nodeValue) s = { original: n.nodeValue };
      s.shown = convert(s.original);
      seen.set(n, s);
      if (n.nodeValue !== s.shown) n.nodeValue = s.shown;
    }
  }

  function contacts() {
    document.querySelectorAll('a[href^="mailto:"],a[href^="tel:"],a[href*="wa.me"],a[href*="api.whatsapp"]').forEach(function (a) {
      var h = a.getAttribute("href");
      var to = h.indexOf("mailto:") === 0 ? "mailto:" + EMAIL : h.indexOf("tel:") === 0 ? "tel:" + TEL : "https://wa.me/" + TEL.slice(1);
      if (h !== to) a.setAttribute("href", to);
      if (/@/.test(a.textContent) && a.textContent.trim() !== EMAIL && !a.children.length) a.textContent = EMAIL;
      else if (/^[+\d\s()-]{9,}$/.test(a.textContent.trim()) && a.textContent.trim() !== TEL_TXT && !a.children.length) a.textContent = TEL_TXT;
    });
  }

  function extras() {
    var box = document.getElementById("vx-extras");
    if (!box) { box = el("div"); box.id = "vx-extras"; (document.querySelector("main") || document.body).appendChild(box); }
    var t = TXT[lang()];
    box.textContent = "";
    var week = el("section", "", "sec sec--sand"), w = el("div", "", "vx-wrap");
    w.append(el("h2", t.week, "h2"), el("p", t.note));
    week.appendChild(w);
    var port = el("section", "", "sec"), p = el("div", "", "vx-wrap"), grid = el("div", "", "vx-grid");
    port.id = "portefolio";
    PORTFOLIO.forEach(function (s) {
      var c = el("article", "", "vx-card"), img = el("img");
      img.src = s.imagem; img.alt = s.nome; img.loading = "lazy";
      c.append(img, el("h3", s.nome), el("p", t.kind));
      [[s.url, t.see], [s.insta, "Instagram"]].forEach(function (l) {
        if (!l[0]) return;
        var a = link(l[0], l[1]); a.target = "_blank"; a.rel = "noopener"; a.style.marginRight = "16px";
        c.appendChild(a);
      });
      grid.appendChild(c);
    });
    p.append(el("h2", t.port, "h2"), PORTFOLIO.length ? grid : el("p", t.soon));
    port.appendChild(p);
    var con = el("section", "", "sec sec--surface"), c = el("div", "", "vx-wrap vx-contacts");
    c.append(el("h2", t.contact, "h2"), link("mailto:" + EMAIL, EMAIL), link("tel:" + TEL, TEL_TXT), link("https://wa.me/" + TEL.slice(1), "WhatsApp"));
    con.appendChild(c);
    box.append(week, port, con);
  }

  var bar = el("div", "", "vx-bar");
  function drawBar() {
    var t = TXT[lang()], label = el("label", t.cur), sel = el("select");
    [["EUR", "€ Euro"], ["USD", "US$ Dólar"], ["BRL", "R$ Real"]].forEach(function (o) {
      var op = el("option", o[1]); op.value = o[0]; sel.appendChild(op);
    });
    sel.value = currency;
    sel.onchange = function () { currency = sel.value; save("vx-cur", currency); prices(); };
    label.appendChild(sel);
    bar.textContent = "";
    bar.title = t.approx;
    bar.append(label, el("div", t.place + ": " + (country || t.other)));
  }

  var obs = new MutationObserver(apply);
  function watch() { obs.observe(document.body, { childList: true, subtree: true, characterData: true }); }
  function apply() { obs.disconnect(); contacts(); prices(); watch(); }

  document.body.appendChild(bar);
  extras(); drawBar(); apply();
  new MutationObserver(function () { extras(); drawBar(); apply(); })
    .observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });

  fetch("https://api.frankfurter.dev/v1/latest?base=EUR&symbols=USD,BRL")
    .then(function (r) { return r.json(); })
    .then(function (d) { if (d.rates.USD && d.rates.BRL) { RATE.USD = d.rates.USD; RATE.BRL = d.rates.BRL; apply(); } })
    .catch(function () {});
})();

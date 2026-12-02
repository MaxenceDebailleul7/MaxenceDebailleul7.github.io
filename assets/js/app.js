/* =====================================================================
   Portfolio — Maxence Debailleul
   Script commun : thème, navigation, animations, pages compétences,
   visionneuse de traces. Le contenu vient de assets/js/data.js.
   ===================================================================== */
(function () {
  "use strict";

  var DATA = window.PORTFOLIO || { anneeEnCours: 1, competences: [] };
  var CURRENT = DATA.anneeEnCours;
  var root = document.documentElement;
  root.classList.remove("no-js");

  /* ---------- Utilitaires ---------- */
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
  function esc(str) {
    return String(str == null ? "" : str).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function ord(n) { return n + "<sup>e</sup>"; }
  function yearLabel(n) { return n === 1 ? "1<sup>re</sup> année" : ord(n) + " année"; }
  function slug(code) { return code.replace(/\./g, "-"); }
  function storageGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function storageSet(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* stockage indisponible */ } }
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function yearStatus(annee) {
    if (annee < CURRENT) return { key: "valid", label: "Validée" };
    if (annee === CURRENT) return { key: "current", label: "En cours" };
    return { key: "upcoming", label: "À venir" };
  }
  function isDocumented(ac) { return !!(ac.reflexif && Object.keys(ac.reflexif).length); }
  function countTraces(list) { return list.reduce(function (s, ac) { return s + (ac.traces ? ac.traces.length : 0); }, 0); }
  function allAcs(comp) { return comp.niveaux.reduce(function (a, n) { return a.concat(n.acs); }, []); }

  /* ---------- Thème clair / sombre ---------- */
  function effectiveTheme() {
    var t = root.getAttribute("data-theme");
    if (t) return t;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  $$(".theme-toggle").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var next = effectiveTheme() === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      storageSet("theme", next);
    });
  });

  /* ---------- En-tête ---------- */
  var header = $(".site-header");
  var toTop = $(".to-top");
  function onScroll() {
    var y = window.scrollY;
    if (header) header.classList.toggle("is-scrolled", y > 8);
    if (toTop) toTop.classList.toggle("is-visible", y > 700);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  if (toTop) toTop.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }); });

  var nav = $(".nav");
  var menuBtn = $(".menu-toggle");
  function setMenu(open) {
    if (!nav || !menuBtn) return;
    nav.classList.toggle("is-open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
    var icon = menuBtn.querySelector("i");
    if (icon) icon.className = "bi " + (open ? "bi-x-lg" : "bi-list");
  }
  if (menuBtn) {
    menuBtn.addEventListener("click", function () { setMenu(!nav.classList.contains("is-open")); });
    $$("a", nav).forEach(function (a) { a.addEventListener("click", function () { setMenu(false); }); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });
    document.addEventListener("click", function (e) {
      if (nav.classList.contains("is-open") && !nav.contains(e.target) && !menuBtn.contains(e.target)) setMenu(false);
    });
  }

  /* Lien actif dans le menu (page d'accueil) */
  var sectionLinks = $$('.nav a[href^="#"]');
  if (sectionLinks.length && "IntersectionObserver" in window) {
    var byId = {};
    sectionLinks.forEach(function (a) { byId[a.getAttribute("href").slice(1)] = a; });
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting && byId[entry.target.id]) {
          sectionLinks.forEach(function (a) { a.classList.remove("is-active"); });
          byId[entry.target.id].classList.add("is-active");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(byId).forEach(function (id) { var s = document.getElementById(id); if (s) spy.observe(s); });
  }

  /* ---------- Animations d'apparition ---------- */
  function observeReveal(ctx) {
    var items = $$(".reveal:not(.is-in)", ctx);
    if (reduceMotion || !("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("is-in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add("is-in"); io.unobserve(entry.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    items.forEach(function (el) { io.observe(el); });
  }

  /* =====================================================================
     Page d'accueil
     ===================================================================== */
  function renderStats() {
    var box = $("#stats");
    if (!box) return;
    var acsValid = 0, documented = 0, traces = 0;
    DATA.competences.forEach(function (c) {
      c.niveaux.forEach(function (n) {
        if (n.annee < CURRENT) acsValid += n.acs.length;
        n.acs.forEach(function (ac) { if (isDocumented(ac)) documented++; });
        traces += countTraces(n.acs);
      });
    });
    var items = [
      [String(DATA.competences.length), "compétences du référentiel R&T"],
      [String(acsValid), "apprentissages critiques validés en 1<sup>re</sup> année"],
      [String(traces), "traces consultables (TP, SAÉ, captures)"],
      [ord(CURRENT) + " année", "en cours · parcours ROM, en alternance"]
    ];
    box.innerHTML = items.map(function (it) {
      return '<div class="stat"><div class="stat-value">' + it[0] + '</div><div class="stat-label">' + it[1] + "</div></div>";
    }).join("");
  }

  function renderCompetenceCards() {
    var grid = $("#comp-grid");
    if (!grid) return;
    grid.innerHTML = DATA.competences.map(function (c, i) {
      var bars = "", labels = "";
      for (var y = 1; y <= 3; y++) {
        var lvl = c.niveaux.filter(function (n) { return n.annee === y; })[0];
        var cls = !lvl ? "is-none" : ("is-" + yearStatus(y).key);
        bars += '<span class="progress-bar ' + cls + '" title="Année ' + y + (lvl ? " — " + yearStatus(y).label : " — non concernée") + '"></span>';
        labels += "<span>A" + y + (lvl ? "" : " —") + "</span>";
      }
      var acs = allAcs(c);
      var docs = acs.filter(isDocumented).length;
      var nTraces = countTraces(acs);
      var tracesTxt = nTraces ? nTraces + " trace" + (nTraces > 1 ? "s" : "") : "traces à venir";
      return (
        '<a class="comp-card reveal" data-color="' + c.couleur + '" href="' + c.page + '" style="transition-delay:' + (i * 60) + 'ms">' +
          '<div class="comp-top"><span class="comp-icon"><i class="bi ' + c.icone + '"></i></span><span class="comp-num">C' + (i + 1) + " / " + DATA.competences.length + "</span></div>" +
          "<h3>" + esc(c.nom) + "</h3>" +
          '<p class="comp-sub">' + esc(c.titre) + "</p>" +
          '<p class="comp-desc">' + esc(c.resume) + "</p>" +
          '<div class="progress"><div class="progress-bars">' + bars + '</div><div class="progress-labels">' + labels + "</div></div>" +
          '<div class="comp-foot"><span>' + docs + " AC documenté" + (docs > 1 ? "s" : "") + " · " + tracesTxt + "</span>" +
          '<span class="go">Explorer <i class="bi bi-arrow-right"></i></span></div>' +
        "</a>"
      );
    }).join("");
  }

  /* =====================================================================
     Pages compétence
     ===================================================================== */
  var REFLEXIF = [
    ["fait", "bi-pencil-square", "Ce que j’ai fait"],
    ["pourquoi", "bi-lightbulb", "Pourquoi je l’ai fait"],
    ["comment", "bi-tools", "Comment je l’ai fait"],
    ["difficultes", "bi-exclamation-triangle", "Mes difficultés"],
    ["appris", "bi-mortarboard", "Ce que j’en ai appris"],
    ["autrement", "bi-arrow-repeat", "Ce que je ferais autrement"]
  ];

  function renderCompetencePage() {
    var id = document.body.getAttribute("data-competence");
    if (!id) return;
    var idx = -1;
    DATA.competences.forEach(function (c, i) { if (c.id === id) idx = i; });
    if (idx < 0) return;
    var comp = DATA.competences[idx];
    document.body.setAttribute("data-color", comp.couleur);

    /* En-tête */
    $("#comp-hero").innerHTML =
      '<div class="container">' +
        '<nav class="breadcrumb" aria-label="Fil d’Ariane"><a href="index.html">Accueil</a><i class="bi bi-chevron-right"></i>' +
        '<a href="index.html#competences">Compétences</a><i class="bi bi-chevron-right"></i><span aria-current="page">' + esc(comp.nom) + "</span></nav>" +
        '<div class="comp-hero-main">' +
          '<span class="comp-icon"><i class="bi ' + comp.icone + '"></i></span>' +
          "<div>" +
            '<p class="kicker">Compétence ' + (idx + 1) + " / " + DATA.competences.length + " · " + esc(comp.nom) + "</p>" +
            "<h1>" + esc(comp.titre) + "</h1>" +
            '<p class="summary">' + esc(comp.resume) + "</p>" +
          "</div>" +
        "</div>" +
        '<nav class="comp-switch" aria-label="Autres compétences">' +
          DATA.competences.map(function (c) {
            return '<a href="' + c.page + '" data-color="' + c.couleur + '"' + (c.id === comp.id ? ' aria-current="page"' : "") + '><i class="bi ' + c.icone + '"></i>' + esc(c.nom) + "</a>";
          }).join("") +
        "</nav>" +
      "</div>";

    document.title = comp.nom + " — Portfolio Maxence Debailleul";

    /* Sur petit écran, on fait défiler la barre pour montrer la compétence active */
    var sw = $(".comp-switch");
    var activePill = $('.comp-switch [aria-current="page"]');
    if (sw && activePill && sw.scrollWidth > sw.clientWidth) {
      sw.scrollLeft = activePill.offsetLeft - sw.offsetLeft - (sw.clientWidth - activePill.offsetWidth) / 2;
    }

    /* Colonne latérale */
    var wide = window.matchMedia("(min-width: 1061px)").matches;
    $("#comp-aside").innerHTML =
      '<details class="aside-card"' + (wide ? " open" : "") + '><summary>Composantes essentielles <i class="bi bi-chevron-down"></i></summary><ul>' +
        comp.composantes.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul></details>" +
      '<details class="aside-card"' + (wide ? " open" : "") + '><summary>Situations professionnelles <i class="bi bi-chevron-down"></i></summary><ul>' +
        comp.situations.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul></details>";

    /* Onglets par année */
    var tabs = $("#year-tabs");
    tabs.innerHTML = comp.niveaux.map(function (n) {
      var st = yearStatus(n.annee);
      return '<button class="year-tab" role="tab" id="tab-' + n.annee + '" aria-controls="year-panel" aria-selected="false" tabindex="-1" data-year="' + n.annee + '">' +
        "<strong>Année " + n.annee + '</strong><span class="status is-' + st.key + '">' + st.label + " · niveau " + n.niveau + "</span></button>";
    }).join("");

    var panel = $("#year-panel");

    function renderYear(annee) {
      var lvl = comp.niveaux.filter(function (n) { return n.annee === annee; })[0];
      var st = yearStatus(annee);
      $$(".year-tab", tabs).forEach(function (b) {
        var on = Number(b.getAttribute("data-year")) === annee;
        b.setAttribute("aria-selected", String(on));
        b.tabIndex = on ? 0 : -1;
      });
      panel.setAttribute("aria-labelledby", "tab-" + annee);

      var expandable = st.key !== "upcoming" && lvl.acs.some(isDocumented);
      var html =
        '<div class="level-head"><div><p class="lvl">Niveau ' + lvl.niveau + " · " + yearLabel(annee) + "</p><h2>" + esc(lvl.intitule) + "</h2></div>" +
        (expandable ? '<div class="level-tools"><button class="btn btn-ghost btn-sm" type="button" data-toggle-all><i class="bi bi-arrows-expand"></i><span>Tout déplier</span></button></div>' : "") +
        "</div>";

      if (st.key === "current") {
        html += '<div class="notice"><i class="bi bi-hourglass-split"></i><p><strong>Année en cours.</strong> Les analyses réflexives et les traces sont ajoutées au fil des TP et des SAÉ du semestre.</p></div>';
      } else if (st.key === "upcoming") {
        html += '<div class="notice is-info"><i class="bi bi-calendar-event"></i><p>Ces apprentissages critiques seront travaillés en ' + yearLabel(annee) + " de BUT.</p></div>";
      }

      html += '<div class="ac-list">' + lvl.acs.map(function (ac) { return renderAc(ac, st.key); }).join("") + "</div>";
      panel.innerHTML = html;

      var toggleAll = $("[data-toggle-all]", panel);
      if (toggleAll) {
        var update = function () {
          var all = $$("details.ac", panel);
          var allOpen = all.length && all.every(function (d) { return d.open; });
          toggleAll.querySelector("span").textContent = allOpen ? "Tout replier" : "Tout déplier";
          toggleAll.querySelector("i").className = "bi " + (allOpen ? "bi-arrows-collapse" : "bi-arrows-expand");
          return allOpen;
        };
        toggleAll.addEventListener("click", function () {
          var allOpen = update();
          $$("details.ac", panel).forEach(function (d) { d.open = !allOpen; });
          update();
        });
        $$("details.ac", panel).forEach(function (d) { d.addEventListener("toggle", update); });
      }
      $$("[data-trace]", panel).forEach(function (btn) {
        btn.addEventListener("click", function () {
          var ac = btn.getAttribute("data-ac");
          var i = Number(btn.getAttribute("data-trace"));
          var found = lvl.acs.filter(function (a) { return a.code === ac; })[0];
          if (found) openTrace(found.traces[i], found.code);
        });
      });
    }

    function renderAc(ac, statusKey) {
      var anchor = slug(ac.code);
      var head =
        '<span class="ac-code">' + esc(ac.code) + "</span>" +
        '<span class="ac-title">' + esc(ac.titre) + "</span>";

      if (statusKey === "upcoming") {
        return '<div class="ac is-locked" id="' + anchor + '"><div class="ac-summary">' + head +
          '<span class="ac-badges"><span class="badge">À venir</span></span><span class="ac-chev"><i class="bi bi-lock"></i></span></div></div>';
      }
      if (!isDocumented(ac)) {
        return '<div class="ac is-locked" id="' + anchor + '"><div class="ac-summary">' + head +
          '<span class="ac-badges"><span class="badge is-todo"><i class="bi bi-hourglass-split"></i>À documenter</span></span><span class="ac-chev"><i class="bi bi-dash"></i></span></div></div>';
      }

      var traces = ac.traces || [];
      var badges = traces.length
        ? '<span class="badge"><i class="bi bi-paperclip"></i>' + traces.length + " trace" + (traces.length > 1 ? "s" : "") + "</span>"
        : '<span class="badge is-todo">Traces à venir</span>';

      var body = '<div class="reflexif-grid">' + REFLEXIF.filter(function (r) { return ac.reflexif[r[0]]; }).map(function (r) {
        return '<div class="reflexif-item"><h3><i class="bi ' + r[1] + '"></i>' + r[2] + "</h3><p>" + esc(ac.reflexif[r[0]]) + "</p></div>";
      }).join("") + "</div>";

      body += '<div class="traces"><h3><i class="bi bi-paperclip"></i>Traces</h3>';
      if (traces.length) {
        body += '<div class="trace-list">' + traces.map(function (t, i) {
          var img = t.type === "img";
          return '<button type="button" class="trace" data-ac="' + esc(ac.code) + '" data-trace="' + i + '">' +
            '<span class="trace-ico' + (img ? " is-img" : "") + '"><i class="bi ' + (img ? "bi-image" : "bi-file-earmark-pdf") + '"></i></span>' +
            '<span class="trace-text"><small>' + esc(t.categorie) + "</small><span>" + esc(t.titre) + "</span></span>" +
            '<i class="bi bi-arrows-angle-expand" aria-hidden="true"></i></button>';
        }).join("") + "</div>";
      } else {
        body += '<div class="empty"><i class="bi bi-cloud-upload"></i><p><strong>Traces à venir</strong>Les comptes-rendus et captures seront ajoutés prochainement.</p></div>';
      }
      body += "</div>";

      return '<details class="ac" id="' + anchor + '"><summary class="ac-summary">' + head +
        '<span class="ac-badges">' + badges + '</span><span class="ac-chev"><i class="bi bi-chevron-down"></i></span></summary>' +
        '<div class="ac-body">' + body + "</div></details>";
    }

    /* Choix de l'onglet initial : ancre, sinon l'année la plus récente documentée */
    function yearFromHash() {
      var h = decodeURIComponent(location.hash.slice(1));
      var m = /^annee-(\d)$/.exec(h);
      if (m) return { year: Number(m[1]) };
      var hit = null;
      comp.niveaux.forEach(function (n) {
        n.acs.forEach(function (ac) { if (slug(ac.code) === h) hit = { year: n.annee, ac: h }; });
      });
      return hit;
    }
    function defaultYear() {
      var years = comp.niveaux.map(function (n) { return n.annee; });
      var documented = comp.niveaux.filter(function (n) { return n.annee <= CURRENT && n.acs.some(isDocumented); });
      if (documented.length) return documented[documented.length - 1].annee;
      return years.indexOf(CURRENT) >= 0 ? CURRENT : years[0];
    }
    function hasYear(y) { return comp.niveaux.some(function (n) { return n.annee === y; }); }

    var target = yearFromHash();
    var startYear = target && hasYear(target.year) ? target.year : defaultYear();
    renderYear(startYear);
    if (target && target.ac) {
      var el = document.getElementById(target.ac);
      if (el) {
        if (el.tagName === "DETAILS") el.open = true;
        setTimeout(function () { el.scrollIntoView({ block: "start" }); }, 60);
      }
    }

    function selectYear(y, focus) {
      renderYear(y);
      if (history.replaceState) history.replaceState(null, "", "#annee-" + y);
      if (focus) $("#tab-" + y).focus();
    }
    tabs.addEventListener("click", function (e) {
      var btn = e.target.closest(".year-tab");
      if (btn) selectYear(Number(btn.getAttribute("data-year")));
    });
    tabs.addEventListener("keydown", function (e) {
      var list = $$(".year-tab", tabs);
      var i = list.indexOf(document.activeElement);
      if (i < 0) return;
      var next = null;
      if (e.key === "ArrowRight") next = list[(i + 1) % list.length];
      if (e.key === "ArrowLeft") next = list[(i - 1 + list.length) % list.length];
      if (e.key === "Home") next = list[0];
      if (e.key === "End") next = list[list.length - 1];
      if (next) { e.preventDefault(); selectYear(Number(next.getAttribute("data-year")), true); }
    });
    window.addEventListener("hashchange", function () {
      var t = yearFromHash();
      if (t && hasYear(t.year)) {
        renderYear(t.year);
        if (t.ac) { var d = document.getElementById(t.ac); if (d && d.tagName === "DETAILS") d.open = true; }
      }
    });

    /* Compétence précédente / suivante */
    var prev = DATA.competences[(idx - 1 + DATA.competences.length) % DATA.competences.length];
    var next = DATA.competences[(idx + 1) % DATA.competences.length];
    $("#comp-pager").innerHTML =
      '<a class="pager-link" data-color="' + prev.couleur + '" href="' + prev.page + '"><small><i class="bi bi-arrow-left"></i>Compétence précédente</small><span>' + esc(prev.nom) + "</span></a>" +
      '<a class="pager-link next" data-color="' + next.couleur + '" href="' + next.page + '"><small>Compétence suivante<i class="bi bi-arrow-right"></i></small><span>' + esc(next.nom) + "</span></a>";
  }

  /* ---------- Visionneuse de traces ---------- */
  var viewer = null;
  function buildViewer() {
    viewer = document.createElement("dialog");
    viewer.className = "viewer";
    viewer.setAttribute("aria-labelledby", "viewer-title");
    viewer.innerHTML =
      '<div class="viewer-head">' +
        '<div class="viewer-title"><small id="viewer-meta"></small><strong id="viewer-title"></strong></div>' +
        '<div class="viewer-actions">' +
          '<a class="icon-btn hide-sm" id="viewer-download" download title="Télécharger" aria-label="Télécharger"><i class="bi bi-download"></i></a>' +
          '<a class="icon-btn" id="viewer-open" target="_blank" rel="noopener" title="Ouvrir dans un nouvel onglet" aria-label="Ouvrir dans un nouvel onglet"><i class="bi bi-box-arrow-up-right"></i></a>' +
          '<button class="icon-btn" type="button" id="viewer-close" title="Fermer (Échap)" aria-label="Fermer"><i class="bi bi-x-lg"></i></button>' +
        "</div>" +
      "</div>" +
      '<div class="viewer-body" id="viewer-body"></div>';
    document.body.appendChild(viewer);
    $("#viewer-close").addEventListener("click", function () { viewer.close(); });
    viewer.addEventListener("click", function (e) { if (e.target === viewer) viewer.close(); });
    viewer.addEventListener("close", function () { $("#viewer-body").innerHTML = ""; });
  }

  function openTrace(trace, code) {
    if (!trace) return;
    var small = window.matchMedia("(max-width: 680px), (pointer: coarse)").matches;
    // Sur mobile, les PDF intégrés s'affichent mal : on les ouvre dans un nouvel onglet.
    if (trace.type === "pdf" && (small || typeof HTMLDialogElement !== "function")) {
      window.open(trace.fichier, "_blank", "noopener");
      return;
    }
    if (typeof HTMLDialogElement !== "function") { window.open(trace.fichier, "_blank", "noopener"); return; }
    if (!viewer) buildViewer();
    $("#viewer-meta").textContent = code + " · " + trace.categorie;
    $("#viewer-title").textContent = trace.titre;
    $("#viewer-open").href = trace.fichier;
    $("#viewer-download").href = trace.fichier;
    var body = $("#viewer-body");
    if (trace.type === "img") {
      body.innerHTML = '<img alt="">';
      body.firstChild.alt = trace.titre;
      body.firstChild.src = trace.fichier;
    } else {
      body.innerHTML = '<iframe title=""></iframe>';
      body.firstChild.title = trace.titre;
      body.firstChild.src = trace.fichier + "#view=FitH";
    }
    viewer.showModal();
  }

  /* ---------- Démarrage ---------- */
  renderStats();
  renderCompetenceCards();
  renderCompetencePage();
  var y = $("[data-year-now]");
  if (y) y.textContent = new Date().getFullYear();
  observeReveal(document);
})();

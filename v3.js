(function () {
  var navBox = document.getElementById("nav-toggle");
  document.querySelectorAll(".site-nav a").forEach(function (link) {
    link.addEventListener("click", function () {
      if (navBox) navBox.checked = false;
    });
  });

  /* Project filters */
  var pills = Array.prototype.slice.call(document.querySelectorAll("[data-project-filter]"));
  var cards = Array.prototype.slice.call(document.querySelectorAll(".project-card"));
  function applyProjectFilter(key) {
    cards.forEach(function (card) {
      var cats = (card.getAttribute("data-cats") || "").split(/\s+/);
      var show = key === "tous" || cats.indexOf(key) !== -1;
      card.classList.toggle("is-hidden", !show);
    });
    pills.forEach(function (btn) {
      var on = btn.getAttribute("data-project-filter") === key;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });
  }
  pills.forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyProjectFilter(btn.getAttribute("data-project-filter") || "tous");
    });
  });

  var moreBtn = document.getElementById("more-projects");
  var morePanel = document.getElementById("more-projects-panel");
  if (moreBtn && morePanel) {
    moreBtn.addEventListener("click", function () {
      var open = morePanel.hasAttribute("hidden");
      if (open) morePanel.removeAttribute("hidden");
      else morePanel.setAttribute("hidden", "");
      moreBtn.setAttribute("aria-expanded", open ? "true" : "false");
      moreBtn.textContent = open ? (moreBtn.getAttribute("data-less") || moreBtn.textContent) : (moreBtn.getAttribute("data-more") || moreBtn.textContent);
    });
  }

  /* Case study modal */
  var lastFocus = null;
  function openModal(id) {
    var dlg = document.getElementById(id);
    if (!dlg) return;
    lastFocus = document.activeElement;
    if (typeof dlg.showModal === "function") dlg.showModal();
    else dlg.setAttribute("open", "");
    document.body.classList.add("modal-open");
    var closeBtn = dlg.querySelector(".case-close");
    if (closeBtn) closeBtn.focus();
  }
  function closeModal(dlg) {
    if (!dlg) return;
    if (typeof dlg.close === "function" && dlg.open) dlg.close();
    else dlg.removeAttribute("open");
    document.body.classList.remove("modal-open");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  document.querySelectorAll("[data-open-case]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      openModal(btn.getAttribute("data-open-case"));
    });
  });
  document.querySelectorAll("dialog.case-modal").forEach(function (dlg) {
    dlg.addEventListener("click", function (e) {
      if (e.target === dlg) closeModal(dlg);
    });
    dlg.addEventListener("cancel", function (e) {
      e.preventDefault();
      closeModal(dlg);
    });
    var closeBtn = dlg.querySelector(".case-close");
    if (closeBtn) closeBtn.addEventListener("click", function () { closeModal(dlg); });
  });

  /* Gallery + lightbox */
  var gal = document.getElementById("galerie");
  var toggle = document.getElementById("gallery-toggle");
  var lb = document.getElementById("lightbox");
  var lbImg = lb && lb.querySelector("img");
  var lbCap = lb && lb.querySelector("p");
  var items = [];
  var idx = 0;
  var lastLbFocus = null;

  function galleryItems() {
    if (!gal) return [];
    return Array.prototype.slice.call(gal.querySelectorAll("button[data-full]")).filter(function (btn) {
      if (btn.classList.contains("gallery-extra") && gal && !gal.classList.contains("is-expanded")) return false;
      return true;
    });
  }
  function extraPhotoItems() {
    return Array.prototype.slice.call(document.querySelectorAll(".photo-strip button[data-full], .craiova-mini button[data-full], .craiova-more button[data-full]"));
  }
  function openAt(list, i) {
    items = list;
    if (!items.length || !lb) return;
    idx = (i + items.length) % items.length;
    var btn = items[idx];
    lbImg.src = btn.getAttribute("data-full");
    var img = btn.querySelector("img");
    lbImg.alt = (img && img.alt) || "";
    lbCap.textContent = btn.getAttribute("data-caption") || "";
    lb.hidden = false;
    lb.classList.add("is-open");
    lastLbFocus = document.activeElement;
    var close = lb.querySelector("[data-lb='close']");
    if (close) close.focus();
  }
  function closeLb() {
    if (!lb) return;
    lb.classList.remove("is-open");
    lb.hidden = true;
    if (lbImg) lbImg.removeAttribute("src");
    if (lastLbFocus && lastLbFocus.focus) lastLbFocus.focus();
  }
  if (gal) {
    gal.addEventListener("click", function (e) {
      var btn = e.target.closest("button[data-full]");
      if (!btn) return;
      var list = galleryItems();
      var i = list.indexOf(btn);
      if (i >= 0) openAt(list, i);
    });
  }
  document.querySelectorAll(".photo-strip, .craiova-mini, .craiova-more").forEach(function (scope) {
    scope.addEventListener("click", function (e) {
      var btn = e.target.closest("button[data-full]");
      if (!btn) return;
      var list = Array.prototype.slice.call(scope.querySelectorAll("button[data-full]"));
      var i = list.indexOf(btn);
      if (i >= 0) openAt(list, i);
    });
  });
  if (toggle && gal) {
    toggle.addEventListener("click", function () {
      var open = !gal.classList.contains("is-expanded");
      gal.classList.toggle("is-expanded", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.textContent = open ? (toggle.getAttribute("data-less") || "Voir moins") : (toggle.getAttribute("data-more") || "Voir plus");
    });
  }
  if (lb) {
    lb.addEventListener("click", function (e) {
      if (e.target === lb || (e.target.getAttribute && e.target.getAttribute("data-lb") === "close")) closeLb();
      if (e.target.getAttribute && e.target.getAttribute("data-lb") === "prev") openAt(items, idx - 1);
      if (e.target.getAttribute && e.target.getAttribute("data-lb") === "next") openAt(items, idx + 1);
    });
  }

  document.addEventListener("keydown", function (e) {
    var openDlg = document.querySelector("dialog.case-modal[open]");
    if (openDlg && e.key === "Escape") {
      e.preventDefault();
      closeModal(openDlg);
      return;
    }
    if (!lb || !lb.classList.contains("is-open")) return;
    if (e.key === "Escape") closeLb();
    if (e.key === "ArrowLeft") openAt(items, idx - 1);
    if (e.key === "ArrowRight") openAt(items, idx + 1);
  });

  /* Open folded blocks when arriving via hash aliases */
  function openTarget() {
    var id = decodeURIComponent(location.hash.slice(1));
    if (!id) return;
    var el = document.getElementById(id);
    if (!el) return;
    var d = el.closest("details");
    while (d) { d.open = true; d = d.parentElement && d.parentElement.closest("details"); }
  }
  window.addEventListener("hashchange", openTarget);
  openTarget();

  var links = Array.prototype.slice.call(document.querySelectorAll(".site-nav a"));
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var href = "#" + en.target.id;
        links.forEach(function (l) { l.classList.toggle("is-active", l.getAttribute("href") === href); });
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    ["apropos", "projets", "creations", "parcours", "presse", "contact"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) io.observe(el);
    });
  }
})();

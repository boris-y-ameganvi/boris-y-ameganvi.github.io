/* Proposition — maquette locale. Ouvre les blocs repliés quand on arrive par un lien interne. */
(function () {
  function openTarget() {
    var id = decodeURIComponent(location.hash.slice(1));
    if (!id) return;
    var el = document.getElementById(id);
    if (!el) return;
    var d = el.closest("details");
    while (d) { d.open = true; d = d.parentElement && d.parentElement.closest("details"); }
    el.querySelectorAll("details").forEach(function () {});
  }
  window.addEventListener("hashchange", openTarget);
  openTarget();
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a) return;
    var el = document.getElementById(a.getAttribute("href").slice(1));
    if (!el) return;
    var d = el.closest("details");
    while (d) { d.open = true; d = d.parentElement && d.parentElement.closest("details"); }
  }, true);
  window.addEventListener("beforeprint", function () {
    document.querySelectorAll("details.fold").forEach(function (d) { d.open = true; });
  });

  /* Lien actif dans la navigation */
  var links = Array.prototype.slice.call(document.querySelectorAll(".site-nav a"));
  var groups = {
    "#apropos": ["apropos", "expertises"],
    "#projets": ["realisations-cles", "community", "creations", "projets", "etudes-de-cas", "partenaires"],
    "#experiences": ["experiences", "international", "methode", "competences", "formation"],
    "#presse": ["presse", "references"],
    "#contact": ["contact"]
  };
  if ("IntersectionObserver" in window) {
    var map = {};
    Object.keys(groups).forEach(function (k) { groups[k].forEach(function (id) { map[id] = k; }); });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var key = map[en.target.id];
        links.forEach(function (l) { l.classList.toggle("is-active", l.getAttribute("href") === key); });
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    Object.keys(map).forEach(function (id) { var el = document.getElementById(id); if (el) io.observe(el); });
  }
})();

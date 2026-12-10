/* Scroll reveals for the static sections. Interactive parts live in assets/js/islands.js.
   Motion is only enabled when the head script added class m (no reduced-motion preference). */
(function () {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: 0.15, rootMargin: "0px 0px -6% 0px" });
  Array.prototype.forEach.call(document.querySelectorAll("[data-in]"), function (el) { io.observe(el); });
})();

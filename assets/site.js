(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var vis = function (el, cb) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { cb(e.isIntersecting, e.target); }); }, { threshold: 0.25 });
    io.observe(el);
  };

  /* reveals: only when motion is allowed (class m set in head). Otherwise the final state is already shown. */
  if (!reduced) {
    var rio = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); rio.unobserve(e.target); } });
    }, { threshold: 0.15, rootMargin: "0px 0px -6% 0px" });
    $$("[data-in], .wire").forEach(function (el) { rio.observe(el); });
    // headline masks up on load
    $$(".hero h1 i").forEach(function (e, i) {
      e.animate([{ transform: "translateY(105%)" }, { transform: "none" }], { delay: 100 + i * 110, duration: 750, easing: "cubic-bezier(.22,1,.36,1)", fill: "backwards" });
    });
  }

  /* ---------- hero live instrument ---------- */
  var hc = $("#hc");
  if (hc) {
    var cells = $$("#cells i"), bn = $("#bn"), bl2 = $("#bl2"), tip = $("#tip"), tipText = $("#tipText");
    var paint = function (left, wave, flash) {
      var filled = Math.round(left / 5);
      cells.forEach(function (c, i) {
        var on = wave != null ? i < wave : i < filled;
        c.className = on ? (wave == null && left <= 10 ? "r" : "f") : "";
        if (wave != null && Math.abs(i - wave) < 1.2) c.classList.add("w");
      });
      bn.textContent = left;
    };
    var fmt = function (s) { var h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = s % 60; return "resets in " + h + "h " + m + "m " + (x < 10 ? "0" : "") + x + "s"; };
    if (reduced) {
      paint(38); bl2.textContent = fmt(2472);
    } else {
      var CYC = 10400, DRAIN0 = 900, DRAIN = 4000, RESET = DRAIN0 + DRAIN + 300, WAVE = 900;
      var t0 = performance.now(), run = true, prevTip = false;
      vis(hc, function (v) { var was = run; run = v; if (v && !was) { t0 = performance.now() - (lastT || 0); requestAnimationFrame(tick); } });
      var lastT = 0, first = true;
      var tick = function (now) {
        if (!run) return;
        var el = now - t0, cyc = Math.floor(el / CYC), t = el - cyc * CYC;
        lastT = el; first = cyc === 0;
        var start = first ? 38 : 100, left, wave = null;
        if (t < DRAIN0) left = start;
        else if (t < DRAIN0 + DRAIN) left = Math.max(0, Math.round(start * (1 - (t - DRAIN0) / DRAIN)));
        else if (t < RESET) left = 0;
        else if (t < RESET + WAVE) { var p = (t - RESET) / WAVE; left = Math.round(100 * (1 - Math.pow(1 - p, 3))); wave = Math.min(20, (t - RESET) / 40); }
        else left = 100;
        if (t >= RESET + WAVE) wave = null;
        paint(left, wave);
        var secs = Math.max(0, 2472 - Math.floor(Math.min(t, RESET) / 1000));
        bl2.textContent = t < RESET ? fmt(secs) : "new window, resets 2:41p";
        var showTip = t > 2200 && t < 4400;
        if (showTip !== prevTip) { tip.classList.toggle("on", showTip); prevTip = showTip; }
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }
  }

  /* ---------- alert card: drains on scroll in, slider sets the warning level ---------- */
  var al = $("#alert");
  if (al) {
    var dots = $$("#adots i"), num = $("#anum"), rng = $("#thr"), out = $("#thrOut"), msg = $("#thrMsg");
    var LEFT = 38, shown = LEFT;
    var draw = function (cur) {
      var thr = +rng.value, filled = Math.round(cur / 5), zone = Math.round(thr / 5);
      dots.forEach(function (d, i) {
        d.className = (i < filled ? "f" : "") + (i < zone ? " z" : "");
      });
      num.textContent = Math.round(cur);
    };
    var say = function () {
      var thr = +rng.value;
      out.textContent = thr + "% left";
      msg.textContent = thr >= LEFT
        ? "Already below " + thr + "%, so you would be warned right now. Red cells are the warning zone."
        : "You get a warning at " + thr + "% left, and a reminder before the limit resets. Red cells are the warning zone.";
    };
    rng.addEventListener("input", function () { say(); draw(shown); });
    say();
    if (reduced) draw(LEFT);
    else {
      draw(100);
      var played = false;
      vis(al, function (v) {
        if (!v || played) return; played = true;
        var s = performance.now(), D = 1700;
        (function step(n) {
          var p = Math.min(1, (n - s) / D), e = 1 - Math.pow(1 - p, 3);
          shown = 100 - (100 - LEFT) * e; draw(shown);
          if (p < 1) requestAnimationFrame(step);
        })(s);
      });
    }
  }

  /* ---------- widget sizes morph ---------- */
  var wbox = $("#wbox");
  if (wbox) {
    var tabs = $$(".tab"), imgs = $$("img", wbox), idx = 0, timer = null, userPicked = false;
    var pick = function (i, byUser) {
      idx = i; if (byUser) { userPicked = true; clearInterval(timer); }
      tabs.forEach(function (t, k) { t.setAttribute("aria-selected", k === i ? "true" : "false"); t.tabIndex = k === i ? 0 : -1; });
      imgs.forEach(function (m, k) { m.classList.toggle("on", k === i); });
      wbox.dataset.size = tabs[i].dataset.size;
    };
    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () { pick(i, true); });
      t.addEventListener("keydown", function (e) {
        var n = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
        if (!n) return; e.preventDefault(); var j = (idx + n + tabs.length) % tabs.length; pick(j, true); tabs[j].focus();
      });
    });
    pick(0, false);
    if (!reduced) vis($("#wstage"), function (v) {
      clearInterval(timer);
      if (v && !userPicked) timer = setInterval(function () { pick((idx + 1) % tabs.length, false); }, 3200);
    });
  }

  /* ---------- theme swatches switch the live card ---------- */
  var tp = $("#tp");
  if (tp) {
    var sws = $$(".sw"), sidx = 0, stimer = null, spicked = false;
    var apply = function (i, byUser) {
      sidx = i; if (byUser) { spicked = true; clearInterval(stimer); }
      var s = sws[i], d = s.dataset;
      sws.forEach(function (x, k) { x.setAttribute("aria-checked", k === i ? "true" : "false"); x.tabIndex = k === i ? 0 : -1; });
      tp.style.setProperty("--tbg", d.bg); tp.style.setProperty("--thero", d.hero); tp.style.setProperty("--tink", d.ink);
      tp.style.setProperty("--tacc", d.acc); tp.style.setProperty("--ttile", d.tile); tp.style.setProperty("--ttext", d.text);
      $("#tname").textContent = s.textContent.trim() + " theme";
    };
    sws.forEach(function (s, i) {
      s.addEventListener("click", function () { apply(i, true); });
      s.addEventListener("keydown", function (e) {
        var n = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
        if (!n) return; e.preventDefault(); var j = (sidx + n + sws.length) % sws.length; apply(j, true); sws[j].focus();
      });
    });
    apply(0, false);
    if (!reduced) vis(tp, function (v) {
      clearInterval(stimer);
      if (v && !spicked) stimer = setInterval(function () { apply((sidx + 1) % sws.length, false); }, 2400);
    });
  }

  /* ---------- mini card numbers count up once ---------- */
  if (!reduced) {
    var mc = $(".mini");
    if (mc) {
      $$(".mt .v", mc).forEach(function (v) { v.dataset.t = v.textContent; v.textContent = "0"; });
      setTimeout(function () {
        var s = performance.now();
        (function step(n) {
          var p = Math.min(1, (n - s) / 900), e = 1 - Math.pow(1 - p, 3);
          $$(".mt .v", mc).forEach(function (v) { v.textContent = Math.round(+v.dataset.t * e); });
          if (p < 1) requestAnimationFrame(step);
        })(s);
      }, 600);
    }
  }
})();

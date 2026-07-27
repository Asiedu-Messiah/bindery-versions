/* ==========================================================================
   Bindery — course lesson switcher
   Clicking a lesson in the sidebar swaps the main panel's title, kicker,
   body copy, and progress bar. All content lives in data-* attributes on
   each .lesson button, so there's no separate data structure to keep in sync.
   ========================================================================== */

(function () {
  "use strict";

  var lessons = Array.prototype.slice.call(document.querySelectorAll(".lesson"));
  var title  = document.getElementById("cTitle");
  var kicker = document.getElementById("cKicker");
  var body   = document.getElementById("cBody");
  var pct    = document.getElementById("cPct");
  var bar    = document.getElementById("cBar");

  // Bail quietly if the course panel isn't on this page.
  if (!lessons.length || !title || !kicker || !body || !pct || !bar) return;

  function select(el) {
    lessons.forEach(function (x) { x.setAttribute("aria-current", "false"); });
    el.setAttribute("aria-current", "true");

    title.textContent  = el.dataset.title;
    kicker.textContent = el.dataset.kicker;
    body.textContent   = el.dataset.body;
    pct.textContent    = el.dataset.pct + "% watched";
    bar.style.width    = el.dataset.pct + "%";
  }

  lessons.forEach(function (el) {
    el.addEventListener("click", function () { select(el); });
  });
})();

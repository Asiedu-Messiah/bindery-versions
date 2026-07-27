/* ==========================================================================
   Bindery — testimonial rail
   A horizontally scrolling, scroll-snapping carousel of quote cards.
   Prev/next arrows and generated dots drive it; the scroll handler keeps
   the active dot in sync when the user swipes or scrolls by hand.
   ========================================================================== */

(function () {
  "use strict";

  var rail = document.getElementById("rail");
  var dots = document.getElementById("dots");
  var prev = document.getElementById("prev");
  var next = document.getElementById("next");

  // Bail quietly if the rail isn't on this page.
  if (!rail || !dots) return;

  var cards = Array.prototype.slice.call(rail.querySelectorAll(".voice"));
  if (!cards.length) return;

  var idx = 0;

  // Build one dot per card.
  cards.forEach(function (_, i) {
    var d = document.createElement("button");
    d.setAttribute("role", "tab");
    d.setAttribute("aria-label", "Quote " + (i + 1));
    d.setAttribute("aria-current", i === 0 ? "true" : "false");
    d.addEventListener("click", function () { go(i); });
    dots.appendChild(d);
  });

  function mark(i) {
    idx = i;
    Array.prototype.slice.call(dots.children).forEach(function (d, j) {
      d.setAttribute("aria-current", j === i ? "true" : "false");
    });
  }

  function go(i) {
    i = Math.max(0, Math.min(cards.length - 1, i));
    rail.scrollTo({ left: cards[i].offsetLeft - rail.offsetLeft, behavior: "smooth" });
    mark(i);
  }

  if (prev) prev.addEventListener("click", function () { go(idx - 1); });
  if (next) next.addEventListener("click", function () { go(idx + 1); });

  rail.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight") { e.preventDefault(); go(idx + 1); }
    if (e.key === "ArrowLeft")  { e.preventDefault(); go(idx - 1); }
  });

  // Keep the active dot in sync with manual scrolling / swiping.
  var tick;
  rail.addEventListener("scroll", function () {
    clearTimeout(tick);
    tick = setTimeout(function () {
      var mid = rail.scrollLeft + rail.clientWidth / 2;
      var near = 0, best = Infinity;
      cards.forEach(function (c, i) {
        var cMid = c.offsetLeft - rail.offsetLeft + c.clientWidth / 2;
        var d = Math.abs(cMid - mid);
        if (d < best) { best = d; near = i; }
      });
      mark(near);
    }, 90);
  });
})();

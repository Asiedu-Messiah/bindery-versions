/* ==========================================================================
   Bindery — shop builder
   Drives the interactive "pick what you'll sell" widget in the hero.
   Ticking a product toggles aria-pressed and re-renders the mock storefront.
   No dependencies, no build step.
   ========================================================================== */

(function () {
  "use strict";

  // Product catalog. Keys match the data-id on each .pick button.
  var catalog = {
    course:     { name: "Hand-building: the first 10 pots", kind: "Course",     price: "$149",   color: "#2F6B4F" },
    download:   { name: "Glaze recipe cards (PDF)",         kind: "Download",   price: "$24",    color: "#E0A340" },
    membership: { name: "Studio Club",                      kind: "Membership", price: "$12/mo", color: "#5C6B76" },
    coaching:   { name: "60-min kiln troubleshooting",      kind: "Session",    price: "$90",    color: "#B4553C" }
  };

  var list  = document.getElementById("shopItems");
  var count = document.getElementById("shopCount");
  var picks = Array.prototype.slice.call(document.querySelectorAll(".pick"));

  // Bail quietly if the builder markup isn't on this page.
  if (!list || !count || !picks.length) return;

  function isOn(button) {
    return button.getAttribute("aria-pressed") === "true";
  }

  function itemRow(data) {
    var row = document.createElement("div");
    row.className = "item";
    row.innerHTML =
      '<span class="swatch" style="background:' + data.color + '"></span>' +
      '<span><span class="item-name">' + data.name + '</span><br>' +
      '<span class="item-kind">' + data.kind + '</span></span>' +
      '<span class="item-price">' + data.price + '</span>';
    return row;
  }

  function emptyState() {
    var el = document.createElement("div");
    el.className = "empty";
    el.textContent = "Nothing listed yet. Tick something above to stock the shop.";
    return el;
  }

  function render() {
    var on = picks.filter(isOn);
    list.innerHTML = "";

    if (!on.length) {
      list.appendChild(emptyState());
      count.textContent = "empty";
      return;
    }

    on.forEach(function (button) {
      var data = catalog[button.dataset.id];
      if (data) list.appendChild(itemRow(data));
    });

    count.textContent = on.length + (on.length === 1 ? " item" : " items");
  }

  picks.forEach(function (button) {
    button.addEventListener("click", function () {
      button.setAttribute("aria-pressed", isOn(button) ? "false" : "true");
      render();
    });
  });

  render();
})();

// Copies typed fields and pill choices onto the right-hand summary.
// Runs without React, so the PC browser can update the summary too.
(function () {
  var on = "rounded-full px-4 py-2 text-sm bg-primary text-white";
  var off =
    "rounded-full px-4 py-2 text-sm border border-line text-heading hover:border-primary";

  function form() {
    return document.querySelector("[data-live]");
  }

  function field(root, name) {
    var node = root.querySelector('[data-field="' + name + '"]');
    return node ? node.value.trim() : "";
  }

  function chosen(root, group) {
    var node = root.querySelector('[data-pill="' + group + '"].is-on');
    return node ? node.getAttribute("data-value") || node.textContent.trim() : "";
  }

  function write(root, name, text, empty) {
    var node = root.querySelector('[data-out="' + name + '"]');
    if (!node) return;
    node.textContent = text || empty;
    if (text) {
      node.classList.remove("text-secondary");
      node.classList.add("text-heading");
    } else {
      node.classList.remove("text-heading");
      node.classList.add("text-secondary");
    }
  }

  function paint(btn, selected) {
    btn.className = selected ? on : off;
    if (selected) btn.classList.add("is-on");
    else btn.classList.remove("is-on");
  }

  function sync() {
    var root = form();
    if (!root) return;
    var kind = root.getAttribute("data-live");

    if (kind === "donate") {
      var amount = chosen(root, "amount") || "25,000";
      var other = field(root, "other");
      var shown =
        amount === "Other" ? (other ? "TZS " + other : "Other") : "TZS " + amount;
      var amountOut = root.querySelector('[data-out="amount"]');
      if (amountOut) amountOut.textContent = shown;
      var methodOut = root.querySelector('[data-out="method"]');
      if (methodOut) methodOut.textContent = "Method: " + (chosen(root, "method") || "M-Pesa");
      write(root, "name", field(root, "name"), "Name");
      write(root, "phone", field(root, "phone"), "Phone");
      write(root, "email", field(root, "email"), "Email");
      var extra = root.querySelector('[data-field="other"]');
      if (extra) extra.hidden = amount !== "Other";
    }

    if (kind === "volunteer") {
      write(root, "name", field(root, "name"), "Name");
      write(root, "phone", field(root, "phone"), "Phone");
      write(root, "email", field(root, "email"), "Email");
      write(root, "place", field(root, "place"), "Place");
      write(root, "help", chosen(root, "help"), "How you can help");
      write(root, "message", field(root, "message"), "Message");
    }

    if (kind === "partner") {
      write(root, "organization", field(root, "organization"), "Organization");
      write(root, "name", field(root, "name"), "Name");
      write(root, "phone", field(root, "phone"), "Phone");
      write(root, "email", field(root, "email"), "Email");
      write(root, "way", chosen(root, "way"), "How you would like to partner");
      write(root, "idea", field(root, "idea"), "Idea");
    }

    if (kind === "register") {
      write(root, "name", field(root, "name"), "Name");
      write(root, "phone", field(root, "phone"), "Phone");
      write(root, "email", field(root, "email"), "Email");
      write(root, "place", field(root, "place"), "Place");
      write(root, "area", chosen(root, "area"), "Focus area");
    }
  }

  function pick(btn) {
    var group = btn.getAttribute("data-pill");
    var root = form();
    if (!root || !group) return;
    var pills = root.querySelectorAll('[data-pill="' + group + '"]');
    for (var i = 0; i < pills.length; i++) paint(pills[i], pills[i] === btn);
    sync();
  }

  function arm() {
    document.addEventListener("input", sync);
    document.addEventListener("click", function (event) {
      var btn = event.target.closest("[data-pill]");
      if (btn) pick(btn);
    });
    sync();
    // React can redraw the form. Keep the summary in step with the fields.
    window.setInterval(sync, 200);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", arm);
  } else {
    arm();
  }
})();

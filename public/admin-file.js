// Shows, changes, or removes the report file on the admin form.
// Runs without React, so the PC browser can update the file name too.
(function () {
  function boxes() {
    return document.querySelectorAll("[data-report]");
  }

  function show(node, on) {
    if (!node) return;
    // Tailwind flex/grid can override the hidden attribute, so use the class.
    if (on) node.classList.remove("hidden");
    else node.classList.add("hidden");
  }

  function paint(root) {
    var name = root.querySelector("[data-name]");
    var empty = root.querySelector("[data-empty]");
    var actions = root.querySelector("[data-actions]");
    var hasFile = name && name.textContent;
    show(name, !!hasFile);
    show(empty, !hasFile);
    show(actions, !!hasFile);
  }

  function bind(root) {
    if (root.getAttribute("data-bound") === "1") return;
    root.setAttribute("data-bound", "1");

    var file = root.querySelector("[data-file]");
    var name = root.querySelector("[data-name]");
    var change = root.querySelector("[data-change]");
    var remove = root.querySelector("[data-remove]");

    if (change && file) {
      change.addEventListener("click", function () {
        file.click();
      });
    }

    if (file && name) {
      file.addEventListener("change", function () {
        var picked = file.files && file.files[0];
        if (!picked) return;
        name.textContent = picked.name;
        paint(root);
      });
    }

    if (remove && file && name) {
      remove.addEventListener("click", function () {
        file.value = "";
        name.textContent = "";
        paint(root);
      });
    }

    paint(root);
  }

  function check() {
    var nodes = boxes();
    for (var i = 0; i < nodes.length; i++) bind(nodes[i]);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", check);
  } else {
    check();
  }

  setInterval(check, 200);
})();

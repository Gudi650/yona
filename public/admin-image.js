// Shows, changes, or removes the program photo on the admin form.
// Runs without React, so the PC browser can update the photo too.
(function () {
  function box() {
    return document.querySelector("[data-image]");
  }

  function show(node, on) {
    if (!node) return;
    // Tailwind flex/grid can override the hidden attribute, so use the class.
    if (on) node.classList.remove("hidden");
    else node.classList.add("hidden");
  }

  function paint(root) {
    var preview = root.querySelector("[data-preview]");
    var empty = root.querySelector("[data-empty]");
    var actions = root.querySelector("[data-actions]");
    var hasPhoto = preview && preview.getAttribute("src");
    show(preview, !!hasPhoto);
    show(empty, !hasPhoto);
    show(actions, !!hasPhoto);
  }

  function bind(root) {
    if (root.getAttribute("data-bound") === "1") return;
    root.setAttribute("data-bound", "1");

    var file = root.querySelector("[data-file]");
    var preview = root.querySelector("[data-preview]");
    var change = root.querySelector("[data-change]");
    var remove = root.querySelector("[data-remove]");

    if (change && file) {
      change.addEventListener("click", function () {
        file.click();
      });
    }

    if (file && preview) {
      file.addEventListener("change", function () {
        var picked = file.files && file.files[0];
        if (!picked) return;
        preview.setAttribute("src", URL.createObjectURL(picked));
        paint(root);
      });
    }

    if (remove && file && preview) {
      remove.addEventListener("click", function () {
        file.value = "";
        preview.removeAttribute("src");
        paint(root);
      });
    }

    paint(root);
  }

  function check() {
    var root = box();
    if (root) bind(root);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", check);
  } else {
    check();
  }

  setInterval(check, 200);
})();

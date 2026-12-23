// Opens a gallery photo larger. Works on Impact and Gallery, including after a link click.
(function () {
  function view() {
    var box = document.getElementById("gallery-view");
    if (box) return box;

    box = document.createElement("div");
    box.id = "gallery-view";
    box.className = "gallery-view";
    box.innerHTML =
      '<div class="w-full max-w-[920px] text-center">' +
      '<img alt="" class="mx-auto" />' +
      '<p data-caption class="mt-4 text-sm text-white"></p>' +
      '<button type="button" data-close class="mt-5 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-heading">Close</button>' +
      "</div>";
    document.body.appendChild(box);

    box.addEventListener("click", function (event) {
      if (event.target === box || event.target.closest("[data-close]")) close();
    });

    return box;
  }

  function open(src, label) {
    var box = view();
    var img = box.querySelector("img");
    var caption = box.querySelector("[data-caption]");
    img.setAttribute("src", src);
    img.setAttribute("alt", label);
    caption.textContent = label;
    box.classList.add("is-open");
    document.documentElement.classList.add("gallery-open");
  }

  function close() {
    var box = document.getElementById("gallery-view");
    if (!box) return;
    box.classList.remove("is-open");
    document.documentElement.classList.remove("gallery-open");
  }

  function bind() {
    var items = document.querySelectorAll("[data-gallery]");
    for (var i = 0; i < items.length; i++) {
      if (items[i].getAttribute("data-bound") === "1") continue;
      items[i].setAttribute("data-bound", "1");
      items[i].addEventListener("click", function () {
        open(this.getAttribute("data-src"), this.getAttribute("data-label") || "");
      });
    }
  }

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") close();
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bind);
  } else {
    bind();
  }

  setInterval(bind, 200);
})();

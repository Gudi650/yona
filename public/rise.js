// Fades .rise blocks in once they sit on screen.
(function () {
  function shown(node) {
    var box = node.getBoundingClientRect();
    var view = window.innerHeight || document.documentElement.clientHeight;
    if (box.height <= 0) return false;
    var visible = Math.min(box.bottom, view) - Math.max(box.top, 0);
    return visible >= Math.min(box.height, 120) * 0.35;
  }

  function check() {
    var nodes = document.querySelectorAll(".rise");
    for (var i = 0; i < nodes.length; i++) {
      if (nodes[i].classList.contains("is-in")) continue;
      if (shown(nodes[i])) nodes[i].classList.add("is-in");
    }
  }

  function arm() {
    check();
    window.addEventListener("scroll", check, true);
    window.addEventListener("resize", check);
    window.setInterval(check, 200);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", arm);
  } else {
    arm();
  }
})();

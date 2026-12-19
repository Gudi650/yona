// Shows the Back to top button after the reader scrolls down.
(function () {
  function arm() {
    var btn = document.getElementById("back-to-top");
    if (!btn) return;

    function onScroll() {
      var y = window.scrollY || document.documentElement.scrollTop;
      if (y > 120) btn.classList.add("is-on");
      else btn.classList.remove("is-on");
    }

    btn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    onScroll();
    window.addEventListener("scroll", onScroll, true);
    window.setInterval(onScroll, 200);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", arm);
  } else {
    arm();
  }
})();

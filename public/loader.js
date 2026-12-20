// Shows the loading screen until the page is fully ready.
(function () {
  var started = Date.now();

  function loader() {
    return document.getElementById("site-loader");
  }

  function imagesReady() {
    var imgs = document.images;
    for (var i = 0; i < imgs.length; i++) {
      if (!imgs[i].complete) return false;
    }
    return true;
  }

  function hide() {
    var node = loader();
    if (node) node.classList.add("is-done");
  }

  function show() {
    var node = loader();
    if (!node) return;
    node.classList.remove("is-done");
    started = Date.now();
  }

  function finish() {
    var wait = Math.max(0, 700 - (Date.now() - started));
    window.setTimeout(hide, wait);
  }

  function waitUntilReady() {
    if (document.readyState === "complete" && imagesReady()) {
      finish();
      return;
    }
    window.setTimeout(waitUntilReady, 80);
  }

  function arm() {
    waitUntilReady();
    // If something stalls, still show the page.
    window.setTimeout(hide, 8000);

    document.addEventListener("click", function (event) {
      var link = event.target.closest("a");
      if (!link) return;
      if (link.target === "_blank") return;
      if (link.origin !== location.origin) return;
      var href = link.getAttribute("href") || "";
      if (!href || href.charAt(0) === "#") return;
      if (link.pathname === location.pathname && link.search === location.search) return;
      show();
      var from = location.href;
      var tries = 0;
      var timer = window.setInterval(function () {
        tries += 1;
        if (location.href !== from && imagesReady()) {
          window.clearInterval(timer);
          finish();
        } else if (tries > 80) {
          window.clearInterval(timer);
          hide();
        }
      }, 80);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", arm);
  } else {
    arm();
  }
})();

// Counts #impact-stats. Keeps going if the page redraws the numbers.
(function () {
  var running = false;

  function list() {
    return document.getElementById("impact-stats");
  }

  function onScreen(node) {
    var box = node.getBoundingClientRect();
    var view = window.innerHeight || document.documentElement.clientHeight;
    if (box.height <= 0) return false;
    var shown = Math.min(box.bottom, view) - Math.max(box.top, 0);
    return shown >= box.height * 0.35;
  }

  function write(progress) {
    var node = list();
    if (!node) return;
    var items = node.querySelectorAll("[data-count]");
    for (var i = 0; i < items.length; i++) {
      var target = Number(items[i].getAttribute("data-count"));
      var current = Math.round(target * progress);
      var text = String(current);
      if (items[i].getAttribute("data-group") === "1") {
        text = text.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
      }
      items[i].textContent = text;
    }
  }

  function run() {
    if (running) return;
    var node = list();
    if (!node) return;
    running = true;
    node.setAttribute("data-ran", "1");
    var begin = Date.now();
    var duration = 2200;
    var timer = window.setInterval(function () {
      var fresh = list();
      // The page replaced the row. Start the count on the new one.
      if (!fresh || fresh.getAttribute("data-ran") !== "1") {
        window.clearInterval(timer);
        running = false;
        return;
      }
      var t = Math.min((Date.now() - begin) / duration, 1);
      write(1 - Math.pow(1 - t, 3));
      if (t >= 1) window.clearInterval(timer);
    }, 30);
  }

  // Wait until the page has drawn the zeros, then count.
  function arm() {
    window.setTimeout(function () {
      window.setInterval(function () {
        var node = list();
        if (!node || node.getAttribute("data-ran") === "1") return;
        if (onScreen(node)) run();
      }, 100);
    }, 400);
  }

  if (document.readyState === "complete") arm();
  else window.addEventListener("load", arm);
})();

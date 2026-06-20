(function () {
  var el = document.getElementById('uptime-counter');
  if (!el) return;

  var start = Date.now();

  function pad(n) {
    return String(n).padStart(2, '0');
  }

  function tick() {
    var elapsed = Math.floor((Date.now() - start) / 1000);
    var h = Math.floor(elapsed / 3600);
    var m = Math.floor((elapsed % 3600) / 60);
    var s = elapsed % 60;
    el.textContent = pad(h) + ':' + pad(m) + ':' + pad(s);
  }

  tick();
  setInterval(tick, 1000);
})();

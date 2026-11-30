(function () {
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  // Keep the background video playing; pause only while the tab is hidden
  var video = document.getElementById('bgVideo');
  if (video) {
    video.muted = true;
    var p = video.play();
    if (p && p.catch) p.catch(function () {});
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) video.pause();
      else { var q = video.play(); if (q && q.catch) q.catch(function () {}); }
    });
  }

  // Inline PDF preview (iframe loads only when opened)
  document.querySelectorAll('.pdf-toggle').forEach(function (t) {
    t.addEventListener('click', function () {
      var item = t.closest('.pdf-item');
      var box = item.querySelector('.pdf-preview');
      var open = t.getAttribute('aria-expanded') === 'true';
      if (!open) {
        var f = box.querySelector('iframe');
        if (!f.src) f.src = f.getAttribute('data-src');
      }
      t.setAttribute('aria-expanded', String(!open));
      box.hidden = open;
      item.classList.toggle('open', !open);
    });
  });

  // One-click "Copy Link" buttons
  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text; ta.setAttribute('readonly', '');
    ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(ta);
    return ok;
  }
  document.querySelectorAll('[data-copy]').forEach(function (btn) {
    var label = btn.innerHTML;
    btn.addEventListener('click', function () {
      var url = btn.getAttribute('data-copy');
      var done = function (ok) {
        btn.innerHTML = ok ? '<i class="fas fa-check"></i> Copied!' : '<i class="fas fa-triangle-exclamation"></i> Copy failed';
        btn.classList.toggle('copied', ok);
        setTimeout(function () { btn.innerHTML = label; btn.classList.remove('copied'); }, 1800);
      };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(url).then(function () { done(true); }, function () { done(fallbackCopy(url)); });
      } else {
        done(fallbackCopy(url));
      }
    });
  });
})();

// Round 3: footer year, theme toggle (remembers the choice, defaults to the system setting).
(function () {
  var root = document.documentElement;
  function saved() { try { return localStorage.getItem('ad-theme'); } catch (e) { return null; } }
  function save(v) { try { localStorage.setItem('ad-theme', v); } catch (e) {} }
  var s = saved();
  if (s) root.setAttribute('data-theme', s);
  function current() {
    return root.getAttribute('data-theme') || (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  }
  document.addEventListener('DOMContentLoaded', function () {
    var y = document.getElementById('year');
    if (y) y.textContent = new Date().getFullYear();
    var nav = document.querySelector('.site-header nav');
    if (!nav) return;
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'theme-toggle';
    function label() { b.textContent = current() === 'dark' ? 'Light mode' : 'Dark mode'; b.setAttribute('aria-label', 'Switch to ' + (current() === 'dark' ? 'light' : 'dark') + ' mode'); }
    label();
    b.addEventListener('click', function () {
      var n = current() === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', n); save(n); label();
    });
    nav.appendChild(b);
  });
})();

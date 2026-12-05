/* Nút nổi "Về trang chủ HPEduVerse" dùng chung cho mọi trang con.
   Gắn bằng một dòng trước </body>:
     <script src="../../js/ve-trang-chu.js" data-home="../../index.html" data-pos="bl" defer></script>
   data-home : đường dẫn tương đối tới trang chủ
   data-pos  : góc đặt nút: bl (dưới trái, mặc định) | br | tl | tr
   data-x/y  : khoảng cách tới mép, đơn vị px (mặc định 16)
   data-pos-m, data-x-m, data-y-m : như trên nhưng cho màn hình ≤ 767px (để tránh thanh công cụ của module)
   Không đụng tới mã của module: chỉ thêm một thẻ <a> nằm trên cùng. */
(function () {
  var s = document.currentScript;
  if (!s || document.getElementById('hpev-home')) return;
  var home = s.getAttribute('data-home') || '/';
  var css = document.createElement('style');
  css.textContent =
    '#hpev-home{position:fixed;z-index:2147483000;display:flex;align-items:center;gap:0;height:40px;min-width:40px;padding:0 10px;' +
    'border-radius:999px;background:#0B2B4D;color:#fff;font:600 14px/1 "Be Vietnam Pro",system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;' +
    'text-decoration:none;box-shadow:0 2px 10px rgba(0,0,0,.28);border:1px solid rgba(255,255,255,.25);opacity:.92;' +
    'transition:opacity .2s,gap .2s,padding .2s,background .2s}' +
    '#hpev-home:hover,#hpev-home:focus-visible{opacity:1;gap:8px;padding:0 14px 0 10px;background:#FF6036;color:#0B2B4D}' +
    '#hpev-home:focus-visible{outline:3px solid #FF6036;outline-offset:2px}' +
    '#hpev-home svg{width:20px;height:20px;flex:none}' +
    '#hpev-home span{max-width:0;overflow:hidden;white-space:nowrap;transition:max-width .25s}' +
    '#hpev-home:hover span,#hpev-home:focus-visible span{max-width:200px}' +
    '@media print{#hpev-home{display:none}}';
  var a = document.createElement('a');
  a.id = 'hpev-home';
  a.href = home;
  a.setAttribute('aria-label', 'Về trang chủ HPEduVerse');
  a.title = 'Về trang chủ HPEduVerse';
  a.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h5v-6h4v6h5V9.5"/></svg><span>Trang chủ HPEduVerse</span>';
  // Vị trí đặt bằng CSS để đổi được theo cỡ màn hình
  function place(p, px, py) {
    p = p.split('');
    return (p[0] === 't' ? 'top:' : 'bottom:') + py + 'px;' + (p[1] === 'r' ? 'right:' : 'left:') + px + 'px;' +
      (p[0] === 't' ? 'bottom:auto;' : 'top:auto;') + (p[1] === 'r' ? 'left:auto;' : 'right:auto;');
  }
  var g = function (k, d) { return s.getAttribute(k) || d; };
  css.textContent += '#hpev-home{' + place(g('data-pos', 'bl'), g('data-x', 16), g('data-y', 16)) + '}' +
    '@media (max-width:767px){#hpev-home{' + place(g('data-pos-m', g('data-pos', 'bl')), g('data-x-m', g('data-x', 16)), g('data-y-m', g('data-y', 16))) + '}}';
  function add() { document.head.appendChild(css); document.body.appendChild(a); }
  if (document.body) add(); else document.addEventListener('DOMContentLoaded', add);
})();

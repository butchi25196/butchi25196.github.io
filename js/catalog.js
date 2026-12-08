/* Mục lục bài học MathLab / ScienceLab: đọc HP_LESSONS (js/lessons-data.js), lọc theo lớp và từ khóa. */
(function () {
  'use strict';
  var lab = document.body.dataset.lab;               // 'mathlab' | 'sciencelab'
  var all = (window.HP_LESSONS || {})[lab] || [];
  var base = '../modules/hpedulearn/';
  var $ = function (s) { return document.querySelector(s); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var norm = function (s) { return String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/gi, 'd').toLowerCase(); };
  var grades = [6, 7, 8, 9].filter(function (g) { return all.some(function (x) { return x.lop === g; }); });
  // Vào thẳng một lớp bằng địa chỉ #lop-7
  var m = /lop-(\d)/.exec(location.hash), cur = m && grades.indexOf(+m[1]) > -1 ? +m[1] : 0, k = '';

  $('#tabs').innerHTML = '<button type="button" role="tab" data-g="0" aria-selected="' + (!cur) + '">Tất cả <small>' + all.length + '</small></button>' +
    grades.map(function (g) { return '<button type="button" role="tab" data-g="' + g + '" aria-selected="' + (g === cur) + '">Lớp ' + g + ' <small>' + all.filter(function (x) { return x.lop === g; }).length + '</small></button>'; }).join('');

  function render() {
    var list = all.filter(function (x) { return (!cur || x.lop === cur) && (!k || norm(x.ten + ' bai ' + x.bai).indexOf(k) > -1); });
    var html = grades.filter(function (g) { return !cur || g === cur; }).map(function (g) {
      var items = list.filter(function (x) { return x.lop === g; });
      if (!items.length) return '';
      return '<section class="grade"><h2>Lớp ' + g + '</h2><ol>' + items.map(function (x) {
        var href = base + x.path.split('/').map(encodeURIComponent).join('/');
        return '<li><a href="' + href + '">' +
          (x.anh ? '<span class="th"><img src="../assets/thumbs/' + esc(x.anh) + '" width="480" height="300" alt="" loading="lazy" decoding="async"></span>' : '') +
          '<span class="meta"><span class="no">' + (x.bai ? 'Bài ' + x.bai : '') + '</span>' +
          (x.thucHanh ? '<span class="pill">Thực hành</span>' : '') + '</span><span class="t">' + esc(x.ten) + '</span></a></li>';
      }).join('') + '</ol></section>';
    }).join('');
    $('#list').innerHTML = html || '<p class="none">Không có bài nào khớp với từ khóa.</p>';
  }
  $('#tabs').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    cur = +b.dataset.g;
    history.replaceState(null, '', cur ? '#lop-' + cur : location.pathname);
    document.querySelectorAll('#tabs button').forEach(function (x) { x.setAttribute('aria-selected', String(x === b)); });
    render();
  });
  $('#lq').addEventListener('input', function (e) { k = norm(e.target.value.trim()); render(); });
  render();
})();

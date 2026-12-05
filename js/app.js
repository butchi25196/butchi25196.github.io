/* HPEduVerse – dựng trang chủ từ HP_MODULES (js/modules.js). Không cần sửa tệp này khi thêm module. */
(function () {
  'use strict';
  var MODS = window.HP_MODULES || [];
  var SITE = window.HP_SITE || {};
  var NHOM = { learn: 'HPEdu Learn', explore: 'HPEdu Explore' };
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var done = function (m) { return m.trangThai === 'hoan-thanh' && m.duongDan; };

  /* Thông báo ngắn */
  var toastEl = $('#toast'), toastT;
  function toast(msg) {
    toastEl.textContent = msg; toastEl.classList.add('show');
    clearTimeout(toastT); toastT = setTimeout(function () { toastEl.classList.remove('show'); }, 2600);
  }

  var LESSONS = window.HP_LESSONS || {};
  var ICON = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  /* Lối vào theo lớp cho MathLab/ScienceLab: số bài thật từ lessons-data.js */
  function gradeLinks(m) {
    var ls = LESSONS[m.id]; if (!ls) return '';
    return '<div class="grades" aria-label="Vào theo lớp">' + [6, 7, 8, 9].map(function (g) {
      var n = ls.filter(function (x) { return x.lop === g; }).length;
      return n ? '<a href="' + esc(m.duongDan) + '#lop-' + g + '">Lớp ' + g + ' <small>' + n + ' bài</small></a>' : '';
    }).join('') + '</div>';
  }

  /* Thẻ lớn cho module đã hoàn thành: ảnh, 3 con số, 3 tính năng */
  function featureCard(m) {
    return '<li><article class="card fcard" data-id="' + esc(m.id) + '">' +
      '<a class="thumb" href="' + esc(m.duongDan) + '" data-open="' + esc(m.id) + '" tabindex="-1" aria-hidden="true"><img src="' + esc(m.anh) + '" width="640" height="400" loading="lazy" decoding="async" alt=""></a>' +
      '<div class="body">' +
        '<div class="tags"><span class="tag">' + esc(m.loai) + '</span><span class="tag grade">' + esc(m.khoiLop) + '</span><span class="tag grade">' + esc(m.mon) + '</span></div>' +
        '<h3>' + esc(m.ten) + '</h3>' +
        '<p class="desc">' + esc(m.moTa) + '</p>' +
        (m.soLieu ? '<dl class="nums">' + m.soLieu.map(function (x) { return '<div><dt>' + esc(x[0]) + '</dt><dd>' + esc(x[1]) + '</dd></div>'; }).join('') + '</dl>' : '') +
        (m.tinhNang ? '<ul class="feats">' + m.tinhNang.map(function (t) { return '<li>' + ICON + '<span>' + esc(t) + '</span></li>'; }).join('') + '</ul>' : '') +
        gradeLinks(m) +
        '<div class="foot"><span class="status">Đã hoàn thành</span>' +
        '<a class="open" href="' + esc(m.duongDan) + '" data-open="' + esc(m.id) + '" aria-label="Mở ' + esc(m.ten) + '">Mở <span aria-hidden="true">→</span></a></div>' +
      '</div></article></li>';
  }

  /* Thẻ gọn cho module sắp ra mắt: mờ nhẹ, nút khóa, không liên kết */
  function soonCard(m) {
    return '<li><article class="card scard is-soon" data-id="' + esc(m.id) + '">' +
      '<div class="thumb"><img src="' + esc(m.anh) + '" width="640" height="400" loading="lazy" decoding="async" alt=""></div>' +
      '<div class="body"><span class="badge-soon">Sắp ra mắt</span>' +
        '<h3>' + esc(m.ten) + '</h3><p class="desc">' + esc(m.moTa) + '</p>' +
        '<div class="foot"><span class="tag grade">' + esc(m.khoiLop) + '</span><button class="open" type="button" disabled aria-disabled="true">Chưa mở</button></div>' +
      '</div></article></li>';
  }

  ['learn', 'explore'].forEach(function (g) {
    var list = MODS.filter(function (m) { return m.nhom === g; });
    $('[data-grid="' + g + '"]').innerHTML = list.filter(done).map(featureCard).join('');
    var soon = list.filter(function (m) { return !done(m); });
    $('[data-soon="' + g + '"]').innerHTML = soon.map(soonCard).join('');
    $('[data-soon-title="' + g + '"]').hidden = !soon.length;
  });

  /* Khối hai nhánh ngay dưới hero */
  var TAG = { learn: 'Học tập tương tác', explore: 'Khám phá tri thức' };
  var CAU = {
    learn: 'Mô phỏng bám theo từng bài SGK. Học sinh tự kéo, đo, chỉnh thông số để hiểu khái niệm, rồi làm kiểm tra nhanh.',
    explore: 'Bảo tàng và không gian 3D đi lại như thật: hiện vật, thuyết minh, hành trình câu hỏi và chứng nhận.'
  };
  var totalLessons = Object.keys(LESSONS).reduce(function (n, k) { return n + LESSONS[k].length; }, 0);
  var countOk = function (g) { return MODS.filter(function (m) { return m.nhom === g && done(m); }).length; };
  var countSoon = function (g) { return MODS.filter(function (m) { return m.nhom === g && !done(m); }).length; };
  var BRANCH_NUMS = {
    learn: [[totalLessons, 'trang mô phỏng'], ['6–9', 'khối lớp'], [countOk('learn'), 'phòng lab đang mở']],
    explore: [[countOk('explore'), 'không gian 3D đang mở'], ['20', 'phòng trưng bày 3D'], [countSoon('explore'), 'không gian sắp ra mắt']]
  };
  ['learn', 'explore'].forEach(function (g) {
    var list = MODS.filter(function (m) { return m.nhom === g; });
    $('#branch-' + g).innerHTML = '<div class="branch-in">' +
      '<div class="lockup"><p class="name">HPEdu ' + (g === 'learn' ? 'Learn' : 'Explore') + '</p><i></i><p>' + TAG[g] + '</p></div>' +
      '<p class="say">' + CAU[g] + '</p>' +
      '<dl class="nums">' + BRANCH_NUMS[g].map(function (x) { return '<div><dt>' + esc(x[0]) + '</dt><dd>' + esc(x[1]) + '</dd></div>'; }).join('') + '</dl>' +
      '<ul class="chips">' + list.map(function (m) {
        return done(m) ? '<li><a href="' + esc(m.duongDan) + '" data-open="' + esc(m.id) + '">' + esc(m.ten) + '</a></li>' : '<li><span>' + esc(m.ten) + ' · sắp ra mắt</span></li>';
      }).join('') + '</ul>' +
      '<a class="btn ' + (g === 'learn' ? 'btn-navy' : 'btn-primary') + '" href="#' + g + '">Xem HPEdu ' + (g === 'learn' ? 'Learn' : 'Explore') + ' <span aria-hidden="true">↓</span></a>' +
    '</div>';
  });

  /* Con số ở hero */
  $('#hero-stats').innerHTML = [[totalLessons, 'trang mô phỏng Toán, KHTN'], [countOk('explore'), 'không gian 3D'], [MODS.filter(done).length, 'module đang dùng được']]
    .map(function (x) { return '<li><b>' + x[0] + '</b> ' + esc(x[1]) + '</li>'; }).join('');

  /* Lộ trình */
  ['hoan-thanh', 'sap-ra-mat'].forEach(function (st) {
    var list = MODS.filter(function (m) { return (st === 'hoan-thanh') === !!done(m); });
    $('[data-lane="' + st + '"]').innerHTML = list.map(function (m) {
      return '<li><i class="' + m.nhom + '" aria-hidden="true"></i><span>' + esc(m.ten) + '</span><small>' + NHOM[m.nhom] + '</small></li>';
    }).join('');
    $('[data-lane-count="' + st + '"]').textContent = list.length + ' module';
  });

  /* Trạng thái tải khi bấm Mở: tất cả module mở cùng tab */
  document.addEventListener('click', function (e) {
    var a = e.target.closest('[data-open]');
    if (a && !e.ctrlKey && !e.metaKey && !e.shiftKey) {
      var btn = a.classList.contains('open') ? a : null;
      if (btn) { btn.setAttribute('aria-busy', 'true'); btn.innerHTML = '<span class="spin" aria-hidden="true"></span>Đang mở…'; }
      toast('Đang mở ' + (MODS.find(function (m) { return m.id === a.dataset.open; }) || {}).ten + '…');
    }
    var s = e.target.closest('.card.is-soon');
    if (s) toast('Module này đang phát triển, chưa mở được.');
  });
  // Quay lại bằng nút Back: trả nút về trạng thái thường
  window.addEventListener('pageshow', function () {
    document.querySelectorAll('.open[aria-busy]').forEach(function (b) { b.removeAttribute('aria-busy'); b.innerHTML = 'Mở <span aria-hidden="true">→</span>'; });
  });

  /* Tìm nhanh module */
  var q = $('#q'), box = $('#q-results'), sel = -1, hits = [];
  var norm = function (s) { return String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'd').toLowerCase(); };
  function search() {
    var k = norm(q.value.trim());
    hits = !k ? [] : MODS.filter(function (m) { return norm([m.ten, m.moTa, m.mon, m.khoiLop, m.loai, NHOM[m.nhom]].join(' ')).indexOf(k) > -1; });
    // Lọc luôn lưới thẻ bên dưới
    document.querySelectorAll('.card').forEach(function (c) {
      c.parentNode.classList.toggle('is-hidden', !!k && !hits.some(function (m) { return m.id === c.dataset.id; }));
      c.parentNode.style.display = c.parentNode.classList.contains('is-hidden') ? 'none' : '';
    });
    ['learn', 'explore'].forEach(function (g) {
      $('[data-empty="' + g + '"]').classList.toggle('show', !!k && !hits.some(function (m) { return m.nhom === g; }));
    });
    sel = hits.length ? 0 : -1;
    box.innerHTML = !k ? '' : hits.length ? hits.map(function (m, i) {
      return '<li role="option"><a href="' + (done(m) ? esc(m.duongDan) : '#' + m.nhom) + '" ' + (done(m) ? 'data-open="' + esc(m.id) + '"' : '') + ' aria-selected="' + (i === sel) + '">' +
        esc(m.ten) + '<small>' + (done(m) ? NHOM[m.nhom] : 'Sắp ra mắt') + '</small></a></li>';
    }).join('') : '<li><span>Không tìm thấy module phù hợp.</span></li>';
    box.classList.toggle('open', !!k); q.setAttribute('aria-expanded', String(!!k));
  }
  q.addEventListener('input', search);
  q.addEventListener('keydown', function (e) {
    var links = box.querySelectorAll('a');
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault(); if (!links.length) return;
      sel = (sel + (e.key === 'ArrowDown' ? 1 : -1) + links.length) % links.length;
      links.forEach(function (l, i) { l.setAttribute('aria-selected', String(i === sel)); });
    } else if (e.key === 'Enter' && links[sel]) { e.preventDefault(); links[sel].click(); }
    else if (e.key === 'Escape') { q.value = ''; search(); q.blur(); }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === '/' && document.activeElement !== q && !/input|textarea/i.test(document.activeElement.tagName)) { e.preventDefault(); q.focus(); }
  });
  document.addEventListener('click', function (e) { if (!e.target.closest('.search')) { box.classList.remove('open'); q.setAttribute('aria-expanded', 'false'); } });
  q.addEventListener('focus', function () { if (q.value.trim()) { box.classList.add('open'); q.setAttribute('aria-expanded', 'true'); } });

  /* Menu trên màn hình hẹp */
  var nav = $('#nav'), mb = $('#menu-btn');
  mb.addEventListener('click', function () { var o = nav.classList.toggle('open'); mb.setAttribute('aria-expanded', String(o)); mb.setAttribute('aria-label', o ? 'Đóng menu' : 'Mở menu'); });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) { nav.classList.remove('open'); mb.setAttribute('aria-expanded', 'false'); } });

  /* Chân trang: liên hệ, bản quyền */
  var c = SITE.lienHe || {}, rows = [];
  rows.push('<li><a href="https://' + esc(SITE.tenMien) + '">' + esc(SITE.tenMien) + '</a></li>');
  if (c.email) rows.push('<li><a href="mailto:' + esc(c.email) + '">' + esc(c.email) + '</a></li>');
  if (c.facebook) rows.push('<li><a href="' + esc(c.facebook) + '" rel="noopener">Facebook</a></li>');
  $('#contact').innerHTML = rows.join('');
  $('#copyright').textContent = '© ' + new Date().getFullYear() + ' ' + SITE.ten;
})();

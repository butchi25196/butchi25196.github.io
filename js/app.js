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

  /* Thẻ module */
  function card(m) {
    var ok = done(m);
    var btn = ok
      ? '<a class="open" href="' + esc(m.duongDan) + '" data-open="' + esc(m.id) + '" aria-label="Mở ' + esc(m.ten) + '">Mở <span aria-hidden="true">→</span></a>'
      : '<button class="open" type="button" disabled aria-disabled="true" data-soon="' + esc(m.id) + '">Chưa mở</button>';
    return '<li><article class="card' + (ok ? '' : ' is-soon') + '" data-id="' + esc(m.id) + '">' +
      (ok ? '' : '<span class="badge-soon">Sắp ra mắt</span>') +
      '<div class="thumb"><img src="' + esc(m.anh) + '" width="640" height="400" loading="lazy" decoding="async" alt=""></div>' +
      '<div class="body">' +
        '<div class="tags"><span class="tag">' + esc(m.loai) + '</span><span class="tag grade">' + esc(m.khoiLop) + '</span></div>' +
        '<h3>' + esc(m.ten) + '</h3>' +
        '<p class="desc">' + esc(m.moTa) + '</p>' +
        '<div class="foot"><span class="status">' + (ok ? 'Đã hoàn thành' : 'Đang phát triển') + '</span>' + btn + '</div>' +
      '</div></article></li>';
  }

  ['learn', 'explore'].forEach(function (g) {
    var list = MODS.filter(function (m) { return m.nhom === g; });
    // Module hoàn thành đứng trước, sắp ra mắt đứng sau
    list.sort(function (a, b) { return (done(b) ? 1 : 0) - (done(a) ? 1 : 0); });
    $('[data-grid="' + g + '"]').innerHTML = list.map(card).join('');
    var n = list.filter(done).length;
    $('[data-count="' + g + '"]').textContent = n + ' đã hoàn thành · ' + (list.length - n) + ' sắp ra mắt';
  });

  /* Sơ đồ hệ sinh thái ở hero */
  $('#eco').innerHTML = ['learn', 'explore'].map(function (g) {
    var items = MODS.filter(function (m) { return m.nhom === g; }).map(function (m) {
      return done(m)
        ? '<li><a href="' + esc(m.duongDan) + '" data-open="' + esc(m.id) + '">' + esc(m.ten) + '<small>' + esc(m.loai) + '</small></a></li>'
        : '<li><span>' + esc(m.ten) + '<small>Sắp ra mắt</small></span></li>';
    }).join('');
    return '<div class="eco-col ' + g + '"><h2><i></i>' + NHOM[g] + '</h2><ul class="eco-list">' + items + '</ul></div>';
  }).join('');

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
  $('#copyright').textContent = '© ' + new Date().getFullYear() + ' ' + SITE.ten + ' · Năm học ' + SITE.namHoc;
})();

/**
 * manawi.online - halaman pembungkus.
 * Tempel URL aplikasi web dari Apps Script (berakhiran /exec) di antara tanda kutip.
 */
var URL_APLIKASI = 'https://script.google.com/macros/s/AKfycbyswJNTTo6EhLycPpxKfOuV9SR9L8zlBi9qdaeFKZm8D_Fab2LHsApL8IXIdIcPqZRS/exec';

(function () {
  'use strict';
  var bingkai = document.getElementById('aplikasi'), info = document.getElementById('info'), pesan = document.getElementById('pesan'), selesai = false;
  function tampil(teks) { info.classList.add('gagal'); pesan.textContent = teks; }

  // Tolak jika halaman ini ditempel di situs lain. GitHub Pages tidak bisa mengirim header pelarangnya.
  if (window.top !== window.self) { tampil('Buka Manawi langsung di https://manawi.online'); return; }

  URL_APLIKASI = URL_APLIKASI.trim();
  if (!/^https:\/\/script\.google\.com\/(a\/[^\/]+\/)?macros\/(a\/[^\/]+\/)?s\/[\w-]+\/exec$/.test(URL_APLIKASI)) {
    tampil('Aplikasi belum terhubung. Isi URL_APLIKASI di file manawi.js dengan alamat yang berakhiran /exec.');
    return;
  }

  // Aplikasi menitipkan tanda login di sini, karena browser bisa menghapus penyimpanan milik iframe.
  function dariAplikasi(e) {
    if (!/^https:\/\/[a-z0-9-]+\.googleusercontent\.com$/.test(e.origin)) return false;
    for (var w = e.source, i = 0; w && i < 6; i++) { if (w === bingkai.contentWindow) return true; if (w === w.parent) return false; w = w.parent; }
    return false;
  }
  window.addEventListener('message', function (e) {
    var d = e.data;
    if (!d || typeof d !== 'object' || !d.manawi || !dariAplikasi(e)) return;
    if (d.manawi === 'baca') {
      var t = ''; try { t = localStorage.getItem('manawi') || ''; } catch (x) {}
      e.source.postMessage({ manawi: 'token', nilai: t }, e.origin);
    } else if (d.manawi === 'tulis' && typeof d.nilai === 'string') {
      try { /^[a-f0-9]{64}$/.test(d.nilai) ? localStorage.setItem('manawi', d.nilai) : localStorage.removeItem('manawi'); } catch (x) {}
    }
  });

  bingkai.addEventListener('load', function () { selesai = true; info.hidden = true; bingkai.classList.add('siap'); });
  bingkai.src = URL_APLIKASI;
  setTimeout(function () { if (!selesai) tampil('Aplikasi belum terbuka. Periksa internet Anda, lalu muat ulang halaman ini.'); }, 25000);
})();

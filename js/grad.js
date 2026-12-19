/* 졸업식 꽃다발 예약 띠 · 팝업. 2027-02-28 23:59(한국 시각)까지만 보이고, 그 뒤에는 아무것도 넣지 않는다. */
(function () {
  if (Date.now() >= Date.parse('2027-03-01T00:00:00+09:00')) return;

  var band = document.createElement('a');
  band.className = 'grad-band';
  band.href = '/graduation/';
  band.innerHTML = '졸업식 꽃다발 예약 중 <b>예약 안내 보기 →</b>';
  var header = document.querySelector('.bar');
  if (header) header.parentNode.insertBefore(band, header);

  if (location.pathname.indexOf('/graduation') === 0) return;
  function get(store, key) { try { return window[store].getItem(key); } catch (e) { return null; } }
  function set(store, key, value) { try { window[store].setItem(key, value); } catch (e) {} }
  if (get('sessionStorage', 'gradPopClosed') || Date.now() < Number(get('localStorage', 'gradPopUntil'))) return;

  var pop = document.createElement('dialog');
  if (!pop.showModal) return;
  pop.className = 'grad-pop';
  pop.setAttribute('aria-labelledby', 'grad-pop-title');
  pop.innerHTML =
    '<img src="/img/graduation-3.jpg" alt="분홍 거베라와 살구색 장미를 모은 졸업 꽃다발">' +
    '<div class="grad-pop-body">' +
      '<h2 id="grad-pop-title">졸업식 꽃다발<br>예약 안내</h2>' +
      '<ul class="points"><li>3만 8천원부터</li><li>네이버 예약으로만</li><li>무인 픽업 오전 8시 ~ 밤 10시</li></ul>' +
      '<a class="btn" href="/graduation/">예약 안내 보기</a>' +
    '</div>' +
    '<div class="grad-pop-close"><button type="button" data-day>오늘 하루 안 보기</button><button type="button" data-close>닫기</button></div>';
  pop.addEventListener('click', function (e) {
    if (e.target.hasAttribute('data-day')) { set('localStorage', 'gradPopUntil', Date.now() + 86400000); pop.close(); }
    else if (e.target.hasAttribute('data-close') || e.target === pop) pop.close();
  });
  pop.addEventListener('close', function () { set('sessionStorage', 'gradPopClosed', '1'); });
  document.body.appendChild(pop);
  pop.showModal();
})();

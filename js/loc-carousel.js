(function () {
  function initOne(carousel) {
    var idx = carousel.getAttribute('data-carousel');
    var slidesEl = document.getElementById('loc-slides-' + idx);
    var dotsEl = document.getElementById('loc-dots-' + idx);
    if (!slidesEl) return;
    if (slidesEl.dataset.initialized === 'true') return;

    var realCount = slidesEl.children.length;
    if (realCount === 0) return;
    slidesEl.dataset.initialized = 'true';

    var dots = dotsEl ? Array.prototype.slice.call(dotsEl.querySelectorAll('.loc-dot')) : [];
    var cur = 0;
    var pos = 1;
    var busy = false;

    if (realCount > 1) {
      slidesEl.appendChild(slidesEl.children[0].cloneNode(true));
      slidesEl.insertBefore(slidesEl.children[realCount - 1].cloneNode(true), slidesEl.children[0]);
    }

    slidesEl.style.transition = 'none';
    slidesEl.style.transform = realCount > 1 ? 'translateX(-100%)' : 'translateX(0)';

    function updateDots(i) {
      dots.forEach(function (d, j) {
        d.classList.toggle('is-active', j === i);
      });
    }

    function move(newPos, instant) {
      if (instant) {
        slidesEl.style.transition = 'none';
        void slidesEl.offsetWidth;
      } else {
        slidesEl.style.transition = 'transform 0.35s ease';
      }
      slidesEl.style.transform = 'translateX(-' + newPos * 100 + '%)';
      pos = newPos;
    }

    function next() {
      if (!busy && realCount > 1) {
        busy = true;
        move(pos + 1, false);
      }
    }

    function prev() {
      if (!busy && realCount > 1) {
        busy = true;
        move(pos - 1, false);
      }
    }

    slidesEl.addEventListener('transitionend', function (e) {
      if (e.propertyName !== 'transform') return;
      if (pos === realCount + 1) {
        cur = 0;
        move(1, true);
      } else if (pos === 0) {
        cur = realCount - 1;
        move(realCount, true);
      } else {
        cur = pos - 1;
      }
      updateDots(cur);
      busy = false;
    });

    Array.prototype.forEach.call(carousel.querySelectorAll('.loc-carousel__btn'), function (btn) {
      btn.addEventListener('click', function () {
        btn.getAttribute('data-dir') === 'prev' ? prev() : next();
      });
    });

    dots.forEach(function (dot, i) {
      dot.addEventListener('click', function () {
        if (busy || i === cur) return;
        busy = true;
        cur = i;
        move(i + 1, false);
      });
    });
  }

  window.initPhotronLocCarousels = function (root) {
    var scope = root || document;
    var list = scope.querySelectorAll
      ? scope.querySelectorAll('.loc-carousel[data-carousel]')
      : [];
    Array.prototype.forEach.call(list, initOne);
  };

  if (!window.__photronLocCardClickBound) {
    window.__photronLocCardClickBound = true;
    document.addEventListener('click', function (e) {
      var card = e.target.closest && e.target.closest('.location-card[data-href]');
      if (!card) return;
      if (window.innerWidth < 1025) return;
      if (e.target.closest('.loc-carousel__btn, .loc-dot, .loc-carousel__cta-pc, .cta-btn, a')) return;
      window.location.href = card.getAttribute('data-href');
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    window.initPhotronLocCarousels();
  });
})();

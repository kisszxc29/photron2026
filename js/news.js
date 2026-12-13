(function ($) {
  var state = {
    timer: null,
    current: 0,
    count: 0,
    isHovering: false,
    bound: false,
  };
  var INTERVAL = 4000;

  function stopAuto() {
    if (state.timer) {
      clearInterval(state.timer);
      state.timer = null;
    }
  }

  function startAuto() {
    stopAuto();
    if (state.count <= 1) return;
    state.timer = setInterval(function () {
      if (!state.isHovering) {
        goTo(state.current + 1);
      }
    }, INTERVAL);
  }

  function goTo(index) {
    var $track = $('.photron_news_ul').first();
    var $dots = $('.news-dots .dot');
    if (state.count <= 0) return;
    if (index < 0) index = state.count - 1;
    if (index >= state.count) index = 0;
    state.current = index;
    // 轨道总宽 = count * 100%，每屏移动 100/count %
    $track.css('transform', 'translateX(-' + (index * (100 / state.count)) + '%)');
    $dots.removeClass('active').eq(index).addClass('active');
    $track.find('li').removeClass('active').eq(index).addClass('active');
  }

  function bindOnce() {
    if (state.bound) return;
    state.bound = true;

    $(document).on('click.photronNews', '.news-dots .dot', function () {
      goTo($(this).index());
      startAuto();
    });

    $(document).on('click.photronNews', '.news-carousel-prev', function () {
      goTo(state.current - 1);
      startAuto();
    });

    $(document).on('click.photronNews', '.news-carousel-next', function () {
      goTo(state.current + 1);
      startAuto();
    });

    $(document).on('mouseenter.photronNews', '.photron_news', function () {
      state.isHovering = true;
    });
    $(document).on('mouseleave.photronNews', '.photron_news', function () {
      state.isHovering = false;
      startAuto();
    });

    var startX = 0;
    $(document).on('touchstart.photronNews', '.photron_news_ul', function (e) {
      startX = e.originalEvent.touches[0].clientX;
    });
    $(document).on('touchend.photronNews', '.photron_news_ul', function (e) {
      var endX = e.originalEvent.changedTouches[0].clientX;
      if (startX - endX > 50) {
        goTo(state.current + 1);
      } else if (endX - startX > 50) {
        goTo(state.current - 1);
      }
      startAuto();
    });
  }

  window.initPhotronNewsCarousel = function () {
    var $track = $('.photron_news_ul').first();
    if (!$track.length) return;
    var $items = $track.find('li');
    var $dotsContainer = $track.closest('.photron_news_gd').find('.news-dots');
    state.count = $items.length;
    state.current = 0;
    stopAuto();
    $dotsContainer.empty();
    $track.css('transform', '');

    if (state.count <= 0) {
      return;
    }

    // 与静态页一致：N 条时轨道宽 N*100%，每项 100/N%
    $track.css('width', (state.count * 100) + '%');
    $items.css('width', (100 / state.count) + '%');

    for (var i = 0; i < state.count; i++) {
      $dotsContainer.append('<span class="dot' + (i === 0 ? ' active' : '') + '"></span>');
    }

    bindOnce();
    goTo(0);
    startAuto();
  };

  $(function () {
    if ($('.photron_news_ul li').length) {
      window.initPhotronNewsCarousel();
    }
  });
})(jQuery);

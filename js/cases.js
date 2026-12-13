(function ($) {
  var state = {
    inited: false,
    itemWidth: 345,
    containerWidth: 1380,
    visibleCount: 0,
    originalCount: 0,
    currentIndex: 0,
    isResetting: false,
    autoPlay: null,
    dragBound: false,
  };

  function stopAutoPlay() {
    if (state.autoPlay) {
      clearInterval(state.autoPlay);
      state.autoPlay = null;
    }
  }

  function startAutoPlay() {
    stopAutoPlay();
    if (state.originalCount <= 1) return;
    state.autoPlay = setInterval(nextSlide, 3000);
  }

  function syncSizes() {
    var rwidth = $(window).width();
    if (rwidth > 1000) {
      state.itemWidth = 345;
      state.containerWidth = 1380;
    } else {
      state.itemWidth = 238;
      state.containerWidth = 375;
    }
    state.visibleCount = Math.ceil(state.containerWidth / state.itemWidth);
  }

  function $track() {
    return $('.photron_industries_bg .carousel-track').first();
  }

  function updateDots() {
    var $dots = $('.photron_industries_bg .carousel-dots .dot');
    if (!$dots.length || state.originalCount <= 0) return;
    var realIndex = state.currentIndex % state.originalCount;
    if (realIndex < 0) realIndex += state.originalCount;
    $dots.removeClass('active').eq(realIndex).addClass('active');
  }

  function updateView(animate) {
    var track = $track();
    var x = -(state.currentIndex * state.itemWidth);
    if (animate) {
      track.css({
        transition: 'transform 0.5s ease-in-out',
        transform: 'translateX(' + x + 'px)',
      });
    } else {
      track.css({
        transition: 'none',
        transform: 'translateX(' + x + 'px)',
      });
    }
    updateDots();
  }

  function checkAndReset() {
    var resetThreshold = state.originalCount + (state.originalCount - state.visibleCount);
    if (state.currentIndex >= resetThreshold || state.currentIndex < 0) {
      state.isResetting = true;
      setTimeout(function () {
        state.currentIndex = state.currentIndex >= resetThreshold
          ? state.currentIndex - state.originalCount
          : state.currentIndex + state.originalCount;
        updateView(false);
        setTimeout(function () {
          state.isResetting = false;
        }, 50);
      }, 500);
    }
  }

  function goToSlide(index, animate) {
    if (state.isResetting) return;
    if (typeof animate === 'undefined') animate = true;
    state.currentIndex = index;
    updateView(animate);
    checkAndReset();
  }

  function nextSlide() {
    goToSlide(state.currentIndex + 1);
  }

  function prevSlide() {
    goToSlide(state.currentIndex - 1);
  }

  function initDots() {
    var $dotsContainer = $('.photron_industries_bg .carousel-dots');
    $dotsContainer.empty();
    for (var i = 0; i < state.originalCount; i++) {
      $dotsContainer.append(
        '<span class="dot' + (i === 0 ? ' active' : '') + '"></span>'
      );
    }
  }

  function bindOnce() {
    if (state.inited) return;
    state.inited = true;

    $(document).on('click.photronIndustries', '.photron_industries_bg .carousel-dots .dot', function () {
      goToSlide($(this).index());
      startAutoPlay();
    });

    $(document).on('click.photronIndustries', '.photron_industries_bg .next-btn', function () {
      nextSlide();
      startAutoPlay();
    });

    $(document).on('click.photronIndustries', '.photron_industries_bg .prev-btn', function () {
      prevSlide();
      startAutoPlay();
    });

    $(document).on('mouseenter.photronIndustries', '.photron_industries_bg .carousel-wrapper', function () {
      stopAutoPlay();
    });
    $(document).on('mouseleave.photronIndustries', '.photron_industries_bg .carousel-wrapper', function () {
      startAutoPlay();
    });
  }

  function bindDrag() {
    if (state.dragBound) return;
    var viewport = document.querySelector('.photron_industries_bg .carousel-viewport');
    if (!viewport || $(window).width() >= 800) return;
    state.dragBound = true;

    var startX = 0;
    var currentTranslate = 0;
    var prevTranslate = 0;
    var isDragging = false;

    function getPositionX(event) {
      return event.type.indexOf('mouse') >= 0
        ? event.pageX
        : event.touches[0].clientX;
    }

    function touchStart(e) {
      if (state.isResetting) return;
      isDragging = true;
      startX = getPositionX(e);
      prevTranslate = -(state.currentIndex * state.itemWidth);
      $track().css('transition', 'none');
      stopAutoPlay();
    }

    function touchMove(e) {
      if (!isDragging) return;
      var diff = getPositionX(e) - startX;
      currentTranslate = prevTranslate + diff;
      $track().css('transform', 'translateX(' + currentTranslate + 'px)');
    }

    function touchEnd() {
      if (!isDragging) return;
      isDragging = false;
      var movedBy = currentTranslate - prevTranslate;
      if (movedBy < -50) {
        state.currentIndex++;
      } else if (movedBy > 50) {
        state.currentIndex--;
      }
      updateView(true);
      checkAndReset();
      startAutoPlay();
    }

    viewport.addEventListener('mousedown', touchStart);
    viewport.addEventListener('touchstart', touchStart, { passive: true });
    viewport.addEventListener('mousemove', touchMove);
    viewport.addEventListener('touchmove', touchMove, { passive: true });
    viewport.addEventListener('mouseup', touchEnd);
    viewport.addEventListener('mouseleave', touchEnd);
    viewport.addEventListener('touchend', touchEnd);
  }

  window.initPhotronIndustriesCarousel = function () {
    var track = $track();
    if (!track.length) return;

    // 去掉上次无缝循环产生的克隆项
    track.find('.carousel-item[data-clone="1"]').remove();
    var $items = track.find('.carousel-item');
    state.originalCount = $items.length;
    state.currentIndex = 0;
    state.isResetting = false;
    stopAutoPlay();
    syncSizes();

    if (state.originalCount <= 0) {
      $('.photron_industries_bg .carousel-dots').empty();
      return;
    }

    $items.clone().attr('data-clone', '1').appendTo(track);
    initDots();
    bindOnce();
    bindDrag();
    updateView(false);
    startAutoPlay();
  };

  $(function () {
    if ($('.photron_industries_bg .carousel-track .carousel-item').length) {
      window.initPhotronIndustriesCarousel();
    }
  });
})(jQuery);

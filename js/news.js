$(function () {
  var $track = $('.photron_news_ul');
  var $items = $track.find('li');
  var $dotsContainer = $('.news-dots');
  var $prevBtn = $('.news-carousel-prev');
  var $nextBtn = $('.news-carousel-next');
  var count = $items.length;
  var current = 0;
  var timer = null;
  var INTERVAL = 4000;
  var isHovering = false;

  // 生成指示点
  for (var i = 0; i < count; i++) {
    $dotsContainer.append('<span class="dot' + (i === 0 ? ' active' : '') + '"></span>');
  }
  var $dots = $dotsContainer.find('.dot');

  // 切换
  function goTo(index) {
    if (index < 0) index = count - 1;
    if (index >= count) index = 0;
    current = index;
    $track.css('transform', 'translateX(-' + (index * (100 / count)) + '%)');
    $dots.removeClass('active').eq(index).addClass('active');
  }

  // 清定时器
  function stopAuto() {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  }

  // 启定时器（✅ 先清再建）
  function startAuto() {
    stopAuto();
    timer = setInterval(function () {
      if (!isHovering) {
        goTo(current + 1);
      }
    }, INTERVAL);
  }

  // dot 点击
  $dots.on('click', function () {
    goTo($(this).index());
    startAuto(); // ✅ 这里只用 startAuto
  });

  // 左右箭头
  $prevBtn.on('click', function () {
    goTo(current - 1);
    startAuto();
  });

  $nextBtn.on('click', function () {
    goTo(current + 1);
    startAuto();
  });

  // 悬停
  $('.photron_news').hover(
    function () {
      isHovering = true;
    },
    function () {
      isHovering = false;
      startAuto();
    }
  );

  // 触摸
  var startX = 0;
  $track.on('touchstart', function (e) {
    startX = e.originalEvent.touches[0].clientX;
  });
  $track.on('touchend', function (e) {
    var endX = e.originalEvent.changedTouches[0].clientX;
    if (startX - endX > 50) {
      goTo(current + 1);
    } else if (endX - startX > 50) {
      goTo(current - 1);
    }
    startAuto();
  });

  // 初始化
  goTo(0);
  startAuto();
});



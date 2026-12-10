$(document).ready(function () {
    const $track = $('.column-track');
    const $items = $('.column-item');

    // 响应式尺寸
    var rwidth = $(window).width();
    if (rwidth > 1000) {
        var itemWidth = 562;
			var containerWidth = 2248;
    } else {
        var itemWidth = 345;
        var containerWidth = 375;
    }

    const visibleCount = Math.ceil(containerWidth / itemWidth);
    const originalCount = $items.length;

    // 复制列表实现无缝循环
    $track.append($items.clone());

    let currentIndex = 0;
    let isResetting = false;

    // ==========================================
    // Dot 指示点
    // ==========================================
    let $dots = null;

    function initDots() {
        const $dotsContainer = $('.column-dots');
        $dotsContainer.empty();
        for (let i = 0; i < originalCount; i++) {
            $dotsContainer.append(
                '<span class="dot' + (i === 0 ? ' active' : '') + '"></span>'
            );
        }
        $dots = $dotsContainer.find('.dot');

        // 点击 dot 切换
        $dots.on('click', function () {
            const index = $(this).index();
            goToSlide(index);
            clearInterval(autoPlay);
            startAutoPlay();
        });
    }

    function updateDots() {
        if (!$dots || $dots.length === 0) return;
        let realIndex = currentIndex % originalCount;
        if (realIndex < 0) realIndex += originalCount;
        $dots.removeClass('active').eq(realIndex).addClass('active');
    }

    // --- 核心更新函数 ---
    function updateView(animate = true) {
        if (animate) {
            $track.css({
                'transition': 'transform 0.5s ease-in-out',
                'transform': `translateX(${-(currentIndex * itemWidth)}px)`
            });
        } else {
            $track.css({
                'transition': 'none',
                'transform': `translateX(${-(currentIndex * itemWidth)}px)`
            });
        }
        updateDots();
    }

    // --- 切换与重置逻辑 ---
    function goToSlide(index, animate = true) {
        if (isResetting) return;
        currentIndex = index;
        updateView(animate);
        checkAndReset();
    }

    function nextSlide() {
        goToSlide(currentIndex + 1);
    }

    function prevSlide() {
        goToSlide(currentIndex - 1);
    }

    function checkAndReset() {
        const resetThreshold = originalCount + (originalCount - visibleCount);
        if (currentIndex >= resetThreshold || currentIndex < 0) {
            isResetting = true;
            setTimeout(() => {
                currentIndex = currentIndex >= resetThreshold
                    ? currentIndex - originalCount
                    : currentIndex + originalCount;
                updateView(false); // 瞬间复位
                setTimeout(() => { isResetting = false; }, 50);
            }, 500);
        }
    }

    // 按钮绑定
    $('.next-column').click(function () {
        nextSlide();
        clearInterval(autoPlay);
        startAutoPlay();
    });

    $('.prev-column').click(function () {
        prevSlide();
        clearInterval(autoPlay);
        startAutoPlay();
    });

    // ==========================================
    // 拖拽滑动逻辑（移动端 + PC）
    // ==========================================
    let startX = 0;
    let currentTranslate = 0;
    let prevTranslate = 0;
    let isDragging = false;
    let autoPlay;

    function getPositionX(event) {
        return event.type.includes('mouse')
            ? event.pageX
            : event.touches[0].clientX;
    }

    function touchStart(e) {
        if (isResetting) return;
        isDragging = true;
        startX = getPositionX(e);
        prevTranslate = -(currentIndex * itemWidth);
        $track.css('transition', 'none');
        clearInterval(autoPlay);
    }

    function touchMove(e) {
        if (!isDragging) return;
        const currentX = getPositionX(e);
        const diff = currentX - startX;
        currentTranslate = prevTranslate + diff;
        $track.css('transform', `translateX(${currentTranslate}px)`);
    }

    function touchEnd() {
        if (!isDragging) return;
        isDragging = false;

        const movedBy = currentTranslate - prevTranslate;

        if (movedBy < -50) {
            currentIndex++;
        } else if (movedBy > 50) {
            currentIndex--;
        }

        updateView(true);
        checkAndReset();
        startAutoPlay();
    }

    if (rwidth < 800) {
        const viewport = document.querySelector('.column-viewport');
        viewport.addEventListener('mousedown', touchStart);
        viewport.addEventListener('touchstart', touchStart, { passive: true });

        viewport.addEventListener('mousemove', touchMove);
        viewport.addEventListener('touchmove', touchMove, { passive: true });

        viewport.addEventListener('mouseup', touchEnd);
        viewport.addEventListener('mouseleave', touchEnd);
        viewport.addEventListener('touchend', touchEnd);
    }

    // ==========================================
    // 自动播放
    // ==========================================
    function startAutoPlay() {
        clearInterval(autoPlay);
        autoPlay = setInterval(nextSlide, 3000);
    }

    $('.column-wrapper').hover(
        function () { clearInterval(autoPlay); },
        function () { startAutoPlay(); }
    );

    // ===== 初始化 =====
    updateView(false);
    initDots();
    startAutoPlay();
});
/* 行业页：滚动时同步左侧目录高亮 */
jQuery(document).ready(function($) {
	var $secs = $('.fluid_main .ind_sec');
	var $links = $('.fluid_toc_ul li');
	if (!$secs.length || !$links.length) return;
	var ids = $secs.map(function() { return this.id; }).get();
	var $lis = $links.filter(function() {
		var h = $(this).find('a').attr('href') || '';
		return h.charAt(0) === '#';
	});
	function sync() {
		var y = $(window).scrollTop() + 160, cur = 0;
		for (var i = 0; i < ids.length; i++) {
			var el = document.getElementById(ids[i]);
			if (!el) continue;
			if ($(el).offset().top <= y) cur = i;
		}
		$lis.each(function() {
			var id = ($(this).find('a').attr('href') || '').slice(1);
			var idx = $.inArray(id, ids);
			$(this).toggleClass('on', idx === cur);
		});
	}
	$(window).on('scroll', sync);
	$(window).on('load', sync);
	sync();
	$lis.on('click', 'a', function() {
		var id = ($(this).attr('href') || '').slice(1);
		var el = document.getElementById(id);
		if (!el) return;
		$('html, body').animate({ scrollTop: $(el).offset().top - 120 }, 400);
		return false;
	});
});

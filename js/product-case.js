$(document).ready(function () {
    const $track = $('.product_case-track');
    const $items = $('.product_case-item');

    // 响应式尺寸
    var rwidth = $(window).width();
    if (rwidth > 1000) {
        var itemWidth = 492;
			var containerWidth = 1968;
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
        const $dotsContainer = $('.product_case-dots');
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
    $('.next-product_case').click(function () {
        nextSlide();
        clearInterval(autoPlay);
        startAutoPlay();
    });

    $('.prev-product_case').click(function () {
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
        const viewport = document.querySelector('.product_case-viewport');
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

    $('.product_case-wrapper').hover(
        function () { clearInterval(autoPlay); },
        function () { startAutoPlay(); }
    );

    // ===== 初始化 =====
    updateView(false);
    initDots();
    startAutoPlay();
});
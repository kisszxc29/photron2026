/* 行业页：滚动时同步左侧目录高亮 + 点击平滑滚动 */
jQuery(document).ready(function ($) {
	var $secs = $('.fluid_main .ind_sec');
	if (!$secs.length) return;
	var $lis = $('.fluid_toc_ul li').filter(function () {
		var h = $(this).find('a').attr('href') || '';
		return h.charAt(0) === '#';
	});
	if (!$lis.length) return;
	var ids = [];
	$secs.each(function () { if (this.id) ids.push(this.id); });

	function sync() {
		var y = $(window).scrollTop() + 180, cur = '';
		for (var i = 0; i < ids.length; i++) {
			var el = document.getElementById(ids[i]);
			if (!el) continue;
			if ($(el).offset().top <= y) cur = ids[i];
		}
		if (!cur) cur = ids[0];
		$lis.each(function () {
			var id = ($(this).find('a').attr('href') || '').slice(1);
			$(this).toggleClass('on', id === cur);
		});
	}
	$(window).on('scroll', sync);
	$(window).on('load', sync);
	sync();
	$lis.on('click', 'a', function () {
		var el = document.getElementById(($(this).attr('href') || '').slice(1));
		if (!el) return;
		$('html, body').animate({ scrollTop: $(el).offset().top - 120 }, 400);
		return false;
	});
});

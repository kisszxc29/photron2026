/* ===================== 导航下拉：滚动锁定（全局） ===================== */
/* 面板打开时锁住页面滚动，但不隐藏滚动条（避免整页左右跳动）：
   鼠标在下拉面板内部时放行，面板可正常滚轮滚动；面板外一律拦截 */
var nav_sub_timer = null;
var nav_sub_locked = false;

function nav_sub_on_wheel(e) {
	var bg = e.target ? jQuery(e.target).closest(".nav_sub_bg")[0] : null;
	if (bg && bg.scrollHeight > bg.clientHeight) { return; }
	e.preventDefault();
}
function nav_sub_on_key(e) {
	var k = e.keyCode || e.which;
	var lockKeys = [32, 33, 34, 35, 36, 37, 38, 39, 40];
	if (lockKeys.indexOf(k) === -1) { return; }
	if (jQuery(e.target).closest("input, textarea, select, [contenteditable='true']").length) { return; }
	e.preventDefault();
}
function nav_sub_lock(on) {
	clearTimeout(nav_sub_timer);
	if (on) {
		if (jQuery(window).width() > 1200 && !nav_sub_locked) {
			nav_sub_locked = true;
			jQuery("html, body").addClass("nav_sub_lock");
			document.addEventListener("wheel", nav_sub_on_wheel, { passive: false });
			document.addEventListener("touchmove", nav_sub_on_wheel, { passive: false });
			document.addEventListener("keydown", nav_sub_on_key, false);
		}
	} else {
		nav_sub_timer = setTimeout(function() {
			nav_sub_locked = false;
			jQuery("html, body").removeClass("nav_sub_lock");
			document.removeEventListener("wheel", nav_sub_on_wheel, { passive: false });
			document.removeEventListener("touchmove", nav_sub_on_wheel, { passive: false });
			document.removeEventListener("keydown", nav_sub_on_key, false);
		}, 400);
	}
}

jQuery(document).ready(function($) {
        var rwidth = $(window).width();
	$(window).scroll(function () {
        var sc = $(window).scrollTop();
		
        if (sc > 500) {
            $("#pagetop").css("display", "block");
		} else {
            $("#pagetop").css("display", "none");
        }
    });
	
	if (rwidth > 1200) {
	// 点击展开（不再使用 hover，避免鼠标划过即弹出）
	$(".nav_li").on("click", function(e) {
		if ($(e.target).closest(".nav_sub_bg").length > 0) { return; }
		var i = $(".nav_li").index($(this));
		if ($(this).find(".nav_li_i, .nav_sub_sp").length) { e.preventDefault(); }
		if ($(this).hasClass("on")) {
			$(this).removeClass("on");
			$(".nav_sub_bg").stop().fadeOut();
			nav_sub_lock(false);
			return;
		}
		$(".nav_li").removeClass("on");
		$(".nav_sub_bg").stop().fadeOut();
		$(this).addClass("on");
		$(".nav_sub_bg").eq(i).stop().fadeIn();
		nav_sub_lock(true);
	});
	// 面板内点击不关闭；点击面板空白处 / 页面其它地方关闭
	$(".nav_sub_bg").on("click", function(e) {
		if ($(e.target).closest(".nav_sub").length > 0) { return; }
		$(".nav_li").removeClass("on");
		$(".nav_sub_bg").stop().fadeOut();
		nav_sub_lock(false);
	});
	$(document).on("click", function(e) {
		if ($(e.target).closest(".nav_li, .nav_sub_bg").length > 0) { return; }
		$(".nav_li").removeClass("on");
		$(".nav_sub_bg").stop().fadeOut();
		nav_sub_lock(false);
	});
	$(".nav_sub_x").click(function(){
		$(".nav_li").removeClass("on");
        	$(".nav_sub_bg").stop().fadeOut();
		nav_sub_lock(false);
	});
	}else{
	/*sp_nav*/
	$(".model-1").click(function(){
		if($(".model-1").hasClass("hover")){
        	$(".model-1").removeClass("hover");
        	$(".header").removeClass("bg2");
        	$(".header_right").fadeOut(300);
       	}else{
			$(".search").removeClass("on");
        	$(".nav_search_xl").fadeOut();
			$(".model-1").addClass("hover");
        	$(".header").addClass("bg2");
			$(".header_right").fadeIn(300);
		}
	});
	}
	
	if (rwidth > 800) {
	$(".threeColumns_system").hover(function() {
		if($(this).hasClass("on")){
        	
       	}else{
			$(".threeColumns_system").removeClass("on");
			$(this).addClass("on");
			$(".threeColumns_ds").stop().fadeIn();
			$(this).children(".threeColumns_ds").stop().fadeOut();
			$(".header_search_bg").fadeIn(300);
			$(".header_search_ds").fadeIn(300);
		}
		$(this).find("p").stop().slideDown(300);
	});
	}
	
	
	

	$(".nav_li_i").click(function(){
		var i = $(".nav_li_i").index($(this));
		if($(this).hasClass("on")){
			$(this).removeClass("on");
			$(".nav_sub_sp").eq(i).stop().slideUp(300);
       	}else{
			$(this).addClass("on");
			$(".nav_sub_sp").eq(i).stop().slideDown(300);
		}
	});
	
	$(".footer_wechat").click(function(){
		$(".footer_wechat_m").stop().fadeIn();
		$(".footer_qds").stop().fadeIn();
	});
	$(".footer_redbook").click(function(){
		$(".footer_redbook_m").stop().fadeIn();
		$(".footer_qds").stop().fadeIn();
	});
	$(".footer_wechat_x").click(function(){
		$(".footer_wechat_m").stop().fadeOut();
		$(".footer_redbook_m").stop().fadeOut();
		$(".footer_qds").stop().fadeOut();
	});
	$(".footer_qds").click(function(){
		$(".footer_wechat_m").stop().fadeOut();
		$(".footer_redbook_m").stop().fadeOut();
		$(".footer_qds").stop().fadeOut();
	});
	
	$(".threeColumns_ds_jj").click(function(){
		var i = $(".threeColumns_ds_jj").index($(this));
		if($(this).hasClass("on")){
			$(".threeColumns_ds_jj").removeClass("on");
			$(".threeColumns_system_lr").stop().slideUp(300);
       	}else{
			$(".threeColumns_ds_jj").removeClass("on");
			$(".threeColumns_system_lr").stop().slideUp(300);
			$(this).addClass("on");
			$(".threeColumns_system_lr").eq(i).stop().slideDown(300);
		}
	});
	
	
	$(".contact_tab li").click(function(){
		var i = $(".contact_tab li").index($(this));
		if($(this).hasClass("on")){
			
       	}else{
			$(".contact_tab li").removeClass("on");
			$(".contact_box").stop().slideUp(300);
			$(this).addClass("on");
			$(".contact_box").eq(i).stop().slideDown(300);
		}
	});
	
	$(".pb-this_cksp").click(function(){
		$(".pb-this_video").stop().fadeIn();
		$(".pb-this_video video").get(0).play();
		$(".pb-this_qds").stop().fadeIn();
	});
	$(".pb-this_qds").click(function(){
		$(".pb-this_video").stop().fadeOut();
		$(".pb-this_video video").get(0).pause();
		$(".pb-this_qds").stop().fadeOut();
	});
	$(".footer_wechat_x").click(function(){
		$(".pb-this_video").stop().fadeOut();
		$(".pb-this_video video").get(0).pause();
		$(".pb-this_qds").stop().fadeOut();
	});
	
	$(".global_network_menu li").click(function(){
		var i = $(".global_network_menu li").index($(this));
		if($(this).hasClass("on")){
			
       	}else{
			$(".global_network_menu li").removeClass("on");
			$(".global_network_box").stop().slideUp(300);
			$(this).addClass("on");
			$(".global_network_box").eq(i).stop().slideDown(300);
		}
	});
	
	
	$(window).scroll(function () {
        var sc = $(window).scrollTop();
		
        if (sc > 10) {
            $(".scroll_down").css("display", "block");
            $(".header").addClass("bg");
        } else {
            $(".header").removeClass("bg");
        }
		
    });
	
	$(".header_lang").hover(function() {
		$(this).addClass("on");
		$(".header_lang p").stop().slideDown(300);
	},function(){
		$(this).removeClass("on");
		$(".header_lang p").stop().slideUp(300);
	});
	
	$(".footer_nav_i").click(function(){
		var i = $(".footer_nav_i").index($(this));
		if($(this).hasClass("on")){
			$(this).removeClass("on");
			$(".footer_subnav_ul").eq(i).removeClass("on");
			$(".footer_subnav_ul").eq(i).stop().slideUp(300);
       	}else{
			$(this).addClass("on");
			$(".footer_subnav_ul").eq(i).addClass("on");
			$(".footer_subnav_ul").eq(i).stop().slideDown(300);
		}
	});
	
	
});


/* 产品下拉：左侧分类 hover / click → 右列切换对应产品 */
jQuery(document).ready(function($) {
	var $items = $('.nav_sub_product .nav_sub_item[data-cat]');
	if (!$items.length) return;
	function show(cat) {
		var $g = $('.nav_sub_product .nav_sub_prods[data-cat="' + cat + '"]');
		if (!$g.length) return;
		$('.nav_sub_product .nav_sub_prods').removeClass('is-on');
		$g.addClass('is-on');
	}
	$items.on('mouseenter click', function() { show($(this).data('cat')); });
});

/* 头部微信按钮：点击弹出二维码 */
jQuery(document).ready(function($) {
	var $m = $('#wx_modal');
	if (!$m.length) return;
	var wxLocked = false;
	function wxBlockWheel(e) { e.preventDefault(); }
	function wxBlockKey(e) {
		var k = e.keyCode || e.which;
		var lockKeys = [32, 33, 34, 35, 36, 37, 38, 39, 40];
		if (lockKeys.indexOf(k) === -1) { return; }
		if ($(e.target).closest("input, textarea, select, [contenteditable='true']").length) { return; }
		e.preventDefault();
	}
	/* 与导航下拉一致：不隐藏滚动条（避免内容左右跳动），只禁用滚轮/触摸/翻页键 */
	function wxLockScroll(on) {
		if (on) {
			if (wxLocked) { return; }
			wxLocked = true;
			$('html, body').addClass('wx_modal_lock');
			document.addEventListener('wheel', wxBlockWheel, { passive: false });
			document.addEventListener('touchmove', wxBlockWheel, { passive: false });
			document.addEventListener('keydown', wxBlockKey, false);
		} else {
			if (!wxLocked) { return; }
			wxLocked = false;
			$('html, body').removeClass('wx_modal_lock');
			document.removeEventListener('wheel', wxBlockWheel, { passive: false });
			document.removeEventListener('touchmove', wxBlockWheel, { passive: false });
			document.removeEventListener('keydown', wxBlockKey, false);
		}
	}
	$(document).on('click', '.header_wx_btn', function(e) {
		e.preventDefault();
		$m.addClass('is-open').attr('aria-hidden', 'false');
		wxLockScroll(true);
	});
	function closeWx() {
		$m.removeClass('is-open').attr('aria-hidden', 'true');
		wxLockScroll(false);
	}
	$m.on('click', '.wx_modal_mask, .wx_modal_close', closeWx);
	$(document).on('keydown', function(e) { if (e.keyCode === 27) closeWx(); });
});

/* 行业与应用 下拉：hover 切换右侧详情（暂用流体内容，仅替换标题与主链接） */
jQuery(document).ready(function($) {
	var $case = $('.nav_sub_case');
	if (!$case.length) return;
	var $cats = $case.find('.nav_sub_case_cat');
	var $detail = $case.find('.nav_sub_case_detail');
	function showCat($cat) {
		$cats.removeClass('is-on');
		$cat.addClass('is-on');
		var title = $cat.attr('data-title') || $.trim($cat.text());
		var href = $cat.attr('href');
		$detail.find('.nav_sub_case_title').text(title);
		$detail.find('.nav_sub_case_arrow').attr('aria-label', '查看' + title);
		$detail.find('.nav_sub_case_thumb, .nav_sub_case_arrow, .nav_sub_case_biglink').attr('href', href);
	}
	$cats.on('mouseenter focusin', function() { showCat($(this)); });
	showCat($cats.filter('.is-on').first());
});

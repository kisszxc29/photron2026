/* ==========================================================================
   Photron（活图隆）中国官网 · 会员中心
   member.js
   页头 / 页脚 / 导航 / 回到顶部等通用交互见 common.js，本文件只处理会员中心
   ========================================================================== */
jQuery(document).ready(function($) {
	/* ---------------------------------------------------------------
	   登录页：邮箱登录 / 密码登录 选项卡
	   --------------------------------------------------------------- */
	$(".member_auth__tabs button").click(function() {
		var name = $(this).attr("data-tab");
		$(".member_auth__tabs button").removeClass("is-active").attr("aria-selected", "false");
		$(this).addClass("is-active").attr("aria-selected", "true");
		$(".member_auth__panel").each(function() {
			var on = $(this).attr("data-panel") === name;
			$(this).toggleClass("is-active", on).prop("hidden", !on);
		});
	});

	/* ---------------------------------------------------------------
	   密码显示 / 隐藏（文字切换，不额外引图标）
	   --------------------------------------------------------------- */
	$("[data-toggle-pwd]").click(function() {
		var $btn = $(this);
		var $input = $btn.closest(".member_inputbox__field").find("input");
		if (!$input.length) {
			return;
		}
		var show = $input.attr("type") === "password";
		$input.attr("type", show ? "text" : "password");
		$btn.text(show ? "隐藏" : "显示").attr("aria-label", show ? "隐藏密码" : "显示密码");
	});

	/* ---------------------------------------------------------------
	   验证码 60s 倒计时
	   --------------------------------------------------------------- */
	$("[data-send-code]").each(function() {
		var $btn = $(this);
		var timer = null;
		$btn.click(function() {
			if (timer) {
				return;
			}
			var left = 60;
			$btn.text(left + "s 后重发").prop("disabled", true);
			timer = setInterval(function() {
				left--;
				if (left <= 0) {
					clearInterval(timer);
					timer = null;
					$btn.text("获取验证码").prop("disabled", false);
				} else {
					$btn.text(left + "s 后重发");
				}
			}, 1000);
		});
	});

	/* ---------------------------------------------------------------
	   下拉框：未选择时文字置灰
	   --------------------------------------------------------------- */
	function memberSelectSync() {
		$(this).toggleClass("is-empty", !$(this).val());
	}
	$(".member_select select").each(memberSelectSync).change(memberSelectSync);

	/* ---------------------------------------------------------------
	   FAQ 式展开收起（维修中心常见问题）
	   --------------------------------------------------------------- */
	$(".member_faq__head").click(function() {
		var $head = $(this);
		var $item = $head.closest(".member_faq__item");
		var open = !$item.hasClass("is-open");
		$item.toggleClass("is-open", open);
		$head.attr("aria-expanded", open ? "true" : "false");
		$item.find(".member_faq__body").stop(true, true).slideToggle(300);
	});

	/* 没有提交地址的演示表单仍拦截；已接到 Laravel 的表单正常提交。 */
	$(".member_page form").submit(function(e) {
		var action = $(this).attr("action") || "";
		if (!action || action === "#") {
			e.preventDefault();
		}
	});
});

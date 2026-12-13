/* ==========================================================================
   Photron（活图隆）中国官网 · 会员中心
   member.js
   ========================================================================== */
jQuery(document).ready(function($) {
	function memberLoadingShow(text) {
		var $el = $("#member-loading");
		if (!$el.length) {
			return;
		}
		$el.find(".member_loading__t").text(text || "请稍候…");
		$el.prop("hidden", false).attr("aria-hidden", "false");
	}

	function memberLoadingHide() {
		var $el = $("#member-loading");
		if (!$el.length) {
			return;
		}
		$el.prop("hidden", true).attr("aria-hidden", "true");
	}

	$(".member_auth__tabs button").click(function() {
		var name = $(this).attr("data-tab");
		$(".member_auth__tabs button").removeClass("is-active").attr("aria-selected", "false");
		$(this).addClass("is-active").attr("aria-selected", "true");
		$(".member_auth__panel").each(function() {
			var on = $(this).attr("data-panel") === name;
			$(this).toggleClass("is-active", on).prop("hidden", !on);
		});
	});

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

	$("[data-send-code]").each(function() {
		var $btn = $(this);
		var timer = null;
		var sendUrl = $btn.attr("data-send-url") || "/member/login/send-code";

		function startCountdown() {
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
		}

		$btn.click(function() {
			if (timer || $btn.prop("disabled")) {
				return;
			}
			var $form = $btn.closest("form");
			var mail = $.trim($form.find("[name=mail]").val() || "");
			var token = $form.find("input[name=_token]").val()
				|| $('meta[name="csrf-token"]').attr("content")
				|| "";

			if (!mail) {
				alert("请先填写邮箱");
				return;
			}

			$btn.prop("disabled", true).text("发送中…");
			memberLoadingShow("正在发送验证码…");
			$.ajax({
				url: sendUrl,
				method: "POST",
				dataType: "json",
				headers: {
					"Accept": "application/json",
					"X-Requested-With": "XMLHttpRequest"
				},
				data: {
					mail: mail,
					_token: token
				}
			}).done(function(res) {
				memberLoadingHide();
				if (res && res.code === 0) {
					alert(res.message || "验证码已发送");
					startCountdown();
					return;
				}
				alert((res && res.message) || "发送失败，请稍后再试");
				$btn.prop("disabled", false).text("获取验证码");
			}).fail(function(xhr) {
				memberLoadingHide();
				var msg = "发送失败，请稍后再试";
				if (xhr.responseJSON && xhr.responseJSON.message) {
					msg = xhr.responseJSON.message;
				} else if (xhr.responseJSON && xhr.responseJSON.errors && xhr.responseJSON.errors.mail) {
					msg = xhr.responseJSON.errors.mail[0];
				}
				alert(msg);
				$btn.prop("disabled", false).text("获取验证码");
			});
		});
	});

	$("#password-reset-form").on("submit", function() {
		var $btn = $(this).find("[type=submit]");
		if ($btn.prop("disabled")) {
			return false;
		}
		$btn.prop("disabled", true).text("提交中…");
		memberLoadingShow("正在提交…");
	});

	function memberSelectSync() {
		$(this).toggleClass("is-empty", !$(this).val());
	}
	$(".member_select select").each(memberSelectSync).change(memberSelectSync);

	$(".member_faq__head").click(function() {
		var $head = $(this);
		var $item = $head.closest(".member_faq__item");
		var open = !$item.hasClass("is-open");
		$item.toggleClass("is-open", open);
		$head.attr("aria-expanded", open ? "true" : "false");
		$item.find(".member_faq__body").stop(true, true).slideToggle(300);
	});
});

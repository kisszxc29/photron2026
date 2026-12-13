/* 案例一览：案例类型为单选（图文 / 视频），行业与产品保持多选 */
jQuery(document).ready(function ($) {
	var $type = $('.cases_filter_ul[data-group="type"]');
	if (!$type.length) return;

	$type.on('change', 'input[type="checkbox"]', function () {
		var $this = $(this);
		$type.find('input[type="checkbox"]').not($this).prop('checked', false);
		if (!$type.find('input[type="checkbox"]:checked').length) {
			$this.prop('checked', true);
		}
	});
});

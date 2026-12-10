$(function(){

// 动画
$('.ani_top01').css({position:'relative',opacity:0,bottom:'-60px'}).bind('inview', function(event, isInView, visiblePartX, visiblePartY) {
if (isInView) {
    $(this).stop().delay(200).animate({
      opacity: 1,
      bottom:0
    }, 1000);
} else {
      //在元素不可见时执行的处理
}
});

$('.ani_top02').css({position:'relative',opacity:0,bottom:'-60px'}).bind('inview', function(event, isInView, visiblePartX, visiblePartY) {
if (isInView) {
    $(this).stop().delay(400).animate({
      opacity: 1,
      bottom:0
    }, 1000);
} else {
      
}
});

$('.ani_top03').css({position:'relative',opacity:0,bottom:'0'}).bind('inview', function(event, isInView, visiblePartX, visiblePartY) {
if (isInView) {
    $(this).stop().delay(200).animate({
      opacity: 1,
      bottom:0
    }, 1000);
} else {
      
}
});


$('.gn_right01').css({position:'absolute',opacity:0,left:'-60px'}).bind('inview', function(event, isInView, visiblePartX, visiblePartY) {
if (isInView) {
    $(this).stop().delay(200).animate({
      opacity: 1,
      left:0
    }, 1000);
} else {
      
}
});

$('.gn_right02').css({position:'absolute',opacity:0,left:'-60px'}).bind('inview', function(event, isInView, visiblePartX, visiblePartY) {
if (isInView) {
    $(this).stop().delay(400).animate({
      opacity: 1,
      left:0
    }, 1000);
} else {
      
}
});

$('.gn_right03').css({position:'absolute',opacity:0,left:'-60px'}).bind('inview', function(event, isInView, visiblePartX, visiblePartY) {
if (isInView) {
    $(this).stop().delay(600).animate({
      opacity: 1,
      left:0
    }, 1000);
} else {
      
}
});

$('.gn_left01').css({position:'absolute',opacity:0,right:'-60px'}).bind('inview', function(event, isInView, visiblePartX, visiblePartY) {
if (isInView) {
    $(this).stop().delay(300).animate({
      opacity: 1,
      right:0
    }, 1000);
} else {
      
}
});

$('.gn_left02').css({position:'absolute',opacity:0,right:'-60px'}).bind('inview', function(event, isInView, visiblePartX, visiblePartY) {
if (isInView) {
    $(this).stop().delay(500).animate({
      opacity: 1,
      right:0
    }, 1000);
} else {
      
}
});

$('.gn_left03').css({position:'absolute',opacity:0,right:'-60px'}).bind('inview', function(event, isInView, visiblePartX, visiblePartY) {
if (isInView) {
    $(this).stop().delay(700).animate({
      opacity: 1,
      right:0
    }, 1000);
} else {
      
}
});






});








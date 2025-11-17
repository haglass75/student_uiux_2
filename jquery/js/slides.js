$(function () {
  // 1.좌우 슬라이드 기능
  const slideList = $(".slide-list");
  const slideWidth = $(".slide-list li").width();
  console.log(slideWidth);
  const moveSlide = () => {
    slideList.animate({ marginLeft: -slideWidth }, 1000, function () {
      $(this).append($(this).find("li:first"));
      $(this).css({ marginLeft: 0 });
      // console.log(this);
    });
  };
  setInterval(moveSlide, 3000);
  // 2.위로가기 슬라이드
  const slideListUp = $(".slide-list-up");
  const slideHeight = $(".slide-list-up li").height();
  // console.log(slideHeight);
  const moveUp = () => {
    slideListUp.animate({ marginTop: -slideHeight }, 1000, function () {
      $(this).append($(this).find("li:first"));
      $(this).css({ marginTop: 0 });
    });
  };
  setInterval(moveUp, 3000);
  // 3.페이드인 페이트아웃
  const sideFade = $(".slide-fade li");
  let current = 0;
  const moveFade = () => {
    let next = (current + 1) % sideFade.length;
    // console.log(next);
    sideFade.eq(current).fadeOut(1000);
    // console.log(sideFade.eq(current));
    sideFade.eq(next).fadeIn(1000);
    current = next;
  };
//   sideFade.hide().eq(0).show();

  setInterval(moveFade, 3000);
});

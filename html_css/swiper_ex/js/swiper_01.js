window.addEventListener("load", function () {
  // 비주얼 스와퍼
  const visualSwiper = new Swiper(".visualSwiper", {
    autoplay: {
      delay: 2500,
      disableOnInteraction: false,
    },
    loop: true,
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
  });

  const itemSwiper = new Swiper(".itemSwiper", {
     loop: true,
    slidesPerView: 1.5,
    spaceBetween: 20,
    breakpoints: {
      590: {
        slidesPerView: 3.5,
      },
      768: {
        slidesPerView: 3.5,
      },
      1200: {
        slidesPerView: 5.5,
      },
    },
  });
});

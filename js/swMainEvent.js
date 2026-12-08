const swMainEvent = new Swiper(".sw-main-event", {
  slidesPerView: 4,
  loop: true,
  spaceBetween: 24,
  pagination: {
    el: ".sw-main-event .swiper-pagination",
    type: "progressbar",
  },
  navigation: {
    nextEl: ".sw-main-event .swiper-button-next",
    prevEl: ".sw-main-event .swiper-button-prev",
  },
});

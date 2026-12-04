const swOngoingEvent = new Swiper(".sw-ongoing-event", {
  slidesPerView: "auto",
  centeredSlides: true,
  loop: true,
  spaceBetween: 24,
  pagination: {
    el: ".sw-ongoing-event .swiper-pagination",
    type: "progressbar",
  },
  navigation: {
    nextEl: ".sw-ongoing-event .swiper-button-next",
    prevEl: ".sw-ongoing-event .swiper-button-prev",
  },
});

const swHealingTravel = new Swiper(".sw-healing-travel", {
  slidesPerView: "auto",
  effect: "cards",
  centeredSlides: true,
  loop: true,
  cardsEffect: {
    slideShadows: false,
    rotate: false,
    perSlideOffset: 50.6,
  },
  navigation: {
    nextEl: ".sw-healing-travel .swiper-button-next",
    prevEl: ".sw-healing-travel .swiper-button-prev",
  },
  pagination: {
    el: ".sw-healing-travel .swiper-pagination",
  },
});

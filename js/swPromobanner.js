const VISIBLE = 3; // 좌우로 보일 카드 수

const updateVisible = ({ slides, activeIndex }) =>
  slides.forEach((slide, i) => {
    const diff = Math.abs(i - activeIndex);
    const show = Math.min(diff, slides.length - diff) <= VISIBLE;
    slide.style.opacity = +show;
    slide.style.pointerEvents = show ? "auto" : "none";
  });

const swHealingTravel = new Swiper(".sw-healing-travel", {
  slidesPerView: "auto",
  effect: "cards",
  centeredSlides: true,
  loop: true,
  cardsEffect: { slideShadows: false, rotate: false, perSlideOffset: 50.6 },
  navigation: {
    nextEl: ".sw-healing-travel .swiper-button-next",
    prevEl: ".sw-healing-travel .swiper-button-prev",
  },
  pagination: { el: ".sw-healing-travel .swiper-pagination" },
  on: { init: updateVisible, slideChange: updateVisible },
});

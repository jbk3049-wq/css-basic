const swHealingTravel = new Swiper(".sw-healing-travel", {
  effect: "coverflow",
  slidesPerView: "auto",
  centeredSlides: true,
  loop: true,
  loopAdditionalSlides: 2,
  grabCursor: true,
  coverflowEffect: {
    rotate: 0, // 기울기 제거 (핵심)
    stretch: 120, // 양수일수록 옆 카드가 가운데 쪽으로 더 겹침
    depth: 200, // 클수록 옆 카드가 더 작고 멀어 보임
    modifier: 1,
    scale: 1,
    slideShadows: false, // 카드 옆면의 어두운 그림자 제거
  },
  navigation: {
    nextEl: ".sw-healing-travel .swiper-button-next",
    prevEl: ".sw-healing-travel .swiper-button-prev",
  },
  pagination: {
    el: ".sw-healing-travel .swiper-pagination",
    clickable: true,
  },
});

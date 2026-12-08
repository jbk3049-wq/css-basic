// 홍보 배너 2 — 원본 옵션 (2026-12-08 측정)
const swPromoBannerBox = new Swiper(".sw-promo-banner-box", {
  slidesPerView: 1,
  spaceBetween: 12,
  loop: true,
  autoplay: {
    delay: 3000,
  },
  pagination: {
    el: ".sw-promo-banner-box .swiper-pagination",
    type: "bullets",
  },
});

// 정지 · 재생 버튼 (배너 1과 같은 방식)
const boxRollingBtn = document.querySelector(
  ".sw-promo-banner-box .icon-pg-play",
);
const boxStop = boxRollingBtn.querySelector(".stop");
const boxPlay = boxRollingBtn.querySelector(".play");

boxRollingBtn.addEventListener("click", () => {
  if (swPromoBannerBox.autoplay.running) {
    // 돌아가는 중 → 멈추기
    swPromoBannerBox.autoplay.stop();
    boxStop.style.display = "none";
    boxPlay.style.display = "flex";
    boxRollingBtn.setAttribute("aria-label", "홍보배너 롤링 재생");
  } else {
    // 멈춤 → 다시 시작
    swPromoBannerBox.autoplay.start();
    boxStop.style.display = "flex";
    boxPlay.style.display = "none";
    boxRollingBtn.setAttribute("aria-label", "홍보배너 롤링 정지");
  }
});

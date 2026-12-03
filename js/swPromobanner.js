const stopPlayBtn = document.querySelector(".sw-promo-banner .icon-pg-play");
const stop = stopPlayBtn.querySelector(".stop");
const play = stopPlayBtn.querySelector(".play");

const swPromoBannerSwiper = new Swiper(".sw-promo-banner", {
  loop: true,
  speed: 500,
  autoplay: {
    delay: 3000,
    disableOnInteraction: false,
  },
  pagination: {
    el: ".sw-promo-banner .swiper-pagination",
    type: "fraction",
  },
});

// 슬라이드 정지, 재생 버튼 기능
stopPlayBtn.addEventListener("click", () => {
  if (swPromoBannerSwiper.autoplay.running) {
    // 돌아가는 중 -> 멈추기
    swPromoBannerSwiper.autoplay.stop();
    stop.style.display = "none";
    play.style.display = "block";
  } else {
    // 멈추 있음 -> 다시 시작
    swPromoBannerSwiper.autoplay.start();
    stop.style.display = "block";
    play.style.display = "none";
  }
});

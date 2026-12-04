/* REVIEWS: Swiper 11 (slidesPerView: auto) + смуга прогресу.
   Ширина смуги — як на живій сторінці (#revBar): 1/n + progress·(1 − 1/n). */
(function () {
  var root = document.querySelector('.rv__swiper');
  if (!root || typeof Swiper === 'undefined') return;
  var section = root.closest('.rv');
  var fill = section.querySelector('.rv__fill');

  function paint(sw) {
    var n = sw.slides.length || 1;
    var p = Math.min(Math.max(sw.progress || 0, 0), 1);
    fill.style.width = (100 / n + p * (100 - 100 / n)) + '%';
  }

  new Swiper(root, {
    slidesPerView: 'auto',
    spaceBetween: 26,
    slidesOffsetBefore: 24,
    slidesOffsetAfter: 24,
    speed: 400,
    rewind: true, // стрілки не «вимикаються» на краях: з останньої картки — на першу
    watchSlidesProgress: true,
    navigation: {
      prevEl: section.querySelector('.rv__arrow--prev'),
      nextEl: section.querySelector('.rv__arrow--next')
    },
    on: {
      init: paint,
      progress: paint
    }
  });
})();

/* CLIENT WINS: Swiper 11, один слайд, loop, стрілки (патерн «сука 80/scripts/ba.js»). */
(function () {
  var root = document.querySelector('.wins__swiper');
  if (!root || typeof Swiper === 'undefined') return;
  var section = root.closest('.wins');
  new Swiper(root, {
    slidesPerView: 1,
    spaceBetween: 24,
    loop: true,
    speed: 400,
    navigation: {
      prevEl: section.querySelector('.wins__arrow--prev'),
      nextEl: section.querySelector('.wins__arrow--next')
    }
  });
})();

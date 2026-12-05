const swiper = new Swiper('.swiper', {
    // We can look at the parameters listed in the API page for Swiper
    speed: 400,
    spaceBetween: 40, 
    effect: 'slide',
    // Effect may be slide(default), fade, cube, coverflow, flip, creative, cards
    // We can also modify the behaviors with coverflowEffect, cubeEffect, etc
    loop: true,
    slidesPerView: 3, // default is 1 slide per view
    /*
    autoplay: {
        delay: 1000, 
    },
    */
    navigation: {
        prevEl: '.swiper-button-prev',
        nextEl: '.swiper-button-next',
    }
});
// We are here creating an object of the Swiper type and giving it a function
// The function contains the things to make it work, we can customize it as we wish
// In languages like Java, it is a very used concept, but not preferred in JS
// but since this library tells us to, we have to. We don't need the variable though
// Since we will not reference this obeject anywhere later

// From popmotion:
const { styler, spring, listen, pointer, value } = window.popmotion;
// This is just destructuring, we have brought styler, spring, listen, pointer, value
// from the popmotion object

const ball = document.querySelector('.brand');
const divStyler = styler(ball);
const ballXY = value({ x: 0, y: 0 }, divStyler.set);

listen(ball, 'mousedown touchstart')
  .start((e) => {
    e.preventDefault();
    pointer(ballXY.get()).start(ballXY);
  });

listen(document, 'mouseup touchend')
  .start(() => {
    spring({
      from: ballXY.get(),
      velocity: ballXY.getVelocity(),
      to: { x: 0, y: 0 },
      stiffness: 200,
      // mass: 1,
      // damping: 10
    }).start(ballXY);
  });
const slides = [...document.querySelectorAll('.slide')];
const dots = [...document.querySelectorAll('.dots span')];
const prevButton = document.querySelector('.arrow.left');
const nextButton = document.querySelector('.arrow.right');
const subscribeForm = document.querySelector('.subscribe');

let activeIndex = 0;

function showSlide(index) {
  activeIndex = index;

  slides.forEach((slide, slideIndex) => {
    slide.style.display = slideIndex === activeIndex ? 'block' : 'none';
  });

  dots.forEach((dot, dotIndex) => {
    dot.style.background = dotIndex === activeIndex ? '#333333' : '#c6c6c6';
  });
}

function changeSlide(direction) {
  const nextIndex = (activeIndex + direction + slides.length) % slides.length;
  showSlide(nextIndex);
}

if (prevButton && nextButton) {
  prevButton.addEventListener('click', () => changeSlide(-1));
  nextButton.addEventListener('click', () => changeSlide(1));
}

dots.forEach((dot, index) => {
  dot.addEventListener('click', () => showSlide(index));
});

if (subscribeForm) {
  subscribeForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const emailInput = subscribeForm.querySelector('input');
    const email = emailInput.value.trim();

    if (!email) {
      alert('Please enter your email to join the list.');
      return;
    }

    alert(`Thanks! We will send new drops to ${email}.`);
    subscribeForm.reset();
  });
}

showSlide(activeIndex);

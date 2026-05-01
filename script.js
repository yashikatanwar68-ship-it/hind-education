window.onload = function () {

  let slides = document.querySelectorAll(".slide");

  if (slides.length === 0) return;

  let index = 0;

  function showSlide() {
    slides.forEach(s => s.classList.remove("active"));
    slides[index].classList.add("active");

    index = (index + 1) % slides.length;
  }

  setInterval(showSlide, 2000);

};
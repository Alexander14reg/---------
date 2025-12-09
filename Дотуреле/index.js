document.addEventListener('DOMContentLoaded', function() {
  const bgSlides = document.querySelectorAll('.bg-slide');
  let currentSlide = 0;

  function changeBackground() {
    bgSlides.forEach(slide => slide.classList.remove('active'));
    currentSlide = (currentSlide + 1) % bgSlides.length;
    bgSlides[currentSlide].classList.add('active');
  }

  //изменяем фон каждые 6 секунд
  setInterval(changeBackground, 6000);

  //Анимация элементов при скроле
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = 1;
        entry.target.style.transform = 'translateY(0)';
      }
    })
  }, {threshold: 0.1});

  //Анимируем карточки при прокрутке
  document.querySelectorAll('.house-card, .contact-card').forEach(card => {
    card.style.opacity = 0;
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.7 ease, transform 0.7s ease';
    observer.observe(card);
  });

  // Плавная прокрутка для якорных ссылок

  document.querySelectorAll('nav a').forEach(achor => {
    achor.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        window.scrollTo({
          top: targetElement.offsetTop - 100,
          behavior: 'smooth'
        })
      }
    })
  })
})

// Мобильное меню
const menuToggle = document.createElement('div');
menuToggle.className = 'menu-toggle';
menuToggle.innerHTML = `
  <span></span>
  <span></span>
  <span></span>
`;

const header = document.querySelector('header');
const nav = document.querySelector('nav ul');

// Добавляем кнопку меню в header
header.appendChild(menuToggle);

menuToggle.addEventListener('click', () => {
  menuToggle.classList.toggle('active');
  nav.classList.toggle('active');
});

// Закрытие меню при клике на ссылку
document.querySelectorAll('nav a').forEach(link => {
  link.addEventListener('click', () => {
    menuToggle.classList.remove('active');
    nav.classList.remove('active');
  });
});

// Закрытие меню при ресайзе окна
window.addEventListener('resize', () => {
  if (window.innerWidth > 767) {
    menuToggle.classList.remove('active');
    nav.classList.remove('active');
  }
});
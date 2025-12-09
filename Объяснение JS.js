// parallax.js
document.addEventListener("DOMContentLoaded", function () {
  // Ждем полной загрузки DOM перед выполнением скрипта

  // Параллакс эффект
  function initParallax() {
    const parallaxSections = document.querySelectorAll(".parallax-section"); // Находим все секции с параллаксом

    function updateParallax() {
      const scrollY = window.pageYOffset; // Получаем текущую позицию скролла

      parallaxSections.forEach((section) => {
        const parallaxBg = section.querySelector(".parallax-bg"); // Находим фон параллакса в секции
        if (!parallaxBg) return; // Если фона нет, выходим из функции

        const depth = parseFloat(parallaxBg.getAttribute("data-depth")) || 0.2; // Получаем глубину параллакса из data-атрибута
        const sectionTop = section.offsetTop; // Получаем позицию секции относительно верха документа
        const sectionHeight = section.offsetHeight; // Получаем высоту секции

        // Позиция скролла относительно секции
        const scrollPosition = scrollY - sectionTop; // Вычисляем позицию скролла внутри секции
        const parallaxY = scrollPosition * depth; // Вычисляем смещение для параллакса

        // Применяем трансформацию только когда секция в поле зрения
        if (
          scrollY > sectionTop - window.innerHeight &&
          scrollY < sectionTop + sectionHeight
        ) {
          parallaxBg.style.transform = `translateY(${parallaxY}px)`; // Применяем трансформацию к фону
        }
      });
    }

    window.addEventListener("scroll", updateParallax); // Слушаем событие скролла
    window.addEventListener("resize", updateParallax); // Слушаем изменение размера окна
    updateParallax(); // Инициализация при загрузке
  }

  // Анимация появления элементов при скролле
  function initScrollAnimations() {
    const fadeElements = document.querySelectorAll(".fade-in"); // Находим все элементы с классом fade-in

    function checkScroll() {
      fadeElements.forEach((element) => {
        const elementTop = element.getBoundingClientRect().top; // Получаем позицию элемента относительно viewport
        const elementVisible = 150; // Отступ для активации анимации

        if (elementTop < window.innerHeight - elementVisible) {
          element.classList.add("active"); // Добавляем класс active когда элемент в зоне видимости
        }
      });
    }

    window.addEventListener("scroll", checkScroll); // Слушаем скролл для проверки видимости
    checkScroll(); // Проверка при загрузке страницы
  }

  

  // Плавная прокрутка к якорям
  function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]'); // Все якорные ссылки

    links.forEach((link) => {
      link.addEventListener("click", function (e) {
        e.preventDefault(); // Отменяем стандартное поведение ссылки

        const targetId = this.getAttribute("href"); // Получаем ID целевого элемента
        if (targetId === "#") return; // Если ссылка ведет просто на #, выходим

        const targetElement = document.querySelector(targetId); // Находим целевой элемент
        if (targetElement) {
          const headerHeight = document.querySelector(".header").offsetHeight; // Высота шапки
          const targetPosition = targetElement.offsetTop - headerHeight; // Позиция с учетом шапки

          window.scrollTo({
            top: targetPosition, // Целевая позиция скролла
            behavior: "smooth", // Плавная анимация
          });
        }
      });
    });
  }

  // Инициализация всех функций
  function init() {
    initParallax(); // Запускаем параллакс
    initScrollAnimations(); // Запускаем анимации скролла
    initMobileMenu(); // Запускаем мобильное меню
    initSmoothScroll(); // Запускаем плавную прокрутку

    // Добавляем классы для анимации
    document.body.classList.add("loaded"); // Добавляем класс для индикации загрузки
  }

  // Запуск инициализации
  init(); // Вызываем функцию инициализации
});

// Добавляем Font Awesome динамически если нет в HTML
if (!document.querySelector('link[href*="font-awesome"]')) {
  const faLink = document.createElement("link"); // Создаем элемент link
  faLink.rel = "stylesheet"; // Устанавливаем атрибут rel
  faLink.href =
    "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css"; // Устанавливаем ссылку на Font Awesome
  document.head.appendChild(faLink); // Добавляем в head документа
}

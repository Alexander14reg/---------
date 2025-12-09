// parallax.js
document.addEventListener('DOMContentLoaded', function() {
  // Параллакс эффект
  function initParallax() {
    const parallaxSections = document.querySelectorAll('.parallax-section');
    
    function updateParallax() {
      const scrollY = window.pageYOffset;
      
      parallaxSections.forEach(section => {
        const parallaxBg = section.querySelector('.parallax-bg');
        if (!parallaxBg) return;
        
        const depth = parseFloat(parallaxBg.getAttribute('data-depth')) || 0.2;
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        
        // Позиция скролла относительно секции
        const scrollPosition = scrollY - sectionTop;
        const parallaxY = scrollPosition * depth;
        
        // Применяем трансформацию только когда секция в поле зрения
        if (scrollY > sectionTop - window.innerHeight && scrollY < sectionTop + sectionHeight) {
          parallaxBg.style.transform = `translateY(${parallaxY}px)`;
        }
      });
    }
    
    window.addEventListener('scroll', updateParallax);
    window.addEventListener('resize', updateParallax);
    updateParallax(); // Инициализация
  }

  // Анимация появления элементов при скролле
  function initScrollAnimations() {
    const fadeElements = document.querySelectorAll('.fade-in');
    
    function checkScroll() {
      fadeElements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < window.innerHeight - elementVisible) {
          element.classList.add('active');
        }
      });
    }
    
    window.addEventListener('scroll', checkScroll);
    checkScroll(); // Проверка при загрузке
  }

  // Мобильное меню
  function initMobileMenu() {
    const menuBtn = document.querySelector('.menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    if (menuBtn && navLinks) {
      menuBtn.addEventListener('click', function() {
        navLinks.classList.toggle('active');
        menuBtn.classList.toggle('active');
      });
    }
    
    // Закрытие меню при клике на ссылку
    const navLinksItems = document.querySelectorAll('.nav-links a');
    navLinksItems.forEach(link => {
      link.addEventListener('click', function() {
        navLinks.classList.remove('active');
        menuBtn.classList.remove('active');
      });
    });
  }

  // Плавная прокрутка к якорям
  function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
      link.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          const headerHeight = document.querySelector('.header').offsetHeight;
          const targetPosition = targetElement.offsetTop - headerHeight;
          
          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });
        }
      });
    });
  }

  // Обработка формы
  function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
      contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Получаем данные формы
        const formData = {
          name: document.getElementById('name').value,
          email: document.getElementById('email').value,
          message: document.getElementById('message').value
        };
        
        // Валидация
        if (!formData.name || !formData.email || !formData.message) {
          showNotification('Пожалуйста, заполните все поля', 'error');
          return;
        }
        
        if (!isValidEmail(formData.email)) {
          showNotification('Пожалуйста, введите корректный email', 'error');
          return;
        }
        
        // Имитация отправки
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Отправка...';
        submitBtn.disabled = true;
        
        setTimeout(() => {
          showNotification('Сообщение успешно отправлено! Я свяжусь с вами в ближайшее время.', 'success');
          contactForm.reset();
          submitBtn.innerHTML = originalText;
          submitBtn.disabled = false;
        }, 2000);
      });
    }
  }

  // Вспомогательные функции
  function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  function showNotification(message, type = 'info') {
    // Создаем уведомление
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
      <div class="notification-content">
        <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
        <span>${message}</span>
      </div>
    `;
    
    // Стили для уведомления
    notification.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#f44336' : '#2196F3'};
      color: white;
      padding: 15px 20px;
      border-radius: 5px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
      z-index: 1000;
      transform: translateX(400px);
      transition: transform 0.3s ease;
      max-width: 400px;
    `;
    
    document.body.appendChild(notification);
    
    // Анимация появления
    setTimeout(() => {
      notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Автоматическое скрытие
    setTimeout(() => {
      notification.style.transform = 'translateX(400px)';
      setTimeout(() => {
        if (notification.parentNode) {
          notification.parentNode.removeChild(notification);
        }
      }, 300);
    }, 5000);
  }

  // Инициализация всех функций
  function init() {
    initParallax();
    initScrollAnimations();
    initMobileMenu();
    initSmoothScroll();
    initContactForm();
    
    // Добавляем классы для анимации
    document.body.classList.add('loaded');
  }

  // Запуск инициализации
  init();
});

// Добавляем Font Awesome динамически если нет в HTML
if (!document.querySelector('link[href*="font-awesome"]')) {
  const faLink = document.createElement('link');
  faLink.rel = 'stylesheet';
  faLink.href = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css';
  document.head.appendChild(faLink);
}
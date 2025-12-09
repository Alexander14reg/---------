// Функция для создания слайдера для каждого дома
function initHouseSliders() {
    const houseCards = document.querySelectorAll('.house-card');
    
    houseCards.forEach((card, cardIndex) => {
        const slides = card.querySelectorAll('.slide');
        const prevBtn = card.querySelector('.prev');
        const nextBtn = card.querySelector('.next');
        const indicators = card.querySelectorAll('.indicator');
        
        let currentSlide = 0;
        let autoScrollInterval;
        
        // Функция для показа определенного слайда
        function showSlide(index) {
            // Скрываем все слайды
            slides.forEach(slide => slide.classList.remove('active'));
            indicators.forEach(indicator => indicator.classList.remove('active'));
            
            // Корректируем индекс, если выходим за границы
            if (index >= slides.length) {
                currentSlide = 0;
            } else if (index < 0) {
                currentSlide = slides.length - 1;
            } else {
                currentSlide = index;
            }
            
            // Показываем текущий слайд и активируем индикатор
            slides[currentSlide].classList.add('active');
            indicators[currentSlide].classList.add('active');
        }
        
        // Функция для перехода к следующему слайду
        function nextSlide() {
            showSlide(currentSlide + 1);
        }
        
        // Функция для перехода к предыдущему слайду
        function prevSlide() {
            showSlide(currentSlide - 1);
        }
        
        // Функция для запуска автоматической прокрутки
        function startAutoScroll() {
            autoScrollInterval = setInterval(nextSlide, 4500); // 3 секунды
        }
        
        // Функция для остановки автоматической прокрутки
        function stopAutoScroll() {
            clearInterval(autoScrollInterval);
        }
        
        // Обработчики событий для кнопок
        nextBtn.addEventListener('click', () => {
            nextSlide();
            stopAutoScroll(); // Останавливаем автоскролл при ручном управлении
            startAutoScroll(); // Перезапускаем через 3 секунды
        });
        
        prevBtn.addEventListener('click', () => {
            prevSlide();
            stopAutoScroll();
            startAutoScroll();
        });
        
        // Обработчики для индикаторов
        indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => {
                showSlide(index);
                stopAutoScroll();
                startAutoScroll();
            });
        });
        
        // Обработчики для остановки автоскролла при наведении
        card.addEventListener('mouseenter', stopAutoScroll);
        card.addEventListener('mouseleave', startAutoScroll);
        
        // Запускаем автоматическую прокрутку при загрузке
        startAutoScroll();
    });
}

// Инициализируем слайдеры когда DOM полностью загружен
document.addEventListener('DOMContentLoaded', initHouseSliders);
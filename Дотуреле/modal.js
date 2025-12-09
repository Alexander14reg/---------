// Универсальная функция для инициализации модальных окон
function initVideoModal(modalId, options = {}) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    
    const closeBtn = modal.querySelector('.close-modal');
    const videoSlides = modal.querySelectorAll('.video-slide');
    const videoIndicators = modal.querySelectorAll('.video-indicator');
    const videoPrev = modal.querySelector('.video-prev');
    const videoNext = modal.querySelector('.video-next');
    const currentVideoSpan = modal.querySelector('.current-video');
    const totalVideosSpan = modal.querySelector('.total-videos');
    
    let currentVideoSlide = 0;
    let videoAutoPlayInterval;
    
    // Настройки по умолчанию
    const config = {
        autoPlayDelay: 8000,
        ...options
    };
    
    // Устанавливаем общее количество видео
    totalVideosSpan.textContent = videoSlides.length;
    
    // Функция показа видео слайда
    function showVideoSlide(index) {
        // Скрываем все видео слайды
        videoSlides.forEach(slide => {
            slide.classList.remove('active');
            // Останавливаем видео при переключении
            const video = slide.querySelector('video');
            if (video) {
                video.pause();
                video.currentTime = 0;
            }
        });
        
        videoIndicators.forEach(indicator => indicator.classList.remove('active'));
        
        // Корректируем индекс
        if (index >= videoSlides.length) {
            currentVideoSlide = 0;
        } else if (index < 0) {
            currentVideoSlide = videoSlides.length - 1;
        } else {
            currentVideoSlide = index;
        }
        
        // Показываем текущий слайд
        videoSlides[currentVideoSlide].classList.add('active');
        videoIndicators[currentVideoSlide].classList.add('active');
        currentVideoSpan.textContent = currentVideoSlide + 1;
        
        // Автовоспроизведение текущего видео
        const currentVideo = videoSlides[currentVideoSlide].querySelector('video');
        if (currentVideo) {
            currentVideo.play().catch(e => console.log('Автовоспроизведение заблокировано'));
        }
    }
    
    // Функция автоматического переключения видео
    function startVideoAutoPlay() {
        stopVideoAutoPlay(); // Останавливаем предыдущий интервал
        videoAutoPlayInterval = setInterval(() => {
            showVideoSlide(currentVideoSlide + 1);
        }, config.autoPlayDelay);
    }
    
    function stopVideoAutoPlay() {
        if (videoAutoPlayInterval) {
            clearInterval(videoAutoPlayInterval);
        }
    }
    
    // Обработчики для кнопок навигации
    videoNext.addEventListener('click', () => {
        showVideoSlide(currentVideoSlide + 1);
        stopVideoAutoPlay();
        startVideoAutoPlay();
    });
    
    videoPrev.addEventListener('click', () => {
        showVideoSlide(currentVideoSlide - 1);
        stopVideoAutoPlay();
        startVideoAutoPlay();
    });
    
    // Обработчики для индикаторов
    videoIndicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            showVideoSlide(index);
            stopVideoAutoPlay();
            startVideoAutoPlay();
        });
    });
    
    // Функция открытия модального окна
    function openVideoModal() {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
        showVideoSlide(0);
        startVideoAutoPlay();
    }
    
    // Функция закрытия модального окна
    function closeVideoModal() {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
        stopVideoAutoPlay();
        
        // Останавливаем все видео
        videoSlides.forEach(slide => {
            const video = slide.querySelector('video');
            if (video) {
                video.pause();
                video.currentTime = 0;
            }
        });
    }
    
    // Закрытие модального окна
    closeBtn.addEventListener('click', closeVideoModal);
    
    // Закрытие при клике вне модального окна
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeVideoModal();
        }
    });
    
    // Закрытие по клавише ESC
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.style.display === 'block') {
            closeVideoModal();
        }
    });
    
    // Остановка автоскролла при наведении на модальное окно
    modal.addEventListener('mouseenter', stopVideoAutoPlay);
    modal.addEventListener('mouseleave', startVideoAutoPlay);
    
    // Возвращаем функцию открытия для внешнего использования
    return openVideoModal;
}

// Инициализация всех модальных окон
document.addEventListener('DOMContentLoaded', function() {
    initHouseSliders();
    
    // Инициализируем первое модальное окно (6 видео)
    const openModal1 = initVideoModal('videoModal', { autoPlayDelay: 8000 });
    
    // Инициализируем второе модальное окно (9 видео)
    const openModal2 = initVideoModal('videoModal2', { autoPlayDelay: 10000 }); // 10 секунд для 9 видео
    
    // Назначаем кнопки для открытия модальных окон
    document.querySelectorAll('.house-card').forEach((card, index) => {
        const viewBtn = card.querySelector('.view-videos-btn');
        if (viewBtn) {
            if (index === 0) {
                // Первая карточка - открывает первое модальное окно
                viewBtn.addEventListener('click', openModal1);
            } else if (index === 1) {
                // Вторая карточка - открывает второе модальное окно
                viewBtn.addEventListener('click', openModal2);
            }
        }
    });
});
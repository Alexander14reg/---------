// Функция для инициализации модального окна с картой
function initMapModal() {
    const mapModal = document.getElementById('mapModal');
    const closeBtn = mapModal.querySelector('.close-modal');
    const videoElement = mapModal.querySelector('video');
    const loader = mapModal.querySelector('.video-loader');
    
    // Функции для работы с прелоадером
    function showLoader() {
        if (loader && videoElement) {
            loader.style.display = 'flex';
            videoElement.style.display = 'none';
        }
    }
    
    function hideLoader() {
        if (loader && videoElement) {
            loader.style.display = 'none';
            videoElement.style.display = 'block';
        }
    }
    
    // Функция открытия модального окна
    function openMapModal() {
        mapModal.style.display = 'block';
        document.body.style.overflow = 'hidden';
        showLoader();
        
        if (videoElement) {
            videoElement.currentTime = 0;
            videoElement.play().catch(e => {
                console.log('Автовоспроизведение заблокировано. Нажмите play для запуска видео.');
                hideLoader(); // Скрываем лоадер если автовоспроизведение не сработало
            });
        }
    }
    
    // Функция закрытия модального окна
    function closeMapModal() {
        mapModal.style.display = 'none';
        document.body.style.overflow = 'auto';
        
        if (videoElement) {
            videoElement.pause();
            videoElement.currentTime = 0;
        }
    }
    
    // Назначаем обработчик на кнопку "Адрес"
    const addressBtn = document.querySelector('.address-btn');
    if (addressBtn) {
        // Добавляем стили для кнопки
        addressBtn.style.cursor = 'pointer';
        addressBtn.style.transition = 'all 0.3s ease';
        addressBtn.style.padding = '8px 15px';
        addressBtn.style.borderRadius = '5px';
        addressBtn.style.display = 'inline-block';
        
        // Обработчик клика
        addressBtn.addEventListener('click', openMapModal);
        
        // Эффекты при наведении
        // addressBtn.addEventListener('mouseenter', function() {
        //     this.style.color = '#0056b3';
        //     this.style.backgroundColor = '#f8f9fa';
        //     this.style.transform = 'translateY(-2px)';
        //     this.style.boxShadow = '0 4px 8px rgba(0,123,255,0.2)';
        // });
        
        addressBtn.addEventListener('mouseleave', function() {
            // this.style.color = '#007bff';
            this.style.backgroundColor = 'transparent';
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = 'none';
        });
        
        addressBtn.addEventListener('mousedown', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = 'none';
        });
    }
    
    // Закрытие модального окна
    closeBtn.addEventListener('click', closeMapModal);
    
    // Закрытие при клике вне модального окна
    window.addEventListener('click', (e) => {
        if (e.target === mapModal) {
            closeMapModal();
        }
    });
    
    // Закрытие по клавише ESC
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && mapModal.style.display === 'block') {
            closeMapModal();
        }
    });
    
    // Скрываем лоадер когда видео готово к воспроизведению
    if (videoElement) {
        videoElement.addEventListener('canplay', hideLoader);
        videoElement.addEventListener('loadeddata', hideLoader);
    }
    
    // Обработка ошибок загрузки видео
    if (videoElement) {
        videoElement.addEventListener('error', () => {
            hideLoader();
            console.error('Ошибка загрузки видео');
        });
    }
}

// Глобальная функция для скрытия прелоадера (если используется oncanplay в HTML)
function hideLoader() {
    const loader = document.getElementById('mapVideoLoader');
    const video = document.querySelector('#mapModal video');
    if (loader && video) {
        loader.style.display = 'none';
        video.style.display = 'block';
    }
}

// Инициализация всех модальных окон при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    // Инициализируем слайдеры домов (если есть)
    if (typeof initHouseSliders === 'function') {
        initHouseSliders();
    }
    
    // Инициализируем видео модальные окна (если есть)
    if (typeof initVideoModal === 'function') {
        initVideoModal();
    }
    
    // Инициализируем модальное окно с картой
    initMapModal();
});
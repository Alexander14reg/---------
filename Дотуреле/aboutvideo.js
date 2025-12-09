// Функция для инициализации видео в секции "О нас" с запуском при прокрутке
function initAboutVideo() {
    const video = document.querySelector('.about-video video');
    const customControls = document.querySelector('.video-controls-custom');
    const playPauseBtn = customControls?.querySelector('.play-pause');
    const muteBtn = customControls?.querySelector('.mute');
    const fullscreenBtn = customControls?.querySelector('.fullscreen');
    const progressBar = customControls?.querySelector('.progress-bar');
    const progress = customControls?.querySelector('.progress');

    if (!video) return;

    let isVideoPlaying = false;
    let hasVideoStarted = false;

    // // Функции для кастомных контролов
    // function togglePlayPause() {
    //     if (video.paused) {
    //         video.play().then(() => {
    //             playPauseBtn.textContent = '❚❚';
    //             isVideoPlaying = true;
    //         });
    //     } else {
    //         video.pause();
    //         playPauseBtn.textContent = '▶';
    //         isVideoPlaying = false;
    //     }
    // }

    // function toggleMute() {
    //     video.muted = !video.muted;
    //     muteBtn.textContent = video.muted ? '🔇' : '🔊';
    // }

    // function toggleFullscreen() {
    //     if (!document.fullscreenElement) {
    //         video.requestFullscreen().catch(err => {
    //             console.log('Ошибка полноэкранного режима:', err);
    //         });
    //     } else {
    //         document.exitFullscreen();
    //     }
    // }

    function updateProgress() {
        const percent = (video.currentTime / video.duration) * 100;
        progress.style.width = percent + '%';
    }

    function setProgress(e) {
        const clickX = e.offsetX;
        const width = progressBar.offsetWidth;
        const percent = clickX / width;
        video.currentTime = percent * video.duration;
    }

    // Запуск видео когда раздел в зоне видимости
    function checkVideoVisibility() {
        const aboutSection = document.getElementById('about');
        if (!aboutSection) return;

        const rect = aboutSection.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight * 0.8 && rect.bottom > window.innerHeight * 0.2;

        if (isVisible && !hasVideoStarted) {
            // Запускаем видео первый раз
            video.play().then(() => {
                isVideoPlaying = true;
                hasVideoStarted = true;
                if (playPauseBtn) playPauseBtn.textContent = '❚❚';
            }).catch(error => {
                console.log('Автовоспроизведение заблокировано. Пользователь должен запустить видео вручную.');
            });
        } else if (!isVisible && isVideoPlaying) {
            // Пауза когда раздел не виден
            video.pause();
            isVideoPlaying = false;
            if (playPauseBtn) playPauseBtn.textContent = '▶';
        }
    }

    // Обработчики событий для контролов
    if (playPauseBtn) {
        playPauseBtn.addEventListener('click', togglePlayPause);
    }

    if (muteBtn) {
        muteBtn.addEventListener('click', toggleMute);
    }

    if (fullscreenBtn) {
        fullscreenBtn.addEventListener('click', toggleFullscreen);
    }

    if (progressBar) {
        progressBar.addEventListener('click', setProgress);
    }

    // События видео
    video.addEventListener('timeupdate', updateProgress);
    video.addEventListener('click', togglePlayPause);
    
    video.addEventListener('play', () => {
        isVideoPlaying = true;
        if (playPauseBtn) playPauseBtn.textContent = '❚❚';
    });
    
    video.addEventListener('pause', () => {
        isVideoPlaying = false;
        if (playPauseBtn) playPauseBtn.textContent = '▶';
    });

    video.addEventListener('ended', () => {
        isVideoPlaying = false;
        if (playPauseBtn) playPauseBtn.textContent = '▶';
        video.currentTime = 0;
    });

    // Отслеживание скролла для запуска/паузы видео
    window.addEventListener('scroll', checkVideoVisibility);
    window.addEventListener('resize', checkVideoVisibility);
    
    // Первоначальная проверка при загрузке
    setTimeout(checkVideoVisibility, 100);
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    initAboutVideo();
});
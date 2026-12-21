function isDesktop() {
    const userAgent = navigator.userAgent.toLowerCase();
    const isMobile = /mobile|android|iphone|ipad|iPod|windows phone|blackberry|iemobile|opera mini/.test(userAgent);
    const isSmallScreen = window.innerWidth < 768; // Пороговый размер экрана для мобильных устройств
    return !isMobile && !isSmallScreen;
}

function playVideo() {
    const video = document.getElementById('promoVideo');
    if (video) {
        video.play().catch((error) => {
            console.error('Не удалось воспроизвести видео:', error);
        });
    }
}

document.addEventListener('DOMContentLoaded', () => {
    if (isDesktop()) {
        playVideo();
    }
});

window.addEventListener('resize', () => {
    if (isDesktop()) {
        playVideo();
    }
});
document.addEventListener('DOMContentLoaded', function () {
    let currentModal = null;

    // Определяем, является ли устройство iOS
    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;

    const openVideoModal = function (videoSrc) {
        if (isIOS) {
            if (videoSrc.endsWith('.webm')) {
                videoSrc = videoSrc.replace('.webm', '.mp4');
            }
            const videoElement = document.getElementById('video-play');
            const modalElement = document.getElementById('modal-video');
            const modal = new bootstrap.Modal(modalElement);
            const closeButton = document.getElementById('close-video');

            // Присваиваем источник видео
            videoElement.src = videoSrc;

            // Добавляем закругление углов для видео
            videoElement.style.borderRadius = '20px';

            // Принудительно скрываем значок play
            videoElement.setAttribute('controls', 'controls');
            videoElement.setAttribute('playsinline', 'playsinline');
            videoElement.setAttribute('webkit-playsinline', 'webkit-playsinline');
            videoElement.pause();

            // Открываем модальное окно
            modal.show();

            // Закрываем видео при нажатии на крестик
            closeButton.addEventListener('click', function () {
                videoElement.pause();
                videoElement.src = ''; // Очищаем источник видео
            });

            // Остановка видео при закрытии модального окна (при клике за его пределы или на крестик)
            modalElement.addEventListener('hidden.bs.modal', function () {
                videoElement.pause();
                videoElement.src = ''; // Очищаем источник видео
            });

        } else {
            // Ваш код для остальных устройств
            if (currentModal) {
                stopAndCloseModal();
            }

            document.body.style.overflow = 'hidden';

            const modalOverlay = document.createElement('div');
            modalOverlay.style.position = 'fixed';
            modalOverlay.style.top = 0;
            modalOverlay.style.left = 0;
            modalOverlay.style.width = '100%';
            modalOverlay.style.height = '100%';
            modalOverlay.style.backgroundColor = 'rgba(0, 0, 0, 0.8)';
            modalOverlay.style.display = 'flex';
            modalOverlay.style.justifyContent = 'center';
            modalOverlay.style.alignItems = 'center';
            modalOverlay.style.zIndex = 1000;
            modalOverlay.style.padding = '10px';

            const modalWindow = document.createElement('div');
            modalWindow.style.position = 'relative';
            modalWindow.style.backgroundColor = 'transparent';
            modalWindow.style.borderRadius = '10px';
            modalWindow.style.overflow = 'hidden';
            modalWindow.style.display = 'flex';
            modalWindow.style.justifyContent = 'center';
            modalWindow.style.alignItems = 'center';
            modalWindow.style.border = 'none';

            const closeButton = document.createElement('span');
            closeButton.innerHTML = '&times;';
            closeButton.style.position = 'absolute';
            closeButton.style.top = '10px';
            closeButton.style.right = '20px';
            closeButton.style.fontSize = '24px';
            closeButton.style.cursor = 'pointer';
            closeButton.style.color = '#fff';

            closeButton.addEventListener('click', stopAndCloseModal);

            const videoElement = document.createElement('video');
            videoElement.src = videoSrc;
            videoElement.controls = false;
            videoElement.setAttribute('playsinline', '');

            const playButton = document.createElement('button');
            playButton.style.position = 'absolute';
            playButton.style.top = '50%';
            playButton.style.left = '50%';
            playButton.style.transform = 'translate(-50%, -50%)';
            playButton.style.width = '40px';
            playButton.style.height = '40px';
            playButton.style.backgroundImage = 'url(assets/img/video/video-play.webp)';
            playButton.style.backgroundSize = 'cover';
            playButton.style.backgroundColor = 'transparent';
            playButton.style.border = 'none';
            playButton.style.cursor = 'pointer';
            playButton.style.zIndex = '1001';

            playButton.addEventListener('click', function () {
                playButton.style.display = 'none';
                videoElement.controls = true;
                videoElement.play().catch(function (error) {
                    console.error('Autoplay failed: ', error);
                });
            });

            videoElement.addEventListener('loadedmetadata', function () {
                const videoWidth = videoElement.videoWidth;
                const videoHeight = videoElement.videoHeight;

                const maxWidth = window.innerWidth * 0.9;
                const maxHeight = window.innerHeight * 0.9;

                let modalWidth, modalHeight;

                if (videoWidth / videoHeight > maxWidth / maxHeight) {
                    modalWidth = maxWidth;
                    modalHeight = (maxWidth * videoHeight) / videoWidth;
                } else {
                    modalHeight = maxHeight;
                    modalWidth = (maxHeight * videoWidth) / videoHeight;
                }

                modalWindow.style.width = `${modalWidth}px`;
                modalWindow.style.height = `${modalHeight}px`;
                videoElement.style.width = '100%';
                videoElement.style.height = '100%';

                modalWindow.appendChild(videoElement);
                modalWindow.appendChild(playButton);
                modalOverlay.appendChild(modalWindow);
                modalOverlay.appendChild(closeButton);
                document.body.appendChild(modalOverlay);

                currentModal = modalOverlay;
            });

            modalOverlay.addEventListener('click', function (event) {
                if (event.target === modalOverlay) {
                    stopAndCloseModal();
                }
            });
        }
    };

    const stopAndCloseModal = function () {
        if (currentModal) {
            const videoElement = currentModal.querySelector('video');
            if (videoElement) {
                videoElement.pause();
                videoElement.src = '';
            }
            currentModal.remove();
            currentModal = null;
        }
        document.body.style.overflow = 'visible';
    };

    for (let i = 0; i <= 10; i++) {
        const div = document.getElementById(`video-${i}`);
        if (div) {
            div.addEventListener('click', function () {
                const videoSrc = this.getAttribute('data-video-src');
                openVideoModal(videoSrc);
            });
        }
    }
});

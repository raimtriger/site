$(document).ready(() => {
    let currentAudio = null;

    const images = {
        defaultPlay: 'assets/img/music/default-play.webp',
        startPlay: 'assets/img/music/start-play.webp',
        playing: 'assets/img/music/playing.webp',
        animated: [
            'assets/img/music/animated/1.webp',
            'assets/img/music/animated/2.webp',
            'assets/img/music/animated/3.webp',
            'assets/img/music/animated/4.webp',
            'assets/img/music/animated/5.webp',
            'assets/img/music/animated/6.webp',
            'assets/img/music/animated/7.webp',
            'assets/img/music/animated/default.webp'
        ]
    };

    function preloadImages(images) {
        for (const key in images) {
            if (Array.isArray(images[key])) {
                images[key].forEach(src => {
                    const img = new Image();
                    img.src = src;
                });
            } else {
                const img = new Image();
                img.src = images[key];
            }
        }
    }

    preloadImages(images);

    function togglePlay(audio, playButton, animatedImage) {
        if (audio.paused) {
            playAudio(audio, playButton, animatedImage);
        } else {
            pauseAudio(audio, playButton, animatedImage);
        }
    }

    function playAudio(audio, playButton, animatedImage) {
        if (currentAudio && currentAudio !== audio) {
            pauseAudio(currentAudio, currentAudio.playButton, currentAudio.animatedImage);
            currentAudio.playButton.querySelector('img').src = images.defaultPlay;  // Устанавливаем defaultPlay для предыдущего трека
        }

        audio.play();
        playButton.querySelector('img').src = images.playing;
        startAnimation(animatedImage);

        currentAudio = audio;
        currentAudio.playButton = playButton;
        currentAudio.animatedImage = animatedImage;
    }

    function pauseAudio(audio, playButton, animatedImage) {
        audio.pause();
        playButton.querySelector('img').src = images.startPlay;
        stopAnimation(animatedImage);
    }

    function startAnimation(animatedImage) {
        animatedImage.currentFrame = 0;
        animatedImage.interval = setInterval(() => {
            animate(animatedImage);
        }, 150);
    }

    function stopAnimation(animatedImage) {
        clearInterval(animatedImage.interval);
        animatedImage.src = images.animated[7];
        animatedImage.style.transition = 'opacity 0.5s ease-in-out, transform 0.5s ease-in-out';
        animatedImage.style.opacity = 0.5;
        animatedImage.style.transform = 'scale(0.95)';
    }

    function animate(animatedImage) {
        animatedImage.currentFrame = (animatedImage.currentFrame + 1) % 7;
        animatedImage.src = images.animated[animatedImage.currentFrame];

        animatedImage.style.transition = 'opacity 0.5s ease-in-out, transform 0.5s ease-in-out';
        animatedImage.style.opacity = 1;
        animatedImage.style.transform = 'scale(1)';
    }

    function updatePlaybackTime(audio, timeDisplay) {
        const duration = audio.duration;
        const currentTime = audio.currentTime;
        const remainingTime = duration - currentTime;
        const minutes = Math.floor(remainingTime / 60);
        const seconds = Math.floor(remainingTime % 60).toString().padStart(2, '0');

        timeDisplay.textContent = `${minutes}:${seconds}`;
    }

    function setupAudioControls(audio, playButton, animatedImage, timeDisplay) {
        if (!audio || !playButton || !animatedImage || !timeDisplay) return;

        playButton.addEventListener('click', () => {
            togglePlay(audio, playButton, animatedImage);
        });

        playButton.addEventListener('mouseenter', () => {
            if (audio.paused && audio.currentTime === 0) { 
                playButton.querySelector('img').src = images.playing;
            } else if (audio.paused) {
                playButton.querySelector('img').src = images.playing;
            } else {
                playButton.querySelector('img').src = images.startPlay;
            }
        });

        playButton.addEventListener('mouseleave', () => {
            if (audio.paused && audio.currentTime === 0) { 
                playButton.querySelector('img').src = images.defaultPlay;
            } else if (audio.paused) {
                playButton.querySelector('img').src = images.startPlay;
            } else {
                playButton.querySelector('img').src = images.playing;
            }
        });

        audio.addEventListener('ended', () => {
            stopAnimation(animatedImage);
            playButton.querySelector('img').src = images.defaultPlay;
        });

        audio.addEventListener('timeupdate', () => {
            updatePlaybackTime(audio, timeDisplay);
        });
    }

    function setupAudioElement(audioIdPrefix) {
        const audio = document.getElementById(`audio-${audioIdPrefix}`);
        const playButton = document.getElementById(`play-${audioIdPrefix}`);
        const animatedImage = document.getElementById(`animated-${audioIdPrefix}`);
        const timeDisplay = document.getElementById(`time-${audioIdPrefix}`);

        if (audio && playButton && animatedImage && timeDisplay) {
            setupAudioControls(audio, playButton, animatedImage, timeDisplay);
        } else {
            console.warn(`Some elements for audio ID '${audioIdPrefix}' are missing.`);
        }
    }

    const audioIds = [
        'nezemnaya', 'we', 'above-ground', 'cocoa',
        'cigarettes', 'winter', 'magdeev', 'values', 'agava', 'dad'
    ];

    audioIds.forEach(setupAudioElement);
});

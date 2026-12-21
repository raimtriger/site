document.addEventListener('DOMContentLoaded', () => {
    const slider = document.getElementById('review-slider');
    const prevBtn = document.getElementById('prevReviewBtn');
    const nextBtn = document.getElementById('nextReviewBtn');
    const dots = document.querySelectorAll('.review-dot');
    let currentIndex = 0;
    const totalSlides = slider.children.length;
    let startX = 0;
    let moveX = 0;
    let isDragging = false;
    let isTouchingDeadZone = false;
    
    // Определяем ширину "мертвой зоны" как 40% от ширины слайдера
    const deadZoneWidth = slider.offsetWidth * 0.4;

    const updateSliderPosition = () => {
        const slideWidth = slider.children[0].offsetWidth;
        slider.style.transition = 'transform 0.5s ease';
        slider.style.transform = `translateX(${-currentIndex * slideWidth}px)`;
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentIndex);
        });
    };

    const showNextSlide = () => {
        if (currentIndex < totalSlides - 1) {
            currentIndex++;
        } else {
            currentIndex = 0;
        }
        updateSliderPosition();
    };

    const showPrevSlide = () => {
        if (currentIndex > 0) {
            currentIndex--;
        } else {
            currentIndex = totalSlides - 1;
        }
        updateSliderPosition();
    };

    prevBtn.addEventListener('click', showPrevSlide);
    nextBtn.addEventListener('click', showNextSlide);

    dots.forEach(dot => {
        dot.addEventListener('click', (e) => {
            currentIndex = parseInt(e.target.dataset.slide);
            updateSliderPosition();
        });
    });

    window.addEventListener('resize', updateSliderPosition);

    slider.addEventListener('touchstart', (e) => {
        startX = e.touches[0].clientX;
        moveX = startX;
        isDragging = true;
        isTouchingDeadZone = startX >= (slider.getBoundingClientRect().left + (slider.offsetWidth - deadZoneWidth) / 2) 
                            && startX <= (slider.getBoundingClientRect().left + (slider.offsetWidth + deadZoneWidth) / 2);
        slider.style.transition = 'none';
    }, { passive: true });

    slider.addEventListener('touchmove', (e) => {
        if (!isDragging) return;

        moveX = e.touches[0].clientX;
        const diffX = startX - moveX;
        const slideWidth = slider.children[0].offsetWidth;
        slider.style.transform = `translateX(${-currentIndex * slideWidth - diffX}px)`;
    }, { passive: true });

    slider.addEventListener('touchend', () => {
        isDragging = false;

        if (isTouchingDeadZone) {
            // Не переключаем слайды, если касание было в "мертвой зоне"
            updateSliderPosition();
            return;
        }

        const diffX = startX - moveX;

        if (Math.abs(diffX) > 50) {
            if (diffX > 0) {
                showNextSlide();
            } else {
                showPrevSlide();
            }
        } else {
            updateSliderPosition();
        }
    }, { passive: true });

    updateSliderPosition();
});

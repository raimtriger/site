document.addEventListener('DOMContentLoaded', () => {
    class Slider {
        constructor(sliderElement) {
            this.slider = sliderElement;
            this.track = this.slider.querySelector('.slider-track');
            this.slides = Array.from(this.track.children);
            this.nextButton = this.slider.querySelector('.next-btn');
            this.prevButton = this.slider.querySelector('.prev-btn');
            this.dotsContainer = this.slider.querySelector('.dots');
            this.currentIndex = 0;
            this.isMobile = window.innerWidth <= 768;
            this.touchStartX = 0;
            this.touchEndX = 0;
            this.init();
        }

        init() {
            this.createDots();
            this.updateDots();
            this.updateButtonsVisibility();
            this.addEventListeners();
            this.handleResize();
        }

        createDots() {
            this.dotsContainer.innerHTML = '';
            this.slides.forEach((_, index) => {
                const dot = document.createElement('span');
                dot.classList.add('dot');
                if (index === 0) dot.classList.add('active');
                dot.addEventListener('click', () => this.goToSlide(index));
                this.dotsContainer.appendChild(dot);
            });
        }

        updateDots() {
            const dots = this.dotsContainer.querySelectorAll('.dot');
            dots.forEach((dot, index) => {
                dot.classList.toggle('active', index === this.currentIndex);
            });
        }

        goToSlide(index) {
            const slideWidth = this.slides[0].getBoundingClientRect().width;
            this.track.style.transform = `translateX(-${slideWidth * index}px)`;
            this.currentIndex = index;
            this.updateDots();
        }

        nextSlide() {
            const nextIndex = (this.currentIndex + 1) % this.slides.length;
            this.goToSlide(nextIndex);
        }

        prevSlide() {
            const prevIndex = (this.currentIndex - 1 + this.slides.length) % this.slides.length;
            this.goToSlide(prevIndex);
        }

        updateButtonsVisibility() {
            if (this.isMobile) {
                this.nextButton.style.display = 'none';
                this.prevButton.style.display = 'none';
            } else {
                this.nextButton.style.display = 'block';
                this.prevButton.style.display = 'block';
            }
        }

        handleResize() {
            window.addEventListener('resize', () => {
                this.isMobile = window.innerWidth <= 768;
                this.updateButtonsVisibility();
            });
        }

        addEventListeners() {
            if (this.nextButton) {
                this.nextButton.addEventListener('click', () => this.nextSlide());
            }

            if (this.prevButton) {
                this.prevButton.addEventListener('click', () => this.prevSlide());
            }

            this.slider.addEventListener('touchstart', this.handleTouchStart.bind(this));
            this.slider.addEventListener('touchmove', this.handleTouchMove.bind(this));
            this.slider.addEventListener('touchend', this.handleTouchEnd.bind(this));
        }

        handleTouchStart(event) {
            this.touchStartX = event.touches[0].clientX;

            // Определяем ширину "мертвой зоны" в центре слайдера
            const deadZoneWidth = this.slider.offsetWidth * 0.4; // Например, 40% ширины слайдера
            const sliderLeftEdge = this.slider.getBoundingClientRect().left;
            const deadZoneStart = sliderLeftEdge + (this.slider.offsetWidth - deadZoneWidth) / 2;
            const deadZoneEnd = deadZoneStart + deadZoneWidth;

            // Проверяем, попадает ли касание в "мертвую зону"
            this.isTouchingDeadZone = this.touchStartX >= deadZoneStart && this.touchStartX <= deadZoneEnd;
        }

        handleTouchMove(event) {
            this.touchEndX = event.touches[0].clientX;
        }

        handleTouchEnd() {
            if (this.isTouchingDeadZone) {
                return; // Не переключаем слайд, если касание было в "мертвой зоне"
            }

            const swipeThreshold = 50; // Порог для определения свайпа

            if (this.touchStartX - this.touchEndX > swipeThreshold) {
                this.nextSlide(); // Свайп влево
            } else if (this.touchEndX - this.touchStartX > swipeThreshold) {
                this.prevSlide(); // Свайп вправо
            }
        }
    }

    document.querySelectorAll('.slider').forEach(slider => new Slider(slider));
});


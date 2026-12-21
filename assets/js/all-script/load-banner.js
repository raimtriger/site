window.addEventListener('DOMContentLoaded', function() {
    var loadingBanner = document.getElementById('loading-banner');

    // Начальная установка: отключение прокрутки страницы
    document.body.style.overflow = 'hidden';

    // Событие, которое срабатывает после полной загрузки всех ресурсов
    window.addEventListener('load', function() {
        // Ждём 5 секунд перед началом анимации скрытия баннера
        setTimeout(function() {
            loadingBanner.style.opacity = '0';
            setTimeout(function() {
                loadingBanner.style.display = 'none';
                document.body.style.overflow = 'auto'; // Восстановление прокрутки страницы

                // Расширение элементов после исчезновения баннера
                expandElements(['header-top', 'about-me', 'video-piano-row-first', 'if-you', 'media-and-mass-media', 'statistics', 'my-photos', 'footer-row', 'row-speaking-at-events', 'row-honorarium', 'cooperation-row', 'performances-video', 'reviews', 'tariffs', 'three-songs']);

                // Убираем закругления у других блоков
                removeRadius(['navbar-top']);

            }, 500); // Небольшая задержка для плавного исчезновения баннера
        }, 800); // задержка до скрытия баннера
    });

    function expandElements(elementIds) {
        elementIds.forEach(function(id) {
            var element = document.getElementById(id);
            if (element) {
                // Добавляем класс expand с задержкой в 1500 мс для каждого элемента
                setTimeout(function() {
                    element.classList.add('expand');
                }, 1500);
            }
        });
    }

    function removeRadius(elementIds) {
        elementIds.forEach(function(id) {
            var element = document.getElementById(id);
            if (element) {
                // Добавляем класс remove-radius с задержкой в 1500 мс для синхронного действия
                setTimeout(function() {
                    element.classList.add('remove-radius');
                }, 1500);
            }
        });
    }
});

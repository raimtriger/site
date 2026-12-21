document.addEventListener('DOMContentLoaded', () => {
    // Получаем элементы кнопок по их идентификаторам
    const telegramButton = document.getElementById('telegram-link');
    const whatsappButton = document.getElementById('whatsapp-link');
    
    // Ссылки для открытия чатов
    const telegramLink = 'https://t.me/raimtriger';
    const whatsappLink = 'https://wa.me/79999661089';
    
    // Проверяем, существует ли элемент Telegram Button, и добавляем обработчик события
    if (telegramButton) {
        telegramButton.addEventListener('click', () => {
            window.open(telegramLink, '_blank');
        });
    } else {
        console.error('Element with id "telegram-link" not found');
    }

    // Проверяем, существует ли элемент WhatsApp Button, и добавляем обработчик события
    if (whatsappButton) {
        whatsappButton.addEventListener('click', () => {
            window.open(whatsappLink, '_blank');
        });
    } else {
        console.error('Element with id "whatsapp-link" not found');
    }
});

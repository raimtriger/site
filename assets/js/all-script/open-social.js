document.addEventListener('DOMContentLoaded', () => {
    const links = {
        vk: 'https://vk.com/raimtrigerofficial',
        youtube: 'https://youtube.com/@raimtriger',
        tiktok: 'https://tiktok.com/@raimtriger',
        telegram: 'https://t.me/raimtrigeroff',
        yandex: 'https://music.yandex.ru/artist/10257411',
        likee: 'https://l.likee.video/p/bgDmow'
    };

    Object.keys(links).forEach(className => {
        const elements = document.querySelectorAll(`.social-icon.${className}`);
        elements.forEach(element => {
            element.addEventListener('click', () => {
                window.open(links[className], '_blank');
            });
        });
    });
});
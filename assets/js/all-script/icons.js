function changeIconOnHover(icons, hoverIconPaths) {
  icons.forEach((icon, index) => {
    const originalIconPath = icon.src;
    const hoverIconPath = hoverIconPaths[index];

    icon.addEventListener("mouseenter", () => {
      icon.src = hoverIconPath;
    });

    icon.addEventListener("mouseleave", () => {
      icon.src = originalIconPath;
    });

    // Обработчик для клика
    icon.addEventListener("click", () => {
      icon.src = hoverIconPath;
      
      // Возвращение оригинальной иконки через 2 секунды (2000 мс)
      setTimeout(() => {
        icon.src = originalIconPath;
      }, 1000);
    });
  });
}

const icons = document.querySelectorAll(".social-icon");
const hoverIconPaths = Array.from(icons).map(icon => `assets/img/social-icon/hover-icon/${icon.id}.webp`);

changeIconOnHover(icons, hoverIconPaths);
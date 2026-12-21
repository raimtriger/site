// Очистка всего кэша браузера
window.addEventListener('load', function() {
  if ('caches' in window) {
      caches.keys().then(function(cacheNames) {
          cacheNames.forEach(function(cacheName) {
              caches.delete(cacheName);
          });
      });
  }
  
  if ('localStorage' in window) {
      localStorage.clear();
  }
  
  if ('sessionStorage' in window) {
      sessionStorage.clear();
  }
});
document.addEventListener("DOMContentLoaded", () => {
    // Проверяем, доступен ли Telegram WebApp API
    const tg = window.Telegram?.WebApp;

    const statusEl = document.getElementById("status");

    if (tg) {
        // Мы внутри Telegram
        statusEl.textContent = "✅ Вы находитесь в Telegram";

        // Показываем кнопку назад
        tg.BackButton.show();

        // Обрабатываем нажатие кнопки "Назад"
        tg.BackButton.onClick(() => {
            // Например: просто закрываем мини-приложение
            // или возвращаем на главную страницу
            tg.close(); // Можно заменить на window.location.href = "index.html";
        });

        // Можно изменить тему Telegram
        tg.expand();
    } else {
        // Если мини-приложение открыто не в Telegram
        statusEl.textContent = "❌ Вы не в Telegram";
        console.warn("Telegram WebApp API недоступен. Откройте мини-приложение через Telegram.");
    }
});

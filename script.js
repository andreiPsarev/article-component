const authorInfo = document.getElementById("author-info");
const button = document.getElementById("toggle-socials");
const sharePopup = document.getElementById("share-popup"); // Получаем новый элемент попапа

// MEDIA_QUERY_WIDTH должна совпадать с медиазапросом в CSS
const MEDIA_QUERY_WIDTH = 600;

// Функция для проверки, находимся ли мы в мобильном представлении
function isMobileView() {
    return window.innerWidth <= MEDIA_QUERY_WIDTH;
}

// Контент для мобильного режима
const originalContent = authorInfo.innerHTML; // сохраняем оригинальный контент до первого изменения

// создаем контент соцсетей для мобильного режима (замена контента)
const socialContentMobile = `
    <span class="share-text" style="color: hsl(214, 17%, 51%); letter-spacing: 5px; text-transform: uppercase; font-size: 0.8rem;">SHARE</span>
    <div class="social-icons">
        <a href="https://facebook.com" target="_blank">
            <img src="images/icon-facebook.svg" alt="Facebook" />
        </a>
        <a href="https://twitter.com" target="_blank">
            <img src="./images/icon-twitter.svg" alt="Twitter" />
        </a>
        <a href="https://pinterest.com" target="_blank">
            <img src="images/icon-pinterest.svg" alt="Pinterest" />
        </a>
    </div>
    <button id="toggle-socials">
        <img src="images/icon-share.svg" alt="" style="filter: brightness(0) invert(1);" /> 
    </button>
`;

function toggleContent() {
    if (isMobileView()) {
        // --- ЛОГИКА ДЛЯ МОБИЛЬНОЙ ВЕРСИИ (замена контента) ---
        if (authorInfo.classList.contains('social')) {
            // Если активно, возвращаем оригинальный контент
            authorInfo.innerHTML = originalContent;
            authorInfo.classList.remove('social');
        } else {
            // Если неактивно, заменяем на контент с социальными сетями
            authorInfo.innerHTML = socialContentMobile;
            authorInfo.classList.add('social');
        }

        // Обязательно заново вешаем обработчик на новую кнопку
        document.getElementById('toggle-socials').addEventListener('click', toggleContent);

    } else {
        // --- ЛОГИКА ДЛЯ ДЕСКТОПНОЙ ВЕРСИИ (попап) ---
        // Просто переключаем класс 'active' для попапа
        sharePopup.classList.toggle('active');
        
        // Переключаем стиль для самой кнопки (например, ее фон)
        if (sharePopup.classList.contains('active')) {
             button.style.backgroundColor = 'hsl(214, 17%, 51%)';
             button.querySelector('img').style.filter = 'brightness(0) invert(1)';
        } else {
             button.style.backgroundColor = 'hsl(210, 46%, 95%)';
             button.querySelector('img').style.filter = 'none'; // Сбросить или установить нужный цвет
        }
    }
}

// Вешаем первый обработчик на кнопку
button.addEventListener('click', toggleContent);

// Дополнительно: Закрывать попап при клике вне его (только для десктопа)
document.addEventListener('click', (event) => {
    if (!isMobileView() && 
        sharePopup.classList.contains('active') && 
        !authorInfo.contains(event.target) // Проверяем, что клик не внутри блока с автором
    ) {
        // Закрываем попап
        sharePopup.classList.remove('active');
        // Возвращаем исходный стиль кнопки
        button.style.backgroundColor = 'hsl(210, 46%, 95%)';
        button.querySelector('img').style.filter = 'none';
    }
});
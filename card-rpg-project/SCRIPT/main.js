document.addEventListener('DOMContentLoaded', function () {
        // Подключаем фэнтези-шрифты через Base64
    const fontLink = document.createElement('link');
    fontLink.rel = 'stylesheet';
    fontLink.href = atob('aHR0cHM6Ly9mb250cy5nb29nbGVhcGlzLmNvbS9jc3MyP2ZhbWlseT1QaGlsb3NvcGhlcjp3Z2h0QDQwMDs3MDAmZmFtaWx5PVJ1c2xhbitEaXNwbGF5JmZhbWlseT1ZZXNldmErT25lJmRpc3BsYXk9c3dhcA==');
    document.head.appendChild(fontLink);
    // --- 1. ОКНО ПРИВЕТСТВИЯ ---
    const welcomeModal = document.getElementById('welcomeModal');
    const closeWelcomeBtn = document.getElementById('closeWelcomeBtn');

    if (closeWelcomeBtn && welcomeModal) {
        closeWelcomeBtn.addEventListener('click', function () {
            welcomeModal.style.display = 'none';
        });
    }

    // --- 2. ТЕМЫ ДЕНЬ / НОЧЬ ---
    const dayThemeBtn = document.getElementById('dayThemeBtn');
    const nightThemeBtn = document.getElementById('nightThemeBtn');

    dayThemeBtn.addEventListener('click', function () {
        document.body.classList.remove('night-theme');
        document.body.classList.add('day-theme');
        dayThemeBtn.classList.add('active');
        nightThemeBtn.classList.remove('active');
    });

    nightThemeBtn.addEventListener('click', function () {
        document.body.classList.remove('day-theme');
        document.body.classList.add('night-theme');
        nightThemeBtn.classList.add('active');
        dayThemeBtn.classList.remove('active');
    });

    // --- 3. ОКНО "О РАЗРАБОТЧИКЕ" ---
    const devModal = document.getElementById('devModal');
    const openDevBtn = document.getElementById('openDevBtn');
    const closeDevBtn = document.getElementById('closeDevBtn');

    openDevBtn.addEventListener('click', function () {
        devModal.classList.remove('hidden');
    });

    closeDevBtn.addEventListener('click', function () {
        devModal.classList.add('hidden');
    });

    devModal.addEventListener('click', function (e) {
        if (e.target === devModal) {
            devModal.classList.add('hidden');
        }
    });

    // --- 4. ИНТЕРАКТИВНАЯ ГАЛЕРЕЯ (10 КАРТ + СЛАЙД-ШОУ) ---
    const cardsData = [
        { src: 'IMAGE/card1.png', title: 'Карта 1: Вартовий Тіней', effect: 'effect-zoom' },
        { src: 'IMAGE/card2.png', title: 'Карта 2: Маг Крижаної Сфери', effect: 'effect-glow' },
        { src: 'IMAGE/card3.png', title: 'Карта 3: Повелитель Полум’я', effect: 'effect-tilt' },
        { src: 'IMAGE/card4.png', title: 'Карта 4: Темний Слідопит', effect: 'effect-sepia' },
        { src: 'IMAGE/card5.png', title: 'Карта 5: Чаклунка Сутінків', effect: 'effect-zoom' },
        { src: 'IMAGE/card6.png', title: 'Карта 6: Лісова Лучниця', effect: 'effect-glow' },
        { src: 'IMAGE/card7.png', title: 'Карта 7: Дух Туману', effect: 'effect-tilt' },
        { src: 'IMAGE/card8.png', title: 'Карта 8: Валькірія Світла', effect: 'effect-sepia' },
        { src: 'IMAGE/card9.png', title: 'Карта 9: Хранителька Зірок', effect: 'effect-zoom' },
        { src: 'IMAGE/card10.png', title: 'Карта 10: Владика Ночі', effect: 'effect-glow' }
    ];

    let currentIndex = 0;
    let isAutoPlaying = true;
    let slideInterval = null;

    const galleryImage = document.getElementById('galleryImage');
    const cardTitle = document.getElementById('cardTitle');
    const prevSlideBtn = document.getElementById('prevSlideBtn');
    const nextSlideBtn = document.getElementById('nextSlideBtn');
    const toggleAutoBtn = document.getElementById('toggleAutoBtn');
    const thumbnails = document.querySelectorAll('.thumb-img');

    function showSlide(index) {
        if (index < 0) index = cardsData.length - 1;
        if (index >= cardsData.length) index = 0;
        currentIndex = index;

        const card = cardsData[currentIndex];
        galleryImage.src = card.src;
        cardTitle.textContent = card.title;

        // Меняем класс эффекта на главной карте
        galleryImage.className = 'game-img main-card ' + card.effect;

        // Подсвечиваем активную миниатюру
        thumbnails.forEach((thumb, i) => {
            thumb.classList.toggle('active-thumb', i === currentIndex);
        });
    }

        function startAutoPlay() {
        stopAutoPlay();
        slideInterval = setInterval(() => {
            showSlide(currentIndex + 1);
        }, 3000);
        isAutoPlaying = true;
        toggleAutoBtn.style.opacity = '1';
    }

    function stopAutoPlay() {
        clearInterval(slideInterval);
        isAutoPlaying = false;
        toggleAutoBtn.style.opacity = '0.65';
    }

    prevSlideBtn.addEventListener('click', () => showSlide(currentIndex - 1));
    nextSlideBtn.addEventListener('click', () => showSlide(currentIndex + 1));

    toggleAutoBtn.addEventListener('click', () => {
        if (isAutoPlaying) {
            stopAutoPlay();
        } else {
            startAutoPlay();
        }
    });

    thumbnails.forEach((thumb) => {
        thumb.addEventListener('click', function () {
            const idx = parseInt(this.getAttribute('data-index'));
            showSlide(idx);
        });
    });

    // Запуск галереи при старте
    showSlide(0);
    startAutoPlay();

        // --- 5. ТАЙМЕР ОБРАТНОГО ОТСЧЕТА ---
    const timerDisplay = document.getElementById('countdownTimer');
    // Ставим дату релиза через 3 дня от текущего момента
    const releaseDate = new Date().getTime() + (3 * 24 * 60 * 60 * 1000) + (5 * 60 * 60 * 1000);

    function updateTimer() {
        const now = new Date().getTime();
        const distance = releaseDate - now;

        if (distance < 0) {
            timerDisplay.textContent = 'Доповнення вже вийшло!';
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        timerDisplay.textContent = `${days} дн. : ${hours} год. : ${minutes} хв. : ${seconds} сек.`;
    }
    setInterval(updateTimer, 1000);
    updateTimer();

    // --- 6. ИНТЕРАКТИВНЫЕ ВКЛАДКИ (TABS) ---
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');

    tabButtons.forEach(btn => {
        btn.addEventListener('click', function () {
            const targetId = this.getAttribute('data-tab');

            tabButtons.forEach(b => b.classList.remove('active'));
            tabPanes.forEach(p => p.classList.remove('active'));

            this.classList.add('active');
            document.getElementById(targetId).classList.add('active');
        });
    });

    // --- 7. ВЫДВИЖНАЯ ПАНЕЛЬ ПОМОЩИ И ЧАТ-БОТ ---
    const helpSidebar = document.getElementById('helpSidebar');
    const toggleHelpBtn = document.getElementById('toggleHelpBtn');
    const chatMessages = document.getElementById('chatMessages');
    const chatInput = document.getElementById('chatInput');
    const sendChatBtn = document.getElementById('sendChatBtn');
    const quickQButtons = document.querySelectorAll('.quick-q-btn');

    toggleHelpBtn.addEventListener('click', function () {
        helpSidebar.classList.toggle('open');
    });

    function getBotReply(text) {
        const q = text.toLowerCase();
        if (q.includes('гра') || q.includes('міні') || q.includes('пару')) {
            return 'Натисни рожеву кнопку «Зіграти в демо-гру» внизу сторінки та знайди всі однакові пари карт на час!';
        }
        if (q.includes('код') || q.includes('секрет') || q.includes('руна')) {
            return 'Секретне слово для Вівтаря Рун (екранної клавіатури): ELDORIA. Введи його, щоб отримати бонус!';
        }
        if (q.includes('тем') || q.includes('ніч') || q.includes('день')) {
            return 'У верхній шапці сайту є кнопки «Стилі день» та «Стилі ніч» — вони змінюють фон, текст та підсвітку карт.';
        }
        if (q.includes('правила') || q.includes('колод')) {
            return 'Перетягни 3 улюблені карти у слоти бойової колоди та переглянь їх характеристики у вкладках.';
        }
        if (q.includes('автор') || q.includes('розробник')) {
            return 'Інформацію про автора можна відкрити, натиснувши кнопку «Про розробника» у правому верхньому куті.';
        }
        return 'Цікаве питання! Спробуй запитати про: правила гри, міні-гру, тему сайту або секретний код.';
    }

    function sendMessage(text) {
        if (!text.trim()) return;

        // Сообщение пользователя
        const userDiv = document.createElement('div');
        userDiv.className = 'user-msg';
        userDiv.textContent = text;
        chatMessages.appendChild(userDiv);

        // Ответ бота с небольшой задержкой
        setTimeout(() => {
            const botDiv = document.createElement('div');
            botDiv.className = 'bot-msg';
            botDiv.textContent = getBotReply(text);
            chatMessages.appendChild(botDiv);
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }, 300);

        chatInput.value = '';
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    sendChatBtn.addEventListener('click', () => sendMessage(chatInput.value));
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendMessage(chatInput.value);
    });

    quickQButtons.forEach(btn => {
        btn.addEventListener('click', function () {
            sendMessage(this.getAttribute('data-question'));
        });
    });
        // --- 8. DRAG & DROP (СБОРКА КОЛОДЫ) ---
    const dragCards = document.querySelectorAll('.drag-card');
    const dropSlots = document.querySelectorAll('.drop-slot');
    const resetDeckBtn = document.getElementById('resetDeckBtn');
    let draggedCardSrc = null;

    dragCards.forEach(card => {
        card.addEventListener('dragstart', function (e) {
            draggedCardSrc = this.src;
            e.dataTransfer.setData('text/plain', this.src);
        });
    });

    dropSlots.forEach(slot => {
        slot.addEventListener('dragover', function (e) {
            e.preventDefault(); // Разрешаем сброс
            this.classList.add('drag-over');
        });

        slot.addEventListener('dragleave', function () {
            this.classList.remove('drag-over');
        });

        slot.addEventListener('drop', function (e) {
            e.preventDefault();
            this.classList.remove('drag-over');
            const src = e.dataTransfer.getData('text/plain') || draggedCardSrc;
            if (src) {
                this.innerHTML = `<img src="${src}" alt="Обрана карта">`;
            }
        });
    });

    resetDeckBtn.addEventListener('click', function () {
        dropSlots.forEach((slot, idx) => {
            slot.innerHTML = `Слот ${idx + 1}`;
        });
    });

    // --- 9. ВИРТУАЛЬНАЯ ЭКРАННАЯ КЛАВИАТУРА (АЛТАРЬ РУН) ---
    const keyboardContainer = document.getElementById('virtualKeyboard');
    const runeInput = document.getElementById('runeInput');
    const checkRuneBtn = document.getElementById('checkRuneBtn');
    const runeMessage = document.getElementById('runeMessage');

    const keyRows = [
        ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
        ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
        ['Z', 'X', 'C', 'V', 'B', 'N', 'M', '⌫', 'Очистити']
    ];

    keyRows.forEach(row => {
        const rowDiv = document.createElement('div');
        rowDiv.className = 'kb-row';

        row.forEach(key => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.textContent = key;
            btn.className = 'kb-key';

            if (key === '⌫' || key === 'Очистити') {
                btn.classList.add('special-key');
            }

            btn.addEventListener('click', function () {
                if (key === '⌫') {
                    runeInput.value = runeInput.value.slice(0, -1);
                } else if (key === 'Очистити') {
                    runeInput.value = '';
                    runeMessage.textContent = '';
                } else {
                    if (runeInput.value.length < 12) {
                        runeInput.value += key;
                    }
                }
            });

            rowDiv.appendChild(btn);
        });

        keyboardContainer.appendChild(rowDiv);
    });

    checkRuneBtn.addEventListener('click', function () {
        const code = runeInput.value.trim().toUpperCase();
        if (code === 'ELDORIA') {
            runeMessage.style.color = '#16a34a';
            runeMessage.textContent = '🎉 Руни активовано! Ви отримали легендарний бонус +500 мани!';
        } else {
            runeMessage.style.color = '#dc2626';
            runeMessage.textContent = '❌ Невірне слово! Запитай секретний код у Помічника праворуч.';
        }
    });
        // --- ФУНКЦИЯ МАГИЧЕСКОГО МИНИ-САЛЮТА ---
        // --- ФУНКЦИЯ МАГИЧЕСКОГО МИНИ-САЛЮТА ---
    window.launchMagicFireworks = function (originX, originY) {
        const colors = ['#fbbf24', '#a855f7', '#38bdf8', '#4ade80', '#f43f5e'];
        const startX = originX || window.innerWidth / 2;
        const startY = originY || window.innerHeight / 2;

        for (let i = 0; i < 45; i++) {
            const spark = document.createElement('div');
            spark.className = 'magic-spark';
            spark.style.left = startX + 'px';
            spark.style.top = startY + 'px';
            spark.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            spark.style.boxShadow = `0 0 10px ${spark.style.backgroundColor}`;

            const angle = Math.random() * Math.PI * 2;
            const distance = 70 + Math.random() * 200;
            const dx = Math.cos(angle) * distance + 'px';
            const dy = Math.sin(angle) * distance + 'px';

            spark.style.setProperty('--dx', dx);
            spark.style.setProperty('--dy', dy);

            document.body.appendChild(spark);
            setTimeout(() => spark.remove(), 1000);
        }
    };
        checkRuneBtn.addEventListener('click', function () {
        const code = runeInput.value.trim().toUpperCase();
        if (code === 'ELDORIA') {
            runeMessage.style.color = '#16a34a';
            runeMessage.textContent = '🎉 Руни активовано! Ви отримали легендарний бонус +500 мани!';

            // Вычисляем центр кнопки "Активувати" и запускаем салют прямо из неё!
            const rect = checkRuneBtn.getBoundingClientRect();
            const btnCenterX = rect.left + rect.width / 2;
            const btnCenterY = rect.top + rect.height / 2;
            window.launchMagicFireworks(btnCenterX, btnCenterY);
        } else {
            runeMessage.style.color = '#dc2626';
            runeMessage.textContent = '❌ Невірне слово! Запитай секретний код у Помічника праворуч.';
        }
    });

});

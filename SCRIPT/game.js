document.addEventListener('DOMContentLoaded', function () {
    const openGameBtn = document.getElementById('openGameBtn');
    const gameModal = document.getElementById('gameModal');
    const closeGameBtn = document.getElementById('closeGameBtn');
    const restartGameBtn = document.getElementById('restartGameBtn');
    const memoryBoard = document.getElementById('memoryBoard');
    const gameTimerEl = document.getElementById('gameTimer');
    const gameMovesEl = document.getElementById('gameMoves');
    const gameWinMessage = document.getElementById('gameWinMessage');

    // Берем 6 разных карт из папки IMAGE для 6 пар (итого 12 карт на поле)
    const baseImages = [
        'IMAGE/card1.png',
        'IMAGE/card2.png',
        'IMAGE/card3.png',
        'IMAGE/card6.png',
        'IMAGE/card8.png',
        'IMAGE/card9.png'
    ];

    let flippedCards = [];
    let matchedPairs = 0;
    let moves = 0;
    let seconds = 0;
    let gameTimerInterval = null;
    let lockBoard = false;

    // Перемешивание массива (алгоритм Фишера — Йетса)
    function shuffle(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
        return array;
    }

    function startTimer() {
        stopTimer();
        seconds = 0;
        gameTimerEl.textContent = seconds;
        gameTimerInterval = setInterval(() => {
            seconds++;
            gameTimerEl.textContent = seconds;
        }, 1000);
    }

    function stopTimer() {
        clearInterval(gameTimerInterval);
    }

    function initGame() {
        memoryBoard.innerHTML = '';
        gameWinMessage.classList.add('hidden');
        flippedCards = [];
        matchedPairs = 0;
        moves = 0;
        lockBoard = false;
        gameMovesEl.textContent = moves;

        // Создаем дубликаты для пар и перемешиваем
        const deck = shuffle([...baseImages, ...baseImages]);

        deck.forEach((imgSrc) => {
            const card = document.createElement('div');
            card.className = 'memory-card';
            card.dataset.image = imgSrc;

            card.innerHTML = `
                <div class="memory-card-inner">
                    <div class="memory-front">⚜️</div>
                    <div class="memory-back">
                        <img src="${imgSrc}" alt="Карта">
                    </div>
                </div>
            `;

            card.addEventListener('click', () => flipCard(card));
            memoryBoard.appendChild(card);
        });

        startTimer();
    }

    function flipCard(card) {
        if (lockBoard) return;
        if (card.classList.contains('flipped') || card.classList.contains('matched')) return;

        card.classList.add('flipped');
        flippedCards.push(card);

        if (flippedCards.length === 2) {
            moves++;
            gameMovesEl.textContent = moves;
            checkForMatch();
        }
    }

    function checkForMatch() {
        const [card1, card2] = flippedCards;
        const isMatch = card1.dataset.image === card2.dataset.image;

        if (isMatch) {
            card1.classList.add('matched');
            card2.classList.add('matched');
            flippedCards = [];
            matchedPairs++;

            if (matchedPairs === baseImages.length) {
                stopTimer();
                gameWinMessage.textContent = `🏆 Перемога! Ви знайшли всі пари за ${seconds} сек. та ${moves} ходів!`;
                gameWinMessage.classList.remove('hidden');
                if (window.launchMagicFireworks) window.launchMagicFireworks();

            }
        } else {
            lockBoard = true;
            setTimeout(() => {
                card1.classList.remove('flipped');
                card2.classList.remove('flipped');
                flippedCards = [];
                lockBoard = false;
            }, 800);
        }
    }

    // Открытие и закрытие модального окна игры
    openGameBtn.addEventListener('click', () => {
        gameModal.classList.remove('hidden');
        initGame();
    });

    closeGameBtn.addEventListener('click', () => {
        gameModal.classList.add('hidden');
        stopTimer();
    });

    gameModal.addEventListener('click', (e) => {
        if (e.target === gameModal) {
            gameModal.classList.add('hidden');
            stopTimer();
        }
    });

    restartGameBtn.addEventListener('click', initGame);
});

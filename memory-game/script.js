// 1. 定義遊戲中使用的 8 種 Emoji 圖案 (兩兩一組，共 16 張牌)
const emojis = ['🐱', '🐶', '🦊', '🦁', '🐸', '🐵', '🦄', '🐝', '🐱', '🐶', '🦊', '🦁', '🐸', '🐵', '🦄', '🐝'];

const gameBoard = document.getElementById('game-board');
const movesDisplay = document.getElementById('moves');
const restartBtn = document.getElementById('restart-btn');

let hasFlippedCard = false; // 是否已經翻了第一張牌
let lockBoard = false;       // 鎖定畫面的機制（防止在比對時玩家瘋狂亂點）
let firstCard = null;        // 第一張翻開的卡
let secondCard = null;       // 第二張翻開的卡
let moves = 0;               // 計算步數
let matchedPairs = 0;        // 紀錄配對成功的組數

// 2. Fisher-Yates 洗牌演算法 (讓每次玩的牌組順序都隨機)
function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// 3. 動態渲染生成卡牌 HTML
function createBoard() {
    gameBoard.innerHTML = ''; // 清空舊的盤面
    const shuffledEmojis = shuffle([...emojis]);

    shuffledEmojis.forEach((emoji, index) => {
        // 建立卡片最外層的容器
        const cardElement = document.createElement('div');
        cardElement.classList.add('card-container');
        cardElement.dataset.emoji = emoji; // 用 dataset 存私有資料，用來比對對錯

        // 建立 3D 結構的內層
        cardElement.innerHTML = `
            <div class="card-inner">
                <div class="card-back">❓</div>
                <div class="card-front class="text-3xl">${emoji}</div>
            </div>
        `;

        // 綁定點擊事件
        cardElement.addEventListener('click', flipCard);
        gameBoard.appendChild(cardElement);
    });
}

// 4. 翻牌邏輯
function flipCard() {
    if (lockBoard) return; // 如果畫面被鎖定，不准點擊
    if (this === firstCard) return; // 防止玩家連續點擊同一張卡片

    this.classList.add('flipped');

    if (!hasFlippedCard) {
        // 這是玩家翻開的第一張卡
        hasFlippedCard = true;
        firstCard = this;
        return;
    }

    // 這是玩家翻開的第二張卡
    secondCard = this;
    moves++;
    movesDisplay.textContent = moves;

    checkForMatch();
}

// 5. 比對兩張卡片是否相同
function checkForMatch() {
    const isMatch = firstCard.dataset.emoji === secondCard.dataset.emoji;

    if (isMatch) {
        disableCards();
    } else {
        unflipCards();
    }
}

// 6. 配對成功：移除點擊事件，保持翻開狀態
function disableCards() {
    firstCard.removeEventListener('click', flipCard);
    secondCard.removeEventListener('click', flipCard);
    
    matchedPairs++;
    
    // 檢查是否全破
    if (matchedPairs === emojis.length / 2) {
        setTimeout(() => {
            alert(`🎉 恭喜破關！你一共花了 ${moves} 步完成挑戰！`);
        }, 500);
    }

    resetTurn();
}

// 7. 配對失敗：將卡片蓋回去（鎖定畫面 1 秒，讓玩家看清楚圖案後才蓋回去）
function unflipCards() {
    lockBoard = true;

    setTimeout(() => {
        firstCard.classList.remove('flipped');
        secondCard.classList.remove('flipped');
        resetTurn();
    }, 1000);
}

// 8. 重設每回合的狀態
function resetTurn() {
    [hasFlippedCard, lockBoard] = [false, false];
    [firstCard, secondCard] = [null, null];
}

// 9. 遊戲重置（點擊重新開始按鈕）
function resetGame() {
    moves = 0;
    matchedPairs = 0;
    movesDisplay.textContent = moves;
    resetTurn();
    createBoard();
}

// 綁定重新開始按鈕
restartBtn.addEventListener('click', resetGame);

// 初始化遊戲
createBoard();
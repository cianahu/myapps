// 1. 定義題庫資料 (問題、選項陣列、正確答案的索引)
const quizData = [
    {
        question: "下列哪一個 HTML5 標籤最適合用來定義網頁的「主要導覽列」？",
        options: ["<section>", "<nav>", "<header>", "<aside>"],
        correct: 1
    },
    {
        question: "在 CSS Flexbox 佈局中，想要調整「主軸 (Main Axis) 」上的對齊方式，應該使用哪一個屬性？",
        options: ["align-items", "flex-direction", "justify-content", "align-content"],
        correct: 2
    },
    {
        question: "關於 JavaScript 的 const 宣告，下列敘述何者正確？",
        options: ["宣告後可以重新賦值", "存在變數提升 (Hoisting) 且可任意存取", "宣告時必須立刻賦予初值", "屬於函式作用域 (Function Scope)"],
        correct: 2
    },
    {
        question: "在網頁中要實作「點擊按鈕後彈出提示視窗」，應該綁定哪一個 JavaScript 事件？",
        options: ["onclick / click", "onhover", "onchange", "onload"],
        correct: 0
    }
];

// 2. 抓取 DOM 元素
const quizBox = document.getElementById('quiz-box');
const resultBox = document.getElementById('result-box');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const progressDisplay = document.getElementById('progress');
const progressBar = document.getElementById('progress-bar');
const nextBtn = document.getElementById('next-btn');
const scoreDisplay = document.getElementById('score-display');
const feedbackText = document.getElementById('feedback-text');
const retryBtn = document.getElementById('retry-btn');

// 3. 控制狀態變數
let currentQuestionIndex = 0;
let score = 0;
let hasAnswered = false; // 防止同一題重複點選選項

// 4. 開始初始化測驗
function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    quizBox.classList.remove('hidden');
    resultBox.classList.add('hidden');
    showQuestion();
}

// 5. 渲染當前題目
function showQuestion() {
    hasAnswered = false;
    nextBtn.classList.add('hidden'); // 隱藏下一題按鈕
    optionsContainer.innerHTML = ''; // 清空舊選項

    const currentQuiz = quizData[currentQuestionIndex];
    
    // 更新題目敘述與進度條
    questionText.textContent = `${currentQuestionIndex + 1}. ${currentQuiz.question}`;
    progressDisplay.textContent = `第 ${currentQuestionIndex + 1} / ${quizData.length} 題`;
    const progressPercent = ((currentQuestionIndex + 1) / quizData.length) * 100;
    progressBar.style.width = `${progressPercent}%`;

    // 生成選項按鈕
    currentQuiz.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.textContent = option;
        // 設定 Tailwind 預設外觀
        button.className = "w-full bg-slate-700 hover:bg-slate-600 border border-slate-600 rounded-xl py-3.5 px-5 text-sm font-medium transition-all duration-150 cursor-pointer text-left";
        
        // 綁定點擊事件
        button.addEventListener('click', () => selectOption(button, index));
        optionsContainer.appendChild(button);
    });
}

// 6. 點擊選項後的「即時回饋」邏輯
function selectOption(selectedButton, selectedIndex) {
    if (hasAnswered) return; // 答過了就不準再點
    hasAnswered = true;

    const currentQuiz = quizData[currentQuestionIndex];
    const isCorrect = selectedIndex === currentQuiz.correct;

    // 抓出所有剛才生成的選項按鈕
    const allButtons = optionsContainer.querySelectorAll('button');

    if (isCorrect) {
        // 答對了：選中的按鈕變綠色
        selectedButton.classList.add('correct-answer');
        score += 25; // 每題 25 分
    } else {
        // 答錯了：選中的按鈕變紅色，並把「正確答案」標示為綠色
        selectedButton.classList.add('wrong-answer');
        allButtons[currentQuiz.correct].classList.add('correct-answer');
    }

    // 答題後，將所有按鈕加上停用視覺效果
    allButtons.forEach(btn => {
        btn.style.cursor = 'not-allowed';
        if (!btn.classList.contains('correct-answer') && !btn.classList.contains('wrong-answer')) {
            btn.className += " opacity-40";
        }
    });

    // 顯示「下一題」按鈕
    nextBtn.classList.remove('hidden');
}

// 7. 進入下一題或結算
function handleNextButton() {
    currentQuestionIndex++;
    if (currentQuestionIndex < quizData.length) {
        showQuestion();
    } else {
        showResult();
    }
}

// 8. 顯示最終結算畫面
function showResult() {
    quizBox.classList.add('hidden');
    resultBox.classList.remove('hidden');
    
    scoreDisplay.textContent = score;

    // 根據分數給予不同評語
    if (score === 100) {
        feedbackText.textContent = "🥳 太完美了！你簡直是前端大師，所有觀念完全正確！";
    } else if (score >= 75) {
        feedbackText.textContent = "👍 非常優秀！基本觀念很紮實，只有一點點小粗心。";
    } else if (score >= 50) {
        feedbackText.textContent = "🙂 及格邊緣！觀念大體上懂了，但部分細節需要再複習喔。";
    } else {
        feedbackText.textContent = "😢 還需要加把勁！建議多看幾次上課講義，再挑戰一次吧！";
    }
}

// 9. 綁定事件監聽器
nextBtn.addEventListener('click', handleNextButton);
retryBtn.addEventListener('click', startQuiz);

// 初始化執行
startQuiz();
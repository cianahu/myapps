// 1. 抓取 HTML 元素
const timerDisplay = document.getElementById('timer-display');
const startBtn = document.getElementById('start-btn');
const resetBtn = document.getElementById('reset-btn');
const workModeBtn = document.getElementById('work-mode');
const breakModeBtn = document.getElementById('break-mode');

// 2. 宣告計時器變數
let countdownInterval = null;
let timeLeft = 25 * 60; // 預設 25 分鐘 (單位：秒)
let isRunning = false;
let currentMode = 'work'; // 'work' 或 'break'

// 3. 更新畫面的函式
function updateDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    // 補零邏輯，例如 5 秒會顯示成 05
    timerDisplay.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

// 4. 播放嗶嗶聲的函式 (免音效檔技術)
function playAlarmSound() {
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    
    oscillator.type = 'sine';
    oscillator.frequency.value = 880; // 音頻 A5
    gainNode.gain.setValueAtTime(0.5, audioCtx.currentTime);
    
    oscillator.start();
    // 響 0.5 秒後自動停止
    oscillator.stop(audioCtx.currentTime + 0.5);
}

// 5. 開始與暫停邏輯
function toggleTimer() {
    if (isRunning) {
        // 暫停計時
        clearInterval(countdownInterval);
        isRunning = false;
        startBtn.textContent = '開始計時';
        startBtn.className = startBtn.className.replace('bg-amber-600', 'bg-emerald-600').replace('hover:bg-amber-500', 'hover:bg-emerald-500');
    } else {
        // 開始計時
        isRunning = true;
        startBtn.textContent = '暫停';
        // 變更按鈕顏色為橘色
        startBtn.className = startBtn.className.replace('bg-emerald-600', 'bg-amber-600').replace('hover:bg-emerald-500', 'hover:bg-amber-500');
        
        countdownInterval = setInterval(() => {
            timeLeft--;
            updateDisplay();
            
            // 時間到了
            if (timeLeft <= 0) {
                clearInterval(countdownInterval);
                isRunning = false;
                playAlarmSound();
                alert(currentMode === 'work' ? '🎉 太棒了！專注時間結束，休息一下吧！' : '💪 休息結束！準備開始專注了嗎？');
                resetTimer();
            }
        }, 1000);
    }
}

// 6. 重設計時器
function resetTimer() {
    clearInterval(countdownInterval);
    isRunning = false;
    timeLeft = currentMode === 'work' ? 25 * 60 : 5 * 60;
    startBtn.textContent = '開始計時';
    startBtn.className = startBtn.className.replace('bg-amber-600', 'bg-emerald-600').replace('hover:bg-amber-500', 'hover:bg-emerald-500');
    updateDisplay();
}

// 7. 切換模式
function switchMode(mode) {
    currentMode = mode;
    if (mode === 'work') {
        workModeBtn.className = "flex-1 py-2 rounded-lg font-medium transition-all text-sm bg-indigo-600 text-white shadow";
        breakModeBtn.className = "flex-1 py-2 rounded-lg font-medium transition-all text-sm text-slate-400 hover:text-white";
    } else {
        breakModeBtn.className = "flex-1 py-2 rounded-lg font-medium transition-all text-sm bg-indigo-600 text-white shadow";
        workModeBtn.className = "flex-1 py-2 rounded-lg font-medium transition-all text-sm text-slate-400 hover:text-white";
    }
    resetTimer();
}

// 8. 綁定按鈕點擊事件
startBtn.addEventListener('click', toggleTimer);
resetBtn.addEventListener('click', resetTimer);
workModeBtn.addEventListener('click', () => switchMode('work'));
breakModeBtn.addEventListener('click', () => switchMode('break'));

// 初始化畫面
updateDisplay();
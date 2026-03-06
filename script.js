/**
 * My Timer - 定时器应用
 * 主 JavaScript 文件
 */

class Timer {
    constructor() {
        this.timerId = null;
        this.isRunning = false;
        this.isCountdown = true; // true: 倒计时, false: 正计时
        this.totalSeconds = 0;
        this.remainingSeconds = 0;
        this.elapsedSeconds = 0;
        
        this.initializeElements();
        this.setupEventListeners();
        this.loadSettings();
        this.updateCurrentTime();
        
        // 每秒更新当前时间
        setInterval(() => this.updateCurrentTime(), 1000);
    }
    
    initializeElements() {
        // 时间显示元素
        this.hoursElement = document.getElementById('hours');
        this.minutesElement = document.getElementById('minutes');
        this.secondsElement = document.getElementById('seconds');
        this.timerModeElement = document.getElementById('timer-mode');
        
        // 输入元素
        this.hoursInput = document.getElementById('hours-input');
        this.minutesInput = document.getElementById('minutes-input');
        this.secondsInput = document.getElementById('seconds-input');
        
        // 按钮元素
        this.startBtn = document.getElementById('start-btn');
        this.pauseBtn = document.getElementById('pause-btn');
        this.resetBtn = document.getElementById('reset-btn');
        this.modeToggleBtn = document.getElementById('mode-toggle');
        
        // 设置元素
        this.themeToggle = document.getElementById('theme-toggle');
        this.soundToggle = document.getElementById('sound-toggle');
        this.notificationToggle = document.getElementById('notification-toggle');
        
        // 其他元素
        this.currentTimeElement = document.getElementById('current-time');
        this.notificationElement = document.getElementById('notification');
        this.notificationText = document.getElementById('notification-text');
        
        // 预设按钮
        this.presetButtons = document.querySelectorAll('.preset-btn');
    }
    
    setupEventListeners() {
        // 控制按钮
        this.startBtn.addEventListener('click', () => this.start());
        this.pauseBtn.addEventListener('click', () => this.pause());
        this.resetBtn.addEventListener('click', () => this.reset());
        this.modeToggleBtn.addEventListener('click', () => this.toggleMode());
        
        // 输入变化
        this.hoursInput.addEventListener('change', () => this.updateFromInputs());
        this.minutesInput.addEventListener('change', () => this.updateFromInputs());
        this.secondsInput.addEventListener('change', () => this.updateFromInputs());
        
        // 设置切换
        this.themeToggle.addEventListener('change', () => this.toggleTheme());
        this.soundToggle.addEventListener('change', () => this.saveSettings());
        this.notificationToggle.addEventListener('change', () => this.saveSettings());
        
        // 预设按钮
        this.presetButtons.forEach(button => {
            button.addEventListener('click', (e) => this.setPresetTime(e));
        });
        
        // 报告问题
        document.getElementById('report-issue').addEventListener('click', (e) => {
            e.preventDefault();
            this.reportIssue();
        });
    }
    
    updateFromInputs() {
        const hours = parseInt(this.hoursInput.value) || 0;
        const minutes = parseInt(this.minutesInput.value) || 0;
        const seconds = parseInt(this.secondsInput.value) || 0;
        
        this.totalSeconds = hours * 3600 + minutes * 60 + seconds;
        this.remainingSeconds = this.totalSeconds;
        this.updateDisplay();
    }
    
    updateDisplay() {
        if (this.isCountdown) {
            const time = this.secondsToTime(this.remainingSeconds);
            this.hoursElement.textContent = time.hours.toString().padStart(2, '0');
            this.minutesElement.textContent = time.minutes.toString().padStart(2, '0');
            this.secondsElement.textContent = time.seconds.toString().padStart(2, '0');
        } else {
            const time = this.secondsToTime(this.elapsedSeconds);
            this.hoursElement.textContent = time.hours.toString().padStart(2, '0');
            this.minutesElement.textContent = time.minutes.toString().padStart(2, '0');
            this.secondsElement.textContent = time.seconds.toString().padStart(2, '0');
        }
    }
    
    secondsToTime(totalSeconds) {
        const hours = Math.floor(totalSeconds / 3600);
        const minutes = Math.floor((totalSeconds % 3600) / 60);
        const seconds = totalSeconds % 60;
        return { hours, minutes, seconds };
    }
    
    start() {
        if (this.isRunning) return;
        
        if (this.isCountdown && this.remainingSeconds <= 0) {
            this.showNotification('请先设置时间');
            return;
        }
        
        this.isRunning = true;
        this.startBtn.disabled = true;
        this.pauseBtn.disabled = false;
        
        this.timerId = setInterval(() => {
            if (this.isCountdown) {
                this.remainingSeconds--;
                
                if (this.remainingSeconds <= 0) {
                    this.completeTimer();
                }
            } else {
                this.elapsedSeconds++;
            }
            
            this.updateDisplay();
        }, 1000);
    }
    
    pause() {
        if (!this.isRunning) return;
        
        this.isRunning = false;
        this.startBtn.disabled = false;
        this.pauseBtn.disabled = true;
        
        clearInterval(this.timerId);
    }
    
    reset() {
        this.pause();
        
        if (this.isCountdown) {
            this.remainingSeconds = this.totalSeconds;
        } else {
            this.elapsedSeconds = 0;
        }
        
        this.updateDisplay();
        this.startBtn.disabled = false;
        this.pauseBtn.disabled = true;
    }
    
    toggleMode() {
        this.pause();
        this.isCountdown = !this.isCountdown;
        
        if (this.isCountdown) {
            this.timerModeElement.textContent = '倒计时模式';
            this.modeToggleBtn.innerHTML = '<i class="fas fa-exchange-alt"></i> 切换到正计时';
            this.reset();
        } else {
            this.timerModeElement.textContent = '正计时模式';
            this.modeToggleBtn.innerHTML = '<i class="fas fa-exchange-alt"></i> 切换到倒计时';
            this.elapsedSeconds = 0;
            this.updateDisplay();
        }
        
        this.saveSettings();
    }
    
    completeTimer() {
        this.pause();
        this.showNotification('计时结束！');
        
        if (this.soundToggle.checked) {
            this.playSound();
        }
        
        if (this.notificationToggle.checked && 'Notification' in window) {
            this.showDesktopNotification();
        }
    }
    
    setPresetTime(event) {
        const button = event.currentTarget;
        const minutes = button.dataset.minutes ? parseInt(button.dataset.minutes) : 0;
        const hours = button.dataset.hours ? parseInt(button.dataset.hours) : 0;
        
        this.hoursInput.value = hours;
        this.minutesInput.value = minutes;
        this.secondsInput.value = 0;
        
        this.updateFromInputs();
        this.showNotification(`已设置为 ${hours > 0 ? hours + '小时' : ''}${minutes}分钟`);
    }
    
    toggleTheme() {
        const isDark = this.themeToggle.checked;
        document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
        this.saveSettings();
    }
    
    updateCurrentTime() {
        const now = new Date();
        const hours = now.getHours().toString().padStart(2, '0');
        const minutes = now.getMinutes().toString().padStart(2, '0');
        const seconds = now.getSeconds().toString().padStart(2, '0');
        
        this.currentTimeElement.textContent = `${hours}:${minutes}:${seconds}`;
    }
    
    showNotification(message) {
        this.notificationText.textContent = message;
        this.notificationElement.classList.add('show');
        
        setTimeout(() => {
            this.notificationElement.classList.remove('show');
        }, 3000);
    }
    
    playSound() {
        // 创建简单的提示音
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.value = 800;
        oscillator.type = 'sine';
        
        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 1);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 1);
    }
    
    showDesktopNotification() {
        if (Notification.permission === 'granted') {
            new Notification('My Timer', {
                body: '计时结束！',
                icon: '/favicon.ico'
            });
        } else if (Notification.permission !== 'denied') {
            Notification.requestPermission().then(permission => {
                if (permission === 'granted') {
                    new Notification('My Timer', {
                        body: '计时结束！',
                        icon: '/favicon.ico'
                    });
                }
            });
        }
    }
    
    loadSettings() {
        const settings = JSON.parse(localStorage.getItem('myTimerSettings') || '{}');
        
        // 主题设置
        const isDark = settings.theme === 'dark' || 
                      (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
        this.themeToggle.checked = isDark;
        document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
        
        // 其他设置
        if (settings.sound !== undefined) this.soundToggle.checked = settings.sound;
        if (settings.notification !== undefined) this.notificationToggle.checked = settings.notification;
        if (settings.mode !== undefined) {
            this.isCountdown = settings.mode === 'countdown';
            this.timerModeElement.textContent = this.isCountdown ? '倒计时模式' : '正计时模式';
            this.modeToggleBtn.innerHTML = this.isCountdown ? 
                '<i class="fas fa-exchange-alt"></i> 切换到正计时' : 
                '<i class="fas fa-exchange-alt"></i> 切换到倒计时';
        }
    }
    
    saveSettings() {
        const settings = {
            theme: this.themeToggle.checked ? 'dark' : 'light',
            sound: this.soundToggle.checked,
            notification: this.notificationToggle.checked,
            mode: this.isCountdown ? 'countdown' : 'stopwatch'
        };
        
        localStorage.setItem('myTimerSettings', JSON.stringify(settings));
    }
    
    reportIssue() {
        const url = 'https://github.com/zzzaaa321-1/my-timer/issues/new';
        const title = encodeURIComponent('问题报告');
        const body = encodeURIComponent(`问题描述:\n\n重现步骤:\n1. \n2. \n3. \n\n期望行为:\n\n实际行为:\n\n环境:\n- 浏览器: ${navigator.userAgent}\n- 系统: ${navigator.platform}`);
        
        window.open(`${url}?title=${title}&body=${body}`, '_blank');
    }
}

// 初始化应用
document.addEventListener('DOMContentLoaded', () => {
    const timer = new Timer();
    console.log('⏱️ My Timer 应用已启动');
    
    // 请求通知权限
    if ('Notification' in window && Notification.permission === 'default') {
        Notification.requestPermission();
    }
});

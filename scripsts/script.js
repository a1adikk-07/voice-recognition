const startBtn = document.querySelector(".start-btn");
const stopBtn = document.querySelector(".stop-btn");
const text = document.querySelector(".fortxt-div");
const message = document.querySelector(".formsg-div");

if ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window) {
    const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();

    recognition.lang = 'ru-RU';
    recognition.interimResults = false;
    recognition.continuous = true;
    // recognition.maxAlternatives = 1;

    recognition.onresult = (event) => {
        const transcript = event.results[event.results.length - 1][0].transcript;
        text.textContent += transcript + ' ';
    };

    recognition.onerror = (event) => {
        message.textContent = "Error: " + event.error;
        startBtn.disabled = false;
        stopBtn.disabled = true;
    };

    recognition.onend = () => {
        if (!isStoppedByUser) {
            recognition.start();
        } else {
           text.textContent += '.';
            message.textContent = '(Recognition stoped)';
            startBtn.disabled = false;
            stopBtn.disabled = true;
        }
    }

    startBtn.addEventListener('click', () => {
        isStoppedByUser = false;
        recognition.start();
        text.textContent = ':';
        message.textContent = '(Recognition started)';
        startBtn.disabled = true;
        stopBtn.disabled = false;
    });

    stopBtn.addEventListener('click', () => {
        isStoppedByUser = true;
        recognition.stop();
        startBtn.disabled = false;
        stopBtn.disabled = true;
    });
} else {
    text.textContent = "(Nothing)";
    startBtn.disabled = false;
    stopBtn.disabled = true;
}


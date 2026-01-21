const startBtn = document.querySelector(".start-btn");
const stopBtn = document.querySelector(".stop-btn");
const text = document.querySelector(".fortxt-div");
const message = document.querySelector(".formsg-div");

let isStoppedByUser = false;
let finalText = '';

if ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window) {
    const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();

    recognition.lang = 'ru-RU';
    recognition.interimResults = true;
    recognition.continuous = true;
    recognition.maxAlternatives = 1;

    recognition.onresult = (event) => {
        let iText = '';

        for (let i = event.resultIndex; i < event.results.length; i++) {
            const transcript = event.results[i][0].transcript;

            if (event.results[i].isFinal) {
                finalText += transcript + ' ';
            } else {
                iText += transcript;
            }
        }
        text.textContent = finalText + iText;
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
            if (finalText != '') {
                text.textContent += '';
            } else {
                text.textContent += '';
            }
            message.textContent = '(Recognition stoped)';
            startBtn.disabled = false;
            stopBtn.disabled = true;
        }
    }

    startBtn.addEventListener('click', () => {
        isStoppedByUser = false;
        recognition.start();
        finalText = '';
        text.textContent = '';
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


const startBtn = document.getElementsByClassName("start-btn");
const stopBtn = document.getElementsByClassName("stop-btn");
const text = document.getElementsByClassName("txt");

if ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window) {
    const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition);

    recognition.lang = ru - RU;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onresult = function (event) {
        const transcript = event.results[0][0].transcript;
        text.textContent = transcript;

        console.log('- ', transcript);
    };

    recognition.onerror = function (event) {
        text.textContent = "Error: " + event.error;
        console.log("Error: ", event.error);
        startBtn.disabled = false;
        stopBtn.disabled = true;
    };

    recognition.onend = function () {
        text.textContent += ' (Recognition stoped)';
        startBtn.disabled = false;
        stopBtn.disabled = true;
    }

    startBtn.addEventListener('click', () => {
        recognition.start();
        text.textContent = '- ';
        startBtn.disabled = true;
        stopBtn.disabled = false;
    });

    stopBtn.addEventListener('click', () => {
        recognition.stop();
    });
} else {
    text.textContent = "(Nothing)";
    startBtn.disabled = false;
    stopBtn.disabled = true;
}


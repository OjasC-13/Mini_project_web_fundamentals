var passages = [
    "Practice makes a man perfect. Keep typing every day to increase your speed and accuracy.",
    "Computer science is not just about coding, it is about solving real world problems using logic.",
    "HTML is used to create the structure of a web page while CSS is used for styling and layout.",
    "Hard work and consistency are the keys to success in engineering and software development.",
    "Learning to type without looking at the keyboard is a very useful skill for every programmer."
];

var timeLeft = 60;
var timer = null;
var started = false;

function loadPassage() {
    var randomIndex = Math.floor(Math.random() * passages.length);
    var text = passages[randomIndex];
    var passageDiv = document.getElementById("passage");
    passageDiv.innerHTML = "";

    for (var i = 0; i < text.length; i++) {
        var span = document.createElement("span");
        span.innerText = text[i];
        passageDiv.appendChild(span);
    }
}

// Start the 60-second timer
function startTimer() {
    timer = setInterval(function() {
        if (timeLeft > 0) {
            timeLeft--;
            document.getElementById("time").innerText = timeLeft + "s";
            updateStats();
        } else {
            clearInterval(timer);
            document.getElementById("inputBox").disabled = true;
            document.getElementById("message").innerText = "Time is up! Click Restart to try again.";
        }
    }, 1000);
}

function checkTyping() {
    if (!started) {
        started = true;
        startTimer();
    }
    updateStats();
}

function updateStats() {
    var spans = document.getElementById("passage").getElementsByTagName("span");
    var typedText = document.getElementById("inputBox").value;
    var correct = 0;
    var mistakes = 0;

    for (var i = 0; i < spans.length; i++) {
        if (i < typedText.length) {
            if (typedText[i] === spans[i].innerText) {
                spans[i].className = "correct";
                correct++;
            } else {
                spans[i].className = "wrong";
                mistakes++;
            }
        } else {
            spans[i].className = "";
        }
    }

    document.getElementById("mistakes").innerText = mistakes;

    if (typedText.length > 0) {
        var acc = Math.round((correct / typedText.length) * 100);
        document.getElementById("accuracy").innerText = acc + "%";
    } else {
        document.getElementById("accuracy").innerText = "100%";
    }

    var timeSpent = 60 - timeLeft;
    if (timeSpent > 0) {
        var wpm = Math.round((correct / 5) / (timeSpent / 60));
        document.getElementById("wpm").innerText = wpm;
    }

    // Stop test if full sentence is typed
    if (typedText.length >= spans.length) {
        clearInterval(timer);
        document.getElementById("inputBox").disabled = true;
        document.getElementById("message").innerText = "Test Completed! Well done.";
    }
}

function resetTest() {
    clearInterval(timer);
    timeLeft = 60;
    started = false;
    document.getElementById("time").innerText = "60s";
    document.getElementById("wpm").innerText = "0";
    document.getElementById("accuracy").innerText = "100%";
    document.getElementById("mistakes").innerText = "0";
    document.getElementById("message").innerText = "";

    var inputBox = document.getElementById("inputBox");
    inputBox.disabled = false;
    inputBox.value = "";
    loadPassage();
}

loadPassage();

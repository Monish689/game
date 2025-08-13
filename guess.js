var randomNumber = Math.floor(Math.random() * 100) + 1;
var attempts = 0;

function guessing() {
    var guessInput = document.getElementById('guessInput');
    var guess = Number(guessInput.value);
    attempts++;

    if (guess === randomNumber) {
        display("Congratulations! You guessed it in " + attempts + " attempts", "green");
        guessInput.style.border = "3px solid limegreen";
    } 
    else if (guess < randomNumber) {
        display(" Too low! Try a higher number", "red");
        flashRed(guessInput);
    } 
    else {
        display("Too high! Try a lower number", "red");
        flashRed(guessInput);
    }
}

function display(msg, color) {
    var messageElement = document.getElementById('msg');
    messageElement.textContent = msg;
    messageElement.style.color = color;
}

function flashRed(element) {
    element.style.border = "3px solid red";
    element.style.backgroundColor = "#ffcccc";
    setTimeout(() => {
        element.style.backgroundColor = "white";
        element.style.border = "none";
    }, 500);
}

function playSound() {
    let sound = document.getElementById("btnSound");
    sound.currentTime = 0;
    sound.play();
}

document.querySelectorAll("button").forEach(btn => {
    btn.addEventListener("click", playSound);
});

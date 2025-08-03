document.getElementById("dark-mode").addEventListener("click", darkModeToggle);
document.getElementById("guess-button").addEventListener("click", checkGuess);
document.getElementById("next-button").addEventListener("click", change);
document.getElementById("surprise-button").addEventListener("click", surprise);

let isDarkMode = true;

function darkModeToggle() {
    if (isDarkMode) {
        isDarkMode = !isDarkMode;
        document.body.style.background = "linear-gradient(45deg, #f0f0f0, #d3d3d3)";
        document.body.style.color = "#1a1a1a";
        document.getElementById("dark-mode").innerHTML = "Light mode";
        document.getElementById("dark-mode").style.color = "#1a1a1a";
        document.getElementById("dark-mode").style.background = "#f0f0f0";
        document.getElementById("guess-input").style.background = "#f0f0f0"
        document.getElementById("guess-input").style.color = "#1a1a1a"
        document.getElementById("footer-text").style.color = "#1a1a1a"
        document.getElementById("footer").style.background = "linear-gradient(90deg, #ffffff00, #f0f0f0, #ffffff00)";
    } else {
        isDarkMode = !isDarkMode;
        document.body.style.background = "linear-gradient(45deg, #1a1a1a, #333333)";
        document.body.style.color = "#f0f0f0";
        document.getElementById("dark-mode").innerHTML = "Dark mode";
        document.getElementById("dark-mode").style.color = "#f0f0f0";
        document.getElementById("dark-mode").style.background = "#1a1a1a";
        document.getElementById("guess-input").style.background = "#1a1a1a"
        document.getElementById("guess-input").style.color = "#f0f0f0"
        document.getElementById("footer-text").style.color = "#f0f0f0"
        document.getElementById("footer").style.background = "linear-gradient(90deg, #00000000, #1a1a1a, #00000000)";

    }
    document.getElementById("website-name").style.color = "white";
}

function checkGuess() {
    const guess = document.getElementById("guess-input").value;
    if (guess) {
        if (guess === "Daniel") {
            document.getElementById("guess-label").innerHTML = "Congratulations! You correctly guessed my name🥳";
            document.getElementById("guess-label").style.color = "green";
        } else {
            document.getElementById("guess-label").innerHTML = "Sorry, You guessed wrong 😢 Try again!";
            document.getElementById("guess-label").style.color = "red";
        }
    } else {
        alert("Please enter a guess");
    }
}

let i = 0;
function change() {
    i++;
    if (i === 1) {
        document.getElementById("logo").src = "images/javascript logo.png";
        document.getElementById("logo-text").innerHTML = "JavaScript";
    } else if (i === 2) {
        document.getElementById("logo").src = "images/godot logo.png";
        document.getElementById("logo-text").innerHTML = "gdScript";

    } else if (i === 3) {
        document.getElementById("logo").src = "images/python logo.png";
        document.getElementById("logo-text").innerHTML = "Python";
        i = 0;
    }
}

let surpriseCount = 0;
function surprise() {
    surpriseCount++;
    if (surpriseCount === 5) {
        document.getElementById("surprise-text").innerHTML = "Surprise! My email is \"danielgeorgewadea@gmail.com\" if you want to contact me 🎉";
        document.getElementById("surprise-text").style.color = "#00a2ff";
    }
}
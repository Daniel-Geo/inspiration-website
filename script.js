document.getElementById("name-button").addEventListener("click", sayHello);
document.getElementById("quote-button").addEventListener("click", generateQuote);
document.getElementById("dark-mode").addEventListener("click", darkModeToggle);

function sayHello() {
    const name = document.getElementById("name-input").value;
    if (name) {
        document.getElementById("name-label").innerHTML = "Hello " + name + "👋";
    } else {
        alert("Please enter your name");
    }
}


let quotes = [
    "“Be the change that you wish to see in the world.” ― Mahatma Gandhi",
    "“Live as if you were to die tomorrow. Learn as if you were to live forever.” ― Mahatma Gandhi",
    "“That which does not kill us makes us stronger.” ― Friedrich Nietzsche",
    "“The only thing we have to fear is fear itself.” ― Franklin D. Roosevelt",
    "“The future belongs to those who believe in the beauty of their dreams.” ― Eleanor Roosevelt",
    "“The best way to predict the future is to invent it.” ― Alan Kay"
];

function generateQuote() {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    document.getElementById("quote-text").innerHTML = quotes[randomIndex];
}


let isDarkMode = true;

function darkModeToggle() {
    if (isDarkMode) {
        isDarkMode = !isDarkMode;
        document.body.style.background = "linear-gradient(45deg, #f0f0f0, #d3d3d3)";
        document.body.style.color = "#1a1a1a";
        document.getElementById("dark-mode").innerHTML = "Light mode";
        document.getElementById("dark-mode").style.color = "#1a1a1a";
        document.getElementById("dark-mode").style.background = "#f0f0f0";
        document.getElementById("name-input").style.background = "#f0f0f0"
        document.getElementById("name-input").style.color = "#1a1a1a"
        document.getElementById("footer-text").style.color = "#1a1a1a"
        document.getElementById("footer").style.background = "linear-gradient(90deg, #ffffff00, #f0f0f0, #ffffff00)";
    } else {
        isDarkMode = !isDarkMode;
        document.body.style.background = "linear-gradient(45deg, #1a1a1a, #333333)";
        document.body.style.color = "#f0f0f0";
        document.getElementById("dark-mode").innerHTML = "Dark mode";
        document.getElementById("dark-mode").style.color = "#f0f0f0";
        document.getElementById("dark-mode").style.background = "#1a1a1a";
        document.getElementById("name-input").style.background = "#1a1a1a"
        document.getElementById("name-input").style.color = "#f0f0f0"
        document.getElementById("footer-text").style.color = "#f0f0f0"
        document.getElementById("footer").style.background = "linear-gradient(90deg, #00000000, #1a1a1a, #00000000)";
        
    }
    document.getElementById("website-name").style.color = "white";
}
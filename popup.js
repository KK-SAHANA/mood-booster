// Array of motivational quotes
const quotes = [
    "Believe in yourself! 💪",
    "You are amazing, never forget that! ✨",
    "Keep going, you're doing great! 🚀",
    "Every day is a new opportunity! 🌞",
    "Smile! It looks good on you 😄",
    "Stay positive, good things are coming! 🌈",
    "You got this! 🔥",
    "Dream big, work hard! 💼",
    "Happiness is a choice, choose it today! 🌸",
    "One step at a time, keep moving forward 🏃‍♂️"
];

// Array of cheerful emojis
const emojis = ["😊", "😎", "😄", "🌟", "💛", "🎉", "🌈", "✨", "🔥", "💪"];

// Get DOM elements
const quoteText = document.getElementById("quote");
const emojiText = document.getElementById("emoji");
const newQuoteBtn = document.getElementById("new-quote-btn");

// Function to generate random quote
function generateQuote() {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    const randomEmoji = Math.floor(Math.random() * emojis.length);

    quoteText.textContent = quotes[randomIndex];
    emojiText.textContent = emojis[randomEmoji];
}

// Event listener for button click
newQuoteBtn.addEventListener("click", generateQuote);

// Optional: show a random quote on popup load
document.addEventListener("DOMContentLoaded", generateQuote);

let quotes = [];
let currentIndex = 0;
let intervalId = null;

async function loadQuotes() {
    try {
        const response = await fetch('quotes.txt');
        const text = await response.text();

        quotes = text.split('\n')
            .filter(line => line.trim() !== '')
            .map(quote => quote.replace(/\\n/g, '\n'));

        if (quotes.length > 0) {
            currentIndex = Math.floor(Math.random() * quotes.length);
            displayQuote();
            startRotation();
        } else {
            displayError("Aucune citation trouvée.");
        }
    } catch (error) {
        console.error('Erreur lors du chargement des citations:', error);
        displayError("Erreur lors du chargement des citations.");
    }
}

function displayQuote() {
    const quoteElement = document.getElementById('quote-text');
    const quoteDisplay = document.getElementById('quote-display');

    quoteDisplay.classList.remove('fade-in');
    quoteDisplay.classList.add('fade-out');

    setTimeout(() => {
        quoteElement.textContent = quotes[currentIndex];
        quoteDisplay.classList.remove('fade-out');
        quoteDisplay.classList.add('fade-in');
    }, 400);
}

function nextQuote() {
    currentIndex = (currentIndex + 1) % quotes.length;
    displayQuote();
}

function startRotation() {
    if (intervalId) {
        clearInterval(intervalId);
    }
    intervalId = setInterval(nextQuote, 30000);
}

function displayError(message) {
    const quoteElement = document.getElementById('quote-text');
    quoteElement.textContent = message;
}

document.addEventListener('DOMContentLoaded', loadQuotes);

document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        if (intervalId) {
            clearInterval(intervalId);
            intervalId = null;
        }
    } else {
        if (!intervalId && quotes.length > 0) {
            startRotation();
        }
    }
});
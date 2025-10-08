const quoteEl = document.getElementById("quote");
const authorEl = document.getElementById("author");
const quoteBtn = document.getElementById("quoteBtn");

async function getQuote() {
  quoteEl.innerText = "Loading... 💭";
  authorEl.innerText = "";

  try {
    const response = await fetch("https://quoteslate.vercel.app/api/quotes/random");
    if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);

    const data = await response.json();
    // Correct property names:
    quoteEl.innerText = `"${data.quote}"`;
    authorEl.innerText = data.author ? `— ${data.author}` : "— Unknown";

  } catch (error) {
    console.error("Error fetching quote:", error);
    quoteEl.innerText = "Oops! Could not fetch a quote.";
    authorEl.innerText = "";
  }
}

quoteBtn.addEventListener("click", getQuote);
window.addEventListener("load", getQuote);

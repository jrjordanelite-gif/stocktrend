const apiKey = 'd71ru9hr01qpd2792d5gd71ru9hr01qpd2792d60'; // <--- Paste your key here

async function updateStockPrice() {
    // 1. Get the ticker from your search input
    const ticker = document.getElementById('stock-search').value.toUpperCase() || 'AAPL';
    const priceElement = document.querySelector('.current-price');
    const changeElement = document.querySelector('.change');
    const nameElement = document.querySelector('#ticker-name');

    priceElement.innerHTML = "Loading...";

    try {
        // 2. Fetch data from Finnhub (Quote endpoint)
        const response = await fetch(`https://finnhub.io/api/v1/quote?symbol=${ticker}&token=${apiKey}`);
        const data = await response.json();

        // 3. Extract the data: c = current price, dp = percentage change
        if (data.c === 0) {
            priceElement.innerText = "Symbol Not Found";
            return;
        }

        const price = data.c.toFixed(2);
        const change = data.dp.toFixed(2);

        // 4. Update the HTML
        nameElement.innerText = `${ticker} - Live`;
        priceElement.innerText = `$${price}`;
        
        // 5. Change color based on trend
        if (change >= 0) {
            changeElement.innerText = `+${change}% ↑`;
            changeElement.style.color = "#10b981"; // Green
        } else {
            changeElement.innerText = `${change}% ↓`;
            changeElement.style.color = "#ef4444"; // Red
        }

    } catch (error) {
        console.error("Error fetching data:", error);
        priceElement.innerText = "API Error";
    }
}

// Attach the function to your "Analyze Trend" button
document.querySelector('.search-btn').addEventListener('click', updateStockPrice);
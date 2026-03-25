async function fetchNSEData() {
    const symbol = document.getElementById('stock-search').value.toUpperCase().trim();
    const apiKey = 'c5d891d8b2744222b5353e437426863c'; // Get this from twelvedata.com
    const chartArea = document.getElementById('chart-placeholder');

    if (!symbol) return;

    try {
        // NSE stocks need the .NS suffix or the exchange parameter
        const response = await fetch(`https://api.twelvedata.com/quote?symbol=${symbol}&exchange=NSE&apikey=${apiKey}`);
        const data = await response.json();

        if (data.status === "error") {
            chartArea.innerHTML = `<p style="color:red">Error: ${data.message}</p>`;
            return;
        }

        // Displaying the raw data in your dashboard
        chartArea.innerHTML = `
            <div class="data-card">
                <h3>${data.name} (${data.symbol})</h3>
                <h1 style="font-size: 3rem;">₹${parseFloat(data.close).toFixed(2)}</h1>
                <p style="color: ${data.percent_change >= 0 ? '#10b981' : '#ef4444'}">
                    ${data.percent_change >= 0 ? '▲' : '▼'} ${data.percent_change}%
                </p>
                <div class="details">
                    <p>High: ₹${data.high}</p>
                    <p>Low: ₹${data.low}</p>
                    <p>Volume: ${data.volume}</p>
                </div>
            </div>
        `;
    } catch (error) {
        console.error("API Error:", error);
    }
}
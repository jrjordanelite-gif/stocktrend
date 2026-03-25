// 1. Initialize the Chart
const chartContainer = document.getElementById('chart-container');
const chart = LightweightCharts.createChart(chartContainer, {
    layout: {
        background: { color: '#1e293b' }, // Matches your card color
        textColor: '#94a3b8',
    },
    grid: {
        vertLines: { color: '#334155' },
        horzLines: { color: '#334155' },
    },
    width: chartContainer.offsetWidth,
    height: 400,
});

// 2. Create the Line Series (The actual trend line)
const lineSeries = chart.addLineSeries({
    color: '#3b82f6', // Your primary blue
    lineWidth: 2,
});

// 3. Mock Data (Replace this with API data later)
// The chart needs an array of { time: 'YYYY-MM-DD', value: Price }
const data = [
    { time: '2026-03-20', value: 180.11 },
    { time: '2026-03-21', value: 182.45 },
    { time: '2026-03-22', value: 181.90 },
    { time: '2026-03-23', value: 185.20 },
    { time: '2026-03-24', value: 184.10 },
    { time: '2026-03-25', value: 190.50 },
];

lineSeries.setData(data);

// 4. Make it responsive (Important for MacBook Air screens)
window.addEventListener('resize', () => {
    chart.applyOptions({ width: chartContainer.offsetWidth });
});
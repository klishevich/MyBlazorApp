window.renderChart = (canvasId, labels, data) => {
    console.log('renderChart called', data);

    const canvas = document.getElementById(canvasId);
    if (!canvas) {
        console.error("Canvas not found:", canvasId);
        return;
    }

    new Chart(canvas, {
        type: 'bar',
        data: {
            labels,
            datasets: [{
                label: 'Sales',
                data
            }]
        }
    });
};
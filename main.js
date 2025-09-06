  const ctx = document.getElementById('myChart');

  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['messi', 'Ronaldo', 'neymar', 'Grizman', 'yamal', 'pele'],
      datasets: [{
        label: 'statistics Football Player',
        data: [12, 19, 3, 5, 2, 3],
        borderWidth: 30
      }]
    },
    options: {
      scales: {
        y: {
          beginAtZero: true
        }
      }
    }
  });

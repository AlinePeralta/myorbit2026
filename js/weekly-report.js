/* Weekly report:*/
(() => {
  const summary = { minutes: 60, activityCount: 1 };
  const activities = [
    { label: 'Play time', minutes: 189, color: '#3e91f3' },
    { label: 'Arts & crafts', minutes: 105, color: '#f49dca' },
    { label: 'Story time', minutes: 63, color: '#bda0ed' },
    { label: 'Outdoor play', minutes: 42, color: '#7ed4c9' },
    { label: 'Music & movement', minutes: 21, color: '#ffe99c' },
  ];

  
  const total = activities.reduce((sum, item) => sum + item.minutes, 0);
  document.getElementById('summary-minutes').textContent = `${summary.minutes} min`;
  document.getElementById('summary-time').textContent = `${summary.minutes} min`;
  document.getElementById('summary-activities').textContent = summary.activityCount;
  document.getElementById('activities-total').textContent = `${total} min`;
  const table = document.getElementById('report-legend-body');
  table.replaceChildren();
  for (const item of activities) {
    const row = document.createElement('tr');
    const heading = document.createElement('th');
    heading.scope = 'row';
    const dot = document.createElement('span');
    dot.className = 'legend-key';
    dot.style.backgroundColor = item.color;
    dot.setAttribute('aria-hidden', 'true');
    heading.append(dot, document.createTextNode(item.label));
    const value = document.createElement('td');
    const percent = total ? Math.round((item.minutes / total) * 1000) / 10 : 0;
    value.textContent = `${item.minutes} min (${percent}%)`;
    row.append(heading, value);
    table.append(row);
  }

  if (typeof Chart === 'undefined') return;
  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '76%',
    animation: false,
    plugins: { legend: { display: false }, tooltip: { enabled: false } },
  };
  const commonDataset = { borderWidth: 0, hoverOffset: 0 };
  new Chart(document.getElementById('summary-chart'), {
    type: 'doughnut',
    data: { labels: ['Total time'], datasets: [{ ...commonDataset, data: [summary.minutes || 1], backgroundColor: [summary.minutes ? '#126bc4' : '#e4e5ed'] }] },
    options: chartOptions,
  });
  new Chart(document.getElementById('activities-chart'), {
    type: 'doughnut',
    data: { labels: activities.map(item => item.label), datasets: [{ ...commonDataset, data: total ? activities.map(item => item.minutes) : [1], backgroundColor: total ? activities.map(item => item.color) : ['#e4e5ed'] }] },
    options: { ...chartOptions, rotation: total ? -(activities[0]?.minutes || 0) / total * 360 : 0 },
  });
})();

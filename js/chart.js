let bloodPressureChart;

function renderBloodPressureChart(diagnosisHistory) {
    const ctx = document.getElementById("bloodPressureChart").getContext("2d");
  
    if (!diagnosisHistory || diagnosisHistory.length === 0) {
      console.warn("No blood pressure data found");
      return;
    }
  
    const labels = diagnosisHistory.map(item => `${item.month} ${item.year}`);
    const systolicData = diagnosisHistory.map(item => item.blood_pressure?.systolic?.value || 0);
    const diastolicData = diagnosisHistory.map(item => item.blood_pressure?.diastolic?.value || 0);
  
    if (bloodPressureChart) bloodPressureChart.destroy();
  
    bloodPressureChart = new Chart(ctx, {
      type: 'line',
      data: {
        labels,
        datasets: [
          {
            label: 'Systolic',
            data: systolicData,
            borderColor: '#5fe1c1',
            borderWidth: 2,
            tension: 0.4
          },
          {
            label: 'Diastolic',
            data: diastolicData,
            borderColor: '#f97316',
            borderWidth: 2,
            tension: 0.4
          }
        ]
      },
      options: {
        responsive: true,
        plugins: {
            legend: {
              display: true,
              position: 'right'
            }
          },
          
        scales: {
          y: { beginAtZero: false }
        }
        
      }
    });
  }
  
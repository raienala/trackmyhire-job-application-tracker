function MonthlyTrendChart({ applications }) {
  try {
    const chartRef = React.useRef(null);
    const chartInstance = React.useRef(null);

    React.useEffect(() => {
      if (chartRef.current) {
        const ctx = chartRef.current.getContext('2d');
        
        if (chartInstance.current) {
          chartInstance.current.destroy();
        }

        const monthCounts = {};
        applications.forEach(app => {
          if (app.objectData.DateApplied) {
            const month = app.objectData.DateApplied.substring(0, 7);
            monthCounts[month] = (monthCounts[month] || 0) + 1;
          }
        });

        const sortedMonths = Object.keys(monthCounts).sort();
        const counts = sortedMonths.map(m => monthCounts[m]);

        chartInstance.current = new ChartJS(ctx, {
          type: 'line',
          data: {
            labels: sortedMonths.length > 0 ? sortedMonths : ['No Data'],
            datasets: [{
              label: 'Applications',
              data: counts.length > 0 ? counts : [0],
              borderColor: '#FF6B9D',
              backgroundColor: 'rgba(255, 107, 157, 0.1)',
              tension: 0.4,
              fill: true
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: {
                display: false
              }
            },
            scales: {
              y: {
                beginAtZero: true,
                ticks: {
                  stepSize: 1,
                  color: '#fff'
                }
              },
              x: {
                ticks: {
                  color: '#fff'
                }
              }
            }
          }
        });
      }

      return () => {
        if (chartInstance.current) {
          chartInstance.current.destroy();
        }
      };
    }, [applications]);

    return (
      <div className="bg-gradient-to-br from-[var(--bg-card)] to-purple-900/20 border-2 border-purple-500/30 rounded-xl p-6">
        <h3 className="text-lg font-bold text-white mb-4">Monthly Application Trend</h3>
        <div style={{ height: '300px' }}>
          <canvas ref={chartRef}></canvas>
        </div>
      </div>
    );
  } catch (error) {
    console.error('MonthlyTrendChart error:', error);
    return null;
  }
}
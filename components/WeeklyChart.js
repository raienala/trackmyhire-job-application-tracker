function WeeklyChart() {
  try {
    const chartRef = React.useRef(null);
    const chartInstance = React.useRef(null);

    React.useEffect(() => {
      if (chartRef.current) {
        const ctx = chartRef.current.getContext('2d');
        
        if (chartInstance.current) {
          chartInstance.current.destroy();
        }

        chartInstance.current = new ChartJS(ctx, {
          type: 'bar',
          data: {
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            datasets: [{
              label: 'Applications',
              data: [5, 8, 6, 10, 7, 3, 4],
              backgroundColor: 'rgba(255, 107, 157, 0.8)',
              borderColor: '#FF6B9D',
              borderWidth: 2,
              borderRadius: 6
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
                  stepSize: 2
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
    }, []);

    return (
      <div className="bg-gradient-to-br from-[var(--bg-card)] to-purple-900/20 rounded-xl p-6 shadow-lg border-2 border-purple-500/30 hover:border-cyan-400 hover:shadow-2xl hover:shadow-cyan-500/30 transition-all" data-name="weekly-chart" data-file="components/WeeklyChart.js">
        <h3 className="text-lg font-bold mb-4 text-white">Weekly Activity</h3>
        <div style={{ height: '250px' }}>
          <canvas ref={chartRef}></canvas>
        </div>
      </div>
    );
  } catch (error) {
    console.error('WeeklyChart component error:', error);
    return null;
  }
}
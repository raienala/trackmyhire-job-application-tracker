function StatusChart({ applications }) {
  try {
    const chartRef = React.useRef(null);
    const chartInstance = React.useRef(null);

    React.useEffect(() => {
      if (chartRef.current && applications.length > 0) {
        const ctx = chartRef.current.getContext('2d');
        
        if (chartInstance.current) {
          chartInstance.current.destroy();
        }

        const statusCounts = applications.reduce((acc, app) => {
          const status = app.objectData.Status || 'Applied';
          acc[status] = (acc[status] || 0) + 1;
          return acc;
        }, {});

        const labels = Object.keys(statusCounts);
        const data = Object.values(statusCounts);

        chartInstance.current = new ChartJS(ctx, {
          type: 'doughnut',
          data: {
            labels: labels,
            datasets: [{
              data: data,
              backgroundColor: [
                '#FF6B9D', '#A855F7', '#00D9FF', '#FDB022', 
                '#10B981', '#EF4444', '#6B7280', '#EC4899'
              ],
              borderWidth: 2,
              borderColor: '#0D0221'
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: {
                position: 'bottom',
                labels: {
                  color: '#fff',
                  padding: 15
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
        <h3 className="text-lg font-bold text-white mb-4">Application Status Distribution</h3>
        <div style={{ height: '300px' }}>
          <canvas ref={chartRef}></canvas>
        </div>
      </div>
    );
  } catch (error) {
    console.error('StatusChart error:', error);
    return null;
  }
}
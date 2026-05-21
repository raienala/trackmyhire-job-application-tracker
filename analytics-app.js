const ChartJS = window.Chart;

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white">Error occurred</div>;
    }
    return this.props.children;
  }
}

function AnalyticsPage() {
  try {
    const [userName, setUserName] = React.useState('');
    const [userId, setUserId] = React.useState('');
    const [applications, setApplications] = React.useState([]);
    const [loading, setLoading] = React.useState(true);

    React.useEffect(() => {
      const loadData = async () => {
        const storedUserId = localStorage.getItem('currentUserId');
        const storedUserName = localStorage.getItem('currentUserName');
        
        if (!storedUserId) {
          window.location.href = 'login.html';
          return;
        }
        
        setUserId(storedUserId);
        setUserName(storedUserName);
        
        try {
          const apps = await trickleListObjects(`job_applications:${storedUserId}`, 100, true);
          setApplications(apps.items || []);
        } catch (error) {
          console.error('Error loading applications:', error);
        }
        
        setLoading(false);
      };
      
      loadData();
    }, []);

    if (loading) {
      return <div className="min-h-screen flex items-center justify-center bg-[var(--bg-dark)]"><div className="icon-loader text-4xl text-pink-400 animate-spin"></div></div>;
    }

    const statusCounts = applications.reduce((acc, app) => {
      const status = app.objectData.Status || 'Applied';
      acc[status] = (acc[status] || 0) + 1;
      return acc;
    }, {});

    const conversionRate = applications.length > 0 
      ? ((statusCounts['Offer Received'] || 0) / applications.length * 100).toFixed(1)
      : 0;

    return (
      <div className="flex min-h-screen bg-[var(--bg-dark)]">
        <Sidebar activePage="analytics" />
        <div className="flex-1 lg:ml-64">
          <TopNav userName={userName} />
          
          <main className="p-4 lg:p-8">
            <h1 className="text-2xl lg:text-3xl font-bold text-white mb-8">Analytics Dashboard</h1>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6 mb-6 lg:mb-8">
              <div className="bg-gradient-to-br from-[var(--bg-card)] to-purple-900/20 border-2 border-purple-500/30 rounded-xl p-4 lg:p-6">
                <div className="text-xs lg:text-sm text-white mb-2">Total Applications</div>
                <div className="text-3xl lg:text-4xl font-bold text-white">{applications.length}</div>
              </div>
              <div className="bg-gradient-to-br from-[var(--bg-card)] to-purple-900/20 border-2 border-purple-500/30 rounded-xl p-4 lg:p-6">
                <div className="text-xs lg:text-sm text-white mb-2">Interview Rate</div>
                <div className="text-3xl lg:text-4xl font-bold text-cyan-400">
                  {applications.length > 0 ? ((statusCounts['Interview Scheduled'] || 0) / applications.length * 100).toFixed(1) : 0}%
                </div>
              </div>
              <div className="bg-gradient-to-br from-[var(--bg-card)] to-purple-900/20 border-2 border-purple-500/30 rounded-xl p-4 lg:p-6">
                <div className="text-xs lg:text-sm text-white mb-2">Offer Rate</div>
                <div className="text-3xl lg:text-4xl font-bold text-green-400">{conversionRate}%</div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-8">
              <StatusChart applications={applications} />
              <MonthlyTrendChart applications={applications} />
            </div>
          </main>
        </div>
      </div>
    );
  } catch (error) {
    console.error('AnalyticsPage error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<ErrorBoundary><AnalyticsPage /></ErrorBoundary>);
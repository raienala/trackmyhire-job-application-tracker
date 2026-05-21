const ChartJS = window.Chart;

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Something went wrong</h1>
            <button onClick={() => window.location.reload()} className="px-6 py-3 bg-blue-600 text-white rounded-lg">
              Reload Page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function DashboardPage() {
  try {
    const [userName, setUserName] = React.useState('User');
    const [userApplications, setUserApplications] = React.useState([]);
    const [loading, setLoading] = React.useState(true);
    const [followUps, setFollowUps] = React.useState([]);
    
    React.useEffect(() => {
      const loadUserData = async () => {
        const storedUserId = localStorage.getItem('currentUserId');
        const storedUserName = localStorage.getItem('currentUserName');
        
        if (!storedUserId || !storedUserName) {
          window.location.href = 'login.html';
          return;
        }
        
        setUserName(storedUserName);
        
        try {
          const apps = await trickleListObjects(`job_applications:${storedUserId}`, 100, true);
          setUserApplications(apps.items || []);
          
          const followUpsData = await trickleListObjects(`follow_ups:${storedUserId}`, 100, true);
          setFollowUps(followUpsData.items || []);
        } catch (error) {
          console.error('Error loading applications:', error);
        }
        
        setLoading(false);
      };
      
      loadUserData();
    }, []);
    
    if (loading) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[var(--bg-dark)]">
          <div className="text-center">
            <div className="icon-loader text-4xl text-pink-400 animate-spin mb-4"></div>
            <p className="text-white">Loading your dashboard...</p>
          </div>
        </div>
      );
    }
    
    const totalApplications = userApplications.length;
    const underReview = userApplications.filter(app => app.objectData.Status === 'Under Review').length;
    const interviews = userApplications.filter(app => app.objectData.Status === 'Interview Scheduled').length;
    const offers = userApplications.filter(app => app.objectData.Status === 'Offer Received').length;
    const rejections = userApplications.filter(app => app.objectData.Status === 'Rejected').length;
    const followUpsDue = userApplications.filter(app => app.objectData.FollowUpDate).length;
    const activeApplications = userApplications.filter(app => 
      app.objectData.Status !== 'Rejected' && app.objectData.Status !== 'Archived'
    ).length;
    
    const toggleFollowUpComplete = async (followUp) => {
      try {
        const newStatus = followUp.objectData.Status === 'Completed' ? 'Pending' : 'Completed';
        await trickleUpdateObject(`follow_ups:${localStorage.getItem('currentUserId')}`, followUp.objectId, {
          ...followUp.objectData,
          Status: newStatus
        });
        
        const updatedFollowUps = await trickleListObjects(`follow_ups:${localStorage.getItem('currentUserId')}`, 100, true);
        setFollowUps(updatedFollowUps.items || []);
      } catch (error) {
        console.error('Error updating follow-up:', error);
      }
    };
    
    const pendingFollowUps = followUps.filter(f => f.objectData.Status !== 'Completed');
    
    const kpis = [
      { title: 'Total Applications', value: totalApplications.toString(), icon: 'icon-briefcase', color: 'bg-blue-100', iconColor: 'text-blue-600', href: 'applications.html' },
      { title: 'Under Review', value: underReview.toString(), icon: 'icon-eye', color: 'bg-amber-100', iconColor: 'text-amber-600', href: 'applications.html' },
      { title: 'Interviews', value: interviews.toString(), icon: 'icon-calendar', color: 'bg-purple-100', iconColor: 'text-purple-600', href: 'interviews.html' },
      { title: 'Offers', value: offers.toString(), icon: 'icon-trophy', color: 'bg-green-100', iconColor: 'text-green-600', href: 'applications.html' },
      { title: 'Rejections', value: rejections.toString(), icon: 'icon-x-circle', color: 'bg-red-100', iconColor: 'text-red-600', href: 'applications.html' },
      { title: 'Follow-Ups Due', value: followUpsDue.toString(), icon: 'icon-bell', color: 'bg-orange-100', iconColor: 'text-orange-600', href: 'reminders.html' },
      { title: 'Resume Versions', value: '0', icon: 'icon-file-text', color: 'bg-indigo-100', iconColor: 'text-indigo-600', href: 'resumes.html' },
      { title: 'Active Applications', value: activeApplications.toString(), icon: 'icon-trending-up', color: 'bg-teal-100', iconColor: 'text-teal-600', href: 'applications.html' }
    ];

    const recentApplications = userApplications.slice(0, 5).map(app => ({
      id: app.objectId,
      company: app.objectData.Company || 'N/A',
      title: app.objectData.JobTitle || 'N/A',
      status: app.objectData.Status || 'Applied',
      date: app.objectData.DateApplied || new Date().toISOString().split('T')[0]
    }));

    return (
      <div className="flex min-h-screen bg-[var(--bg-dark)]" data-name="dashboard-page" data-file="dashboard-app.js">
        <Sidebar activePage="dashboard" />
        
        <div className="flex-1 lg:ml-64">
          <TopNav userName={userName} />
          
          <main className="p-4 lg:p-8">
            <div className="bg-gradient-to-r from-pink-500/20 to-purple-600/20 border-2 border-purple-500/50 rounded-xl p-4 lg:p-6 mb-6 lg:mb-8 animate-glow">
              <h1 className="text-xl lg:text-2xl font-bold mb-2 bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
                {totalApplications === 0 ? 'Welcome' : 'Welcome back'}, {userName}! 👋
              </h1>
              <p className="text-white">
                {totalApplications === 0 
                  ? "Great to have you here! Start tracking your job applications to get insights and stay organized." 
                  : `You have ${activeApplications} active applications and ${followUpsDue} follow-ups due. Keep pushing forward!`}
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {kpis.map((kpi, index) => (
                <KPICard key={index} {...kpi} />
              ))}
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              <WeeklyChart />
              
              <div className="bg-gradient-to-br from-[var(--bg-card)] to-purple-900/20 border-2 border-purple-500/30 rounded-xl p-6 shadow-lg hover:border-pink-500 transition-all">
                <h3 className="text-lg font-bold mb-4 text-pink-400">Upcoming Follow-Ups</h3>
                <div className="space-y-3">
                  {pendingFollowUps.length === 0 ? (
                    <div className="text-center py-6 text-gray-400">
                      <div className="icon-bell text-4xl mb-2 mx-auto"></div>
                      <p className="text-sm">No pending follow-ups</p>
                    </div>
                  ) : (
                    pendingFollowUps.slice(0, 3).map(followUp => (
                      <div key={followUp.objectId} className="flex items-center justify-between p-3 bg-purple-900/30 rounded-lg hover:bg-purple-900/50 transition-all transform hover:scale-105">
                        <div className="flex-1">
                          <div className="font-semibold text-white">{followUp.objectData.Task}</div>
                          <div className="text-sm text-[var(--text-secondary)]">{followUp.objectData.Company} • Due: {followUp.objectData.DueDate}</div>
                        </div>
                        <button onClick={() => toggleFollowUpComplete(followUp)} className="icon-circle-check text-xl text-gray-400 hover:text-green-600 cursor-pointer transition-colors"></button>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-[var(--bg-card)] to-purple-900/20 border-2 border-purple-500/30 rounded-xl p-4 lg:p-6 shadow-lg hover:border-cyan-400 transition-all">
              <h3 className="text-base lg:text-lg font-bold mb-4 text-cyan-400">Recent Applications</h3>
              <div className="overflow-x-auto -mx-4 lg:mx-0">
                <table className="w-full min-w-[600px]">
                  <thead>
                    <tr className="border-b border-purple-500/30 text-left">
                      <th className="pb-3 px-2 lg:px-0 font-semibold text-white text-sm lg:text-base">Company</th>
                      <th className="pb-3 px-2 lg:px-0 font-semibold text-white text-sm lg:text-base">Job Title</th>
                      <th className="pb-3 px-2 lg:px-0 font-semibold text-white text-sm lg:text-base">Status</th>
                      <th className="pb-3 px-2 lg:px-0 font-semibold text-white text-sm lg:text-base">Date Applied</th>
                      <th className="pb-3 px-2 lg:px-0 font-semibold text-white text-sm lg:text-base">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentApplications.length === 0 ? (
                      <tr>
                        <td colSpan="5" className="py-8 text-center">
                          <div className="text-white">
                            <div className="icon-briefcase text-4xl mb-2 mx-auto"></div>
                            <p>No applications yet. Start tracking your job search!</p>
                          </div>
                        </td>
                      </tr>
                    ) : (
                      recentApplications.map((app, index) => (
                        <tr key={index} className="border-b border-purple-500/20 hover:bg-purple-900/20 transition-all">
                          <td className="py-3 px-2 lg:px-0 font-semibold text-white text-sm lg:text-base">{app.company}</td>
                          <td className="py-3 px-2 lg:px-0 text-white text-sm lg:text-base">{app.title}</td>
                          <td className="py-3 px-2 lg:px-0">
                            <span className="px-2 lg:px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-xs lg:text-sm border border-purple-500/50">
                              {app.status}
                            </span>
                          </td>
                          <td className="py-3 px-2 lg:px-0 text-white text-sm lg:text-base">{app.date}</td>
                          <td className="py-3 px-2 lg:px-0">
                            <button className="text-pink-400 hover:text-purple-400 transition-colors">
                              <div className="icon-pencil text-base lg:text-lg"></div>
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </main>
        </div>
      </div>
    );
  } catch (error) {
    console.error('DashboardPage component error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <DashboardPage />
  </ErrorBoundary>
);
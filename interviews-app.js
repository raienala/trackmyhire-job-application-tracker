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

function InterviewsPage() {
  try {
    const [userName, setUserName] = React.useState('');
    const [userId, setUserId] = React.useState('');
    const [interviews, setInterviews] = React.useState([]);
    const [loading, setLoading] = React.useState(true);
    const [showModal, setShowModal] = React.useState(false);
    const [editingInterview, setEditingInterview] = React.useState(null);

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
        await loadInterviews(storedUserId);
        setLoading(false);
      };
      
      loadData();
    }, []);

    const loadInterviews = async (uid) => {
      try {
        const items = await trickleListObjects(`interviews:${uid}`, 100, true);
        setInterviews(items.items || []);
      } catch (error) {
        console.error('Error loading interviews:', error);
      }
    };

    const handleDelete = async (interviewId) => {
      if (confirm('Are you sure you want to delete this interview?')) {
        try {
          await trickleDeleteObject(`interviews:${userId}`, interviewId);
          await loadInterviews(userId);
        } catch (error) {
          console.error('Error deleting interview:', error);
        }
      }
    };

    if (loading) {
      return <div className="min-h-screen flex items-center justify-center bg-[var(--bg-dark)]"><div className="icon-loader text-4xl text-pink-400 animate-spin"></div></div>;
    }

    return (
      <div className="flex min-h-screen bg-[var(--bg-dark)]">
        <Sidebar activePage="interviews" />
        <div className="flex-1 lg:ml-64">
          <TopNav userName={userName} />
          
          <main className="p-4 lg:p-8">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
              <h1 className="text-2xl lg:text-3xl font-bold text-white">Interview Tracker</h1>
              <button onClick={() => { setEditingInterview(null); setShowModal(true); }} className="px-4 py-2 lg:px-6 lg:py-3 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-lg font-semibold hover:scale-105 transition-all text-sm lg:text-base whitespace-nowrap">
                <div className="icon-plus inline-block mr-2"></div>Add Interview
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {interviews.length === 0 ? (
                <div className="bg-gradient-to-br from-[var(--bg-card)] to-purple-900/20 border-2 border-purple-500/30 rounded-xl p-12 text-center">
                  <div className="icon-calendar text-6xl text-purple-400 mb-4 mx-auto"></div>
                  <p className="text-white text-lg mb-2">No interviews scheduled yet. Add your first interview!</p>
                  <p className="text-gray-400 text-sm">Keep track of all interview rounds and outcomes</p>
                </div>
              ) : (
                interviews.map(interview => (
                  <div key={interview.objectId} className="bg-gradient-to-br from-[var(--bg-card)] to-purple-900/20 border-2 border-purple-500/30 rounded-xl p-4 lg:p-6 hover:border-pink-500 transition-all">
                    <div className="flex justify-between items-start gap-4">
                      <div className="flex-1 min-w-0">
                        <h3 className="text-lg lg:text-xl font-bold text-white mb-2 break-words">{interview.objectData.Company} - {interview.objectData.JobTitle}</h3>
                        <div className="flex flex-wrap gap-1.5 lg:gap-2 mb-3">
                          <span className="px-2 lg:px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-xs lg:text-sm border border-purple-500/50">{interview.objectData.InterviewType}</span>
                          <span className="px-2 lg:px-3 py-1 bg-cyan-500/20 text-cyan-300 rounded-full text-xs lg:text-sm border border-cyan-500/50">Round {interview.objectData.InterviewRound}</span>
                          <span className={`px-2 lg:px-3 py-1 rounded-full text-xs lg:text-sm border ${interview.objectData.Result === 'Passed' ? 'bg-green-500/20 text-green-300 border-green-500/50' : interview.objectData.Result === 'Failed' ? 'bg-red-500/20 text-red-300 border-red-500/50' : 'bg-amber-500/20 text-amber-300 border-amber-500/50'}`}>{interview.objectData.Result}</span>
                        </div>
                        <p className="text-gray-400 text-xs lg:text-sm mb-2">Date: {interview.objectData.InterviewDate}</p>
                        <p className="text-gray-400 text-xs lg:text-sm">Interviewer: {interview.objectData.Interviewer}</p>
                      </div>
                      <div className="flex flex-col gap-2">
                        <button onClick={() => { setEditingInterview(interview); setShowModal(true); }} className="p-2 text-cyan-400 hover:bg-cyan-500/20 rounded-lg transition-all">
                          <div className="icon-pencil text-base lg:text-lg"></div>
                        </button>
                        <button onClick={() => handleDelete(interview.objectId)} className="p-2 text-red-400 hover:bg-red-500/20 rounded-lg transition-all">
                          <div className="icon-trash text-base lg:text-lg"></div>
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </main>
        </div>

        {showModal && <InterviewModal userId={userId} interview={editingInterview} onClose={() => setShowModal(false)} onSave={() => { loadInterviews(userId); setShowModal(false); }} />}
      </div>
    );
  } catch (error) {
    console.error('InterviewsPage error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<ErrorBoundary><InterviewsPage /></ErrorBoundary>);
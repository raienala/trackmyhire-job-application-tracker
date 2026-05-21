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

function ResumesPage() {
  try {
    const [userName, setUserName] = React.useState('');
    const [userId, setUserId] = React.useState('');
    const [resumes, setResumes] = React.useState([]);
    const [loading, setLoading] = React.useState(true);
    const [showModal, setShowModal] = React.useState(false);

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
        await loadResumes(storedUserId);
        setLoading(false);
      };
      
      loadData();
    }, []);

    const loadResumes = async (uid) => {
      try {
        const items = await trickleListObjects(`resumes:${uid}`, 100, true);
        setResumes(items.items || []);
      } catch (error) {
        console.error('Error loading resumes:', error);
      }
    };

    const handleDelete = async (resumeId) => {
      if (confirm('Are you sure you want to delete this resume?')) {
        try {
          await trickleDeleteObject(`resumes:${userId}`, resumeId);
          await loadResumes(userId);
        } catch (error) {
          console.error('Error deleting resume:', error);
        }
      }
    };

    if (loading) {
      return <div className="min-h-screen flex items-center justify-center bg-[var(--bg-dark)]"><div className="icon-loader text-4xl text-pink-400 animate-spin"></div></div>;
    }

    return (
      <div className="flex min-h-screen bg-[var(--bg-dark)]">
        <Sidebar activePage="resumes" />
        <div className="flex-1 lg:ml-64">
          <TopNav userName={userName} />
          
          <main className="p-4 lg:p-8">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
              <h1 className="text-2xl lg:text-3xl font-bold text-white">Resume Manager</h1>
              <button onClick={() => setShowModal(true)} className="px-4 py-2 lg:px-6 lg:py-3 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-lg font-semibold hover:scale-105 transition-all text-sm lg:text-base whitespace-nowrap">
                <div className="icon-plus inline-block mr-2"></div>Upload Resume
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {resumes.length === 0 ? (
                <div className="col-span-2 bg-gradient-to-br from-[var(--bg-card)] to-purple-900/20 border-2 border-purple-500/30 rounded-xl p-12 text-center">
                  <div className="icon-file-text text-6xl text-purple-400 mb-4 mx-auto"></div>
                  <p className="text-white text-lg mb-4">No resumes uploaded yet. Upload your first resume to get AI-powered ATS scoring!</p>
                  <p className="text-gray-400 text-sm">Upload up to 3 resumes for free. Pro users get unlimited uploads.</p>
                </div>
              ) : (
                resumes.map(resume => (
                  <div key={resume.objectId} className="bg-gradient-to-br from-[var(--bg-card)] to-purple-900/20 border-2 border-purple-500/30 rounded-xl p-4 lg:p-6 hover:border-pink-500 transition-all">
                    <div className="flex items-start justify-between mb-4 gap-2">
                      <div className="flex-1 min-w-0">
                        <h3 className="text-lg lg:text-xl font-bold text-white mb-2 break-words">{resume.objectData.FileName}</h3>
                        <p className="text-purple-300 text-xs lg:text-sm mb-2">{resume.objectData.RoleType}</p>
                        <p className="text-gray-400 text-xs lg:text-sm">Uploaded: {resume.objectData.UploadDate}</p>
                      </div>
                      <button onClick={() => handleDelete(resume.objectId)} className="p-2 text-red-400 hover:bg-red-500/20 rounded-lg transition-all">
                        <div className="icon-trash text-lg"></div>
                      </button>
                    </div>
                    
                    <div className="mb-4">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-xs lg:text-sm text-gray-400">ATS Score</span>
                        <span className="text-xl lg:text-2xl font-bold text-cyan-400">{resume.objectData.ATSScore}/100</span>
                      </div>
                      <div className="w-full bg-gray-700 rounded-full h-2">
                        <div className="bg-gradient-to-r from-pink-500 to-cyan-400 h-2 rounded-full" style={{width: `${resume.objectData.ATSScore}%`}}></div>
                      </div>
                    </div>

                    <div className="bg-purple-900/30 rounded-lg p-3 lg:p-4 mb-4">
                      <h4 className="text-xs lg:text-sm font-bold text-pink-400 mb-2">AI Improvement Suggestions:</h4>
                      <div className="text-xs lg:text-sm text-gray-300 whitespace-pre-line">{resume.objectData.AIFeedback}</div>
                    </div>

                    {resume.objectData.FileURL !== 'Uploaded from device' && (
                      <a href={resume.objectData.FileURL} target="_blank" className="block w-full px-4 py-2 bg-cyan-500/20 text-cyan-300 rounded-lg text-center hover:bg-cyan-500/30 transition-all">
                        <div className="icon-external-link inline-block mr-2"></div>View Resume
                      </a>
                    )}
                  </div>
                ))
              )}
            </div>
          </main>
        </div>

        {showModal && <ResumeModal userId={userId} onClose={() => setShowModal(false)} onSave={() => { loadResumes(userId); setShowModal(false); }} />}
      </div>
    );
  } catch (error) {
    console.error('ResumesPage error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<ErrorBoundary><ResumesPage /></ErrorBoundary>);
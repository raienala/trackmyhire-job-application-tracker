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

function CompaniesPage() {
  try {
    const [userName, setUserName] = React.useState('');
    const [userId, setUserId] = React.useState('');
    const [companies, setCompanies] = React.useState([]);
    const [loading, setLoading] = React.useState(true);
    const [showModal, setShowModal] = React.useState(false);
    const [editingCompany, setEditingCompany] = React.useState(null);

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
        await loadCompanies(storedUserId);
        setLoading(false);
      };
      
      loadData();
    }, []);

    const loadCompanies = async (uid) => {
      try {
        const items = await trickleListObjects(`companies:${uid}`, 100, true);
        setCompanies(items.items || []);
      } catch (error) {
        console.error('Error loading companies:', error);
      }
    };

    const handleDelete = async (companyId) => {
      if (confirm('Are you sure you want to delete this company?')) {
        try {
          await trickleDeleteObject(`companies:${userId}`, companyId);
          await loadCompanies(userId);
        } catch (error) {
          console.error('Error deleting company:', error);
        }
      }
    };

    if (loading) {
      return <div className="min-h-screen flex items-center justify-center bg-[var(--bg-dark)]"><div className="icon-loader text-4xl text-pink-400 animate-spin"></div></div>;
    }

    return (
      <div className="flex min-h-screen bg-[var(--bg-dark)]">
        <Sidebar activePage="companies" />
        <div className="flex-1 lg:ml-64">
          <TopNav userName={userName} />
          
          <main className="p-4 lg:p-8">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
              <h1 className="text-2xl lg:text-3xl font-bold text-white">Company Insights</h1>
              <button onClick={() => { setEditingCompany(null); setShowModal(true); }} className="px-4 py-2 lg:px-6 lg:py-3 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-lg font-semibold hover:scale-105 transition-all text-sm lg:text-base whitespace-nowrap">
                <div className="icon-plus inline-block mr-2"></div>Add Company
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {companies.length === 0 ? (
                <div className="col-span-2 bg-gradient-to-br from-[var(--bg-card)] to-purple-900/20 border-2 border-purple-500/30 rounded-xl p-12 text-center">
                  <div className="icon-building text-6xl text-purple-400 mb-4 mx-auto"></div>
                  <p className="text-white text-lg mb-2">No company insights yet. Start researching companies you're interested in!</p>
                  <p className="text-gray-400 text-sm">Save culture notes, interview processes, and benefits for each company</p>
                </div>
              ) : (
                companies.map(company => (
                  <div key={company.objectId} className="bg-gradient-to-br from-[var(--bg-card)] to-purple-900/20 border-2 border-purple-500/30 rounded-xl p-4 lg:p-6 hover:border-pink-500 transition-all">
                    <div className="flex justify-between items-start mb-4 gap-2">
                      <div className="flex-1 min-w-0">
                        <h3 className="text-lg lg:text-xl font-bold text-white mb-2 break-words">{company.objectData.CompanyName}</h3>
                        <div className="flex flex-wrap gap-1.5 lg:gap-2 mb-3">
                          <span className="px-2 lg:px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-xs lg:text-sm border border-purple-500/50">{company.objectData.Industry}</span>
                          <span className="px-2 lg:px-3 py-1 bg-cyan-500/20 text-cyan-300 rounded-full text-xs lg:text-sm border border-cyan-500/50">{company.objectData.CompanySize}</span>
                        </div>
                      </div>
                      <div className="flex flex-col gap-2 flex-shrink-0">
                        <button onClick={() => { setEditingCompany(company); setShowModal(true); }} className="p-2 text-cyan-400 hover:bg-cyan-500/20 rounded-lg transition-all">
                          <div className="icon-pencil text-base lg:text-lg"></div>
                        </button>
                        <button onClick={() => handleDelete(company.objectId)} className="p-2 text-red-400 hover:bg-red-500/20 rounded-lg transition-all">
                          <div className="icon-trash text-base lg:text-lg"></div>
                        </button>
                      </div>
                    </div>
                    <div className="space-y-2 text-xs lg:text-sm">
                      {company.objectData.Culture && <p className="text-gray-300 break-words"><span className="text-pink-400 font-semibold">Culture:</span> {company.objectData.Culture.substring(0, 100)}...</p>}
                      {company.objectData.Benefits && <p className="text-gray-300 break-words"><span className="text-cyan-400 font-semibold">Benefits:</span> {company.objectData.Benefits.substring(0, 100)}...</p>}
                    </div>
                  </div>
                ))
              )}
            </div>
          </main>
        </div>

        {showModal && <CompanyModal userId={userId} company={editingCompany} onClose={() => setShowModal(false)} onSave={() => { loadCompanies(userId); setShowModal(false); }} />}
      </div>
    );
  } catch (error) {
    console.error('CompaniesPage error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<ErrorBoundary><CompaniesPage /></ErrorBoundary>);
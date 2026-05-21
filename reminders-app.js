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

function RemindersPage() {
  try {
    const [userName, setUserName] = React.useState('');
    const [userId, setUserId] = React.useState('');
    const [reminders, setReminders] = React.useState([]);
    const [loading, setLoading] = React.useState(true);
    const [showModal, setShowModal] = React.useState(false);
    const [editingReminder, setEditingReminder] = React.useState(null);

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
        await loadReminders(storedUserId);
        setLoading(false);
      };
      
      loadData();
    }, []);

    const loadReminders = async (uid) => {
      try {
        const items = await trickleListObjects(`follow_ups:${uid}`, 100, true);
        setReminders(items.items || []);
      } catch (error) {
        console.error('Error loading reminders:', error);
      }
    };

    const handleDelete = async (reminderId) => {
      if (confirm('Are you sure you want to delete this reminder?')) {
        try {
          await trickleDeleteObject(`follow_ups:${userId}`, reminderId);
          await loadReminders(userId);
        } catch (error) {
          console.error('Error deleting reminder:', error);
        }
      }
    };

    const toggleComplete = async (reminder) => {
      try {
        const newStatus = reminder.objectData.Status === 'Completed' ? 'Pending' : 'Completed';
        await trickleUpdateObject(`follow_ups:${userId}`, reminder.objectId, {
          ...reminder.objectData,
          Status: newStatus
        });
        await loadReminders(userId);
      } catch (error) {
        console.error('Error updating reminder:', error);
      }
    };

    if (loading) {
      return <div className="min-h-screen flex items-center justify-center bg-[var(--bg-dark)]"><div className="icon-loader text-4xl text-pink-400 animate-spin"></div></div>;
    }

    return (
      <div className="flex min-h-screen bg-[var(--bg-dark)]">
        <Sidebar activePage="reminders" />
        <div className="flex-1 lg:ml-64">
          <TopNav userName={userName} />
          
          <main className="p-4 lg:p-8">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
              <h1 className="text-2xl lg:text-3xl font-bold text-white">Follow-Up Reminders</h1>
              <button onClick={() => { setEditingReminder(null); setShowModal(true); }} className="px-4 py-2 lg:px-6 lg:py-3 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-lg font-semibold hover:scale-105 transition-all text-sm lg:text-base whitespace-nowrap">
                <div className="icon-plus inline-block mr-2"></div>Add Reminder
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {reminders.length === 0 ? (
                <div className="bg-gradient-to-br from-[var(--bg-card)] to-purple-900/20 border-2 border-purple-500/30 rounded-xl p-12 text-center">
                  <div className="icon-bell text-6xl text-purple-400 mb-4 mx-auto"></div>
                  <p className="text-white text-lg mb-2">No reminders set. Add your first follow-up reminder!</p>
                  <p className="text-gray-400 text-sm">Never miss important follow-ups with smart reminders</p>
                </div>
              ) : (
                reminders.map(reminder => (
                  <div key={reminder.objectId} className="bg-gradient-to-br from-[var(--bg-card)] to-purple-900/20 border-2 border-purple-500/30 rounded-xl p-4 lg:p-6 hover:border-pink-500 transition-all">
                    <div className="flex justify-between items-start gap-2">
                      <div className="flex items-start gap-3 lg:gap-4 flex-1 min-w-0">
                        <button onClick={() => toggleComplete(reminder)} className={`mt-1 w-5 h-5 lg:w-6 lg:h-6 rounded-full border-2 flex items-center justify-center transition-all flex-shrink-0 ${reminder.objectData.Status === 'Completed' ? 'bg-green-500 border-green-500' : 'border-purple-500 hover:border-pink-500'}`}>
                          {reminder.objectData.Status === 'Completed' && <div className="icon-check text-white text-xs lg:text-sm"></div>}
                        </button>
                        <div className="flex-1 min-w-0">
                          <h3 className={`text-base lg:text-xl font-bold mb-2 break-words ${reminder.objectData.Status === 'Completed' ? 'text-gray-500 line-through' : 'text-white'}`}>{reminder.objectData.Task}</h3>
                          <p className="text-sm lg:text-base text-purple-300 mb-2">{reminder.objectData.Company}</p>
                          <div className="flex flex-wrap gap-1.5 lg:gap-2">
                            <span className={`px-2 lg:px-3 py-1 rounded-full text-xs lg:text-sm border ${reminder.objectData.Priority === 'Urgent' ? 'bg-red-500/20 text-red-300 border-red-500/50' : reminder.objectData.Priority === 'High' ? 'bg-orange-500/20 text-orange-300 border-orange-500/50' : 'bg-purple-500/20 text-purple-300 border-purple-500/50'}`}>{reminder.objectData.Priority}</span>
                            <span className="px-2 lg:px-3 py-1 bg-cyan-500/20 text-cyan-300 rounded-full text-xs lg:text-sm border border-cyan-500/50">Due: {reminder.objectData.DueDate}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-col gap-2 flex-shrink-0">
                        <button onClick={() => { setEditingReminder(reminder); setShowModal(true); }} className="p-2 text-cyan-400 hover:bg-cyan-500/20 rounded-lg transition-all">
                          <div className="icon-pencil text-base lg:text-lg"></div>
                        </button>
                        <button onClick={() => handleDelete(reminder.objectId)} className="p-2 text-red-400 hover:bg-red-500/20 rounded-lg transition-all">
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

        {showModal && <ReminderModal userId={userId} reminder={editingReminder} onClose={() => setShowModal(false)} onSave={() => { loadReminders(userId); setShowModal(false); }} />}
      </div>
    );
  } catch (error) {
    console.error('RemindersPage error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<ErrorBoundary><RemindersPage /></ErrorBoundary>);
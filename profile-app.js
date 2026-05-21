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

function ProfilePage() {
  try {
    const [userName, setUserName] = React.useState('');
    const [userId, setUserId] = React.useState('');
    const [loading, setLoading] = React.useState(true);
    const [saving, setSaving] = React.useState(false);
    const [message, setMessage] = React.useState('');
    const [formData, setFormData] = React.useState({
      FullName: '',
      Email: '',
      CurrentPassword: '',
      NewPassword: '',
      ConfirmPassword: ''
    });

    React.useEffect(() => {
      const loadUserData = async () => {
        const storedUserId = localStorage.getItem('currentUserId');
        const storedUserName = localStorage.getItem('currentUserName');
        
        if (!storedUserId) {
          window.location.href = 'login.html';
          return;
        }
        
        setUserId(storedUserId);
        setUserName(storedUserName);
        
        try {
          const user = await trickleGetObject('users', storedUserId);
          setFormData({
            FullName: user.objectData.FullName,
            Email: user.objectData.Email,
            CurrentPassword: '',
            NewPassword: '',
            ConfirmPassword: ''
          });
        } catch (error) {
          console.error('Error loading user data:', error);
        }
        
        setLoading(false);
      };
      
      loadUserData();
    }, []);

    const handleSubmit = async (e) => {
      e.preventDefault();
      setSaving(true);
      setMessage('');
      
      try {
        const user = await trickleGetObject('users', userId);
        
        const updateData = {
          FullName: formData.FullName,
          Email: formData.Email,
          Password: user.objectData.Password,
          Plan: user.objectData.Plan
        };
        
        if (formData.NewPassword) {
          if (formData.CurrentPassword !== user.objectData.Password) {
            setMessage('Current password is incorrect');
            setSaving(false);
            return;
          }
          if (formData.NewPassword !== formData.ConfirmPassword) {
            setMessage('New passwords do not match');
            setSaving(false);
            return;
          }
          updateData.Password = formData.NewPassword;
        }
        
        await trickleUpdateObject('users', userId, updateData);
        
        localStorage.setItem('currentUserName', formData.FullName);
        localStorage.setItem('userEmail', formData.Email);
        
        setMessage('Profile updated successfully!');
        setFormData({...formData, CurrentPassword: '', NewPassword: '', ConfirmPassword: ''});
      } catch (error) {
        console.error('Error updating profile:', error);
        setMessage('Failed to update profile. Please try again.');
      }
      
      setSaving(false);
    };

    if (loading) {
      return <div className="min-h-screen flex items-center justify-center bg-[var(--bg-dark)]"><div className="icon-loader text-4xl text-pink-400 animate-spin"></div></div>;
    }

    return (
      <div className="flex min-h-screen bg-[var(--bg-dark)]">
        <Sidebar activePage="" />
        <div className="flex-1 lg:ml-64">
          <TopNav userName={userName} />
          
          <main className="p-4 lg:p-8">
            <h1 className="text-2xl lg:text-3xl font-bold text-white mb-8">Edit Profile</h1>

            {message && (
              <div className={`mb-6 p-4 rounded-lg ${message.includes('success') ? 'bg-green-500/20 text-green-300 border border-green-500/50' : 'bg-red-500/20 text-red-300 border border-red-500/50'}`}>
                {message}
              </div>
            )}

            <div className="bg-gradient-to-br from-[var(--bg-card)] to-purple-900/20 border-2 border-purple-500/30 rounded-xl p-6 lg:p-8 max-w-2xl">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-white mb-2">Full Name</label>
                  <input type="text" required value={formData.FullName} onChange={e => setFormData({...formData, FullName: e.target.value})} className="w-full px-4 py-3 bg-[var(--bg-dark)] border-2 border-purple-500/30 text-white rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500 transition-all" />
                </div>

                <div>
                  <label className="block text-sm font-medium text-white mb-2">Email Address</label>
                  <input type="email" required value={formData.Email} onChange={e => setFormData({...formData, Email: e.target.value})} className="w-full px-4 py-3 bg-[var(--bg-dark)] border-2 border-purple-500/30 text-white rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500 transition-all" />
                </div>

                <div className="border-t border-purple-500/30 pt-6">
                  <h3 className="text-lg font-bold text-white mb-4">Change Password (Optional)</h3>
                  
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-white mb-2">Current Password</label>
                      <input type="password" value={formData.CurrentPassword} onChange={e => setFormData({...formData, CurrentPassword: e.target.value})} className="w-full px-4 py-3 bg-[var(--bg-dark)] border border-purple-500/30 text-white rounded-lg focus:ring-2 focus:ring-pink-500" />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-white mb-2">New Password</label>
                      <input type="password" value={formData.NewPassword} onChange={e => setFormData({...formData, NewPassword: e.target.value})} className="w-full px-4 py-3 bg-[var(--bg-dark)] border border-purple-500/30 text-white rounded-lg focus:ring-2 focus:ring-pink-500" />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-white mb-2">Confirm New Password</label>
                      <input type="password" value={formData.ConfirmPassword} onChange={e => setFormData({...formData, ConfirmPassword: e.target.value})} className="w-full px-4 py-3 bg-[var(--bg-dark)] border border-purple-500/30 text-white rounded-lg focus:ring-2 focus:ring-pink-500" />
                    </div>
                  </div>
                </div>

                <button type="submit" disabled={saving} className="w-full px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-lg font-semibold hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed">
                  {saving ? 'Saving...' : 'Save Changes'}
                </button>
              </form>
            </div>
          </main>
        </div>
      </div>
    );
  } catch (error) {
    console.error('ProfilePage error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<ErrorBoundary><ProfilePage /></ErrorBoundary>);
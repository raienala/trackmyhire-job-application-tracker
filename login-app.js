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

function LoginPage() {
  try {
    const [formData, setFormData] = React.useState({
      email: '',
      password: ''
    });
    const [showPassword, setShowPassword] = React.useState(false);
    const [error, setError] = React.useState('');

    const handleSubmit = async (e) => {
      e.preventDefault();
      console.log('=== LOGIN STARTED ===');
      setError('');
      
      if (!formData.email || !formData.password) {
        console.log('Empty fields detected');
        setError('Please fill in all fields');
        return;
      }
      
      console.log('Login attempt for email:', formData.email);
      
      try {
        console.log('Step 1: Fetching users from database...');
        let users = { items: [] };
        try {
          users = await trickleListObjects('users', 100, true);
          console.log('Users fetched:', users.items?.length || 0);
        } catch (listError) {
          console.error('Error fetching users:', listError);
          setError('Unable to connect to database. Please try again.');
          return;
        }
        
        if (!users.items || users.items.length === 0) {
          console.log('No users exist in database');
          setError('No users found. Please sign up first.');
          return;
        }
        
        console.log('Step 2: Looking for matching user...');
        console.log('Available emails:', users.items.map(u => u.objectData.Email));
        
        const user = users.items?.find(u => 
          u.objectData.Email === formData.email && 
          u.objectData.Password === formData.password
        );
        
        if (!user) {
          console.log('No matching user found');
          console.log('Checking email match only:', users.items?.find(u => u.objectData.Email === formData.email) ? 'Email exists but password wrong' : 'Email not found');
          setError('Invalid email or password');
          return;
        }
        
        console.log('Step 3: User authenticated successfully:', user.objectId);
        
        localStorage.setItem('currentUserId', user.objectId);
        localStorage.setItem('currentUserName', user.objectData.FullName);
        localStorage.setItem('userEmail', user.objectData.Email);
        
        console.log('Redirecting to dashboard...');
        window.location.href = 'dashboard.html';
      } catch (error) {
        console.error('=== LOGIN ERROR ===');
        console.error('Error name:', error.name);
        console.error('Error message:', error.message);
        console.error('Full error:', error);
        setError(`Login failed: ${error.message || 'Please try again.'}`);
      }
    };

    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--bg-dark)] p-4 relative overflow-hidden" data-name="login-page" data-file="login-app.js">
        <div className="absolute top-20 left-10 w-72 h-72 bg-pink-500/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>
        <div className="w-full max-w-md bg-gradient-to-br from-[var(--bg-card)] to-purple-900/30 border-2 border-purple-500/30 rounded-2xl shadow-2xl shadow-purple-500/20 p-8 relative animate-glow">
          <div className="flex items-center justify-center space-x-2 mb-8 transform hover:scale-110 transition-transform">
            <div className="w-10 h-10 bg-gradient-to-br from-pink-500 to-purple-600 rounded-lg flex items-center justify-center animate-glow">
              <div className="icon-briefcase text-xl text-white"></div>
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">TrackMyHire</span>
          </div>
          
          <h1 className="text-2xl font-bold text-center mb-2 text-white">Welcome back 👋</h1>
          <p className="text-gray-400 text-center mb-8">Log in to continue tracking your job search</p>
          
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4">
              {error}
            </div>
          )}
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2 text-white">Email Address</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full px-4 py-3 bg-[var(--bg-dark)] border-2 border-purple-500/30 text-white rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500 transition-all hover:border-purple-500"
                placeholder="john@example.com"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2 text-white">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                  className="w-full px-4 py-3 bg-[var(--bg-dark)] border border-gray-700 text-white rounded-lg focus:ring-2 focus:ring-[var(--primary-color)] focus:border-transparent"
                  placeholder="Enter your password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                >
                  <div className={showPassword ? 'icon-eye-off text-gray-400' : 'icon-eye text-gray-400'}></div>
                </button>
              </div>
            </div>
            
            <button type="submit" className="w-full px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-lg font-semibold transition-all transform hover:scale-105 hover:shadow-2xl hover:shadow-pink-500/50">
              Log In ✨
            </button>
          </form>
          
          <p className="text-center text-sm text-gray-400 mt-6">
            Don't have an account? <a href="signup.html" className="text-pink-400 font-semibold hover:text-purple-400 transition-colors">Sign Up</a>
          </p>
        </div>
      </div>
    );
  } catch (error) {
    console.error('LoginPage component error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <LoginPage />
  </ErrorBoundary>
);
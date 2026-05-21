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

function SignUpPage() {
  try {
    const [formData, setFormData] = React.useState({
      fullName: '',
      email: '',
      password: '',
      confirmPassword: ''
    });
    const [showPassword, setShowPassword] = React.useState(false);
    const [errors, setErrors] = React.useState({});

    const handleSubmit = async (e) => {
      e.preventDefault();
      console.log('=== SIGNUP STARTED ===');
      const newErrors = {};
      
      if (!formData.fullName) newErrors.fullName = 'Full name is required';
      if (!formData.email) newErrors.email = 'Email is required';
      if (formData.password.length < 8) newErrors.password = 'Password must be at least 8 characters';
      if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Passwords must match';
      
      if (Object.keys(newErrors).length > 0) {
        console.log('Validation errors:', newErrors);
        setErrors(newErrors);
        return;
      }
      
      console.log('Validation passed, attempting to create user...');
      
      try {
        console.log('Step 1: Checking existing users...');
        let existingUsers = { items: [] };
        try {
          existingUsers = await trickleListObjects('users', 100, true);
          console.log('Existing users found:', existingUsers.items?.length || 0);
        } catch (listError) {
          console.log('No existing users table or empty:', listError.message);
        }
        
        const emailExists = existingUsers.items?.find(u => u.objectData.Email === formData.email);
        
        if (emailExists) {
          console.log('Email already exists');
          setErrors({ submit: 'Email already registered. Please log in instead.' });
          return;
        }
        
        console.log('Step 2: Creating new user...');
        console.log('User data:', { FullName: formData.fullName, Email: formData.email });
        
        const newUser = await trickleCreateObject('users', {
          FullName: formData.fullName,
          Email: formData.email,
          Password: formData.password,
          Plan: 'Free'
        });
        
        console.log('User created successfully:', newUser.objectId);
        
        localStorage.setItem('currentUserId', newUser.objectId);
        localStorage.setItem('currentUserName', newUser.objectData.FullName);
        localStorage.setItem('userEmail', newUser.objectData.Email);
        
        console.log('Redirecting to dashboard...');
        window.location.href = 'dashboard.html';
      } catch (error) {
        console.error('=== SIGNUP ERROR ===');
        console.error('Error name:', error.name);
        console.error('Error message:', error.message);
        console.error('Full error:', error);
        setErrors({ submit: `Registration failed: ${error.message || 'Please try again.'}` });
      }
    };

    return (
      <div className="min-h-screen flex relative overflow-hidden" data-name="signup-page" data-file="signup-app.js">
        <div className="absolute inset-0 bg-gradient-to-br from-pink-500/10 via-purple-600/10 to-cyan-500/10 pointer-events-none"></div>
        <div className="flex-1 bg-[var(--bg-card)] hidden lg:flex items-center justify-center p-12 relative border-r border-purple-500/30">
          <div className="max-w-md">
            <div className="flex items-center space-x-2 mb-8 transform hover:scale-105 transition-transform">
              <div className="w-10 h-10 bg-gradient-to-br from-pink-500 to-purple-600 rounded-lg flex items-center justify-center animate-glow">
                <div className="icon-briefcase text-xl text-white"></div>
              </div>
              <span style={{"paddingTop":"0px","paddingRight":"0px","paddingBottom":"0px","paddingLeft":"0px","marginTop":"0px","marginRight":"0px","marginBottom":"0px","marginLeft":"8px","fontSize":"24px","color":"#ffffff","backgroundColor":"rgba(0, 0, 0, 0)","textAlign":"start","fontWeight":"700","objectFit":"fill","display":"block","position":"static","top":"auto","left":"auto","right":"auto","bottom":"auto"}} className="text-2xl font-bold">TrackMyHire</span>
            </div>
            <h2 style={{"paddingTop":"0px","paddingRight":"0px","paddingBottom":"0px","paddingLeft":"0px","marginTop":"0px","marginRight":"0px","marginBottom":"16px","marginLeft":"0px","fontSize":"30px","color":"#cb40b6","backgroundColor":"rgba(0, 0, 0, 0)","textAlign":"start","fontWeight":"700","objectFit":"fill","display":"block","position":"static","top":"auto","left":"auto","right":"auto","bottom":"auto"}} className="text-3xl font-bold mb-4">Join thousands of job seekers landing their dream jobs</h2>
            <p className="text-white">Track applications, manage resumes, and never miss a follow-up.</p>
          </div>
        </div>
        
        <div className="flex-1 flex items-center justify-center p-8 bg-[var(--bg-dark)] relative">
          <div className="w-full max-w-md">
            <h1 className="text-3xl font-bold mb-2 bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent animate-pulse">Create your account</h1>
            <p className="text-gray-400 mb-8">Start tracking your job search for free 🚀</p>
            
            {errors.submit && (
              <div className="mb-4 p-4 bg-red-500/20 border border-red-500/50 rounded-lg text-red-300 text-sm">
                {errors.submit}
              </div>
            )}
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2 text-white">Full Name</label>
                <input
                  type="text"
                  value={formData.fullName}
                  onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                  className="w-full px-4 py-3 bg-[var(--bg-card)] border-2 border-purple-500/30 text-white rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500 transition-all hover:border-purple-500"
                  placeholder="John Doe"
                />
                {errors.fullName && <p className="text-red-500 text-sm mt-1">{errors.fullName}</p>}
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2 text-white">Email Address</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full px-4 py-3 bg-[var(--bg-card)] border border-gray-700 text-white rounded-lg focus:ring-2 focus:ring-[var(--primary-color)] focus:border-transparent"
                  placeholder="john@example.com"
                />
                {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2 text-white">Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={formData.password}
                    onChange={(e) => setFormData({...formData, password: e.target.value})}
                    className="w-full px-4 py-3 bg-[var(--bg-card)] border border-gray-700 text-white rounded-lg focus:ring-2 focus:ring-[var(--primary-color)] focus:border-transparent"
                    placeholder="Minimum 8 characters"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2"
                  >
                    <div className={showPassword ? 'icon-eye-off text-gray-400' : 'icon-eye text-gray-400'}></div>
                  </button>
                </div>
                {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2 text-white">Confirm Password</label>
                <input
                  type="password"
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                  className="w-full px-4 py-3 bg-[var(--bg-card)] border border-gray-700 text-white rounded-lg focus:ring-2 focus:ring-[var(--primary-color)] focus:border-transparent"
                  placeholder="Re-enter your password"
                />
                {errors.confirmPassword && <p className="text-red-500 text-sm mt-1">{errors.confirmPassword}</p>}
              </div>
              
              <button type="submit" className="w-full px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-lg font-semibold transition-all transform hover:scale-105 hover:shadow-2xl hover:shadow-pink-500/50">
                Create My Account ✨
              </button>
            </form>
            
            <p className="text-center text-sm text-gray-400 mt-6">
              Already have an account? <a href="login.html" className="text-pink-400 font-semibold hover:text-purple-400 transition-colors">Log In</a>
            </p>
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('SignUpPage component error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <SignUpPage />
  </ErrorBoundary>
);

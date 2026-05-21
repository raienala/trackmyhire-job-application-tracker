function Sidebar({ activePage }) {
  try {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
    
    const menuItems = [
      { id: 'dashboard', label: 'Dashboard', icon: 'icon-layout-dashboard', href: 'dashboard.html' },
      { id: 'applications', label: 'Applications', icon: 'icon-briefcase', href: 'applications.html' },
      { id: 'resumes', label: 'Resume Manager', icon: 'icon-file-text', href: 'resumes.html' },
      { id: 'interviews', label: 'Interviews', icon: 'icon-calendar', href: 'interviews.html' },
      { id: 'reminders', label: 'Follow-Ups', icon: 'icon-bell', href: 'reminders.html' },
      { id: 'companies', label: 'Company Insights', icon: 'icon-building', href: 'companies.html' },
      { id: 'analytics', label: 'Analytics', icon: 'icon-chart-bar', href: 'analytics.html' }
    ];

    return (
      <>
        <button 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-gradient-to-br from-pink-500 to-purple-600 text-white rounded-lg shadow-lg"
        >
          <div className={isMobileMenuOpen ? 'icon-x text-xl' : 'icon-menu text-xl'}></div>
        </button>
        
        {isMobileMenuOpen && (
          <div 
            className="lg:hidden fixed inset-0 bg-black/70 z-40"
            onClick={() => setIsMobileMenuOpen(false)}
          ></div>
        )}
        
      <aside className={`fixed left-0 top-0 h-screen w-64 bg-gradient-to-b from-[var(--bg-card)] to-purple-900/20 border-r border-purple-500/30 flex flex-col transition-transform z-50 ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`} data-name="sidebar" data-file="components/Sidebar.js">
        <div className="p-6 border-b border-purple-500/30">
          <a href="dashboard.html" className="flex items-center space-x-2 transform hover:scale-105 transition-transform">
            <div className="w-8 h-8 bg-gradient-to-br from-pink-500 to-purple-600 rounded-lg flex items-center justify-center animate-glow">
              <div className="icon-briefcase text-lg text-white"></div>
            </div>
            <span className="text-xl font-bold text-white">TrackMyHire</span>
          </a>
        </div>
        
        <nav className="flex-1 p-4 overflow-y-auto">
          <ul className="space-y-1">
            {menuItems.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all transform ${
                    activePage === item.id
                      ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold shadow-lg shadow-pink-500/50'
                      : 'text-[var(--text-secondary)] hover:bg-purple-900/30 hover:text-pink-400 hover:scale-105'
                  }`}
                >
                  <div className={`${item.icon} text-xl`}></div>
                  <span className={activePage === item.id ? 'text-white' : ''}>{item.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        
        <div className="p-4 border-t border-purple-500/30">
          <button onClick={() => {
            localStorage.removeItem('currentUserId');
            localStorage.removeItem('currentUserName');
            localStorage.removeItem('userEmail');
            window.location.href = 'index.html';
          }} className="w-full flex items-center space-x-3 px-4 py-3 text-[var(--text-secondary)] hover:bg-purple-900/30 hover:text-pink-400 rounded-lg transition-all transform hover:scale-105">
            <div className="icon-log-out text-xl"></div>
            <span className="text-white">Logout</span>
          </button>
        </div>
      </aside>
      </>
    );
  } catch (error) {
    console.error('Sidebar component error:', error);
    return null;
  }
}
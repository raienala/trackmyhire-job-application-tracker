function TopNav({ userName }) {
  try {
    const [showMenu, setShowMenu] = React.useState(false);
    
    const handleLogout = () => {
      localStorage.removeItem('currentUserId');
      localStorage.removeItem('currentUserName');
      localStorage.removeItem('userEmail');
      window.location.href = 'index.html';
    };
    
    return (
      <header className="bg-gradient-to-r from-[var(--bg-card)] to-purple-900/20 border-b border-purple-500/30 px-4 lg:px-8 py-4" data-name="top-nav" data-file="components/TopNav.js">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-12 lg:w-0"></div>
            <h2 className="text-lg lg:text-xl font-bold text-white">Dashboard</h2>
          </div>
          
          <div className="flex items-center space-x-2 lg:space-x-4">
            <button className="relative p-2 text-[var(--text-secondary)] hover:bg-purple-900/30 rounded-lg transition-all">
              <div className="icon-bell text-lg lg:text-xl"></div>
              <span className="absolute top-1 right-1 w-2 h-2 bg-pink-500 rounded-full animate-pulse"></span>
            </button>
            
            <div className="relative">
              <button onClick={() => setShowMenu(!showMenu)} className="flex items-center space-x-2 lg:space-x-3 pl-2 lg:pl-4 border-l border-purple-500/30 hover:bg-purple-900/30 rounded-lg p-2 transition-all">
                <div className="w-8 h-8 lg:w-10 lg:h-10 bg-gradient-to-br from-pink-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold animate-glow">
                  {userName.charAt(0)}
                </div>
                <div className="hidden sm:block">
                  <div className="font-semibold text-white text-sm lg:text-base">{userName}</div>
                  <div className="text-xs lg:text-sm text-purple-400">Free Plan</div>
                </div>
                <div className="icon-chevron-down text-white"></div>
              </button>
              
              {showMenu && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setShowMenu(false)}></div>
                  <div className="absolute right-0 mt-2 w-48 bg-gradient-to-br from-[var(--bg-card)] to-purple-900/40 border-2 border-purple-500/50 rounded-xl shadow-xl z-20">
                    <a href="profile.html" className="flex items-center space-x-3 px-4 py-3 text-white hover:bg-purple-900/50 rounded-t-xl transition-all">
                      <div className="icon-user text-lg text-cyan-400"></div>
                      <span>Edit Profile</span>
                    </a>
                    <button onClick={handleLogout} className="w-full flex items-center space-x-3 px-4 py-3 text-white hover:bg-purple-900/50 rounded-b-xl transition-all">
                      <div className="icon-log-out text-lg text-pink-400"></div>
                      <span>Logout</span>
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </header>
    );
  } catch (error) {
    console.error('TopNav component error:', error);
    return null;
  }
}

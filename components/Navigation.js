function Navigation() {
  try {
    const scrollToSection = (sectionId) => {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    return (
      <nav className="fixed top-0 left-0 right-0 bg-[var(--bg-dark)] bg-opacity-95 backdrop-blur-xl border-b border-purple-500/30 z-50 transition-all" data-name="navigation" data-file="components/Navigation.js">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2 transform hover:scale-105 transition-transform">
              <div className="w-8 h-8 bg-gradient-to-br from-pink-500 to-purple-600 rounded-lg flex items-center justify-center animate-glow">
                <div className="icon-briefcase text-lg text-white"></div>
              </div>
              <span className="text-xl font-bold gradient-text">TrackMyHire</span>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <button onClick={() => scrollToSection('features')} className="text-[var(--text-secondary)] hover:text-[var(--primary-color)] transition-all transform hover:scale-110">
                Features
              </button>
              <button onClick={() => scrollToSection('pricing')} className="text-[var(--text-secondary)] hover:text-[var(--primary-color)] transition-all transform hover:scale-110">
                Pricing
              </button>
              <button onClick={() => scrollToSection('testimonials')} className="text-[var(--text-secondary)] hover:text-[var(--primary-color)] transition-all transform hover:scale-110">
                Testimonials
              </button>
            </div>
            
            <div className="flex items-center space-x-2 sm:space-x-4">
              <a href="login.html" className="px-3 py-2 sm:px-6 sm:py-3 border-2 border-[var(--primary-color)] text-[var(--primary-color)] rounded-lg font-semibold hover:bg-[var(--primary-color)] hover:text-white transition-all text-sm sm:text-base">Log In</a>
              <a href="signup.html" className="px-3 py-2 sm:px-6 sm:py-3 bg-gradient-to-r from-[var(--primary-color)] to-[var(--secondary-color)] text-white rounded-lg font-semibold transition-all text-sm sm:text-base whitespace-nowrap">Get Started</a>
            </div>
          </div>
        </div>
      </nav>
    );
  } catch (error) {
    console.error('Navigation component error:', error);
    return null;
  }
}
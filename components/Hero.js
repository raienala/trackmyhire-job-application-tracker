function Hero() {
  try {
    return (
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden" data-name="hero" data-file="components/Hero.js">
        <div className="absolute inset-0 bg-gradient-to-br from-pink-500/20 via-purple-600/20 to-cyan-500/20 animate-pulse"></div>
        <div className="absolute top-20 left-10 w-72 h-72 bg-pink-500/30 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-600/30 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>
        <div className="max-w-7xl mx-auto relative">
          <div className="text-center max-w-4xl mx-auto mb-16">
            <div className="inline-block mb-6 px-4 py-2 bg-gradient-to-r from-pink-500/20 to-purple-600/20 rounded-full border-2 border-pink-500/50 animate-glow">
              <span className="text-sm font-semibold bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">✨ No credit card needed • Free forever</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-black mb-6">
              <span className="gradient-text">Organize your job search.</span><br/>
              <span className="text-[var(--text-primary)]">Track every opportunity.</span><br/>
              <span className="gradient-text">Get hired smarter.</span>
            </h1>
            <p className="text-xl md:text-2xl text-white mb-10 max-w-2xl mx-auto">
              Stop losing opportunities in spreadsheet chaos. The modern job tracker built for Gen Z job seekers who want results.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <a href="signup.html" className="btn-primary text-lg px-8 py-4 animate-bounce">
                Start Free Now →
              </a>
              <a href="dashboard.html" className="btn-secondary text-lg px-8 py-4">
                View Live Demo
              </a>
            </div>
            <p className="text-sm text-white animate-pulse">Join 10,000+ job seekers landing their dream roles 🚀</p>
          </div>
          
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border-2 border-pink-500/50 bg-gradient-to-br from-purple-900 to-gray-900 animate-glow">
            <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=700&fit=crop" 
                 alt="Dashboard Preview" 
                 className="w-full opacity-90" />
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-dark)] via-transparent to-transparent"></div>
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('Hero component error:', error);
    return null;
  }
}
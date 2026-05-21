function Features() {
  try {
    const features = [
      { icon: 'icon-briefcase', title: 'Job Application Tracker', description: 'Track applications through an 8-stage pipeline from saved to offer' },
      { icon: 'icon-file-text', title: 'Resume Version Manager', description: 'Upload and organize multiple resume versions with role-type tags' },
      { icon: 'icon-calendar', title: 'Interview Tracker', description: 'Log interviews, rounds, types, notes, and results in one place' },
      { icon: 'icon-building', title: 'Company Insights', description: 'Save company research, culture notes, and interview process details' },
      { icon: 'icon-chart-bar', title: 'Analytics Dashboard', description: 'Visual insights into your job search performance and trends' },
      { icon: 'icon-bell', title: 'Follow-Up Reminders', description: 'Never miss important follow-ups with smart deadline tracking' }
    ];

    return (
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[var(--bg-dark)] to-[var(--bg-card)]" data-name="features" data-file="components/Features.js">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black mb-4">Everything you need to<br/><span className="gradient-text">land your dream job</span></h2>
            <p className="text-xl text-white">Powerful features designed specifically for Gen Z job seekers</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div key={index} className="bg-gradient-to-br from-purple-900/40 to-pink-900/20 border-2 border-purple-500/30 rounded-xl p-6 hover:border-cyan-400 hover:shadow-2xl hover:shadow-cyan-500/50 transition-all transform hover:scale-105">
                <div className="w-14 h-14 bg-gradient-to-br from-cyan-400 to-purple-500 rounded-xl flex items-center justify-center mb-4 transform hover:rotate-12 transition-transform">
                  <div className={`${feature.icon} text-2xl text-white`}></div>
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-white">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('Features component error:', error);
    return null;
  }
}
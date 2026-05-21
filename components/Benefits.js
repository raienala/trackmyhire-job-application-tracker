function Benefits() {
  try {
    const benefits = [
      {
        icon: 'icon-bell',
        title: 'Never Miss a Deadline',
        description: 'Smart follow-up reminders keep you on top of every opportunity'
      },
      {
        icon: 'icon-layout-dashboard',
        title: 'One Dashboard for Everything',
        description: 'Applications, interviews, resumes, and insights in one place'
      },
      {
        icon: 'icon-trending-up',
        title: 'Understand Your Progress',
        description: 'Analytics show what\'s working and what needs improvement'
      }
    ];

    return (
      <section className="py-20 px-4 sm:px-6 lg:px-8" data-name="benefits" data-file="components/Benefits.js">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="bg-gradient-to-br from-[var(--bg-card)] to-purple-900/30 border-2 border-purple-500/30 rounded-2xl p-8 hover:border-pink-500 hover:shadow-2xl hover:shadow-pink-500/50 transition-all transform hover:-translate-y-2 hover:scale-105">
                <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-purple-600 rounded-2xl flex items-center justify-center mb-6 animate-float">
                  <div className={`${benefit.icon} text-3xl text-white`}></div>
                </div>
                <h3 className="text-2xl font-bold mb-3">{benefit.title}</h3>
                <p className="text-white text-lg">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('Benefits component error:', error);
    return null;
  }
}
function StatsBar() {
  try {
    const stats = [
      { value: '10,000+', label: 'job seekers' },
      { value: '250,000+', label: 'applications tracked' },
      { value: '94%', label: 'user satisfaction' }
    ];

    return (
      <section className="py-16 bg-gradient-to-r from-[var(--bg-card)] via-purple-900/20 to-[var(--bg-card)] border-y border-pink-500/30" data-name="stats-bar" data-file="components/StatsBar.js">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {stats.map((stat, index) => (
              <div key={index} className="transform hover:scale-110 transition-all">
                <div className="text-5xl font-black gradient-text mb-2 animate-pulse">{stat.value}</div>
                <div className="text-white text-lg">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('StatsBar component error:', error);
    return null;
  }
}
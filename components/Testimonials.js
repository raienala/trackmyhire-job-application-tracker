function Testimonials() {
  try {
    const testimonials = [
      {
        quote: 'I went from sending resumes into the void to landing 3 interviews in 2 weeks. TrackMyHire changed everything.',
        author: 'Priya S.',
        role: 'CS Graduate'
      },
      {
        quote: 'As someone applying to 80+ jobs, this tool kept me sane. The follow-up reminders alone are worth it.',
        author: 'Marcus T.',
        role: 'MBA Student'
      },
      {
        quote: 'Finally, a tool made for job seekers and not just recruiters.',
        author: 'Aisha M.',
        role: 'Career Changer'
      }
    ];

    return (
      <section id="testimonials" className="py-20 px-4 sm:px-6 lg:px-8" data-name="testimonials" data-file="components/Testimonials.js">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black mb-4">Loved by <span className="gradient-text">job seekers everywhere</span></h2>
            <p className="text-xl text-white">Real stories from real users</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-gradient-to-br from-[var(--bg-card)] to-purple-900/30 border-2 border-purple-500/30 rounded-2xl p-8 hover:border-pink-500 hover:shadow-2xl hover:shadow-pink-500/50 transition-all transform hover:scale-105">
                <div className="flex mb-6">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="icon-star text-yellow-400 text-lg animate-pulse" style={{ animationDelay: `${i * 0.1}s` }}></div>
                  ))}
                </div>
                <p className="text-[var(--text-primary)] text-lg mb-6 leading-relaxed">"{testimonial.quote}"</p>
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold transform hover:rotate-12 transition-transform">
                    {testimonial.author.charAt(0)}
                  </div>
                  <div>
                    <div className="font-bold">{testimonial.author}</div>
                    <div className="text-sm text-white">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('Testimonials component error:', error);
    return null;
  }
}
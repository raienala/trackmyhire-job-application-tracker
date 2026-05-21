function FAQ() {
  try {
    const faqs = [
      { q: 'Is TrackMyHire free?', a: 'Yes! We offer a generous free plan with unlimited applications, 3 resume uploads, and all core tracking features. Upgrade to Pro for unlimited resumes and advanced analytics.' },
      { q: 'Can I export my data?', a: 'Pro users can export all their data in CSV or JSON format at any time. Your data is always yours.' },
      { q: 'Is my data private?', a: 'Absolutely. We use industry-standard encryption and never share your personal information with third parties. Read our Privacy Policy for details.' },
      { q: 'Can I cancel anytime?', a: 'Yes! Cancel your Pro subscription anytime with no questions asked. Your data remains accessible on the free plan.' }
    ];

    return (
      <section className="py-20 px-4 sm:px-6 lg:px-8" data-name="faq" data-file="components/FAQ.js">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-5xl font-black mb-4">Got <span className="gradient-text">questions?</span></h2>
            <p className="text-xl text-white">We've got answers</p>
          </div>
          
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-gradient-to-br from-[var(--bg-card)] to-purple-900/20 border-2 border-purple-500/30 rounded-2xl p-8 hover:border-pink-500 hover:shadow-xl hover:shadow-pink-500/30 transition-all transform hover:scale-105">
                <h3 className="text-xl font-bold mb-3 bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">{faq.q}</h3>
                <p className="text-white text-lg leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('FAQ component error:', error);
    return null;
  }
}
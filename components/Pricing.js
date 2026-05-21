function Pricing() {
  try {
    const plans = [
      {
        name: 'Free',
        price: '$0',
        period: 'forever',
        features: [
          'Unlimited applications',
          '3 resume uploads',
          'Dashboard & KPIs',
          'Follow-up reminders',
          'Interview tracker',
          'Company insights'
        ],
        cta: 'Start Free Plan',
        isPrimary: false
      },
      {
        name: 'Pro',
        price: '$9.99',
        period: 'per month',
        yearlyPrice: '$79/year',
        features: [
          'Everything in Free',
          'Unlimited resumes',
          'Full analytics dashboard',
          'Priority support',
          'Data export',
          'Advanced filtering'
        ],
        cta: 'Start Pro Plan',
        isPrimary: true
      }
    ];

    return (
      <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[var(--bg-card)] to-[var(--bg-dark)]" data-name="pricing" data-file="components/Pricing.js">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black mb-4">Simple, <span className="gradient-text">transparent pricing</span></h2>
            <p className="text-xl text-white">Start free, upgrade when you're ready. No hidden fees.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {plans.map((plan, index) => (
              <div key={index} className={`bg-gradient-to-br from-purple-900/50 to-pink-900/30 rounded-3xl p-10 border-2 ${plan.isPrimary ? 'border-pink-500 shadow-2xl shadow-pink-500/50 transform scale-105 animate-glow' : 'border-purple-500/30'} hover:scale-110 transition-all`}>
                {plan.isPrimary && (
                  <div className="bg-gradient-to-r from-pink-500 to-purple-600 text-white text-sm font-bold px-4 py-2 rounded-full inline-block mb-6 animate-bounce">
                    ⚡ Most Popular
                  </div>
                )}
                <h3 className="text-3xl font-black mb-3">{plan.name}</h3>
                <div className="mb-8">
                  <span className="text-6xl font-black gradient-text">{plan.price}</span>
                  <span className="text-white text-xl"> {plan.period}</span>
                  {plan.yearlyPrice && <div className="text-sm text-cyan-400 mt-2 font-semibold animate-pulse">{plan.yearlyPrice}</div>}
                </div>
                <ul className="space-y-4 mb-10">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start">
                      <div className="icon-circle-check text-cyan-400 mr-3 mt-1 text-xl"></div>
                      <span className="text-lg">{feature}</span>
                    </li>
                  ))}
                </ul>
                <a href={`signup.html${plan.isPrimary ? '?plan=pro' : ''}`} className={plan.isPrimary ? 'btn-primary w-full block text-center text-lg' : 'btn-secondary w-full block text-center text-lg'}>
                  {plan.cta}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('Pricing component error:', error);
    return null;
  }
}
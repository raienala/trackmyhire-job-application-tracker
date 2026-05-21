function KPICard({ title, value, icon, color, iconColor, href }) {
  try {
    return (
      <a href={href} className="block bg-gradient-to-br from-[var(--bg-card)] to-purple-900/20 rounded-xl p-6 shadow-lg border-2 border-purple-500/30 hover:border-pink-500 hover:shadow-2xl hover:shadow-pink-500/30 transition-all transform hover:scale-105 cursor-pointer" data-name="kpi-card" data-file="components/KPICard.js">
        <div className="flex items-center justify-between mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-purple-600/30 to-pink-600/30 rounded-lg flex items-center justify-center border border-purple-500/50">
            <div className={`${icon} text-xl text-pink-400`}></div>
          </div>
        </div>
        <div className="text-3xl font-bold mb-1 text-white">{value}</div>
        <div className="text-sm text-white">{title}</div>
      </a>
    );
  } catch (error) {
    console.error('KPICard component error:', error);
    return null;
  }
}

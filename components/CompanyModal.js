function CompanyModal({ userId, company, onClose, onSave }) {
  try {
    const [formData, setFormData] = React.useState({
      CompanyName: company?.objectData.CompanyName || '',
      Industry: company?.objectData.Industry || '',
      CompanySize: company?.objectData.CompanySize || '',
      Culture: company?.objectData.Culture || '',
      InterviewProcess: company?.objectData.InterviewProcess || '',
      Benefits: company?.objectData.Benefits || '',
      Notes: company?.objectData.Notes || ''
    });

    const handleSubmit = async (e) => {
      e.preventDefault();
      try {
        if (company) {
          await trickleUpdateObject(`companies:${userId}`, company.objectId, formData);
        } else {
          await trickleCreateObject(`companies:${userId}`, formData);
        }
        onSave();
      } catch (error) {
        console.error('Error saving company:', error);
      }
    };

    return (
      <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
        <div className="bg-gradient-to-br from-[var(--bg-card)] to-purple-900/40 border-2 border-purple-500/50 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-white">{company ? 'Edit' : 'Add'} Company</h2>
            <button onClick={onClose} className="text-gray-400 hover:text-white"><div className="icon-x text-2xl"></div></button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-white mb-2">Company Name *</label>
                <input type="text" required value={formData.CompanyName} onChange={e => setFormData({...formData, CompanyName: e.target.value})} className="w-full px-4 py-2 bg-[var(--bg-dark)] border border-purple-500/30 text-white rounded-lg focus:ring-2 focus:ring-pink-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-white mb-2">Industry</label>
                <input type="text" value={formData.Industry} onChange={e => setFormData({...formData, Industry: e.target.value})} placeholder="e.g. Technology, Finance" className="w-full px-4 py-2 bg-[var(--bg-dark)] border border-purple-500/30 text-white rounded-lg focus:ring-2 focus:ring-pink-500" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-white mb-2">Company Size</label>
              <input type="text" value={formData.CompanySize} onChange={e => setFormData({...formData, CompanySize: e.target.value})} placeholder="e.g. 1000-5000 employees" className="w-full px-4 py-2 bg-[var(--bg-dark)] border border-purple-500/30 text-white rounded-lg focus:ring-2 focus:ring-pink-500" />
            </div>

            <div>
              <label className="block text-sm font-medium text-white mb-2">Company Culture</label>
              <textarea value={formData.Culture} onChange={e => setFormData({...formData, Culture: e.target.value})} rows="2" className="w-full px-4 py-2 bg-[var(--bg-dark)] border border-purple-500/30 text-white rounded-lg focus:ring-2 focus:ring-pink-500"></textarea>
            </div>

            <div>
              <label className="block text-sm font-medium text-white mb-2">Interview Process</label>
              <textarea value={formData.InterviewProcess} onChange={e => setFormData({...formData, InterviewProcess: e.target.value})} rows="2" className="w-full px-4 py-2 bg-[var(--bg-dark)] border border-purple-500/30 text-white rounded-lg focus:ring-2 focus:ring-pink-500"></textarea>
            </div>

            <div>
              <label className="block text-sm font-medium text-white mb-2">Benefits & Perks</label>
              <textarea value={formData.Benefits} onChange={e => setFormData({...formData, Benefits: e.target.value})} rows="2" className="w-full px-4 py-2 bg-[var(--bg-dark)] border border-purple-500/30 text-white rounded-lg focus:ring-2 focus:ring-pink-500"></textarea>
            </div>

            <div>
              <label className="block text-sm font-medium text-white mb-2">Additional Notes</label>
              <textarea value={formData.Notes} onChange={e => setFormData({...formData, Notes: e.target.value})} rows="2" className="w-full px-4 py-2 bg-[var(--bg-dark)] border border-purple-500/30 text-white rounded-lg focus:ring-2 focus:ring-pink-500"></textarea>
            </div>

            <div className="flex gap-3 pt-4">
              <button type="submit" className="flex-1 px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-lg font-semibold hover:scale-105 transition-all">Save Company</button>
              <button type="button" onClick={onClose} className="px-6 py-3 bg-gray-700 text-white rounded-lg font-semibold hover:bg-gray-600 transition-all">Cancel</button>
            </div>
          </form>
        </div>
      </div>
    );
  } catch (error) {
    console.error('CompanyModal error:', error);
    return null;
  }
}
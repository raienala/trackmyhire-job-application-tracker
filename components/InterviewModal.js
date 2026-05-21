function InterviewModal({ userId, interview, onClose, onSave }) {
  try {
    const [formData, setFormData] = React.useState({
      Company: interview?.objectData.Company || '',
      JobTitle: interview?.objectData.JobTitle || '',
      InterviewDate: interview?.objectData.InterviewDate || new Date().toISOString().split('T')[0],
      InterviewType: interview?.objectData.InterviewType || 'Video Call',
      InterviewRound: interview?.objectData.InterviewRound || '1',
      Interviewer: interview?.objectData.Interviewer || '',
      Notes: interview?.objectData.Notes || '',
      Result: interview?.objectData.Result || 'Pending'
    });

    const handleSubmit = async (e) => {
      e.preventDefault();
      try {
        if (interview) {
          await trickleUpdateObject(`interviews:${userId}`, interview.objectId, formData);
        } else {
          await trickleCreateObject(`interviews:${userId}`, formData);
        }
        onSave();
      } catch (error) {
        console.error('Error saving interview:', error);
      }
    };

    return (
      <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
        <div className="bg-gradient-to-br from-[var(--bg-card)] to-purple-900/40 border-2 border-purple-500/50 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-white">{interview ? 'Edit' : 'Add'} Interview</h2>
            <button onClick={onClose} className="text-gray-400 hover:text-white"><div className="icon-x text-2xl"></div></button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-white mb-2">Company *</label>
                <input type="text" required value={formData.Company} onChange={e => setFormData({...formData, Company: e.target.value})} className="w-full px-4 py-2 bg-[var(--bg-dark)] border border-purple-500/30 text-white rounded-lg focus:ring-2 focus:ring-pink-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-white mb-2">Job Title *</label>
                <input type="text" required value={formData.JobTitle} onChange={e => setFormData({...formData, JobTitle: e.target.value})} className="w-full px-4 py-2 bg-[var(--bg-dark)] border border-purple-500/30 text-white rounded-lg focus:ring-2 focus:ring-pink-500" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-white mb-2">Interview Date *</label>
                <input type="date" required value={formData.InterviewDate} onChange={e => setFormData({...formData, InterviewDate: e.target.value})} className="w-full px-4 py-2 bg-[var(--bg-dark)] border border-purple-500/30 text-white rounded-lg focus:ring-2 focus:ring-pink-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-white mb-2">Interview Type</label>
                <select value={formData.InterviewType} onChange={e => setFormData({...formData, InterviewType: e.target.value})} className="w-full px-4 py-2 bg-[var(--bg-dark)] border border-purple-500/30 text-white rounded-lg focus:ring-2 focus:ring-pink-500">
                  <option>Phone Screen</option><option>Video Call</option><option>On-site</option><option>Technical</option><option>Behavioral</option><option>Case Study</option><option>Final Round</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-white mb-2">Round</label>
                <input type="text" value={formData.InterviewRound} onChange={e => setFormData({...formData, InterviewRound: e.target.value})} className="w-full px-4 py-2 bg-[var(--bg-dark)] border border-purple-500/30 text-white rounded-lg focus:ring-2 focus:ring-pink-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-white mb-2">Result</label>
                <select value={formData.Result} onChange={e => setFormData({...formData, Result: e.target.value})} className="w-full px-4 py-2 bg-[var(--bg-dark)] border border-purple-500/30 text-white rounded-lg focus:ring-2 focus:ring-pink-500">
                  <option>Pending</option><option>Passed</option><option>Failed</option><option>Waitlisted</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-white mb-2">Interviewer</label>
              <input type="text" value={formData.Interviewer} onChange={e => setFormData({...formData, Interviewer: e.target.value})} placeholder="Name and role" className="w-full px-4 py-2 bg-[var(--bg-dark)] border border-purple-500/30 text-white rounded-lg focus:ring-2 focus:ring-pink-500" />
            </div>

            <div>
              <label className="block text-sm font-medium text-white mb-2">Notes</label>
              <textarea value={formData.Notes} onChange={e => setFormData({...formData, Notes: e.target.value})} rows="3" className="w-full px-4 py-2 bg-[var(--bg-dark)] border border-purple-500/30 text-white rounded-lg focus:ring-2 focus:ring-pink-500"></textarea>
            </div>

            <div className="flex gap-3 pt-4">
              <button type="submit" className="flex-1 px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-lg font-semibold hover:scale-105 transition-all">Save Interview</button>
              <button type="button" onClick={onClose} className="px-6 py-3 bg-gray-700 text-white rounded-lg font-semibold hover:bg-gray-600 transition-all">Cancel</button>
            </div>
          </form>
        </div>
      </div>
    );
  } catch (error) {
    console.error('InterviewModal error:', error);
    return null;
  }
}

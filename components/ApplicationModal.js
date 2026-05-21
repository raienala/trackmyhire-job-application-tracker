function ApplicationModal({ userId, application, onClose, onSave }) {
  try {
    const [formData, setFormData] = React.useState({
      Company: application?.objectData.Company || '',
      JobTitle: application?.objectData.JobTitle || '',
      Status: application?.objectData.Status || 'Applied',
      DateApplied: application?.objectData.DateApplied || new Date().toISOString().split('T')[0],
      Location: application?.objectData.Location || '',
      Salary: application?.objectData.Salary || '',
      JobType: application?.objectData.JobType || 'Full-time',
      Notes: application?.objectData.Notes || '',
      JobURL: application?.objectData.JobURL || '',
      FollowUpDate: application?.objectData.FollowUpDate || ''
    });

    const handleSubmit = async (e) => {
      e.preventDefault();
      try {
        if (application) {
          await trickleUpdateObject(`job_applications:${userId}`, application.objectId, formData);
        } else {
          await trickleCreateObject(`job_applications:${userId}`, formData);
        }
        onSave();
      } catch (error) {
        console.error('Error saving application:', error);
      }
    };

    return (
      <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
        <div className="bg-gradient-to-br from-[var(--bg-card)] to-purple-900/40 border-2 border-purple-500/50 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-white">{application ? 'Edit' : 'Add'} Application</h2>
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
                <label className="block text-sm font-medium text-white mb-2">Status</label>
                <select value={formData.Status} onChange={e => setFormData({...formData, Status: e.target.value})} className="w-full px-4 py-2 bg-[var(--bg-dark)] border border-purple-500/30 text-white rounded-lg focus:ring-2 focus:ring-pink-500">
                  <option>Saved</option><option>Applied</option><option>Under Review</option><option>Interview Scheduled</option><option>Final Round</option><option>Offer Received</option><option>Rejected</option><option>Archived</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-white mb-2">Date Applied</label>
                <input type="date" value={formData.DateApplied} onChange={e => setFormData({...formData, DateApplied: e.target.value})} className="w-full px-4 py-2 bg-[var(--bg-dark)] border border-purple-500/30 text-white rounded-lg focus:ring-2 focus:ring-pink-500" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-white mb-2">Location</label>
                <input type="text" value={formData.Location} onChange={e => setFormData({...formData, Location: e.target.value})} className="w-full px-4 py-2 bg-[var(--bg-dark)] border border-purple-500/30 text-white rounded-lg focus:ring-2 focus:ring-pink-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-white mb-2">Salary</label>
                <input type="text" value={formData.Salary} onChange={e => setFormData({...formData, Salary: e.target.value})} placeholder="e.g. $80k-$100k" className="w-full px-4 py-2 bg-[var(--bg-dark)] border border-purple-500/30 text-white rounded-lg focus:ring-2 focus:ring-pink-500" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-white mb-2">Job Type</label>
                <select value={formData.JobType} onChange={e => setFormData({...formData, JobType: e.target.value})} className="w-full px-4 py-2 bg-[var(--bg-dark)] border border-purple-500/30 text-white rounded-lg focus:ring-2 focus:ring-pink-500">
                  <option>Full-time</option><option>Part-time</option><option>Contract</option><option>Internship</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-white mb-2">Follow-Up Date</label>
                <input type="date" value={formData.FollowUpDate} onChange={e => setFormData({...formData, FollowUpDate: e.target.value})} className="w-full px-4 py-2 bg-[var(--bg-dark)] border border-purple-500/30 text-white rounded-lg focus:ring-2 focus:ring-pink-500" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-white mb-2">Job URL</label>
              <input type="url" value={formData.JobURL} onChange={e => setFormData({...formData, JobURL: e.target.value})} placeholder="https://..." className="w-full px-4 py-2 bg-[var(--bg-dark)] border border-purple-500/30 text-white rounded-lg focus:ring-2 focus:ring-pink-500" />
            </div>

            <div>
              <label className="block text-sm font-medium text-white mb-2">Notes</label>
              <textarea value={formData.Notes} onChange={e => setFormData({...formData, Notes: e.target.value})} rows="3" className="w-full px-4 py-2 bg-[var(--bg-dark)] border border-purple-500/30 text-white rounded-lg focus:ring-2 focus:ring-pink-500"></textarea>
            </div>

            <div className="flex gap-3 pt-4">
              <button type="submit" className="flex-1 px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-lg font-semibold hover:scale-105 transition-all">Save Application</button>
              <button type="button" onClick={onClose} className="px-6 py-3 bg-gray-700 text-white rounded-lg font-semibold hover:bg-gray-600 transition-all">Cancel</button>
            </div>
          </form>
        </div>
      </div>
    );
  } catch (error) {
    console.error('ApplicationModal error:', error);
    return null;
  }
}
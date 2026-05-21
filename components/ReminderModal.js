function ReminderModal({ userId, reminder, onClose, onSave }) {
  try {
    const [formData, setFormData] = React.useState({
      Company: reminder?.objectData.Company || '',
      Task: reminder?.objectData.Task || '',
      DueDate: reminder?.objectData.DueDate || new Date().toISOString().split('T')[0],
      Priority: reminder?.objectData.Priority || 'Medium',
      Status: reminder?.objectData.Status || 'Pending',
      Notes: reminder?.objectData.Notes || ''
    });

    const handleSubmit = async (e) => {
      e.preventDefault();
      try {
        if (reminder) {
          await trickleUpdateObject(`follow_ups:${userId}`, reminder.objectId, formData);
        } else {
          await trickleCreateObject(`follow_ups:${userId}`, formData);
        }
        onSave();
      } catch (error) {
        console.error('Error saving reminder:', error);
      }
    };

    return (
      <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
        <div className="bg-gradient-to-br from-[var(--bg-card)] to-purple-900/40 border-2 border-purple-500/50 rounded-2xl max-w-md w-full p-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-white">{reminder ? 'Edit' : 'Add'} Reminder</h2>
            <button onClick={onClose} className="text-gray-400 hover:text-white"><div className="icon-x text-2xl"></div></button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-white mb-2">Company *</label>
              <input type="text" required value={formData.Company} onChange={e => setFormData({...formData, Company: e.target.value})} className="w-full px-4 py-2 bg-[var(--bg-dark)] border border-purple-500/30 text-white rounded-lg focus:ring-2 focus:ring-pink-500" />
            </div>

            <div>
              <label className="block text-sm font-medium text-white mb-2">Task *</label>
              <input type="text" required value={formData.Task} onChange={e => setFormData({...formData, Task: e.target.value})} placeholder="e.g. Follow up with recruiter" className="w-full px-4 py-2 bg-[var(--bg-dark)] border border-purple-500/30 text-white rounded-lg focus:ring-2 focus:ring-pink-500" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-white mb-2">Due Date *</label>
                <input type="date" required value={formData.DueDate} onChange={e => setFormData({...formData, DueDate: e.target.value})} className="w-full px-4 py-2 bg-[var(--bg-dark)] border border-purple-500/30 text-white rounded-lg focus:ring-2 focus:ring-pink-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-white mb-2">Priority</label>
                <select value={formData.Priority} onChange={e => setFormData({...formData, Priority: e.target.value})} className="w-full px-4 py-2 bg-[var(--bg-dark)] border border-purple-500/30 text-white rounded-lg focus:ring-2 focus:ring-pink-500">
                  <option>Low</option><option>Medium</option><option>High</option><option>Urgent</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-white mb-2">Notes</label>
              <textarea value={formData.Notes} onChange={e => setFormData({...formData, Notes: e.target.value})} rows="3" className="w-full px-4 py-2 bg-[var(--bg-dark)] border border-purple-500/30 text-white rounded-lg focus:ring-2 focus:ring-pink-500"></textarea>
            </div>

            <div className="flex gap-3 pt-4">
              <button type="submit" className="flex-1 px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-lg font-semibold hover:scale-105 transition-all">Save Reminder</button>
              <button type="button" onClick={onClose} className="px-6 py-3 bg-gray-700 text-white rounded-lg font-semibold hover:bg-gray-600 transition-all">Cancel</button>
            </div>
          </form>
        </div>
      </div>
    );
  } catch (error) {
    console.error('ReminderModal error:', error);
    return null;
  }
}
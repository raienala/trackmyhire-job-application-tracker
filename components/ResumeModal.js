function ResumeModal({ userId, onClose, onSave }) {
  try {
    const [formData, setFormData] = React.useState({
      RoleType: ''
    });
    const [selectedFile, setSelectedFile] = React.useState(null);
    const [fileContent, setFileContent] = React.useState('');
    const [analyzing, setAnalyzing] = React.useState(false);

    const handleFileChange = (e) => {
      const file = e.target.files[0];
      if (file) {
        setSelectedFile(file);
        
        const reader = new FileReader();
        reader.onload = (event) => {
          setFileContent(event.target.result);
        };
        reader.readAsText(file);
      }
    };

    const handleSubmit = async (e) => {
      e.preventDefault();
      
      if (!selectedFile) {
        alert('Please select a resume file to upload');
        return;
      }
      
      setAnalyzing(true);
      
      try {
        const systemPrompt = `You are an expert ATS (Applicant Tracking System) resume analyzer and career coach. Analyze the resume content and provide:

1. An ATS compatibility score (0-100) based on:
   - Keyword optimization
   - Formatting and structure
   - Content relevance
   - Quantifiable achievements

2. Detailed improvement suggestions (3-5 specific actionable recommendations) covering:
   - Missing keywords for the target role
   - Formatting improvements
   - Content enhancement opportunities
   - Action verb usage
   - Achievement quantification

Format your response EXACTLY as:
Score: [number between 0-100]
Suggestions:
- [Suggestion 1]
- [Suggestion 2]
- [Suggestion 3]
- [Additional suggestions...]`;

        const userPrompt = `Target Role: ${formData.RoleType}
Resume File Name: ${selectedFile.name}

Resume Content:
${fileContent.substring(0, 5000)}

Please analyze this resume and provide the ATS score with detailed improvement suggestions.`;

        const aiResponse = await invokeAIAgent(systemPrompt, userPrompt);
        
        const scoreMatch = aiResponse.match(/Score:\s*(\d+)/i);
        const suggestionsMatch = aiResponse.match(/Suggestions:\s*([\s\S]+)/i);
        
        const atsScore = scoreMatch ? Math.min(100, Math.max(0, parseInt(scoreMatch[1]))) : 70;
        const suggestions = suggestionsMatch ? suggestionsMatch[1].trim() : 'Resume analyzed. Consider adding more relevant keywords and quantifiable achievements for the target role.';

        await trickleCreateObject(`resumes:${userId}`, {
          FileName: selectedFile.name,
          FileURL: 'Uploaded from device',
          RoleType: formData.RoleType,
          ATSScore: atsScore,
          AIFeedback: suggestions,
          UploadDate: new Date().toISOString().split('T')[0]
        });
        
        onSave();
      } catch (error) {
        console.error('Error analyzing resume:', error);
        alert('Failed to analyze resume. Please try again.');
      }
      
      setAnalyzing(false);
    };

    return (
      <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
        <div className="bg-gradient-to-br from-[var(--bg-card)] to-purple-900/40 border-2 border-purple-500/50 rounded-2xl max-w-md w-full p-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-white">Upload Resume for AI Analysis</h2>
            <button onClick={onClose} className="text-gray-400 hover:text-white"><div className="icon-x text-2xl"></div></button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-white mb-2">Upload Resume File *</label>
              <div className="relative">
                <input 
                  type="file" 
                  accept=".txt,.pdf,.doc,.docx"
                  onChange={handleFileChange}
                  required
                  className="w-full px-4 py-3 bg-[var(--bg-dark)] border-2 border-purple-500/30 text-white rounded-lg focus:ring-2 focus:ring-pink-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-gradient-to-r file:from-pink-500 file:to-purple-600 file:text-white file:font-semibold hover:file:scale-105 file:transition-all cursor-pointer"
                />
              </div>
              {selectedFile && (
                <div className="mt-2 flex items-center gap-2 text-sm text-cyan-400">
                  <div className="icon-file-text"></div>
                  <span>{selectedFile.name}</span>
                </div>
              )}
              <p className="text-xs text-gray-400 mt-2">Supported formats: .txt, .pdf, .doc, .docx</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-white mb-2">Target Role Type *</label>
              <input type="text" required value={formData.RoleType} onChange={e => setFormData({...formData, RoleType: e.target.value})} placeholder="e.g. Software Engineer, Product Manager" className="w-full px-4 py-2 bg-[var(--bg-dark)] border border-purple-500/30 text-white rounded-lg focus:ring-2 focus:ring-pink-500" />
              <p className="text-xs text-gray-400 mt-1">AI will analyze your resume specifically for this role</p>
            </div>

            {analyzing && (
              <div className="bg-purple-900/30 border border-purple-500/50 rounded-lg p-4">
                <div className="flex items-center gap-3 mb-2">
                  <div className="icon-loader text-cyan-400 animate-spin"></div>
                  <span className="text-white font-semibold">AI is analyzing your resume...</span>
                </div>
                <p className="text-sm text-gray-400">Scanning for keywords, formatting, and generating personalized improvement suggestions</p>
              </div>
            )}

            <div className="flex gap-3 pt-4">
              <button type="submit" disabled={analyzing || !selectedFile} className="flex-1 px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-lg font-semibold hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed">
                {analyzing ? 'Analyzing...' : 'Scan & Get ATS Score'}
              </button>
              <button type="button" onClick={onClose} disabled={analyzing} className="px-6 py-3 bg-gray-700 text-white rounded-lg font-semibold hover:bg-gray-600 transition-all disabled:opacity-50">Cancel</button>
            </div>
          </form>
        </div>
      </div>
    );
  } catch (error) {
    console.error('ResumeModal error:', error);
    return null;
  }
}
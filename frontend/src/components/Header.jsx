export default function Header({ provider, onProviderChange, onClearChat }) {
  return (
    <header className="bg-gradient-to-r from-teal-700 to-teal-600 shadow-lg">
      <div className="max-w-4xl mx-auto px-4 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="bg-white rounded-full w-11 h-11 flex items-center justify-center shadow-md flex-shrink-0">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-teal-600" viewBox="0 0 24 24" fill="currentColor">
              <path d="M19 3H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V5a2 2 0 00-2-2zm-7 14h-2v-4H6v-2h4V7h2v4h4v2h-4v4z"/>
            </svg>
          </div>
          <div>
            <h1 className="text-white font-bold text-xl leading-tight">Smart Health Bot</h1>
            <p className="text-teal-100 text-xs font-medium">General Health Information Assistant</p>
          </div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-teal-100 text-sm font-medium hidden sm:inline">AI Model:</span>
          <select
            value={provider}
            onChange={e => onProviderChange(e.target.value)}
            className="bg-white text-teal-800 text-sm font-semibold rounded-lg px-3 py-2 border border-teal-300 shadow-sm cursor-pointer focus:outline-none focus:ring-2 focus:ring-white hover:bg-teal-50 transition-colors"
          >
            <option value="gemini">✨ Gemini 2.5 Flash</option>
            <option value="groq">⚡ Groq GPT-OSS 20B</option>
          </select>
          <button
            onClick={onClearChat}
            className="bg-white/15 hover:bg-white/25 text-white text-sm font-medium rounded-lg px-3 py-2 border border-white/30 transition-colors focus:outline-none focus:ring-2 focus:ring-white"
          >
            🗑 Clear Chat
          </button>
        </div>
      </div>
    </header>
  );
}

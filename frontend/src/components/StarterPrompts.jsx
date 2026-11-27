const STARTERS = [
  { emoji: '😴', text: 'How can I improve my sleep hygiene?' },
  { emoji: '🫀', text: 'What is the difference between HDL and LDL cholesterol?' },
  { emoji: '💪', text: 'What are the benefits of strength training vs cardio?' },
  { emoji: '🥗', text: 'What does a balanced, anti-inflammatory diet look like?' },
];

export default function StarterPrompts({ onSelect }) {
  return (
    <div className="flex flex-col items-center gap-4 py-8 px-4">
      <div className="text-center">
        <div className="text-5xl mb-3">🩺</div>
        <h2 className="text-teal-800 font-semibold text-lg">Hello! I'm your Health Info Assistant</h2>
        <p className="text-gray-500 text-sm mt-1 max-w-sm">
          Ask me anything about wellness, nutrition, fitness, or general health concepts.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 w-full max-w-2xl mt-2">
        {STARTERS.map(({ emoji, text }) => (
          <button
            key={text}
            onClick={() => onSelect(text)}
            className="flex items-start gap-2 bg-white hover:bg-teal-50 border border-teal-200 hover:border-teal-400 text-left rounded-xl px-4 py-3 shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-teal-400 group"
          >
            <span className="text-xl mt-0.5 flex-shrink-0">{emoji}</span>
            <span className="text-sm text-gray-700 group-hover:text-teal-800 font-medium leading-snug">{text}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

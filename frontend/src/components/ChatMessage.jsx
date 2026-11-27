import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

export function TypingIndicator() {
  return (
    <div className="flex items-start gap-3 max-w-[85%]">
      <div className="bg-teal-100 rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 shadow-sm">
        <span className="text-teal-700 text-sm">🤖</span>
      </div>
      <div className="bg-white rounded-2xl rounded-tl-none px-4 py-3 shadow-sm border border-teal-100">
        <div className="flex items-center gap-1.5 h-5" aria-label="Bot is thinking">
          <span className="typing-dot" /><span className="typing-dot" /><span className="typing-dot" />
        </div>
      </div>
    </div>
  );
}

export default function ChatMessage({ role, content, provider }) {
  if (role === 'user') {
    return (
      <div className="flex justify-end">
        <div className="bg-teal-600 text-white rounded-2xl rounded-tr-none px-4 py-3 max-w-[80%] shadow-sm">
          <p className="text-sm leading-relaxed whitespace-pre-wrap">{content}</p>
        </div>
      </div>
    );
  }
  return (
    <div className="flex items-start gap-3 max-w-[85%]">
      <div className="bg-teal-100 rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 shadow-sm">
        <span className="text-teal-700 text-sm">🤖</span>
      </div>
      <div className="bg-white rounded-2xl rounded-tl-none px-4 py-3 shadow-sm border border-teal-100 flex-1 min-w-0">
        {provider && (
          <span className="inline-block text-[10px] font-semibold text-teal-500 bg-teal-50 border border-teal-200 rounded px-1.5 py-0.5 mb-2">
            {provider === 'groq' ? '⚡ Groq' : '✨ Gemini'}
          </span>
        )}
        <div className="bot-markdown text-sm text-gray-800">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
        </div>
      </div>
    </div>
  );
}

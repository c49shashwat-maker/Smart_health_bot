import { useState, useRef, useEffect, useCallback } from 'react';
import Header from './components/Header.jsx';
import DisclaimerBanner from './components/DisclaimerBanner.jsx';
import ChatMessage, { TypingIndicator } from './components/ChatMessage.jsx';
import StarterPrompts from './components/StarterPrompts.jsx';
import ErrorAlert from './components/ErrorAlert.jsx';
import { sendChatMessage } from './api.js';

export default function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [provider, setProvider] = useState('gemini');
  const [error, setError] = useState(null);
  const chatEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSend = useCallback(async (text) => {
    const userMessage = (text ?? input).trim();
    if (!userMessage || isLoading) return;
    setInput('');
    setError(null);
    const snapshot = [...messages];
    const updated = [...snapshot, { role: 'user', content: userMessage }];
    setMessages(updated);
    setIsLoading(true);
    try {
      const history = snapshot
        .filter(m => m.role === 'user' || m.role === 'assistant')
        .map(m => ({ role: m.role, content: m.content }));
      const { reply, provider: usedProvider } = await sendChatMessage(userMessage, history, provider);
      setMessages(prev => [...prev, { role: 'assistant', content: reply, provider: usedProvider }]);
    } catch (err) {
      setError(err.message || 'Unexpected error. Please try again.');
      setMessages(snapshot);
    } finally {
      setIsLoading(false);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [input, isLoading, messages, provider]);

  const handleKeyDown = e => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); }
  };

  const handleClear = () => { setMessages([]); setError(null); setInput(''); setTimeout(() => inputRef.current?.focus(), 50); };

  return (
    <div className="flex flex-col h-screen bg-teal-50">
      <Header provider={provider} onProviderChange={setProvider} onClearChat={handleClear} />
      <DisclaimerBanner />

      <main className="flex-1 overflow-y-auto chat-scroll" aria-live="polite">
        <div className="max-w-4xl mx-auto px-4 py-4">
          {messages.length === 0 && !isLoading ? (
            <StarterPrompts onSelect={handleSend} />
          ) : (
            <div className="flex flex-col gap-4">
              {messages.map((msg, i) => (
                <ChatMessage key={i} role={msg.role} content={msg.content} provider={msg.provider} />
              ))}
              {isLoading && <TypingIndicator />}
              <div ref={chatEndRef} />
            </div>
          )}
        </div>
      </main>

      <ErrorAlert message={error} onDismiss={() => setError(null)} />

      <footer className="bg-white border-t border-teal-100 shadow-lg">
        <div className="max-w-4xl mx-auto px-4 py-3">
          <div className="flex items-end gap-2">
            <textarea
              ref={inputRef}
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask a health question… (Shift+Enter for new line)"
              rows={1}
              disabled={isLoading}
              className="flex-1 resize-none rounded-2xl border border-teal-200 bg-teal-50 px-4 py-3 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-transparent disabled:opacity-50 max-h-32 overflow-y-auto"
              onInput={e => { e.target.style.height = 'auto'; e.target.style.height = `${Math.min(e.target.scrollHeight, 128)}px`; }}
            />
            <button
              onClick={() => handleSend()}
              disabled={!input.trim() || isLoading}
              className="bg-teal-600 hover:bg-teal-700 disabled:bg-teal-200 text-white rounded-2xl p-3 flex-shrink-0 transition-colors focus:outline-none focus:ring-2 focus:ring-teal-400 focus:ring-offset-2"
              aria-label="Send"
            >
              {isLoading ? (
                <svg className="w-5 h-5 animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
                </svg>
              ) : (
                <svg className="w-5 h-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
                </svg>
              )}
            </button>
          </div>
          <p className="text-center text-xs text-gray-400 mt-2">
            Powered by {provider === 'gemini' ? 'Google Gemini 2.5 Flash' : 'Groq GPT-OSS 20B'} · Smart Health Bot v1.0
          </p>
        </div>
      </footer>
    </div>
  );
}

export default function ErrorAlert({ message, onDismiss }) {
  if (!message) return null;
  const isKeyError = message.toLowerCase().includes('api key') || message.toLowerCase().includes('configured');
  const isRateLimit = message.toLowerCase().includes('rate limit');
  return (
    <div role="alert" className="mx-4 mb-2 bg-red-50 border border-red-200 rounded-xl px-4 py-3 flex items-start gap-3">
      <span className="text-red-500 mt-0.5 flex-shrink-0 text-lg">
        {isKeyError ? '🔑' : isRateLimit ? '⏳' : '⚠️'}
      </span>
      <div className="flex-1 min-w-0">
        <p className="text-red-800 text-sm font-semibold mb-0.5">
          {isKeyError ? 'API Key Issue' : isRateLimit ? 'Rate Limit Reached' : 'Error'}
        </p>
        <p className="text-red-700 text-sm">{message}</p>
        {isKeyError && (
          <p className="text-red-600 text-xs mt-1">
            Add your key to <code className="bg-red-100 px-1 rounded">health_bot/backend/.env</code> and restart the backend.
          </p>
        )}
      </div>
      <button onClick={onDismiss} className="text-red-400 hover:text-red-600 focus:outline-none" aria-label="Dismiss">✕</button>
    </div>
  );
}

export default function DisclaimerBanner() {
  return (
    <div role="note" className="bg-amber-50 border-b border-amber-200 px-4 py-2.5">
      <div className="max-w-4xl mx-auto flex items-start gap-2">
        <span className="text-amber-500 mt-0.5 flex-shrink-0">⚠️</span>
        <p className="text-amber-800 text-xs sm:text-sm font-medium leading-snug">
          <span className="font-bold">Medical Disclaimer: </span>
          For general educational information only — not medical advice, diagnosis, or treatment.
          Always consult a qualified healthcare professional for personal medical decisions.
        </p>
      </div>
    </div>
  );
}

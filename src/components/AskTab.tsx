import { FormEvent, useState } from 'react';
import { AskResult, User } from '../types/policy';

interface AskTabProps {
  user: User;
  question: string;
  onQuestionChange: (value: string) => void;
  onAsk: (questionText: string) => void;
  currentResult: AskResult | null;
  onFeedback: (resultId: string, feedback: 'yes' | 'no') => void;
  onRaiseTicket: (questionText: string, reason: 'not_found' | 'access_denied' | 'manual') => void;
}

const SAMPLE_PROMPTS: { label: string; query: string }[] = [
  { label: 'Annual leave', query: 'How many days of annual leave do I get?' },
  { label: 'Gifts policy', query: 'Can I accept a gift from a vendor?' },
  { label: 'Salary bands', query: 'What is the salary band for L4?' },
  { label: 'Unknown topic', query: 'What is the office Wi-Fi password?' },
];

export function AskTab({
  user,
  question,
  onQuestionChange,
  onAsk,
  currentResult,
  onFeedback,
  onRaiseTicket,
}: AskTabProps) {
  const [expandedSourceIndex, setExpandedSourceIndex] = useState<number | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!question.trim()) {
      setValidationError('Please enter a policy question first.');
      return;
    }
    setValidationError(null);
    setExpandedSourceIndex(null);
    onAsk(question);
  };

  const handleSampleClick = (query: string) => {
    setValidationError(null);
    setExpandedSourceIndex(null);
    onQuestionChange(query);
    onAsk(query);
  };

  return (
    <div className="space-y-4">
      {/* Card 1: Ask about company policy */}
      <section className="bg-white border border-slate-200 rounded-md p-6">
        <h1 className="text-base font-semibold text-slate-900 mb-4">
          Ask about company policy
        </h1>

        <form onSubmit={handleSubmit} noValidate>
          <label
            htmlFor="policy-question-input"
            className="block text-sm font-medium text-slate-700 mb-1.5"
          >
            Your question
          </label>

          <div className="flex flex-col sm:flex-row gap-2.5">
            <input
              id="policy-question-input"
              type="text"
              value={question}
              onChange={(e) => {
                onQuestionChange(e.target.value);
                if (validationError) setValidationError(null);
              }}
              placeholder="Ask a question about leave, conduct, or policies"
              className="flex-1 min-w-0 px-3 py-2 text-sm text-slate-900 bg-white border border-slate-300 rounded focus:outline-none focus:border-[#0b5470] focus:ring-1 focus:ring-[#0b5470]"
            />
            <button
              type="submit"
              className="bg-[#0b5470] hover:bg-[#084157] text-white text-sm font-medium px-5 py-2 rounded whitespace-nowrap shrink-0 cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b5470]"
            >
              Ask
            </button>
          </div>

          {validationError ? (
            <p className="mt-2 text-xs text-red-700" role="alert">
              {validationError}
            </p>
          ) : null}

          <p className="mt-2.5 text-xs text-slate-500 leading-relaxed">
            Answers are written by software from your documents and can be wrong. Check the source
            before acting. Do not type personal details.
          </p>
        </form>

        <div className="mt-3 pt-3 border-t border-slate-100 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
          <span>Examples:</span>
          {SAMPLE_PROMPTS.map((sample, idx) => (
            <span key={sample.label} className="inline-flex items-center gap-2">
              {idx > 0 ? <span aria-hidden="true">·</span> : null}
              <button
                type="button"
                onClick={() => handleSampleClick(sample.query)}
                className="text-[#0b5470] hover:underline cursor-pointer whitespace-nowrap"
              >
                {sample.label}
              </button>
            </span>
          ))}
        </div>
      </section>

      {/* Card 2: Answer (shown after clicking Ask) */}
      {currentResult ? (
        <section
          aria-live="polite"
          className="bg-white border border-slate-200 rounded-md p-6"
        >
          <div className="flex items-baseline justify-between gap-4 mb-3">
            <h2 className="text-base font-semibold text-slate-900">Answer</h2>
            <span className="text-xs text-slate-500 whitespace-nowrap">
              Scope: General &amp; {user.department}
            </span>
          </div>

          {currentResult.outcome === 'answered' ? (
            <div>
              <p className="text-sm text-slate-900 leading-relaxed">
                {currentResult.answerText}
              </p>

              <h3 className="text-sm font-semibold text-slate-900 mt-5 mb-2">
                Sources
              </h3>
              <ul className="list-disc pl-5 space-y-2 text-sm text-slate-700">
                {currentResult.sources.map((src) => {
                  const isExpanded = expandedSourceIndex === src.index;
                  return (
                    <li key={`${src.documentId}-${src.sectionId}`}>
                      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                        <span>{src.label}</span>
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedSourceIndex(isExpanded ? null : src.index)
                          }
                          className="text-xs text-[#0b5470] hover:underline cursor-pointer whitespace-nowrap"
                        >
                          {isExpanded ? 'Hide excerpt' : 'View excerpt'}
                        </button>
                      </div>
                      {isExpanded ? (
                        <p className="mt-1.5 text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded p-2.5 leading-relaxed">
                          {src.excerpt}
                        </p>
                      ) : null}
                    </li>
                  );
                })}
              </ul>

              <div className="mt-5 pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="text-sm text-slate-700">Was this useful?</span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onFeedback(currentResult.id, 'yes')}
                      aria-pressed={currentResult.feedback === 'yes'}
                      className={`px-3.5 py-1.5 text-sm rounded border transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b5470] ${
                        currentResult.feedback === 'yes'
                          ? 'bg-[#0b5470] text-white border-[#0b5470] font-medium'
                          : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      Yes
                    </button>
                    <button
                      type="button"
                      onClick={() => onFeedback(currentResult.id, 'no')}
                      aria-pressed={currentResult.feedback === 'no'}
                      className={`px-3.5 py-1.5 text-sm rounded border transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b5470] ${
                        currentResult.feedback === 'no'
                          ? 'bg-slate-800 text-white border-slate-800 font-medium'
                          : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      No
                    </button>
                  </div>
                </div>

                {currentResult.feedback ? (
                  <div className="text-xs text-slate-600 flex items-center gap-2">
                    <span>
                      {currentResult.feedback === 'yes'
                        ? 'Thanks for your feedback.'
                        : 'Thanks — still need help?'}
                    </span>
                    {currentResult.feedback === 'no' ? (
                      <button
                        type="button"
                        onClick={() => onRaiseTicket(currentResult.question, 'manual')}
                        className="text-[#0b5470] font-medium hover:underline cursor-pointer whitespace-nowrap"
                      >
                        Raise a ticket
                      </button>
                    ) : null}
                  </div>
                ) : null}
              </div>
            </div>
          ) : null}

          {currentResult.outcome === 'access_denied' ? (
            <div className="space-y-4">
              <div className="bg-amber-50 border border-amber-200 rounded p-3.5">
                <p className="text-sm font-medium text-amber-950">
                  Access restricted
                </p>
                <p className="mt-1 text-sm text-amber-900 leading-relaxed">
                  {currentResult.answerText}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <span className="text-xs text-slate-500">
                  No restricted content is shown for your account.
                </span>
                <button
                  type="button"
                  onClick={() => onRaiseTicket(currentResult.question, 'access_denied')}
                  className="bg-[#0b5470] hover:bg-[#084157] text-white text-sm font-medium px-4 py-2 rounded whitespace-nowrap cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b5470]"
                >
                  Raise a ticket
                </button>
              </div>
            </div>
          ) : null}

          {currentResult.outcome === 'not_found' ? (
            <div className="space-y-4">
              <div className="bg-slate-50 border border-slate-200 rounded p-3.5">
                <p className="text-sm font-medium text-slate-900">
                  Not found in the policy documents
                </p>
                <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                  No matching guidance was found in your accessible documents, so no automated
                  answer was generated.
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <span className="text-xs text-slate-500">
                  Need a definitive answer from People Ops or HR?
                </span>
                <button
                  type="button"
                  onClick={() => onRaiseTicket(currentResult.question, 'not_found')}
                  className="bg-[#0b5470] hover:bg-[#084157] text-white text-sm font-medium px-4 py-2 rounded whitespace-nowrap cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b5470]"
                >
                  Raise a ticket
                </button>
              </div>
            </div>
          ) : null}
        </section>
      ) : null}
    </div>
  );
}

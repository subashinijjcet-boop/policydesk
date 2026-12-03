import { FormEvent, useState } from 'react';
import { Ticket, TicketDraft } from '../types/policy';

interface HelpdeskTabProps {
  draft: TicketDraft;
  onUpdateDraft: (updates: Partial<Pick<TicketDraft, 'title' | 'description'>>) => void;
  onGenerateNewDraft: (topic?: string) => void;
  onConfirmDraft: () => void;
  tickets: Ticket[];
}

export function HelpdeskTab({
  draft,
  onUpdateDraft,
  onGenerateNewDraft,
  onConfirmDraft,
  tickets,
}: HelpdeskTabProps) {
  const [topicInput, setTopicInput] = useState('');

  const handleRedraft = (e: FormEvent) => {
    e.preventDefault();
    if (!topicInput.trim()) return;
    onGenerateNewDraft(topicInput.trim());
    setTopicInput('');
  };

  return (
    <div className="space-y-4">
      {/* Card 1: Assistant ticket draft */}
      <section className="bg-white border border-slate-200 rounded-md p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
          <h1 className="text-base font-semibold text-slate-900">
            Helpdesk ticket draft
          </h1>
          <span className="text-xs text-slate-500">
            {draft.confirmed
              ? `Submitted · ${draft.createdTicketId}`
              : 'Draft · Not created yet'}
          </span>
        </div>
        <p className="text-sm text-slate-600 mb-4">
          Review or edit the assistant&apos;s draft below. No ticket is created until you click Confirm.
        </p>

        {/* Optional quick prompt to draft a fresh ticket */}
        <form onSubmit={handleRedraft} className="mb-5 pb-4 border-b border-slate-100">
          <label
            htmlFor="helpdesk-topic-input"
            className="block text-xs font-medium text-slate-600 mb-1.5"
          >
            Draft a different request (optional)
          </label>
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              id="helpdesk-topic-input"
              type="text"
              value={topicInput}
              onChange={(e) => setTopicInput(e.target.value)}
              placeholder="e.g., Clarify parental leave eligibility for contractors"
              className="flex-1 min-w-0 px-3 py-1.5 text-sm text-slate-900 bg-white border border-slate-300 rounded focus:outline-none focus:border-[#0b5470] focus:ring-1 focus:ring-[#0b5470]"
            />
            <button
              type="submit"
              className="px-4 py-1.5 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer transition-colors"
            >
              Draft ticket
            </button>
          </div>
        </form>

        {/* Draft fields */}
        <div className="space-y-3.5">
          <div>
            <label
              htmlFor="ticket-draft-title"
              className="block text-sm font-medium text-slate-700 mb-1"
            >
              Title
            </label>
            <input
              id="ticket-draft-title"
              type="text"
              value={draft.title}
              disabled={draft.confirmed}
              onChange={(e) => onUpdateDraft({ title: e.target.value })}
              className="w-full px-3 py-2 text-sm text-slate-900 bg-white border border-slate-300 rounded disabled:bg-slate-50 disabled:text-slate-600 focus:outline-none focus:border-[#0b5470] focus:ring-1 focus:ring-[#0b5470]"
            />
          </div>

          <div>
            <label
              htmlFor="ticket-draft-description"
              className="block text-sm font-medium text-slate-700 mb-1"
            >
              Description
            </label>
            <textarea
              id="ticket-draft-description"
              rows={4}
              value={draft.description}
              disabled={draft.confirmed}
              onChange={(e) => onUpdateDraft({ description: e.target.value })}
              className="w-full px-3 py-2 text-sm text-slate-900 bg-white border border-slate-300 rounded disabled:bg-slate-50 disabled:text-slate-600 focus:outline-none focus:border-[#0b5470] focus:ring-1 focus:ring-[#0b5470]"
            />
          </div>

          <div className="pt-1 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <button
                type="button"
                disabled={draft.confirmed || !draft.title.trim() || !draft.description.trim()}
                onClick={onConfirmDraft}
                className="bg-[#0b5470] hover:bg-[#084157] disabled:bg-slate-200 disabled:text-slate-500 disabled:cursor-not-allowed text-white text-sm font-medium px-5 py-2 rounded whitespace-nowrap cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b5470]"
              >
                {draft.confirmed ? 'Confirmed' : 'Confirm'}
              </button>

              {draft.confirmed ? (
                <button
                  type="button"
                  onClick={() => onGenerateNewDraft()}
                  className="text-sm text-[#0b5470] font-medium hover:underline cursor-pointer whitespace-nowrap"
                >
                  Start new draft
                </button>
              ) : null}
            </div>

            {draft.confirmed && draft.createdTicketId ? (
              <span className="text-xs text-emerald-800 font-medium">
                Ticket <span className="font-mono tabular-nums">{draft.createdTicketId}</span> created.
              </span>
            ) : null}
          </div>
        </div>
      </section>

      {/* Card 2: Submitted tickets */}
      <section className="bg-white border border-slate-200 rounded-md p-6">
        <div className="flex items-baseline justify-between gap-4 mb-3">
          <h2 className="text-base font-semibold text-slate-900">Submitted tickets</h2>
          <span className="text-xs text-slate-500 font-mono tabular-nums">
            {tickets.length} {tickets.length === 1 ? 'ticket' : 'tickets'}
          </span>
        </div>

        {tickets.length === 0 ? (
          <p className="text-sm text-slate-500">
            No tickets have been created yet. Review the draft above and click Confirm to submit.
          </p>
        ) : (
          <ul className="divide-y divide-slate-200">
            {tickets.map((ticket) => (
              <li key={ticket.id} className="py-3.5 first:pt-0 last:pb-0">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="text-sm font-semibold text-slate-900">
                    {ticket.title}
                  </span>
                  <span className="text-xs text-slate-500 font-mono tabular-nums whitespace-nowrap">
                    {ticket.id} · {ticket.status} · {ticket.createdAt}
                  </span>
                </div>
                <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                  {ticket.description}
                </p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

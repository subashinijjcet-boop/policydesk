import { useState } from 'react';
import { SAMPLE_USERS } from '../data/mockData';
import { AskResult, Ticket, User } from '../types/policy';
import { getAccessibleDocuments } from '../utils/policyEngine';

interface MyDataTabProps {
  user: User;
  onSwitchUser: (user: User) => void;
  tickets: Ticket[];
  history: AskResult[];
  onClearHistory: () => void;
}

export function MyDataTab({
  user,
  onSwitchUser,
  tickets,
  history,
  onClearHistory,
}: MyDataTabProps) {
  const [expandedDocId, setExpandedDocId] = useState<string | null>(null);
  const accessibleDocs = getAccessibleDocuments(user);

  return (
    <div className="space-y-4">
      {/* Card 1: Account & Department Scope */}
      <section className="bg-white border border-slate-200 rounded-md p-6">
        <h1 className="text-base font-semibold text-slate-900 mb-3">
          Account &amp; access scope
        </h1>

        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
          <div>
            <dt className="text-xs text-slate-500">Signed-in user</dt>
            <dd className="text-slate-900 font-medium">{user.name} ({user.email})</dd>
          </div>
          <div>
            <dt className="text-xs text-slate-500">Role &amp; department</dt>
            <dd className="text-slate-900 font-medium">
              {user.role} · {user.department}
            </dd>
          </div>
        </dl>

        <div className="mt-4 pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs text-slate-500">
            Switch sample user to verify department document access:
          </span>
          <div className="flex items-center gap-2">
            {SAMPLE_USERS.map((sampleUser) => {
              const isCurrent = sampleUser.id === user.id;
              return (
                <button
                  key={sampleUser.id}
                  type="button"
                  onClick={() => onSwitchUser(sampleUser)}
                  disabled={isCurrent}
                  className={`px-3 py-1.5 text-xs rounded border transition-colors whitespace-nowrap ${
                    isCurrent
                      ? 'bg-[#0b5470] text-white border-[#0b5470] font-medium cursor-default'
                      : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50 cursor-pointer'
                  }`}
                >
                  {sampleUser.name} ({sampleUser.department})
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Card 2: Accessible policy documents */}
      <section className="bg-white border border-slate-200 rounded-md p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
          <h2 className="text-base font-semibold text-slate-900">
            Accessible policy documents
          </h2>
          <span className="text-xs text-slate-500 font-mono tabular-nums">
            {accessibleDocs.length} documents
          </span>
        </div>
        <p className="text-xs text-slate-500 mb-4">
          Showing general documents and {user.department} department documents only. Restricted
          documents from other departments are hidden.
        </p>

        <ul className="divide-y divide-slate-200">
          {accessibleDocs.map((doc) => {
            const isExpanded = expandedDocId === doc.id;
            return (
              <li key={doc.id} className="py-3 first:pt-0 last:pb-0">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-slate-900">{doc.title}</p>
                    <p className="text-xs text-slate-500">
                      {doc.visibility === 'general'
                        ? 'General (All departments)'
                        : `${doc.department} department only`}{' '}
                      · Updated <span className="font-mono tabular-nums">{doc.lastUpdated}</span> ·{' '}
                      <span className="font-mono tabular-nums">{doc.sections.length}</span> sections
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setExpandedDocId(isExpanded ? null : doc.id)}
                    className="text-xs text-[#0b5470] font-medium hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {isExpanded ? 'Hide sections' : 'View sections'}
                  </button>
                </div>

                {isExpanded ? (
                  <div className="mt-3 space-y-2.5 bg-slate-50 border border-slate-200 rounded p-3.5">
                    {doc.sections.map((section) => (
                      <div key={section.id}>
                        <p className="text-xs font-semibold text-slate-800">{section.title}</p>
                        <p className="text-xs text-slate-600 leading-relaxed mt-0.5">
                          {section.content}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : null}
              </li>
            );
          })}
        </ul>
      </section>

      {/* Card 3: Session activity (questions & tickets) */}
      <section className="bg-white border border-slate-200 rounded-md p-6">
        <div className="flex items-baseline justify-between gap-4 mb-3">
          <h2 className="text-base font-semibold text-slate-900">
            Session questions &amp; tickets
          </h2>
          {history.length > 0 ? (
            <button
              type="button"
              onClick={onClearHistory}
              className="text-xs text-slate-600 hover:text-slate-900 underline cursor-pointer whitespace-nowrap"
            >
              Clear question history
            </button>
          ) : null}
        </div>

        <div className="text-xs text-slate-500 mb-3">
          Questions asked: <span className="font-mono tabular-nums text-slate-800">{history.length}</span>
          {' · '}
          Tickets created: <span className="font-mono tabular-nums text-slate-800">{tickets.length}</span>
        </div>

        {history.length === 0 ? (
          <p className="text-sm text-slate-500">
            No policy questions recorded in this session yet.
          </p>
        ) : (
          <ul className="divide-y divide-slate-200">
            {history.map((item) => (
              <li key={item.id} className="py-2.5 first:pt-0 last:pb-0 text-sm">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-medium text-slate-900">{item.question}</span>
                  <span className="text-xs text-slate-500 font-mono tabular-nums whitespace-nowrap">
                    {item.timestamp}
                  </span>
                </div>
                <p className="text-xs text-slate-600 mt-0.5">
                  Outcome:{' '}
                  {item.outcome === 'answered'
                    ? 'Answered with citations'
                    : item.outcome === 'access_denied'
                    ? 'Access restricted'
                    : 'Not found'}
                  {item.feedback ? ` · Feedback: ${item.feedback === 'yes' ? 'Yes' : 'No'}` : ''}
                </p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

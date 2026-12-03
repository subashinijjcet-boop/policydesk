import { useRef, useState } from 'react';
import { AskTab } from './components/AskTab';
import { Header } from './components/Header';
import { HelpdeskTab } from './components/HelpdeskTab';
import { MyDataTab } from './components/MyDataTab';
import { SignInView } from './components/SignInView';
import { TabNav } from './components/TabNav';
import { SAMPLE_USERS } from './data/mockData';
import { AskResult, TabId, Ticket, TicketDraft, User } from './types/policy';
import { answerPolicyQuestion, createTicketDraft } from './utils/policyEngine';

const DEFAULT_QUESTION = 'How many days of annual leave do I get?';

export default function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(SAMPLE_USERS[0]);
  const [activeTab, setActiveTab] = useState<TabId>('ask');
  const [question, setQuestion] = useState<string>(DEFAULT_QUESTION);
  const [currentResult, setCurrentResult] = useState<AskResult | null>(null);
  const [history, setHistory] = useState<AskResult[]>([]);
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [draft, setDraft] = useState<TicketDraft>(() => createTicketDraft(SAMPLE_USERS[0]));

  const confirmedDraftIdsRef = useRef<Set<string>>(new Set());
  const nextTicketNumberRef = useRef<number>(1001);

  const handleAsk = (questionText: string) => {
    if (!currentUser) return;
    const result = answerPolicyQuestion(questionText, currentUser);
    setCurrentResult(result);
    setHistory((prev) => [result, ...prev]);
  };

  const handleFeedback = (resultId: string, feedback: 'yes' | 'no') => {
    setCurrentResult((prev) => (prev && prev.id === resultId ? { ...prev, feedback } : prev));
    setHistory((prev) =>
      prev.map((item) => (item.id === resultId ? { ...item, feedback } : item))
    );
  };

  const handleRaiseTicket = (
    questionText: string,
    reason: 'not_found' | 'access_denied' | 'manual'
  ) => {
    if (!currentUser) return;
    setDraft(createTicketDraft(currentUser, questionText, reason));
    setActiveTab('helpdesk');
  };

  const handleUpdateDraft = (updates: Partial<Pick<TicketDraft, 'title' | 'description'>>) => {
    setDraft((prev) => {
      if (prev.confirmed) return prev;
      return { ...prev, ...updates };
    });
  };

  const handleGenerateNewDraft = (topic?: string) => {
    if (!currentUser) return;
    setDraft(createTicketDraft(currentUser, topic, 'manual'));
  };

  const handleConfirmDraft = () => {
    if (!currentUser) return;
    if (draft.confirmed || confirmedDraftIdsRef.current.has(draft.draftId)) {
      return;
    }
    const trimmedTitle = draft.title.trim();
    const trimmedDescription = draft.description.trim();
    if (!trimmedTitle || !trimmedDescription) {
      return;
    }

    confirmedDraftIdsRef.current.add(draft.draftId);
    const ticketId = `HD-${nextTicketNumberRef.current}`;
    nextTicketNumberRef.current += 1;

    const newTicket: Ticket = {
      id: ticketId,
      draftId: draft.draftId,
      title: trimmedTitle,
      description: trimmedDescription,
      requesterEmail: currentUser.email,
      department: currentUser.department,
      status: 'Open',
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setTickets((prev) => [newTicket, ...prev]);
    setDraft((prev) => ({
      ...prev,
      confirmed: true,
      createdTicketId: ticketId,
    }));
  };

  const handleSwitchUser = (user: User) => {
    setCurrentUser(user);
    setCurrentResult(null);
    setDraft(createTicketDraft(user));
  };

  const handleSignOut = () => {
    setCurrentUser(null);
    setCurrentResult(null);
  };

  const handleSignIn = (user: User) => {
    setCurrentUser(user);
    setActiveTab('ask');
    setCurrentResult(null);
    setDraft(createTicketDraft(user));
  };

  return (
    <div className="min-h-screen bg-[#f3f4f6] text-slate-900 flex flex-col">
      <Header user={currentUser} onSignOut={handleSignOut} />

      {currentUser ? (
        <>
          <TabNav
            activeTab={activeTab}
            onSelectTab={setActiveTab}
            ticketCount={tickets.length}
          />

          <main className="w-full max-w-[700px] mx-auto px-4 py-6 flex-1">
            {activeTab === 'ask' ? (
              <AskTab
                user={currentUser}
                question={question}
                onQuestionChange={setQuestion}
                onAsk={handleAsk}
                currentResult={currentResult}
                onFeedback={handleFeedback}
                onRaiseTicket={handleRaiseTicket}
              />
            ) : null}

            {activeTab === 'helpdesk' ? (
              <HelpdeskTab
                draft={draft}
                onUpdateDraft={handleUpdateDraft}
                onGenerateNewDraft={handleGenerateNewDraft}
                onConfirmDraft={handleConfirmDraft}
                tickets={tickets}
              />
            ) : null}

            {activeTab === 'my-data' ? (
              <MyDataTab
                user={currentUser}
                onSwitchUser={handleSwitchUser}
                tickets={tickets}
                history={history}
                onClearHistory={() => {
                  setHistory([]);
                  setCurrentResult(null);
                }}
              />
            ) : null}
          </main>
        </>
      ) : (
        <main className="flex-1">
          <SignInView onSignIn={handleSignIn} />
        </main>
      )}
    </div>
  );
}

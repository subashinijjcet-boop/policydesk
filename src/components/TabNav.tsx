import { TabId } from '../types/policy';

interface TabNavProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  ticketCount: number;
}

const TABS: { id: TabId; label: string }[] = [
  { id: 'ask', label: 'Ask' },
  { id: 'helpdesk', label: 'Helpdesk' },
  { id: 'my-data', label: 'My data' },
];

export function TabNav({ activeTab, onSelectTab, ticketCount }: TabNavProps) {
  return (
    <nav aria-label="Primary sections" className="border-b border-slate-200 bg-white">
      <div className="max-w-[700px] mx-auto px-4 flex items-center gap-6">
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onSelectTab(tab.id)}
              className={`py-3 text-sm border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b5470] ${
                isActive
                  ? 'border-[#0b5470] text-[#0b5470] font-semibold'
                  : 'border-transparent text-slate-600 hover:text-slate-900 font-medium'
              }`}
            >
              {tab.label}
              {tab.id === 'helpdesk' && ticketCount > 0 ? (
                <span className="ml-1.5 text-xs text-slate-500 font-mono tabular-nums">
                  ({ticketCount})
                </span>
              ) : null}
            </button>
          );
        })}
      </div>
    </nav>
  );
}

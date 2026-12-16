export interface TabOption {
  id: string;
  label: string;
}

interface TabsProps {
  options: TabOption[];
  activeId: string;
  onChange: (id: string) => void;
  variant?: 'light' | 'epl';
}

export function Tabs({ options, activeId, onChange, variant = 'light' }: TabsProps) {
  return (
    <div
      className={`inline-flex flex-wrap gap-2 rounded-xl p-1 ${
        variant === 'epl' ? 'bg-white/10 backdrop-blur-sm' : 'bg-[#F3F3F3]'
      }`}
      role="tablist"
    >
      {options.map((tab) => {
        const active = tab.id === activeId;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(tab.id)}
            className={`rounded-lg px-4 py-2 text-sm font-semibold transition md:px-5 md:text-base ${
              variant === 'epl'
                ? active
                  ? 'bg-gradient-to-r from-[#F68300] to-[#FBB83B] text-[#170F07] shadow'
                  : 'text-white/85 hover:bg-white/10 hover:text-white'
                : active
                  ? 'bg-white text-[#F47920] shadow-sm'
                  : 'text-[#666666] hover:text-[#170F07]'
            }`}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}

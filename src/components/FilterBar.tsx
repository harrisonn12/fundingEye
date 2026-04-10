import type { Filters, Stage, Sector } from '../types';

const STAGES: (Stage | 'All')[] = ['All', 'Seed', 'Series A', 'Series B', 'Series C', 'Series D', 'IPO'];
const SECTORS: (Sector | 'All')[] = ['All', 'AI', 'Fintech', 'Health', 'Climate', 'SaaS', 'Defense', 'Space'];

interface FilterBarProps {
  filters: Filters;
  onChange: (f: Filters) => void;
}

export default function FilterBar({ filters, onChange }: FilterBarProps) {
  return (
    <div className="px-4 py-2 panel-border border-b flex flex-col gap-1.5 bg-[#0c1018]">
      <FilterRow
        label="STAGE"
        options={STAGES}
        active={filters.stage}
        onSelect={v => onChange({ ...filters, stage: v as Filters['stage'] })}
      />
      <FilterRow
        label="SECTOR"
        options={SECTORS}
        active={filters.sector}
        onSelect={v => onChange({ ...filters, sector: v as Filters['sector'] })}
      />
    </div>
  );
}

function FilterRow({
  label,
  options,
  active,
  onSelect,
}: {
  label: string;
  options: string[];
  active: string;
  onSelect: (v: string) => void;
}) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-[9px] text-white/25 font-mono uppercase tracking-widest w-12 shrink-0">{label}</span>
      <div className="flex gap-1 flex-wrap">
        {options.map(opt => (
          <button
            key={opt}
            onClick={() => onSelect(opt)}
            className={`text-[10px] font-mono px-2 py-0.5 rounded transition-all ${
              active === opt
                ? 'bg-cyan-400/20 text-cyan-400 border border-cyan-400/40'
                : 'text-white/40 border border-white/10 hover:text-white/70 hover:border-white/20'
            }`}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}

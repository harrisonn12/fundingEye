import type { FundingRound } from '../types';
import { STAGE_COLORS, SECTOR_ICONS } from '../data/fundingData';

interface SidebarProps {
  rounds: FundingRound[];
  selectedRound: FundingRound | null;
  onSelect: (r: FundingRound) => void;
}

function fmt(n: number): string {
  if (n >= 1000) return `$${(n / 1000).toFixed(1)}B`;
  return `$${n}M`;
}

function stageClass(stage: string): string {
  const map: Record<string, string> = {
    'Seed': 'stage-seed',
    'Series A': 'stage-a',
    'Series B': 'stage-b',
    'Series C': 'stage-c',
    'Series D': 'stage-d',
    'IPO': 'stage-ipo',
  };
  return map[stage] ?? 'stage-seed';
}

export default function Sidebar({ rounds, selectedRound, onSelect }: SidebarProps) {
  const sorted = [...rounds].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <div className="flex flex-col h-full">
      <div className="px-4 py-2.5 panel-border border-b">
        <span className="text-[10px] text-white/30 font-mono uppercase tracking-widest">
          Funding Rounds · {rounds.length} results
        </span>
      </div>
      <div className="flex-1 overflow-y-auto">
        {sorted.map(round => (
          <button
            key={round.id}
            onClick={() => onSelect(round)}
            className={`funding-card w-full text-left px-4 py-3 panel-border border-b transition-all ${
              selectedRound?.id === round.id ? 'selected' : ''
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <span className="text-base leading-none shrink-0">
                  {SECTOR_ICONS[round.sector] ?? '🏢'}
                </span>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-white/90 truncate">
                      {round.company}
                    </span>
                    <span
                      className={`text-[9px] font-mono px-1.5 py-0.5 rounded shrink-0 ${stageClass(round.stage)}`}
                    >
                      {round.stage}
                    </span>
                  </div>
                  <div className="text-[10px] text-white/35 font-mono mt-0.5">
                    {round.city} · {round.country}
                  </div>
                </div>
              </div>
              <div className="text-right shrink-0">
                <div
                  className="text-sm font-mono font-semibold"
                  style={{ color: STAGE_COLORS[round.stage] }}
                >
                  {fmt(round.amount)}
                </div>
                <div className="text-[10px] text-white/25 font-mono">
                  {new Date(round.date).toLocaleDateString('en-US', { month: 'short', year: '2-digit' })}
                </div>
              </div>
            </div>
            {selectedRound?.id === round.id && (
              <div className="mt-2 text-[11px] text-white/50 leading-relaxed line-clamp-2">
                {round.description}
              </div>
            )}
          </button>
        ))}
        {rounds.length === 0 && (
          <div className="p-6 text-center text-white/25 text-xs font-mono">
            No rounds match filters
          </div>
        )}
      </div>
    </div>
  );
}

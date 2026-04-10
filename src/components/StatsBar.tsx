import type { FundingRound } from '../types';
import { STAGE_COLORS } from '../data/fundingData';

interface StatsBarProps {
  rounds: FundingRound[];
  total: FundingRound[];
}

function fmt(n: number): string {
  if (n >= 1000) return `$${(n / 1000).toFixed(1)}B`;
  return `$${n}M`;
}

export default function StatsBar({ rounds, total }: StatsBarProps) {
  const totalCapital = rounds.reduce((s, r) => s + r.amount, 0);
  const avgDeal = rounds.length ? Math.round(totalCapital / rounds.length) : 0;

  const stageCounts: Record<string, number> = {};
  rounds.forEach(r => {
    stageCounts[r.stage] = (stageCounts[r.stage] ?? 0) + 1;
  });

  return (
    <div className="flex items-center gap-6 px-5 py-3 panel-border border-b bg-[#0a0d14]">
      {/* Logo / Brand */}
      <div className="flex items-center gap-2 mr-4 shrink-0">
        <div className="w-6 h-6 rounded bg-cyan-400 flex items-center justify-center">
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#080a0f]">
            <circle cx="12" cy="12" r="10" />
            <path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20" stroke="#080a0f" strokeWidth="1.5" fill="none" />
          </svg>
        </div>
        <span className="text-cyan-400 font-mono font-semibold text-sm tracking-widest uppercase glow-cyan">
          FundingEye
        </span>
      </div>

      <div className="h-6 w-px bg-white/10" />

      {/* Stats */}
      <StatItem label="Capital Deployed" value={fmt(totalCapital)} />
      <StatItem label="Rounds Shown" value={`${rounds.length} / ${total.length}`} />
      <StatItem label="Avg Deal Size" value={fmt(avgDeal)} />

      <div className="h-6 w-px bg-white/10" />

      {/* Stage breakdown */}
      <div className="flex items-center gap-2 flex-wrap">
        {Object.entries(stageCounts).map(([stage, count]) => (
          <span
            key={stage}
            className="text-[10px] font-mono px-2 py-0.5 rounded-full"
            style={{
              background: `${STAGE_COLORS[stage]}20`,
              color: STAGE_COLORS[stage],
              border: `1px solid ${STAGE_COLORS[stage]}44`,
            }}
          >
            {stage} · {count}
          </span>
        ))}
      </div>

      <div className="ml-auto flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
        <span className="text-xs text-white/40 font-mono">LIVE</span>
      </div>
    </div>
  );
}

function StatItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col">
      <span className="text-[10px] text-white/30 uppercase tracking-widest font-mono">{label}</span>
      <span className="text-sm font-mono text-white/90 font-medium">{value}</span>
    </div>
  );
}

import type { FundingRound } from '../types';
import { STAGE_COLORS, SECTOR_ICONS } from '../data/fundingData';

interface FundingDetailProps {
  round: FundingRound;
  onClose: () => void;
}

function fmt(n: number): string {
  if (n >= 1000) return `$${(n / 1000).toFixed(1)}B`;
  return `$${n}M`;
}

function Row({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-4 py-2 panel-border border-b last:border-0">
      <span className="text-[10px] text-white/30 font-mono uppercase tracking-wider shrink-0">{label}</span>
      <span className="text-[11px] text-white/80 font-mono text-right">{value}</span>
    </div>
  );
}

export default function FundingDetail({ round, onClose }: FundingDetailProps) {
  const color = STAGE_COLORS[round.stage] ?? '#00d4ff';

  return (
    <div
      className="flex flex-col h-full"
      style={{ borderLeft: `1px solid ${color}22` }}
    >
      {/* Header */}
      <div
        className="px-4 py-3 flex items-start justify-between"
        style={{ borderBottom: `1px solid ${color}33`, background: `${color}08` }}
      >
        <div className="flex items-center gap-2">
          <span className="text-2xl">{SECTOR_ICONS[round.sector]}</span>
          <div>
            <div className="text-sm font-semibold text-white/95">{round.company}</div>
            <div className="text-[10px] font-mono text-white/40">{round.city}, {round.country}</div>
          </div>
        </div>
        <button
          onClick={onClose}
          className="text-white/30 hover:text-white/70 text-lg leading-none mt-0.5"
        >
          ×
        </button>
      </div>

      {/* Amount hero */}
      <div
        className="px-4 py-4 text-center"
        style={{ borderBottom: `1px solid ${color}22` }}
      >
        <div
          className="text-3xl font-mono font-bold"
          style={{ color, textShadow: `0 0 16px ${color}88` }}
        >
          {fmt(round.amount)}
        </div>
        <div className="text-[10px] text-white/30 font-mono mt-1">RAISED · {round.stage}</div>
        {round.valuation && (
          <div className="text-xs text-white/50 font-mono mt-1">
            Valuation: {fmt(round.valuation)}
          </div>
        )}
      </div>

      {/* Details */}
      <div className="flex-1 overflow-y-auto px-4 py-2">
        <p className="text-[11px] text-white/55 leading-relaxed mb-3 pt-1">
          {round.description}
        </p>

        <Row label="Sector" value={round.sector} />
        <Row label="Stage" value={round.stage} />
        <Row label="Date" value={new Date(round.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })} />
        {round.founded && <Row label="Founded" value={round.founded} />}
        {round.employees && <Row label="Employees" value={round.employees.toLocaleString()} />}

        <div className="mt-4 mb-2">
          <span className="text-[9px] text-white/25 font-mono uppercase tracking-widest">Lead Investors</span>
        </div>
        {round.investors.map((inv, i) => (
          <div
            key={i}
            className="flex items-center gap-3 py-2 panel-border border-b last:border-0"
          >
            <div
              className="w-1.5 h-1.5 rounded-full shrink-0"
              style={{ background: color, boxShadow: `0 0 6px ${color}` }}
            />
            <div>
              <div className="text-[11px] text-white/80 font-mono">{inv.name}</div>
              <div className="text-[10px] text-white/30">{inv.city}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Arc legend */}
      <div
        className="px-4 py-2 text-[9px] text-white/20 font-mono"
        style={{ borderTop: `1px solid ${color}22` }}
      >
        Arcs on globe = capital flows from investor → startup
      </div>
    </div>
  );
}

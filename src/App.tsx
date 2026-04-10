import { useState, useMemo } from 'react';
import Globe from './components/Globe';
import StatsBar from './components/StatsBar';
import FilterBar from './components/FilterBar';
import Sidebar from './components/Sidebar';
import FundingDetail from './components/FundingDetail';
import { fundingRounds } from './data/fundingData';
import type { FundingRound, Filters } from './types';

const DEFAULT_FILTERS: Filters = { stage: 'All', sector: 'All' };

export default function App() {
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS);
  const [selectedRound, setSelectedRound] = useState<FundingRound | null>(null);

  const filteredRounds = useMemo(() => {
    return fundingRounds.filter(r => {
      if (filters.stage !== 'All' && r.stage !== filters.stage) return false;
      if (filters.sector !== 'All' && r.sector !== filters.sector) return false;
      return true;
    });
  }, [filters]);

  const handleSelectRound = (round: FundingRound | null) => {
    setSelectedRound(prev => prev?.id === round?.id ? null : round);
  };

  return (
    <div className="flex flex-col h-screen bg-[#080a0f] text-white overflow-hidden">
      {/* Top stats bar */}
      <StatsBar rounds={filteredRounds} total={fundingRounds} />

      {/* Main layout */}
      <div className="flex flex-1 min-h-0">

        {/* Left sidebar */}
        <div className="w-72 shrink-0 flex flex-col panel-border border-r bg-[#0a0d14]">
          <FilterBar filters={filters} onChange={setFilters} />
          <div className="flex-1 min-h-0">
            <Sidebar
              rounds={filteredRounds}
              selectedRound={selectedRound}
              onSelect={handleSelectRound}
            />
          </div>
        </div>

        {/* Globe canvas */}
        <div className="flex-1 relative min-w-0">
          <Globe
            rounds={filteredRounds}
            selectedRound={selectedRound}
            onSelectRound={handleSelectRound}
          />

          {/* Legend overlay */}
          <div className="absolute bottom-4 left-4 bg-black/50 backdrop-blur-sm rounded panel-border p-3">
            <div className="text-[9px] text-white/30 font-mono uppercase tracking-widest mb-2">Stage Legend</div>
            {[
              ['Seed', '#00d4ff'],
              ['Series A', '#10b981'],
              ['Series B', '#f59e0b'],
              ['Series C', '#ef4444'],
              ['Series D', '#a855f7'],
              ['IPO', '#ffd700'],
            ].map(([label, color]) => (
              <div key={label} className="flex items-center gap-2 mb-1 last:mb-0">
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ background: color as string, boxShadow: `0 0 4px ${color}` }}
                />
                <span className="text-[10px] text-white/60 font-mono">{label}</span>
              </div>
            ))}
          </div>

          {/* Click hint */}
          {!selectedRound && (
            <div className="absolute top-4 left-1/2 -translate-x-1/2 pointer-events-none">
              <div className="bg-black/40 backdrop-blur-sm rounded px-3 py-1.5 text-[10px] text-white/35 font-mono panel-border">
                Click a point to explore funding details
              </div>
            </div>
          )}
        </div>

        {/* Right detail panel */}
        {selectedRound && (
          <div className="w-64 shrink-0 bg-[#0a0d14] overflow-y-auto">
            <FundingDetail
              round={selectedRound}
              onClose={() => setSelectedRound(null)}
            />
          </div>
        )}
      </div>
    </div>
  );
}

import { useEffect, useRef, useCallback } from 'react';
import GlobeGL, { type GlobeInstance } from 'globe.gl';
import type { FundingRound, GlobePoint, GlobeArc } from '../types';
import { STAGE_COLORS } from '../data/fundingData';

interface GlobeProps {
  rounds: FundingRound[];
  selectedRound: FundingRound | null;
  onSelectRound: (round: FundingRound | null) => void;
}

export default function Globe({ rounds, selectedRound, onSelectRound }: GlobeProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const globeRef = useRef<GlobeInstance | null>(null);

  const buildPoints = useCallback((data: FundingRound[]): GlobePoint[] =>
    data.map(r => ({
      lat: r.lat,
      lng: r.lng,
      size: Math.max(0.3, Math.min(1.2, r.amount / 300)),
      color: selectedRound?.id === r.id
        ? '#ffffff'
        : STAGE_COLORS[r.stage] ?? '#00d4ff',
      round: r,
    })), [selectedRound]);

  const buildArcs = useCallback((data: FundingRound[]): GlobeArc[] => {
    const arcs: GlobeArc[] = [];
    data.forEach(r => {
      r.investors.forEach(inv => {
        arcs.push({
          startLat: inv.lat,
          startLng: inv.lng,
          endLat: r.lat,
          endLng: r.lng,
          color: STAGE_COLORS[r.stage] ?? '#00d4ff',
          round: r,
        });
      });
    });
    return arcs;
  }, []);

  useEffect(() => {
    if (!containerRef.current) return;

    const globe = new GlobeGL(containerRef.current)
      .globeImageUrl('//unpkg.com/three-globe/example/img/earth-night.jpg')
      .bumpImageUrl('//unpkg.com/three-globe/example/img/earth-topology.png')
      .backgroundImageUrl('//unpkg.com/three-globe/example/img/night-sky.png')
      .atmosphereColor('#00d4ff')
      .atmosphereAltitude(0.15)
      .width(containerRef.current.clientWidth)
      .height(containerRef.current.clientHeight)

      // Points
      .pointsData([])
      .pointLat((d: object) => (d as GlobePoint).lat)
      .pointLng((d: object) => (d as GlobePoint).lng)
      .pointAltitude(0.01)
      .pointRadius((d: object) => (d as GlobePoint).size)
      .pointColor((d: object) => (d as GlobePoint).color)
      .pointResolution(12)
      .pointsMerge(false)
      .onPointClick((point: object) => {
        onSelectRound((point as GlobePoint).round);
      })
      .onPointHover((point: object | null) => {
        if (containerRef.current) {
          containerRef.current.style.cursor = point ? 'pointer' : 'default';
        }
      })

      // Arcs
      .arcsData([])
      .arcStartLat((d: object) => (d as GlobeArc).startLat)
      .arcStartLng((d: object) => (d as GlobeArc).startLng)
      .arcEndLat((d: object) => (d as GlobeArc).endLat)
      .arcEndLng((d: object) => (d as GlobeArc).endLng)
      .arcColor((d: object) => {
        const hex = (d as GlobeArc).color;
        return [`${hex}00`, `${hex}cc`, `${hex}00`];
      })
      .arcAltitude(0.2)
      .arcStroke(0.4)
      .arcDashLength(0.4)
      .arcDashGap(0.2)
      .arcDashAnimateTime(2000);

    // Auto-rotate
    globe.controls().autoRotate = true;
    globe.controls().autoRotateSpeed = 0.4;
    globe.controls().enableDamping = true;

    globeRef.current = globe;

    const handleResize = () => {
      if (containerRef.current && globeRef.current) {
        globeRef.current
          .width(containerRef.current.clientWidth)
          .height(containerRef.current.clientHeight);
      }
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Update data when rounds / selection changes
  useEffect(() => {
    if (!globeRef.current) return;
    globeRef.current.pointsData(buildPoints(rounds));
    globeRef.current.arcsData(buildArcs(rounds));
  }, [rounds, buildPoints, buildArcs]);

  // Fly to selected round
  useEffect(() => {
    if (!globeRef.current || !selectedRound) return;
    globeRef.current.pointOfView(
      { lat: selectedRound.lat, lng: selectedRound.lng, altitude: 1.8 },
      800,
    );
    globeRef.current.controls().autoRotate = false;
  }, [selectedRound]);

  return <div ref={containerRef} className="w-full h-full" />;
}

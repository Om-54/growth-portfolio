import { useState } from 'react';
import { AnimatePresence, m, useReducedMotion } from 'motion/react';
import { NETWORK_GRAPH_NODES, type NetworkNodeId } from '../../data/linkedinNetworkGraph';
import { useRecruiterMode } from '../../utils/recruiterMode';
import { useOffscreenPause } from '../growth-pack/GrowthPackWidgets';
import { EDITORIAL_EASE } from '../MotionPrimitives';

const EDGES: Array<{ from: NetworkNodeId; to: NetworkNodeId; x1: number; y1: number; x2: number; y2: number }> = [
  { from: 'students', to: 'content', x1: 96, y1: 66, x2: 240, y2: 145 },
  { from: 'professionals', to: 'content', x1: 384, y1: 66, x2: 240, y2: 145 },
  { from: 'students', to: 'professionals', x1: 112, y1: 58, x2: 368, y2: 58 },
  { from: 'students', to: 'recruiters', x1: 88, y1: 78, x2: 108, y2: 224 },
  { from: 'professionals', to: 'companies', x1: 392, y1: 78, x2: 372, y2: 224 },
  { from: 'content', to: 'recruiters', x1: 220, y1: 158, x2: 118, y2: 224 },
  { from: 'content', to: 'companies', x1: 260, y1: 158, x2: 362, y2: 224 },
  { from: 'recruiters', to: 'companies', x1: 132, y1: 236, x2: 348, y2: 236 },
];

export function NetworkEffectGraph() {
  const reduced = useReducedMotion();
  const { recruiterMode } = useRecruiterMode();
  const { ref, inView } = useOffscreenPause<HTMLDivElement>();
  const [selectedId, setSelectedId] = useState<NetworkNodeId>('students');
  const active =
    NETWORK_GRAPH_NODES.find((n) => n.id === selectedId) ?? NETWORK_GRAPH_NODES[0];
  const animateAmbient = inView && !reduced && !recruiterMode;

  return (
    <div
      ref={ref}
      data-in-view={inView ? 'true' : 'false'}
      className="specimen-card p-5 bg-[#FAF8F2] mt-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[#DAD4C4]">
        <div>
          <span className="font-data text-[11px] font-bold uppercase tracking-[0.05em] text-[#1D56B8] block">
            Interactive 5-Node Network Effect Graph
          </span>
          <p className="text-[12.5px] text-[#565A52] mt-0.5">
            Select any participant or surface to inspect directional signal flow across the loop.
            <span className="hidden sm:inline"> Independent analytical diagram — not affiliated with LinkedIn.</span>
          </p>
        </div>
        <span className="font-data text-[10.5px] font-bold px-2 py-0.5 rounded bg-[#E6EEF9] text-[#1D56B8] border border-[#1D56B8]/25 self-start sm:self-auto shrink-0">
          5 Nodes · Selectable
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center pt-4">
        <div className="lg:col-span-7">
          {/* Selectable SVG + semantic buttons positioned precisely */}
          <div className="relative w-full max-w-[480px] aspect-[480/290] mx-auto">
            <svg
              viewBox="0 0 480 290"
              className="w-full h-full block pointer-events-none"
              aria-hidden="true"
            >
              {EDGES.map((edge, idx) => {
                const isConnected = edge.from === selectedId || edge.to === selectedId;
                const startX = edge.from === selectedId ? edge.x1 : edge.x2;
                const startY = edge.from === selectedId ? edge.y1 : edge.y2;
                const dx = (edge.from === selectedId ? edge.x2 : edge.x1) - startX;
                const dy = (edge.from === selectedId ? edge.y2 : edge.y1) - startY;

                return (
                  <g key={`${edge.from}-${edge.to}`}>
                    <line
                      x1={edge.x1}
                      y1={edge.y1}
                      x2={edge.x2}
                      y2={edge.y2}
                      stroke={isConnected ? '#1D56B8' : '#C9C4B5'}
                      strokeWidth={isConnected ? 2.4 : 1.4}
                      strokeDasharray={isConnected ? undefined : '4 3'}
                    />
                    {isConnected && animateAmbient && (
                      <circle
                        cx={startX}
                        cy={startY}
                        r="3.8"
                        fill="#D7ED91"
                        stroke="#1D56B8"
                        strokeWidth="1.5"
                        className="ambient-anim gl-edge-signal"
                        style={
                          {
                            '--dx': `${dx}px`,
                            '--dy': `${dy}px`,
                            animationDelay: `${(idx % 3) * 0.45}s`,
                          } as React.CSSProperties
                        }
                      />
                    )}
                  </g>
                );
              })}

              <circle
                cx="240"
                cy="145"
                r="52"
                fill="#E6EEF9"
                fillOpacity="0.45"
                stroke="#1D56B8"
                strokeOpacity="0.35"
                strokeDasharray="3 3"
                className={animateAmbient ? 'ambient-anim gl-orbit-slow' : ''}
                style={{ transformOrigin: '240px 145px' }}
              />
            </svg>

            {NETWORK_GRAPH_NODES.map((node) => {
              const isSelected = node.id === selectedId;
              const isNeighbor = active.strengthens.includes(node.id);
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setSelectedId(node.id)}
                  aria-pressed={isSelected}
                  style={{ left: node.leftPct, top: node.topPct }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 min-w-[92px] sm:min-w-[112px] min-h-[42px] px-2.5 py-1.5 rounded-[9px] border font-data text-[10.5px] sm:text-[11px] font-bold transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#1D56B8] focus-visible:outline-offset-2 ${
                    isSelected
                      ? 'bg-[#1D56B8] text-[#F5F2E9] border-[#20231F] shadow-[2px_2px_0_rgba(32,35,31,0.18)] z-20'
                      : isNeighbor
                      ? 'bg-[#E6EEF9] text-[#1D56B8] border-[#1D56B8] z-10'
                      : 'bg-[#F5F2E9] text-[#20231F] border-[#20231F]/45 hover:border-[#1D56B8]'
                  }`}
                >
                  {node.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5 rounded-[12px] bg-[#E6EEF9]/55 border border-[#1D56B8]/30 p-4 min-h-[168px]">
          <AnimatePresence mode="wait">
            <m.div
              key={active.id}
              initial={reduced ? { opacity: 1 } : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, y: -3 }}
              transition={{ duration: reduced ? 0 : 0.16, ease: EDITORIAL_EASE }}
              className="space-y-2.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-data text-[11px] font-bold uppercase text-[#1D56B8]">
                  Selected Node
                </span>
                <span className="font-data text-[10.5px] text-[#565A52]">{active.role}</span>
              </div>
              <h3 className="text-[18px] font-extrabold text-[#20231F] leading-snug">
                {active.label}
              </h3>
              <p className="text-[13px] leading-relaxed text-[#20231F]">{active.edgeExplanation}</p>
              <div className="pt-2 border-t border-[#1D56B8]/20">
                <span className="font-data text-[10.5px] font-bold uppercase text-[#173F35] block mb-1.5">
                  Directly Strengthens
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {active.strengthens.map((targetId) => {
                    const target = NETWORK_GRAPH_NODES.find((n) => n.id === targetId);
                    if (!target) return null;
                    return (
                      <button
                        key={targetId}
                        type="button"
                        onClick={() => setSelectedId(targetId)}
                        className="min-h-[30px] px-2.5 py-0.5 rounded-[6px] bg-[#FAF8F2] border border-[#1D56B8]/35 font-data text-[10.5px] font-bold text-[#1D56B8] hover:border-[#1D56B8] cursor-pointer"
                      >
                        → {target.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </m.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

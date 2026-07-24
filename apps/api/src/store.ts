import type { AcousticPoint, HealthMapCell } from "@soundscape/core";
import { scoreToSignal } from "@soundscape/core";

export interface Store {
  points: AcousticPoint[];
  cells: HealthMapCell[];
}

/** Demo territory seed (approx. coastal Brazil) — replace with real ingest. */
export function seedStore(): Store {
  const points: AcousticPoint[] = [
    {
      id: "pt_1",
      location: { lat: -23.55, lon: -46.63 },
      healthScore: 0.82,
      signal: scoreToSignal(0.82),
      recordedAt: "2026-07-20T12:00:00Z",
      publicRecording: true,
      label: "Parque demo — manhã",
    },
    {
      id: "pt_2",
      location: { lat: -23.56, lon: -46.64 },
      healthScore: 0.31,
      signal: scoreToSignal(0.31),
      recordedAt: "2026-07-21T08:30:00Z",
      publicRecording: true,
      label: "Avenida demo — pico",
    },
    {
      id: "pt_3",
      location: { lat: -23.54, lon: -46.62 },
      healthScore: null,
      signal: scoreToSignal(null),
      recordedAt: "2026-07-22T18:00:00Z",
      publicRecording: false,
      label: "Nó privado — sem score ainda",
    },
  ];

  const cells: HealthMapCell[] = [
    {
      cellId: "demo_good",
      bbox: [-46.635, -23.555, -46.625, -23.545],
      signal: "good",
      healthScore: 0.82,
      sampleCount: 4,
    },
    {
      cellId: "demo_critical",
      bbox: [-46.645, -23.565, -46.635, -23.555],
      signal: "critical",
      healthScore: 0.31,
      sampleCount: 3,
    },
    {
      cellId: "demo_unknown",
      bbox: [-46.625, -23.545, -46.615, -23.535],
      signal: "unknown",
      healthScore: null,
      sampleCount: 0,
    },
  ];

  return { points, cells };
}

/** Acoustic health signal for a cell or point on the territory map. */
export type HealthSignal = "good" | "critical" | "unknown";

/** Map legend color tokens (UI must also expose text labels). */
export const HEALTH_COLORS: Record<HealthSignal, string> = {
  good: "#2f9e44",
  critical: "#e03131",
  unknown: "#868e96",
};

export interface GeoPoint {
  lat: number;
  lon: number;
}

export interface AcousticPoint {
  id: string;
  location: GeoPoint;
  /** 0–1 when known; null when unknown */
  healthScore: number | null;
  signal: HealthSignal;
  recordedAt: string;
  /** Public recording available for playback */
  publicRecording: boolean;
  label?: string;
}

export interface HealthMapCell {
  /** Coarse cell id, e.g. geohash or grid key */
  cellId: string;
  bbox: [west: number, south: number, east: number, north: number];
  signal: HealthSignal;
  healthScore: number | null;
  sampleCount: number;
}

export function scoreToSignal(score: number | null): HealthSignal {
  if (score === null || Number.isNaN(score)) return "unknown";
  if (score >= 0.6) return "good";
  if (score >= 0) return "critical";
  return "unknown";
}

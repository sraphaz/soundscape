import { Hono } from "hono";
import { cors } from "hono/cors";
import { serve } from "@hono/node-server";
import type { AcousticPoint, HealthMapCell } from "@soundscape/core";
import { scoreToSignal } from "@soundscape/core";
import { seedStore } from "./store.js";

const app = new Hono();
const store = seedStore();

app.use("*", cors());

app.get("/v1/health", (c) =>
  c.json({
    service: "soundscape-api",
    version: "0.1.0",
    status: "ok",
  }),
);

/** Lean MVP: health map cells for a territory bbox (optional query). */
app.get("/v1/health-map", (c) => {
  const cells: HealthMapCell[] = store.cells;
  return c.json({ cells, generatedAt: new Date().toISOString() });
});

/** List acoustic points (contribution nodes). */
app.get("/v1/points", (c) => {
  const publicOnly = c.req.query("public") === "1";
  const points = publicOnly
    ? store.points.filter((p) => p.publicRecording)
    : store.points;
  return c.json({ points, count: points.length });
});

app.get("/v1/points/:id", (c) => {
  const point = store.points.find((p) => p.id === c.req.param("id"));
  if (!point) return c.json({ error: "not_found" }, 404);
  return c.json({ point });
});

/** Stub: metadata for a recording; binary audio arrives in a later milestone. */
app.get("/v1/points/:id/recording", (c) => {
  const point = store.points.find((p) => p.id === c.req.param("id"));
  if (!point) return c.json({ error: "not_found" }, 404);
  if (!point.publicRecording) {
    return c.json({ error: "recording_not_public" }, 403);
  }
  return c.json({
    pointId: point.id,
    format: "audio/wav",
    url: null,
    note: "Binary audio storage not wired yet — scaffold only",
  });
});

/** Contribute a listening node (in-memory for scaffold). */
app.post("/v1/points", async (c) => {
  const body = await c.req.json<{
    lat: number;
    lon: number;
    healthScore?: number | null;
    label?: string;
    publicRecording?: boolean;
  }>();

  if (
    typeof body.lat !== "number" ||
    typeof body.lon !== "number" ||
    body.lat < -90 ||
    body.lat > 90 ||
    body.lon < -180 ||
    body.lon > 180
  ) {
    return c.json({ error: "invalid_location" }, 400);
  }

  const healthScore =
    body.healthScore === undefined ? null : body.healthScore;
  const point: AcousticPoint = {
    id: `pt_${store.points.length + 1}`,
    location: { lat: body.lat, lon: body.lon },
    healthScore,
    signal: scoreToSignal(healthScore),
    recordedAt: new Date().toISOString(),
    publicRecording: Boolean(body.publicRecording),
    label: body.label,
  };
  store.points.push(point);
  return c.json({ point }, 201);
});

export { app };

const port = Number(process.env.PORT ?? 8787);
const entry = process.argv[1] ?? "";
const isDirectRun =
  /[/\\]index\.(ts|js)$/.test(entry) && !process.env.VITEST;

if (isDirectRun && !entry.includes(".test.")) {
  serve({ fetch: app.fetch, port }, () => {
    console.log(`soundscape api on http://localhost:${port}`);
  });
}

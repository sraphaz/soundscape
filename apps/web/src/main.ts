import type { AcousticPoint, HealthMapCell, HealthSignal } from "@soundscape/core";

const SIGNAL_LABEL: Record<HealthSignal, string> = {
  good: "Good",
  critical: "Critical",
  unknown: "No data",
};

async function loadJson<T>(path: string): Promise<T> {
  const res = await fetch(path);
  if (!res.ok) throw new Error(`${path} → ${res.status}`);
  return res.json() as Promise<T>;
}

function renderMap(cells: HealthMapCell[]) {
  const root = document.getElementById("map");
  if (!root) return;
  root.replaceChildren();
  for (const cell of cells) {
    const el = document.createElement("article");
    el.className = `cell ${cell.signal}`;
    el.innerHTML = `
      <strong>${SIGNAL_LABEL[cell.signal]}</strong>
      <span>${cell.cellId} · ${cell.sampleCount} samples</span>
    `;
    root.appendChild(el);
  }
}

function renderPoints(points: AcousticPoint[]) {
  const root = document.getElementById("points");
  if (!root) return;
  root.replaceChildren();
  for (const p of points) {
    const li = document.createElement("li");
    const title = p.label ?? p.id;
    const rec = p.publicRecording ? "Public recording" : "Private / no public audio";
    li.innerHTML = `
      <strong>${title}</strong>
      <span class="badge">${SIGNAL_LABEL[p.signal]}</span>
      <span class="meta">${p.location.lat.toFixed(3)}, ${p.location.lon.toFixed(3)} · ${rec}</span>
    `;
    root.appendChild(li);
  }
}

async function main() {
  try {
    const [map, list] = await Promise.all([
      loadJson<{ cells: HealthMapCell[] }>("/v1/health-map"),
      loadJson<{ points: AcousticPoint[] }>("/v1/points"),
    ]);
    renderMap(map.cells);
    renderPoints(list.points);
  } catch (err) {
    const map = document.getElementById("map");
    if (map) {
      map.textContent =
        "API offline — start `pnpm dev:api` (port 8787) then reload.";
    }
    console.error(err);
  }
}

void main();

import poster from "@/assets/network.webp";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

const networks = [
  { name: "Autoencoder", layers: [13, 10, 7, 3, 7, 10, 13] },
  { name: "Classifier", layers: [13, 12, 10, 8, 6, 4, 3] },
  { name: "Decoder", layers: [3, 4, 6, 8, 10, 12, 13] },
];

const width = 680,
  height = 510;
const spacing = 96;
const layerTime = 240;

function layout(layers: number[]) {
  return layers.map((count, i) =>
    Array.from({ length: count }, (_, j) => ({
      x: width / 2 + (i - (layers.length - 1) / 2) * spacing,
      y: height / 2 + (j - (count - 1) / 2) * 34,
    })),
  );
}

function render(
  ctx: CanvasRenderingContext2D,
  nodes: ReturnType<typeof layout>,
  pulses: number[],
  reduced: boolean,
) {
  ctx.clearRect(0, 0, width, height);
  function circle(x: number, y: number, r: number, fill: string) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();
  }
  for (const [i, layer] of nodes.entries()) {
    const next = nodes[i + 1];
    if (!next) break;
    const start = layer[0]!.x;
    const gradient = ctx.createLinearGradient(start, 0, start + spacing, 0);
    gradient.addColorStop(0, "#294df580");
    gradient.addColorStop(0.5, "#436bff45");
    gradient.addColorStop(1, "#294df580");
    ctx.beginPath();
    for (const a of layer) {
      for (const b of next) {
        ctx.moveTo(a.x, a.y);
        ctx.bezierCurveTo(a.x + spacing / 3, a.y, b.x - spacing / 3, b.y, b.x, b.y);
      }
    }
    ctx.lineWidth = 1.2;
    ctx.strokeStyle = gradient;
    ctx.stroke();
    if (reduced) continue;
    for (const progress of pulses) {
      const t = progress - i;
      if (t < 0 || t >= 1.55) continue;
      const head = start + spacing * t;
      const trail = ctx.createLinearGradient(head - spacing * 0.55, 0, head + 1, 0);
      trail.addColorStop(0, "#304cff00");
      trail.addColorStop(0.75, "#284bff99");
      trail.addColorStop(0.98, "#ff752e");
      trail.addColorStop(1, "#ff752e00");
      ctx.strokeStyle = trail;
      ctx.lineWidth = 2.2;
      ctx.stroke();
    }
    for (const progress of pulses) {
      const t = progress - i;
      if (t < 0 || t >= 1) continue;
      // The control points divide x into thirds, so x advances at a constant speed.
      const x = start + spacing * t;
      const blend = t * t * (3 - 2 * t);
      for (const [j, a] of layer.entries()) {
        for (const [k, b] of next.entries()) {
          const y = a.y + (b.y - a.y) * blend;
          const hot = (j * 3 + k * 5 + i) % 11 === 0;
          circle(x, y, hot ? 4.6 : 2, hot ? "#ff631f" : "#2244ffba");
        }
      }
    }
  }
  nodes.forEach((layer, i) => {
    const strength = pulses.reduce(
      (peak, t) => Math.max(peak, reduced ? 1 - t : 1 - Math.abs(t - i) * 1.45),
      0,
    );
    for (const { x, y } of layer) {
      if (strength) circle(x, y, 11 + 9 * strength, `rgba(255,111,40,${strength * 0.22})`);
      const r = 6.7 + strength * 3;
      circle(x, y, r + 2.2, "#f8faff");
      circle(x, y, r, "#304cff");
      if (strength) circle(x, y, r, `rgba(255,98,28,${strength})`);
      circle(x, y, 2.1, "#fff");
    }
  });
}

export function NeuralFlow() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const network = networks[index]!;
  const change = (step: number) =>
    setIndex((current) => (current + step + networks.length) % networks.length);
  const canvas = useRef<HTMLCanvasElement>(null);
  const trigger = useRef<() => void>(() => {});
  useEffect(() => {
    const surface = canvas.current!;
    const ctx = surface.getContext("2d");
    if (!ctx) return;
    const nodes = layout(network.layers);
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let starts: number[] = [];
    let frame = 0;
    ctx.setTransform(2, 0, 0, 2, 0, 0);
    const tick = (now: number) => {
      const lifetime = motion.matches ? 1 : nodes.length;
      starts = starts.filter((start) => now - start < lifetime * layerTime);
      render(
        ctx,
        nodes,
        starts.map((start) => Math.max(0, now - start) / layerTime),
        motion.matches,
      );
      frame = starts.length ? requestAnimationFrame(tick) : 0;
    };
    let timer: number | undefined;
    let visible = false;
    const schedule = () => {
      window.clearTimeout(timer);
      if (visible && !document.hidden && !paused && !motion.matches) {
        timer = window.setTimeout(() => trigger.current(), 4000);
      }
    };
    trigger.current = () => {
      const now = performance.now();
      starts = starts.slice(-3);
      starts.push(now);
      if (!frame) tick(now);
      schedule();
    };
    tick(0);
    surface.style.backgroundImage = "none";
    const observer = new IntersectionObserver(([entry]) => {
      visible = !!entry?.isIntersecting;
      schedule();
    });
    observer.observe(surface);
    document.addEventListener("visibilitychange", schedule);
    motion.addEventListener("change", schedule);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", schedule);
      motion.removeEventListener("change", schedule);
      window.clearTimeout(timer);
      cancelAnimationFrame(frame);
    };
  }, [network, paused]);
  return (
    <figure className="neural-flow">
      <button
        className="signal"
        type="button"
        aria-label={`Send a signal through the ${network.name}`}
        onClick={() => trigger.current()}
      >
        <canvas
          aria-hidden="true"
          ref={canvas}
          width={width * 2}
          height={height * 2}
          style={{ backgroundImage: `url(${poster})`, backgroundSize: "cover" }}
        />
      </button>
      <figcaption>
        <button aria-label="Previous network" onClick={() => change(-1)}>
          <ChevronLeft />
        </button>
        <span aria-live="polite">{network.name}</span>
        <button aria-label="Next network" onClick={() => change(1)}>
          <ChevronRight />
        </button>
        <button
          className="auto-pulse"
          aria-label={paused ? "Resume automatic pulses" : "Pause automatic pulses"}
          title={paused ? "Resume automatic pulses" : "Pause automatic pulses"}
          onClick={() => setPaused(!paused)}
        >
          {paused ? <Play /> : <Pause />}
        </button>
      </figcaption>
    </figure>
  );
}

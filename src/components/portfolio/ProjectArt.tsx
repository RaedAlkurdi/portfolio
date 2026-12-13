import {
  ArrowRight,
  FileText,
  MessageSquareText,
  Sparkles,
  Check,
  Mail,
  Flag,
  CornerDownRight,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import workflowDemo from "@/assets/support-workflow.webm";

function Purchase() {
  return (
    <div className="slip">
      <strong>
        <FileText />
        Purchase order <span>450127</span>
      </strong>
      <div>
        <span>Line 10</span>
        <span>Unit price</span>
      </div>
      <div>
        Ordered <b>2.40 SEK</b>
      </div>
      <div className="diff">
        Confirmed <b>2.55 SEK</b>
      </div>
      <em>
        <Flag /> Price difference
      </em>
    </div>
  );
}

function Support() {
  return (
    <div className="tickets">
      <div>
        <Mail />
        <strong>Support request</strong>
        <span>New</span>
      </div>
      <div>
        <CornerDownRight />
        <MessageSquareText />
        <strong>Review reply</strong>
        <Sparkles />
      </div>
      <div>
        <Check />
        Approve draft
        <ArrowRight />
      </div>
    </div>
  );
}

function Tokens() {
  return (
    <svg viewBox="0 0 480 260">
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          {[0, 1, 2, 3, 4].slice(0, i + 1).map((j) => (
            <path
              key={j}
              d={`M${72 + i * 84} 195 Q${72 + i * 84} ${40 + i * 12},${72 + j * 84} 66`}
              fill="none"
              stroke="#fff"
              strokeWidth="2"
              opacity={0.3 + ((i + j) % 3) * 0.3}
            />
          ))}
          <circle cx={72 + i * 84} cy="64" r="7" fill="white" />
          <rect
            x={43 + i * 84}
            y="163"
            width="58"
            height="58"
            rx="13"
            fill={i === 4 ? "#faaa64" : "white"}
          />
          <text x={72 + i * 84} y="201" textAnchor="middle" fontSize="28" fontWeight="600">
            {"Alice"[i]}
          </text>
        </g>
      ))}
    </svg>
  );
}

function Classification() {
  return (
    <svg viewBox="0 0 480 260">
      <path d="M75 224 405 36" stroke="#3a5186" strokeWidth="2" strokeDasharray="5 6" />
      {Array.from({ length: 104 }, (_, i) => {
        const t = Math.sin(i * 12.18) * Math.cos(i * 13.9);
        const x = 240 + 131 * Math.sin(i * 11.37) + 42 * t;
        const y = 130 + Math.cos(i * 3.1) * 61 + 40 * t;
        return (
          <circle
            key={i}
            cx={Math.round(x)}
            cy={Math.round(y)}
            r={4 + (i % 4)}
            fill={x * 0.57 + y + 24 * t < 267 ? "#334adb" : "#fa7950"}
          />
        );
      })}
    </svg>
  );
}

function Pitch() {
  return (
    <svg viewBox="0 0 480 260" stroke="#fff" fill="none" strokeWidth="2">
      <g transform="rotate(-13 240 130)">
        <rect x="47" y="12" width="386" height="236" />
        <circle cx="240" cy="130" r="43" />
        <path d="M240 12V248M47 64h70v132H47M433 64h-70v132h70M47 99h25v62H47M433 99h-25v62h25" />
        <path d="m122 122 73 66 66-101 82 71" strokeDasharray="4 6" />
        {[
          [122, 122],
          [195, 188],
          [261, 87],
          [343, 158],
        ].map(([x, y], i) => (
          <circle
            cx={x}
            cy={y}
            r="12"
            key={x}
            fill={i === 3 ? "#f99e42" : "#112431"}
            strokeWidth="4"
          />
        ))}
      </g>
    </svg>
  );
}

const artwork = [Purchase, Support, Tokens, Classification, Pitch];

function WorkflowPreview({ active }: { active: boolean }) {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const player = video.current;
    if (!player) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const sync = () => {
      if (active && !motion.matches) {
        void player.play().catch(() => setPlaying(false));
      } else {
        player.pause();
        if (player.currentTime) player.currentTime = 0;
        setPlaying(false);
      }
    };

    sync();
    motion.addEventListener("change", sync);
    return () => motion.removeEventListener("change", sync);
  }, [active]);

  return (
    <video
      ref={video}
      className="workflow-preview"
      src={workflowDemo}
      preload="none"
      muted
      loop
      playsInline
      data-playing={active && playing}
      onPlaying={() => setPlaying(true)}
      onPause={() => setPlaying(false)}
    />
  );
}

export function ProjectArt({
  index,
  previewActive = false,
}: {
  index: number;
  previewActive?: boolean;
}) {
  const Art = artwork[index];
  return (
    <div className={`art art-${index}`} aria-hidden="true">
      {Art && <Art />}
      {Art === Support && <WorkflowPreview active={previewActive} />}
    </div>
  );
}

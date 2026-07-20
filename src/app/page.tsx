"use client";

import { useState } from "react";

const KIDS = [
  { name: "Faaiza", emoji: "👧", color: "#FF69B4", id: "faaiza" },
  { name: "Tauqeer", emoji: "👦", color: "#00BFFF", id: "tauqeer" },
  { name: "Towheed", emoji: "🧒", color: "#FFD700", id: "towheed" },
];

const PHASES = [
  { key: "talk", label: "Talk", icon: "🗣️" },
  { key: "read", label: "Read", icon: "📖" },
  { key: "write", label: "Write", icon: "✍️" },
];

type KidProgress = Record<string, Record<string, boolean>>;

function getLevel(xp: number) {
  const level = Math.floor(xp / 100) + 1;
  const titles = [
    "అక్షరం", "హ్రస్వం", "దీర్ఘం", "గుణింతం",
    "పదం", "వాక్యం", "శ్లోకం", "పండితుడు",
  ];
  const idx = Math.min(level - 1, titles.length - 1);
  return { level: Math.min(level, 99), title: titles[idx] };
}

function KidCard({
  kid,
  progress,
  onTogglePhase,
}: {
  kid: (typeof KIDS)[number];
  progress: Record<string, boolean>;
  onTogglePhase: (kidId: string, phase: string) => void;
}) {
  const done = Object.values(progress).filter(Boolean).length;
  const total = PHASES.length;
  const pct = Math.round((done / total) * 100);
  const { level, title: levelTitle } = getLevel(done * 10);

  return (
    <div
      className="animate-fade-in rounded-2xl border border-white/10 bg-[var(--surface)] p-5"
      style={{ animationDelay: `${KIDS.indexOf(kid) * 0.12}s` }}
    >
      <div className="flex items-center gap-3 mb-4">
        <span className="text-3xl animate-float">{kid.emoji}</span>
        <div className="flex-1 min-w-0">
          <h2 className="text-lg font-bold text-white truncate">{kid.name}</h2>
          <div className="flex items-center gap-2 mt-0.5">
            <span className="text-xs font-medium text-[var(--accent)]">
              Lv.{level} {levelTitle}
            </span>
            <span className="text-[10px] text-[var(--muted)]">·</span>
            <span className="text-xs text-[var(--muted)]">{done}/{total} done</span>
          </div>
        </div>
        <div className="relative w-12 h-12 flex items-center justify-center">
          <svg className="w-12 h-12 -rotate-90" viewBox="0 0 36 36">
            <circle
              cx="18" cy="18" r="15.5"
              fill="none" stroke="white/5" strokeWidth="3"
            />
            <circle
              cx="18" cy="18" r="15.5"
              fill="none" stroke="var(--accent)" strokeWidth="3"
              strokeDasharray={`${pct * 0.973} 97.3`}
              strokeLinecap="round"
              className="transition-all duration-700"
            />
          </svg>
          <span className="absolute text-xs font-bold text-[var(--accent)]">{pct}%</span>
        </div>
      </div>

      <div className="flex gap-2">
        {PHASES.map((phase) => {
          const active = progress[phase.key];
          return (
            <button
              key={phase.key}
              onClick={() => onTogglePhase(kid.id, phase.key)}
              className={`flex-1 flex flex-col items-center gap-1 py-3 rounded-xl text-xs font-medium transition-all duration-200 ${
                active
                  ? "bg-[var(--accent)] text-black shadow-lg shadow-[var(--accent)]/20"
                  : "bg-white/5 text-[var(--muted)] hover:bg-white/10"
              }`}
            >
              <span className="text-lg">{phase.icon}</span>
              <span>{phase.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function Star({ className, delay }: { className?: string; delay?: number }) {
  return (
    <div
      className={`absolute text-[var(--accent)]/20 select-none pointer-events-none ${className ?? ""}`}
      style={{ animationDelay: `${delay ?? 0}s` }}
    >
      ✦
    </div>
  );
}

export default function Home() {
  const [progress, setProgress] = useState<KidProgress>({});
  const [sessionActive, setSessionActive] = useState(false);

  function togglePhase(kidId: string, phase: string) {
    setProgress((prev) => {
      const kid = { ...(prev[kidId] ?? {}) };
      kid[phase] = !kid[phase];
      return { ...prev, [kidId]: kid };
    });
  }

  const todaySessions = Object.values(progress).filter(
    (p) => Object.values(p).filter(Boolean).length === PHASES.length
  ).length;

  return (
    <div className="flex flex-col flex-1 relative overflow-hidden">
      {/* Decorative stars */}
      <Star className="top-8 right-8 text-2xl" delay={0} />
      <Star className="top-20 left-6 text-sm" delay={1.5} />
      <Star className="bottom-40 right-4 text-lg" delay={0.8} />
      <Star className="top-1/3 left-2 text-xs" delay={2.2} />

      <main className="flex-1 w-full max-w-lg mx-auto px-4 py-6 flex flex-col gap-6 relative z-10">
        {/* Header */}
        <header className="animate-fade-in text-center pt-2 pb-1">
          <h1 className="text-3xl font-black tracking-tight">
            <span className="text-[var(--accent)]">తెలుగు</span>{" "}
            <span className="text-white">డైలీ</span>
          </h1>
          <p className="text-sm text-[var(--muted)] mt-1">
            Daily Telugu · Talking · Reading · Writing
          </p>
        </header>

        {/* Today's Progress Summary */}
        <div className="animate-slide-up rounded-2xl border border-white/10 bg-[var(--surface)] p-4 flex items-center justify-between">
          <div>
            <p className="text-xs text-[var(--muted)] uppercase tracking-wider font-medium">
              Today
            </p>
            <p className="text-lg font-bold text-white mt-0.5">
              {todaySessions} kid{todaySessions !== 1 ? "s" : ""} completed
            </p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-black text-[var(--accent)]">
              {Object.values(progress).reduce(
                (sum, p) => sum + Object.values(p).filter(Boolean).length,
                0
              )}
            </p>
            <p className="text-[10px] text-[var(--muted)] uppercase tracking-wider">
              Phases Done
            </p>
          </div>
        </div>

        {/* Kid Cards */}
        <div className="flex flex-col gap-3">
          {KIDS.map((kid) => (
            <KidCard
              key={kid.id}
              kid={kid}
              progress={progress[kid.id] ?? {}}
              onTogglePhase={togglePhase}
            />
          ))}
        </div>

        {/* Start Session CTA */}
        <button
          onClick={() => setSessionActive(!sessionActive)}
          className={`w-full py-4 rounded-2xl font-bold text-base transition-all duration-300 animate-pulse-glow ${
            sessionActive
              ? "bg-white/10 text-[var(--muted)] border border-white/10"
              : "bg-[var(--accent)] text-black shadow-lg hover:brightness-110 active:scale-[0.98]"
          }`}
        >
          {sessionActive ? "⏸️ Session Paused" : "▶️ Start 75-min Session"}
        </button>

        {/* Bottom Stats */}
        <div className="animate-fade-in grid grid-cols-3 gap-3 mt-2 pb-4" style={{ animationDelay: "0.4s" }}>
          {[
            { label: "Total Sessions", value: "0", icon: "📊" },
            { label: "Best Streak", value: "0 days", icon: "🔥" },
            { label: "Total Hours", value: "0", icon: "⏱️" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-white/5 bg-[var(--surface)] p-3 text-center"
            >
              <p className="text-lg mb-0.5">{stat.icon}</p>
              <p className="text-sm font-bold text-white">{stat.value}</p>
              <p className="text-[10px] text-[var(--muted)]">{stat.label}</p>
            </div>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="text-center py-4 text-[10px] text-[var(--muted)] border-t border-white/5">
        <a
          href="https://github.com/ikbhal/telugu-daily"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-[var(--accent)] transition-colors"
        >
          GitHub
        </a>
        {" · "}
        <span>తెలుగు డైలీ v0.1</span>
      </footer>
    </div>
  );
}

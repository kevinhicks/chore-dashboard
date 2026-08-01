import { useState } from "react";
import { Star, CheckCircle2, Circle, RotateCcw, Trophy } from "lucide-react";

type Chore = {
  id: string;
  label: string;
  points: number;
};

type Kid = {
  name: string;
  color: string;
  bgClass: string;
  borderClass: string;
  textClass: string;
  badgeClass: string;
  chores: (Chore & { done: boolean })[];
};

const INITIAL_CHORES: Chore[] = [
  { id: "dishes", label: "Do the dishes", points: 10 },
  { id: "vacuum", label: "Vacuum the living room", points: 15 },
  { id: "laundry", label: "Put away laundry", points: 10 },
  { id: "trash", label: "Take out the trash", points: 10 },
  { id: "bed", label: "Make the bed", points: 5 },
  { id: "sweep", label: "Sweep the kitchen", points: 10 },
];

function makeKid(name: string, color: string, bgClass: string, borderClass: string, textClass: string, badgeClass: string): Kid {
  return {
    name,
    color,
    bgClass,
    borderClass,
    textClass,
    badgeClass,
    chores: INITIAL_CHORES.map((c) => ({ ...c, done: false })),
  };
}

function calcPoints(kid: Kid): number {
  return kid.chores.filter((c) => c.done).reduce((sum, c) => sum + c.points, 0);
}

function calcTotal(kid: Kid): number {
  return kid.chores.reduce((sum, c) => sum + c.points, 0);
}

export default function App() {
  const [kids, setKids] = useState<Kid[]>([
    makeKid("Grayson", "#2cb8a0", "bg-[#e8f8f5]", "border-[#2cb8a0]", "text-[#1a8a76]", "bg-[#2cb8a0]"),
    makeKid("Alana", "#e8628a", "bg-[#fdf0f4]", "border-[#e8628a]", "text-[#c04070]", "bg-[#e8628a]"),
  ]);

  const [bankPoints, setBankPoints] = useState<number[]>([0, 0]);

  function toggleChore(kidIdx: number, choreId: string) {
    setKids((prev) =>
      prev.map((kid, i) => {
        if (i !== kidIdx) return kid;
        return {
          ...kid,
          chores: kid.chores.map((c) =>
            c.id === choreId ? { ...c, done: !c.done } : c
          ),
        };
      })
    );
  }

  function cashIn(kidIdx: number) {
    const earned = calcPoints(kids[kidIdx]);
    if (earned === 0) return;
    setBankPoints((prev) => prev.map((p, i) => (i === kidIdx ? p + earned : p)));
    setKids((prev) =>
      prev.map((kid, i) => {
        if (i !== kidIdx) return kid;
        return { ...kid, chores: kid.chores.map((c) => ({ ...c, done: false })) };
      })
    );
  }

  function resetBank(kidIdx: number) {
    setBankPoints((prev) => prev.map((p, i) => (i === kidIdx ? 0 : p)));
  }

  return (
    <div
      className="w-full min-h-screen bg-background text-foreground overflow-y-auto"
      style={{ fontFamily: "'Nunito', sans-serif" }}
    >
      {/* Header */}
      <div className="px-4 pt-5 pb-3 text-center">
        <h1
          className="text-3xl text-foreground tracking-wide"
          style={{ fontFamily: "'Fredoka One', cursive" }}
        >
          Chore Chart
        </h1>
        <p className="text-muted-foreground text-sm mt-0.5">Complete chores to earn points!</p>
      </div>

      {/* Bank row */}
      <div className="px-4 mb-4 grid grid-cols-2 gap-3">
        {kids.map((kid, i) => (
          <div
            key={kid.name}
            className={`rounded-2xl border-2 ${kid.borderClass} ${kid.bgClass} p-3 flex flex-col items-center gap-1.5`}
          >
            <span className={`text-xs font-bold uppercase tracking-widest ${kid.textClass}`}>
              {kid.name}
            </span>
            <div className="flex items-center gap-1.5">
              <Star
                size={18}
                className="fill-current"
                style={{ color: kid.color }}
              />
              <span
                className="text-2xl font-extrabold"
                style={{ fontFamily: "'Fredoka One', cursive", color: kid.color }}
              >
                {bankPoints[i]}
              </span>
              <span className="text-xs text-muted-foreground font-semibold">pts</span>
            </div>
            <div className="flex items-center gap-1 mt-0.5">
              <Trophy size={11} className="text-muted-foreground" />
              <span className="text-[11px] text-muted-foreground font-semibold">Bank</span>
              <button
                onClick={() => resetBank(i)}
                className="ml-1 text-muted-foreground hover:text-foreground transition-colors"
                title="Reset bank"
              >
                <RotateCcw size={11} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Kid columns */}
      <div className="px-4 pb-6 grid grid-cols-2 gap-3">
        {kids.map((kid, kidIdx) => {
          const earned = calcPoints(kid);
          const total = calcTotal(kid);
          const pct = total > 0 ? (earned / total) * 100 : 0;

          return (
            <div
              key={kid.name}
              className={`rounded-2xl border-2 ${kid.borderClass} bg-card flex flex-col overflow-hidden`}
            >
              {/* Kid header */}
              <div
                className={`${kid.badgeClass} px-3 py-2 flex items-center justify-between`}
              >
                <span
                  className="text-white text-base tracking-wide"
                  style={{ fontFamily: "'Fredoka One', cursive" }}
                >
                  {kid.name}
                </span>
                <span className="text-white text-xs font-bold bg-white/25 rounded-full px-2 py-0.5">
                  {earned}/{total}
                </span>
              </div>

              {/* Progress bar */}
              <div className="h-1.5 bg-muted">
                <div
                  className="h-full transition-all duration-500 rounded-r-full"
                  style={{ width: `${pct}%`, backgroundColor: kid.color }}
                />
              </div>

              {/* Chores list */}
              <ul className="flex-1 divide-y divide-border">
                {kid.chores.map((chore) => (
                  <li key={chore.id}>
                    <button
                      onClick={() => toggleChore(kidIdx, chore.id)}
                      className="w-full flex items-center gap-2.5 px-3 py-2.5 text-left hover:bg-muted/50 transition-colors group"
                    >
                      <span className="shrink-0">
                        {chore.done ? (
                          <CheckCircle2
                            size={18}
                            style={{ color: kid.color }}
                            className="transition-transform group-hover:scale-110"
                          />
                        ) : (
                          <Circle
                            size={18}
                            className="text-muted-foreground/50 group-hover:text-muted-foreground transition-colors"
                          />
                        )}
                      </span>
                      <span
                        className={`flex-1 text-sm leading-tight font-semibold transition-colors ${
                          chore.done
                            ? "line-through text-muted-foreground"
                            : "text-card-foreground"
                        }`}
                      >
                        {chore.label}
                      </span>
                      <span
                        className={`shrink-0 text-xs font-bold rounded-full px-1.5 py-0.5 transition-colors ${
                          chore.done
                            ? "bg-muted text-muted-foreground"
                            : "text-white"
                        }`}
                        style={chore.done ? {} : { backgroundColor: kid.color }}
                      >
                        +{chore.points}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>

              {/* Cash in button */}
              <div className="px-3 py-2.5 border-t border-border">
                <button
                  onClick={() => cashIn(kidIdx)}
                  disabled={earned === 0}
                  className={`w-full rounded-xl py-2 text-sm font-bold tracking-wide transition-all duration-200 ${
                    earned > 0
                      ? "text-white hover:opacity-90 active:scale-95 shadow-sm"
                      : "bg-muted text-muted-foreground cursor-not-allowed"
                  }`}
                  style={earned > 0 ? { backgroundColor: kid.color } : {}}
                >
                  {earned > 0 ? `Cash in ${earned} pts!` : "No points yet"}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

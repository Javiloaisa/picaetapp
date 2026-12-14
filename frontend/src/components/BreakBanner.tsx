// Avís de "la picaeta se'n va de vacances": divendres sense picaeta (festius,
// dinar d'empresa…) fins al pròxim que sí en té, amb un compte enrere.
import type { SkippedFriday } from "../types";
import { reduceMotion } from "../fx";

const MONTHS_SHORT = [
  "gen", "febr", "març", "abr", "maig", "juny",
  "jul", "ag", "set", "oct", "nov", "des",
];
const MONTHS_LONG = [
  "gener", "febrer", "març", "abril", "maig", "juny",
  "juliol", "agost", "setembre", "octubre", "novembre", "desembre",
];
const COUNT_WORDS = ["Cap", "Un", "Dos", "Tres", "Quatre", "Cinc", "Sis"];

function parts(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return { y, m: m - 1, d };
}

// "8 de gener", "1 d'abril"
function longDate(iso: string): string {
  const { m, d } = parts(iso);
  const month = MONTHS_LONG[m];
  return `${d} ${/^[aeiouà]/.test(month) ? "d'" : "de "}${month}`;
}

function daysUntil(iso: string): number {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return Math.round(
    (new Date(iso + "T00:00:00").getTime() - today.getTime()) / 86400000
  );
}

// Fulla de calendari ratllada en roig (la ratlla es dibuixa sola).
function CalendarPage({ iso, delay }: { iso: string; delay: number }) {
  const { m, d } = parts(iso);
  return (
    <div className="relative w-14 shrink-0 rounded-xl overflow-hidden bg-cream text-ink text-center shadow-md shadow-black/20">
      <div className="bg-coral text-white text-[10px] font-bold uppercase tracking-wider py-0.5">
        {MONTHS_SHORT[m]}
      </div>
      <div className="font-display text-2xl font-bold leading-none py-2">{d}</div>
      <svg
        aria-hidden
        viewBox="0 0 56 56"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full"
      >
        <path
          d="M10 12 L46 46 M46 12 L10 46"
          fill="none"
          stroke="#db5640"
          strokeWidth="3.5"
          strokeLinecap="round"
          className="fx-scribble"
          style={{ animationDelay: `${delay}s`, opacity: 0.75 }}
        />
      </svg>
    </div>
  );
}

// Uns quants flocs que cauen (només a l'hivern i sense "reduce motion").
function Snow() {
  if (reduceMotion()) return null;
  return (
    <div aria-hidden className="absolute inset-0 pointer-events-none overflow-hidden">
      {Array.from({ length: 14 }, (_, i) => (
        <span
          key={i}
          className="absolute -top-4 text-white/30"
          style={{
            left: `${(i * 37) % 100}%`,
            fontSize: `${8 + (i % 4) * 3}px`,
            animation: `fx-snow ${7 + (i % 5) * 1.5}s linear ${(i * 0.9) % 7}s infinite`,
          }}
        >
          ❄
        </span>
      ))}
    </div>
  );
}

export function BreakBanner({
  skipped,
  nextFriday,
}: {
  skipped: SkippedFriday[];
  nextFriday: string;
}) {
  if (skipped.length === 0) return null;
  const n = skipped.length;
  const left = daysUntil(nextFriday);
  const winter = [11, 0, 1].includes(new Date().getMonth());
  const thisWeek = daysUntil(skipped[0].date) <= 6;

  return (
    <section className="relative rounded-3xl bg-navy-900 text-cream p-5 overflow-hidden shadow-xl shadow-navy-900/25">
      {winter && <Snow />}

      <div className="relative">
        <p className="text-mustard font-display font-semibold tracking-wide uppercase text-xs">
          Avís important 📢
        </p>
        <h2 className="font-display text-2xl font-bold leading-tight mt-1">
          La picaeta se'n va de vacances{" "}
          <span
            className="inline-block"
            style={{
              transformOrigin: "50% 0",
              animation: reduceMotion() ? undefined : "fx-sway 2.2s ease-in-out infinite",
            }}
          >
            🧳
          </span>
        </h2>
        <p className="text-cream/70 text-sm mt-1">
          {n === 1
            ? "Un divendres sense olives. Aguanteu, valents."
            : `${COUNT_WORDS[n] ?? n} divendres seguits sense olives. Aguanteu, valents.`}
        </p>

        <ul className="mt-4 space-y-2.5">
          {skipped.map((s, i) => (
            <li
              key={s.date}
              className="flex items-center gap-3 rounded-2xl bg-white/[0.06] ring-1 ring-white/10 p-2.5"
            >
              <CalendarPage iso={s.date} delay={0.4 + i * 0.35} />
              <div className="min-w-0">
                <p className="font-display font-semibold flex items-center gap-2 flex-wrap">
                  <span>
                    {s.emoji} {s.title}
                  </span>
                  {i === 0 && thisWeek && (
                    <span className="text-[10px] uppercase tracking-wider font-bold bg-mustard text-navy-900 rounded-full px-2 py-0.5">
                      esta setmana
                    </span>
                  )}
                </p>
                <p className="text-cream/60 text-sm leading-snug mt-0.5">{s.joke}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-5 flex items-center gap-4 rounded-2xl bg-white/[0.06] ring-1 ring-white/10 p-3">
          <div className="shrink-0 w-16 rounded-xl bg-mustard text-navy-900 text-center py-2 shadow-md shadow-black/20">
            <div className="font-display text-3xl font-bold leading-none">{left}</div>
            <div className="text-[10px] uppercase tracking-wider font-bold mt-1">
              {left === 1 ? "dia" : "dies"}
            </div>
          </div>
          <p className="text-sm leading-snug">
            Tornem el <span className="font-semibold">divendres {longDate(nextFriday)}</span>{" "}
            amb més gana que mai{" "}
            <span
              className="inline-block"
              style={{
                animation: reduceMotion() ? undefined : "fx-hop 1.6s ease-in-out infinite",
              }}
            >
              🫒
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}

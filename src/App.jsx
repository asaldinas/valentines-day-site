import { useEffect, useMemo, useState } from "react";
import topGif from "./assets/dog_gif.gif";

// ✅ Put an image in src/assets and update this filename:
import maybeImg from "./assets/emoji2.png"; // <-- change to your real file (png/jpg/gif)

export default function App() {
  const [showYesAnimation, setShowYesAnimation] = useState(false);
  const [showMaybePopup, setShowMaybePopup] = useState(false);

  return (
    <div className="min-h-screen">
      {/* subtle background decorations */}
      <div aria-hidden className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-24 -left-24 h-80 w-80 rounded-full bg-pink-200/40 blur-3xl" />
        <div className="absolute top-40 -right-24 h-96 w-96 rounded-full bg-fuchsia-200/40 blur-3xl" />
        <div className="absolute -bottom-24 left-1/3 h-96 w-96 rounded-full bg-rose-200/40 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-5xl px-6 py-10">
        <main className="mt-10 grid gap-8">
          {/* INTRO MESSAGE */}
          <div className="flex justify-center">
            <p className="inline-block rounded-full bg-white/70 px-6 py-2 text-lg font-semibold text-rose-900 ring-1 ring-pink-200/70 shadow-sm backdrop-blur animate-[fadeIn_600ms_ease-out_forwards]">
              💌 Please read carefully 💌
            </p>
          </div>

          <Hero
            onYes={() => setShowYesAnimation(true)}
            onMaybe={() => setShowMaybePopup(true)}
          />
        </main>
      </div>

      {showYesAnimation && (
        <YesOverlay onClose={() => setShowYesAnimation(false)} />
      )}

      {showMaybePopup && (
        <MaybeOverlay
          onClose={() => setShowMaybePopup(false)}
          imageSrc={maybeImg}
        />
      )}

      {/* Global keyframes so both overlays + intro can reuse them */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes popIn {
          from { opacity: 0; transform: scale(.96) translateY(8px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
        @keyframes floatDown {
          from { opacity: 0; transform: translateY(0) scale(.9); }
          10% { opacity: 1; }
          to { opacity: 0; transform: translateY(110vh) scale(1.15); }
        }
      `}</style>
    </div>
  );
}

function Hero({ onYes, onMaybe }) {
  return (
    <section className="rounded-3xl bg-white/70 p-8 ring-1 ring-pink-200/70 shadow-sm backdrop-blur">
      <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        {/* TEXT */}
        <div className="max-w-xl">
          <h1 className="mt-1 text-5xl font-bold tracking-tight text-rose-950 md:text-5xl">
            Roses are red,
            <br />
            Violets are blue,
            <br />
            I have a very important question for you
          </h1>

          <p className="mt-6 text-base leading-relaxed text-rose-800/90 md:text-2xl">
            Be my Valentine??
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              onClick={onYes}
              className="rounded-2xl bg-rose-600 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-rose-700 focus:outline-none focus:ring-4 focus:ring-rose-300/60"
            >
              Yes
            </button>

            <button
              onClick={onMaybe}
              className="rounded-2xl bg-white/80 px-5 py-3 text-sm font-semibold text-rose-800 ring-1 ring-pink-200/80 shadow-sm hover:bg-white focus:outline-none focus:ring-4 focus:ring-pink-200/70"
            >
              Maybe??
            </button>
          </div>
        </div>

        {/* GIF */}
        <div className="flex justify-center md:justify-end">
          <img
            src={topGif}
            alt="Romantic gif"
            className="w-full max-w-[260px] rounded-3xl ring-1 ring-pink-200/70 shadow-sm"
          />
        </div>
      </div>
    </section>
  );
}

function YesOverlay({ onClose }) {
  const hearts = useMemo(
    () =>
      Array.from({ length: 18 }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 0.6,
        duration: 1.8 + Math.random() * 1.2,
        size: 16 + Math.random() * 22,
        rotation: -20 + Math.random() * 40,
      })),
    []
  );

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50">
      <div
        className="absolute inset-0 bg-rose-950/30 backdrop-blur-sm animate-[fadeIn_220ms_ease-out_forwards]"
        onClick={onClose}
      />

      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        {hearts.map((h) => (
          <span
            key={h.id}
            className="absolute top-0 text-rose-500/80 animate-[floatDown_var(--dur)_ease-in_forwards]"
            style={{
              left: `${h.left}%`,
              animationDelay: `${h.delay}s`,
              "--dur": `${h.duration}s`,
              fontSize: `${h.size}px`,
              transform: `rotate(${h.rotation}deg)`,
            }}
          >
            💗
          </span>
        ))}
      </div>

      <div className="relative grid h-full place-items-center p-6">
        <div className="w-full max-w-lg rounded-3xl bg-white/80 p-8 text-center ring-1 ring-pink-200/80 shadow-sm backdrop-blur animate-[popIn_260ms_cubic-bezier(.2,.8,.2,1)_forwards]">
          <div className="text-5xl">🎉</div>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-rose-950">
            YAY!!! 💞
          </h2>
          <p className="mt-2 text-lg text-rose-800/90">
            Best answer ever. You’re my Valentine! 🌹
          </p>

          <button
            onClick={onClose}
            className="mt-6 inline-flex items-center justify-center rounded-2xl bg-rose-600 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-rose-700 focus:outline-none focus:ring-4 focus:ring-rose-300/60"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

function MaybeOverlay({ onClose, imageSrc }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50">
      <div
        className="absolute inset-0 bg-rose-950/30 backdrop-blur-sm animate-[fadeIn_220ms_ease-out_forwards]"
        onClick={onClose}
      />

      <div className="relative grid h-full place-items-center p-6">
        <div className="w-full max-w-lg rounded-3xl bg-white/80 p-8 text-center ring-1 ring-pink-200/80 shadow-sm backdrop-blur animate-[popIn_260ms_cubic-bezier(.2,.8,.2,1)_forwards]">
          <h2 className="text-3xl font-extrabold tracking-tight text-rose-950">
            Hmm… “Maybe?” 
          </h2>

          <p className="mt-2 text-lg text-rose-800/90">
            That’s not a no… but it’s not a YES either 😤
          </p>

          <div className="mt-6 flex justify-center">
            <img
              src={imageSrc}
              alt="Maybe reaction"
              className="w-full max-w-sm rounded-3xl ring-1 ring-pink-200/70 shadow-sm"
            />
          </div>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              onClick={onClose}
              className="inline-flex items-center justify-center rounded-2xl bg-rose-600 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-rose-700 focus:outline-none focus:ring-4 focus:ring-rose-300/60"
            >
              whatever
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

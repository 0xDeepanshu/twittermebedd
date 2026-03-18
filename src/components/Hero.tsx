import type { Game } from "../types/game";
import { PlayIcon, StarIcon } from "./Icons";

interface HeroProps {
  featured: Game;
  onPlay: (name: string) => void;
}

export const Hero = ({ featured, onPlay }: HeroProps) => {
  return (
    <section
      className="glass-card group relative overflow-hidden animate-fade-in-up"
      style={{ borderRadius: "20px" }}
    >
      <div
        className="relative aspect-[21/9] sm:aspect-[3/1] md:aspect-[3.5/1]"
        style={{ background: featured.gradient }}
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 30% 50%, rgba(255,255,255,0.04) 0%, transparent 70%)",
          }}
        />

        <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-8 md:p-10">
          <div
            className="absolute inset-x-0 bottom-0 h-3/4"
            style={{
              background:
                "linear-gradient(to top, rgba(10,12,16,0.9) 0%, rgba(10,12,16,0.4) 50%, transparent 100%)",
            }}
          />
          <div className="relative flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex flex-col gap-1.5">
              <span
                className="text-[11px] font-medium uppercase tracking-[0.15em]"
                style={{ color: "var(--text-muted)" }}
              >
                Featured
              </span>
              <h1 className="text-2xl font-bold tracking-tight sm:text-3xl md:text-4xl">
                {featured.name}
              </h1>
              <div
                className="flex items-center gap-3 text-[13px]"
                style={{ color: "var(--text-secondary)" }}
              >
                <span className="flex items-center gap-1">
                  <StarIcon />
                  {featured.rating}
                </span>
                <span>·</span>
                <span>{featured.category}</span>
                <span>·</span>
                <span>{featured.players} playing</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onPlay(featured.name)}
              className="glass-button mt-2 flex items-center gap-2 px-6 py-3 text-sm font-semibold sm:mt-0"
              style={{ borderRadius: "var(--radius-pill)" }}
              aria-label={`Play ${featured.name}`}
            >
              <PlayIcon size={16} />
              Play Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

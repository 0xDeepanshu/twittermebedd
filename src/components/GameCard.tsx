import type { Game } from "../types/game";
import { PlayIcon, StarIcon } from "./Icons";

interface GameCardProps {
  game: Game;
  index: number;
  onPlay: (name: string) => void;
}

export const GameCard = ({ game, index, onPlay }: GameCardProps) => {
  return (
    <article
      className={`glass-card group overflow-hidden animate-fade-in-up delay-${Math.min(
        index + 1,
        8,
      )}`}
    >
      <div
        className="relative aspect-[16/10]"
        style={{ background: game.gradient }}
      >
        <div
          className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(ellipse at 50% 50%, rgba(255,255,255,0.05) 0%, transparent 70%)",
          }}
        />

        <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-200 group-hover:opacity-100">
          <div
            className="flex h-12 w-12 items-center justify-center rounded-full"
            style={{
              background: "rgba(255,255,255,0.1)",
              backdropFilter: "blur(8px)",
              border: "1px solid rgba(255,255,255,0.15)",
            }}
          >
            <PlayIcon size={20} />
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 p-4">
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-[14px] font-semibold leading-tight">
            {game.name}
          </h3>
          <div
            className="mt-1 flex items-center gap-2 text-[12px]"
            style={{ color: "var(--text-muted)" }}
          >
            <span>{game.category}</span>
            <span>·</span>
            <span className="flex items-center gap-0.5">
              <StarIcon />
              {game.rating}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onPlay(game.name)}
          className="glass-button flex-shrink-0 px-3.5 py-2 text-[12px] font-semibold"
          style={{ borderRadius: "var(--radius-pill)" }}
          aria-label={`Play ${game.name}`}
        >
          Play
        </button>
      </div>
    </article>
  );
};

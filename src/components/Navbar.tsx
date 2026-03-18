import { GamepadIcon, SearchIcon } from "./Icons";

export const Navbar = () => {
  return (
    <nav
      className="sticky top-0 z-50 border-b animate-fade-in"
      style={{
        background: "rgba(10, 12, 16, 0.75)",
        borderColor: "var(--border-glass)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
      }}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 md:px-8">
        <div className="flex items-center gap-2.5">
          <GamepadIcon />
          <span className="text-[15px] font-semibold tracking-tight">
            Rupture Labs Game Gallery
          </span>
        </div>

        <button
          type="button"
          className="glass-button flex items-center gap-2 px-3.5 py-2 text-[13px]"
          style={{ borderRadius: "var(--radius-pill)" }}
          aria-label="Search games"
        >
          <SearchIcon />
          <span
            className="hidden sm:inline"
            style={{ color: "var(--text-muted)" }}
          >
            Search...
          </span>
        </button>
      </div>
    </nav>
  );
};

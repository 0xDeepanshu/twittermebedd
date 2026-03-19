import { GamepadIcon, SearchIcon } from "./Icons";
import { WalletButton } from "./WalletButton";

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
            Rupture Labs Games
          </span>
        </div>

        <div className="flex items-center gap-3">
          <WalletButton />

        </div>
      </div>
    </nav>
  );
};

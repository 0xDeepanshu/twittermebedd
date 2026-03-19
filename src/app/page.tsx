"use client";

import { useCallback, useState } from "react";
import { CategoryPills } from "../components/CategoryPills";
import { GameCard } from "../components/GameCard";
import { Hero } from "../components/Hero";
import { Navbar } from "../components/Navbar";
import { categories, games } from "../data/games";

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("All");

  const onPlay = useCallback((gameName: string) => {
    window.alert(`Ready to play ${gameName}!`);
  }, []);

  const filteredGames =
    activeCategory === "All"
      ? games
      : games.filter((g) => g.category === activeCategory);

  const featured = games[0];

  return (
    <div className="relative z-10 flex min-h-dvh flex-col">
      <Navbar />

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-10 px-5 py-8 md:px-8 md:py-10">
        <Hero featured={featured} onPlay={onPlay} />

        <CategoryPills
          categories={categories}
          activeCategory={activeCategory}
          setActiveCategory={setActiveCategory}
        />

        <section>
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-lg font-semibold tracking-tight">
              {activeCategory === "All" ? "All Games" : activeCategory}
            </h2>
            <span
              className="text-[13px]"
              style={{ color: "var(--text-muted)" }}
            >
              {filteredGames.length}{" "}
              {filteredGames.length === 1 ? "game" : "games"}
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredGames.map((game, i) => (
              <GameCard key={game.id} game={game} index={i} onPlay={onPlay} />
            ))}
          </div>
        </section>
      </main>

      <footer
        className="border-t py-6 text-center text-[12px] animate-fade-in"
        style={{
          borderColor: "var(--border-glass)",
          color: "var(--text-muted)",
        }}
      >
        <span>© 2026 Game Gallery · All rights reserved</span>
      </footer>

      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
}

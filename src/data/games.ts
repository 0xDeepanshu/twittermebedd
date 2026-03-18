import type { Game } from "../types/game";

export const categories = [
  "All",
  "Action",
  "Adventure",
  "Puzzle",
  "Racing",
  "RPG",
];

export const games: Game[] = [
  {
    id: "skyline",
    name: "Skyline Runner",
    category: "Action",
    rating: "4.8",
    players: "12K",
    gradient: "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)",
  },
  {
    id: "moonshot",
    name: "Moonshot Drift",
    category: "Racing",
    rating: "4.6",
    players: "8.5K",
    gradient: "linear-gradient(135deg, #0d1117 0%, #161b22 50%, #21262d 100%)",
  },
  {
    id: "cryptic",
    name: "Cryptic Vault",
    category: "Puzzle",
    rating: "4.9",
    players: "15K",
    gradient: "linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 50%, #1f1f1f 100%)",
  },
  {
    id: "aether",
    name: "Aether Wings",
    category: "Adventure",
    rating: "4.7",
    players: "10K",
    gradient: "linear-gradient(135deg, #0c1821 0%, #162032 50%, #1b2838 100%)",
  },
  {
    id: "nexus",
    name: "Nexus Protocol",
    category: "RPG",
    rating: "4.5",
    players: "6.2K",
    gradient: "linear-gradient(135deg, #1c1c1c 0%, #2a2a2a 50%, #1e1e1e 100%)",
  },
  {
    id: "drift",
    name: "Shadow Circuit",
    category: "Racing",
    rating: "4.4",
    players: "5.8K",
    gradient: "linear-gradient(135deg, #141414 0%, #1f1f2e 50%, #0e0e1a 100%)",
  },
  {
    id: "zenith",
    name: "Zenith Quest",
    category: "Adventure",
    rating: "4.8",
    players: "11K",
    gradient: "linear-gradient(135deg, #111827 0%, #1f2937 50%, #111827 100%)",
  },
  {
    id: "prism",
    name: "Prism Breaker",
    category: "Puzzle",
    rating: "4.3",
    players: "4.1K",
    gradient: "linear-gradient(135deg, #18181b 0%, #27272a 50%, #18181b 100%)",
  },
];

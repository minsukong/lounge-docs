"use client";

import { journeyHome } from "../features/home/home-content";
import { HomeScreen } from "../features/home/home-screen";

export default function HomePage() {
  return <HomeScreen {...journeyHome} className="pt-[env(safe-area-inset-top)]" />;
}

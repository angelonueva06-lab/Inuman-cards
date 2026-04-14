/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import AtomLoader from "./components/AtomLoader";
import PasswordGate from "./components/PasswordGate";
import GameView from "./components/GameView";

type ViewState = "loading" | "password" | "game";

export default function App() {
  const [view, setView] = useState<ViewState>("loading");

  useEffect(() => {
    // Simulate loading time for the atom animation
    const timer = setTimeout(() => {
      setView("password");
    }, 3500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-black selection:bg-orange-500 selection:text-black">
      {view === "loading" && <AtomLoader />}
      {view === "password" && <PasswordGate onSuccess={() => setView("game")} />}
      {view === "game" && <GameView />}
    </div>
  );
}

"use client";

import { useMachine } from "@xstate/react";
import { AppMachine } from "@/machines/AppMachine";
import Scene from "@/components/game/Scene";
import { Screens } from "@/components/ui/Screens";
import { TopBar } from "@/components/ui/TopBar";
import { useEffect, useState, useRef } from "react";
import { useProgress } from "@react-three/drei";

export default function Home() {
  const [state, send] = useMachine(AppMachine);
  const { progress } = useProgress();
  const [isSoundOn, setIsSoundOn] = useState(true);

  // Sync loading state with R3F progress
  useEffect(() => {
    console.log("Current State:", state.value);
    console.log("Loading Progress:", progress);

    // Auto-advance for debugging/fallback if progress is stuck
    if (state.matches("LOADING")) {
      const timer = setTimeout(() => {
        console.log("Forcing load complete due to timeout");
        send({ type: 'complete' });
      }, 2000);
      return () => clearTimeout(timer);
    }

    if (state.matches("IDLE")) {
      send({ type: 'load' });
    }

    // If progress reaches 100 separately
    if (progress === 100 && state.matches("LOADING")) {
      send({ type: 'complete' });
    }

  }, [progress, state.value, send]); // Removed state object from dependency to avoid loop, just checked value

  const toggleSound = () => {
    setIsSoundOn(!isSoundOn);
  };


  const demonCountState = useRef(0);
  const healthState = useRef(1);
  const [stats, setStats] = useState({ health: 1, count: 0 });

  const handleUpdateStats = (health: number, count: number) => {
    // Optimize to avoid too many re-renders if needed, but for now direct update
    // setStats({ health, count });
    // Actually, let's just use the state direct
    demonCountState.current = count;
    healthState.current = health;
    setStats({ health, count });
  };

  const handleGameOver = () => {
    send({ type: 'game-over' });
  };

  const handleWin = () => {
    send({ type: 'win' });
  };

  const demonTotal = 50;

  return (
    <main className="app">
      <Scene
        state={state.value as string}
        onGameOver={handleGameOver}
        onWin={handleWin}
        onUpdateStats={handleUpdateStats}
      />

      {/* Debug Overlay */}
      <div className="fixed top-0 left-0 text-white z-50 p-2 bg-black/50 pointer-events-none">
        DEBUG: {state.value.toString()} | Progress: {progress}
      </div>

      <TopBar
        state={state.value as string}
        send={send}
        demonCount={stats.count}
        demonTotal={42} // Hardcoded for now matching GameLogic
        health={stats.health}
        isSoundOn={isSoundOn}
        toggleSound={toggleSound}
      />

      <Screens
        state={state.value as string}
        send={send}
        loaded={progress / 100}
        demonTotal={42}
      />
    </main>
  );
}

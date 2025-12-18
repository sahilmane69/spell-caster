"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import { OrbitControls, Preload } from "@react-three/drei";
import { ASSETS_TO_LOAD } from "@/utils/constants";
import { Room } from "./Room";
import { Crystal } from "./Crystal";
import { GameLogic } from "./GameLogic";
import { CameraRig } from "./CameraRig";

interface SceneProps {
     state: string;
     onGameOver: () => void;
     onWin: () => void;
     onUpdateStats: (health: number, demonCount: number) => void;
}

export default function Scene({ state, onGameOver, onWin, onUpdateStats }: SceneProps) {
     return (
          <div className="canvas">
               <Canvas
                    camera={{
                         fov: 45,
                         near: 0.1,
                         far: 100,
                         position: [0, 2, 6],
                    }}
                    gl={{
                         antialias: true,
                         toneMapping: 3, // ReinhardToneMapping
                         outputColorSpace: "srgb", // LinearSRGBColorSpace
                    }}
               >
                    <Suspense fallback={null}>
                         <OrbitControls makeDefault />

                         {/* Lighting Setup */}
                         <ambientLight intensity={0.5} />
                         <directionalLight
                              position={[5, 10, 5]}
                              intensity={2}
                              castShadow
                              shadow-mapSize-width={1024}
                              shadow-mapSize-height={1024}
                         />
                         <pointLight position={[0, 5, 0]} intensity={1.5} color="#a020f0" />

                         <GameContent
                              state={state}
                              onGameOver={onGameOver}
                              onWin={onWin}
                              onUpdateStats={onUpdateStats}
                         />
                         <Preload all />
                    </Suspense>
               </Canvas>
          </div>
     );
}

interface GameContentProps extends SceneProps { }

function GameContent({ state, onGameOver, onWin, onUpdateStats }: GameContentProps) {
     return (
          <group>
               <CameraRig state={state} />
               <Room />
               <Crystal />
               <GameLogic
                    state={state}
                    onGameOver={onGameOver}
                    onWin={onWin}
                    onUpdateStats={onUpdateStats}
               />
          </group>
     )
}

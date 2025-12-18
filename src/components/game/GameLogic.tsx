
import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import { Sim } from "@/game/Sim";
import { Enemy } from "@/game/Enemy";
import { ArcaneSpellEmitter, FireSpellEmitter } from "@/game/Spells";
import { Input } from "@/game/Input";
import { useGLTF } from "@react-three/drei";
import { ASSETS_TO_LOAD, ENEMY_SETTINGS } from "@/utils/constants";
import { vector } from "@/utils/math";

interface GameLogicProps {
     state: string;
     onGameOver: () => void;
     onWin: () => void;
     onUpdateStats: (health: number, demonCount: number) => void;
}

export function GameLogic({ state, onGameOver, onWin, onUpdateStats }: GameLogicProps) {
     const { scene, gl } = useThree();
     const simRef = useRef<Sim | null>(null);
     const enemiesRef = useRef<Enemy[]>([]);
     const emittersRef = useRef<any[]>([]);
     const inputRef = useRef<Input | null>(null);

     // Game State Refs
     const gameState = useRef({
          health: 1,
          demonCount: 0,
          demonTotal: 42,
          isActive: false
     });

     // Load Demon Model
     const demonAsset = ASSETS_TO_LOAD.models.find(m => m.id === 'demon');
     const { scene: demonScene } = useGLTF(demonAsset?.file || '');

     // Manage Active State
     useEffect(() => {
          gameState.current.isActive = state === 'GAME_RUNNING';

          if (state === 'SETUP_GAME') {
               // Reset
               gameState.current.health = 1;
               gameState.current.demonCount = 0;
               enemiesRef.current.forEach(e => e.destroy());
               enemiesRef.current = [];
               onUpdateStats(1, 0);
          }
     }, [state, onUpdateStats]);

     useEffect(() => {
          const sim = new Sim(scene);
          simRef.current = sim;

          inputRef.current = new Input(gl.domElement, (spell) => {
               // Allow visuals in both GAME_RUNNING and INSTRUCTIONS_CAST
               if (!gameState.current.isActive && state !== 'INSTRUCTIONS_CAST') return;

               console.log("Casting Spell:", spell);
               if (spell === 'arcane') {
                    const arcane = new ArcaneSpellEmitter(sim, {
                         startingPosition: { x: 0, y: 1, z: 2 },
                         life: 2
                    });
                    emittersRef.current.push(arcane);
               } else if (spell === 'fire') {
                    const fire = new FireSpellEmitter(sim, {
                         startingPosition: { x: 0, y: 1, z: 2 }
                    });
                    emittersRef.current.push(fire);
               }
          });

          const handleKey = (e: KeyboardEvent) => {
               if (!gameState.current.isActive && state !== 'INSTRUCTIONS_CAST') return;
               if (e.key === 'a') inputRef.current?.callback('arcane');
               if (e.key === 'f') inputRef.current?.callback('fire');
          };
          window.addEventListener('keydown', handleKey);

          return () => {
               inputRef.current?.removeListeners();
               window.removeEventListener('keydown', handleKey);
          }
     }, [scene, gl]);

     useFrame((_, delta) => {
          // Always tick sim/particles for visuals
          const time = _.clock.elapsedTime;
          if (simRef.current) simRef.current.tick(delta, time);

          emittersRef.current = emittersRef.current.filter(e => {
               e.tick(delta, time);
               return e.active;
          });

          // Only update game logic if active
          if (!gameState.current.isActive) return;

          // Update enemies
          enemiesRef.current = enemiesRef.current.filter(e => {
               e.tick(delta);
               return e.active;
          });

          // Collision: Spells -> Enemies
          emittersRef.current.forEach(spell => {
               if (spell.active) {
                    enemiesRef.current.forEach(enemy => {
                         if (enemy.active) {
                              const dist = vector.length({
                                   x: spell.position.x - enemy.position.x,
                                   y: spell.position.y - enemy.position.y,
                                   z: spell.position.z - enemy.position.z
                              });
                              if (dist < 2.0) {
                                   enemy.hit();
                                   gameState.current.demonCount++;
                                   onUpdateStats(gameState.current.health, gameState.current.demonCount);

                                   if (gameState.current.demonCount >= gameState.current.demonTotal) {
                                        onWin();
                                   }
                              }
                         }
                    });
               }
          });

          // Check if enemies hit crystal (handled in tick, check property ?? or distance here)
          // Ideally Enemy.ballCollision logic. For now, check distance here or use callback from Enemy
          enemiesRef.current.forEach(enemy => {
               const distToCrystal = vector.length({
                    x: enemy.position.x - 0,
                    y: enemy.position.y - 0.5,
                    z: enemy.position.z - 0
               });
               if (distToCrystal < 1.0 && !enemy.destroyed) {
                    enemy.attack(); // Destroys self
                    gameState.current.health -= 0.1; // 10 hits to die
                    onUpdateStats(gameState.current.health, gameState.current.demonCount);

                    if (gameState.current.health <= 0) {
                         onGameOver();
                    }
               }
          });


          // Spawning
          const maxEnemies = 5 + Math.floor(gameState.current.demonCount / 5);
          if (Math.random() < 0.01 && enemiesRef.current.length < maxEnemies) {
               if (simRef.current && demonScene) {
                    const angle = Math.random() * Math.PI * 2;
                    const radius = 8;
                    const x = Math.sin(angle) * radius;
                    const z = Math.cos(angle) * radius;

                    const enemy = new Enemy(simRef.current, {
                         position: { x, y: 0, z }
                    }, demonScene);

                    enemiesRef.current.push(enemy);
                    scene.add(enemy.model);
               }
          }
     });

     return null;
}

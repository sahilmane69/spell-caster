
import { useEffect, useRef } from "react";
import { gsap } from "gsap";

interface ScreensProps {
     state: string;
     send: (event: any) => void;
     loaded: number; // 0 to 1
     demonTotal: number;
}

export function Screens({ state, send, loaded, demonTotal }: ScreensProps) {

     // Animation refs can be used here using useGSAP if needed

     return (
          <div className="screens" style={{ display: 'grid' }}>
               {/* The .screens in CSS sets display: none for children by default. 
                We will conditionally render or use classes to show them.
                However, React usually removes elements from DOM when not rendered.
                The original code relied on them being present and toggled with display.
                We can just render the active one for simplicity.
            */}

               {state === "LOADING" && (
                    <div className="loading-screen screen-visible">
                         <div className="content">
                              <span>Loading...</span>
                              <div className="loading-bar" style={{ '--loaded': loaded } as any}></div>
                         </div>
                    </div>
               )}

               {state === "LOAD_ERROR" && (
                    <div className="load-error screen-visible">
                         <div className="content">
                              <span>Load Error</span>
                         </div>
                    </div>
               )}

               {state === "TITLE_SCREEN" && (
                    <div className="title-screen screen-visible">
                         <div className="content">
                              <h1>Spell<br />Caster</h1>
                              <button onClick={() => send({ type: 'next' })}>Start</button>
                              <ul className="button-row">
                                   <li><button className="simple" onClick={() => send({ type: 'skip' })}>Skip instructions</button></li>
                                   <li><button className="simple" onClick={() => send({ type: 'endless' })}>Endless mode</button></li>
                                   <li><button className="simple" onClick={() => send({ type: 'credits' })}>Credits</button></li>
                              </ul>
                         </div>
                    </div>
               )}

               {state === "CREDITS" && (
                    <div className="credits-screen screen-visible">
                         <div className="content">
                              <h3>Credits</h3>
                              <ul>
                                   <li>Created by: Sahil Mane</li>
                              </ul>
                              <button onClick={() => send({ type: 'close' })}>Back</button>
                         </div>
                    </div>
               )}

               {state === "INSTRUCTIONS_CRYSTAL" && (
                    <div className="instructions-crystal-screen screen-visible">
                         <div className="content">
                              <h3>Protect the crystal</h3>
                              <p>Welcome, Guardian. Your mission is clear: safeguard this crystal. Demons seek to destroy it, for if they succeed, the consequences will be catastrophic.</p>
                              <button onClick={() => send({ type: 'next' })}>Next</button>
                         </div>
                    </div>
               )}

               {state === "INSTRUCTIONS_DEMON" && (
                    <div className="instructions-demon-screen screen-visible">
                         <div className="content">
                              <h3>Face the onslaught</h3>
                              <p>A horde of <span>{demonTotal}</span> demons approaches, relentless in their quest to seize the crystals power. Stand resolute, for you alone are its defender. Ready your spells and prepare to face the coming onslaught.</p>
                              <button onClick={() => send({ type: 'next' })}>Next</button>
                         </div>
                    </div>
               )}

               {state === "INSTRUCTIONS_CAST" && (
                    <div className="instructions-cast-screen screen-visible" style={{ pointerEvents: 'none' }}>
                         <div className="content" style={{ pointerEvents: 'auto' }}>
                              <h3>Cast Spells</h3>
                              <p>Draw shapes on the screen to cast spells. <br /><strong>Draw a 'V' shape</strong> to cast an Arcane Bolt.</p>
                              {/* Allow skipping if they can't do it */}
                              <button onClick={() => send({ type: 'next' })}>Next</button>
                         </div>
                    </div>
               )}

               {state === "INSTRUCTIONS_SPELLS" && (
                    <div className="instructions-spells-screen screen-visible">
                         <div className="content">
                              <h3>Mastery</h3>
                              <p>Learn new shapes to unleash powerful elements. Fire, Ice, and Lightning await those who master the arcane arts.</p>
                              <button onClick={() => send({ type: 'next' })}>Start Game</button>
                         </div>
                    </div>
               )}

               {state === "GAME_OVER" && (
                    <div className="game-over-screen screen-visible">
                         <div className="content">
                              <h2>Game Over</h2>
                              <button onClick={() => send({ type: 'restart' })}>Try again</button>
                              <ul className="button-row">
                                   <li><button className="simple" onClick={() => send({ type: 'instructions' })}>Instructions</button></li>
                                   <li><button className="simple" onClick={() => send({ type: 'endless' })}>Endless mode</button></li>
                                   <li><button className="simple" onClick={() => send({ type: 'credits' })}>Credits</button></li>
                              </ul>
                         </div>
                    </div>
               )}

               {state === "WINNER" && (
                    <div className="winner-screen screen-visible">
                         <div className="content">
                              <h2>You did it!</h2>
                              <button onClick={() => send({ type: 'restart' })}>Play again</button>
                              <ul className="button-row">
                                   <li><button className="simple" onClick={() => send({ type: 'instructions' })}>Instructions</button></li>
                                   <li><button className="simple" onClick={() => send({ type: 'endless' })}>Endless mode</button></li>
                                   <li><button className="simple" onClick={() => send({ type: 'credits' })}>Credits</button></li>
                              </ul>
                         </div>
                    </div>
               )}

               {(state === 'PAUSED' || state === 'ENDLESS_PAUSE') && (
                    <div className="paused-screen screen-visible">
                         <div className="content">
                              <button onClick={() => send({ type: 'resume' })}>Resume</button>
                              <button className="simple" onClick={() => send({ type: 'end' })}>Back to menu</button>
                         </div>
                    </div>
               )}

          </div>
     )
}

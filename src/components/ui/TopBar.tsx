
import { Icons } from "./Icons";

interface TopBarProps {
     state: string; // The current XState state
     send: (event: any) => void;
     demonCount: number;
     demonTotal: number;
     health: number; // 0 to 1
     isSoundOn: boolean;
     toggleSound: () => void;
}

export function TopBar({ state, send, demonCount, demonTotal, health, isSoundOn, toggleSound }: TopBarProps) {

     const showHealth = ["GAME_RUNNING", "PAUSED", "SPELL_OVERLAY", "SPECIAL_SPELL"].includes(state);
     //   const showDemons = ["GAME_RUNNING", "SPELL_OVERLAY"].includes(state);
     const showPause = ["GAME_RUNNING", "PAUSED", "ENDLESS_MODE", "ENDLESS_PAUSE"].includes(state);
     const showClose = ["ENDLESS_MODE", "ENDLESS_PAUSE", "CREDITS"].includes(state);
     const showEndless = state === "ENDLESS_MODE";

     return (
          <div className="top-bar">
               <div className="left">
                    {showHealth && (
                         <div className="health flex" id="health-bar">
                              <Icons.Health />
                              <div className="info health-bar">
                                   {/* The width is controlled by CSS var --health */}
                                   <div style={{ width: '100%', height: '100%', backgroundColor: 'var(--color-crystal)', transformOrigin: 'left', transform: `scaleX(${health})` }}></div>
                                   <span className="sr-only">Health: {Math.round(health * 100)}%</span>
                              </div>
                         </div>
                    )}

                    {showHealth && (
                         <div className="demons flex" id="demon-state">
                              <Icons.Demon />
                              <span className="info">
                                   <span className="sr-only">Demons killed:</span>
                                   <span className="count">{demonCount}</span> / <span className="count">{demonTotal}</span>
                              </span>
                         </div>
                    )}

                    {showEndless && (
                         <div className="endless flex">
                              <span className="info">Endless Mode</span>
                         </div>
                    )}

                    {(state === "PAUSED" || state === "ENDLESS_PAUSE") && (
                         <div className="paused flex">
                              <Icons.Pause />
                              <span className="info">Paused, drag to move around the scene</span>
                         </div>
                    )}

               </div>
               <div className="right">
                    {showClose && (
                         <button onClick={() => send({ type: 'end' })} className="flex">
                              <span className="sr-only">Back to menu</span>
                              <Icons.Close />
                         </button>
                    )}

                    {showPause && (
                         <button onClick={() => send({ type: state.includes('PAUSED') ? 'resume' : 'pause' })} className="flex">
                              <span className="sr-only">{state.includes('PAUSED') ? 'Resume' : 'Pause'} game</span>
                              <Icons.Pause />
                         </button>
                    )}

                    <button onClick={toggleSound} className="show-unless flex">
                         <span className="sr-only">Turn sounds {isSoundOn ? 'off' : 'on'}</span>
                         <Icons.Sound off={!isSoundOn} />
                    </button>
               </div>
          </div>
     );
}

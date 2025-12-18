import { setup, createMachine, assign } from 'xstate';

export const AppMachine = setup({
     types: {
          events: {} as
               | { type: 'load' }
               | { type: 'error' }
               | { type: 'complete' }
               | { type: 'reload' }
               | { type: 'begin' }
               | { type: 'next' }
               | { type: 'skip' }
               | { type: 'credits' }
               | { type: 'endless' }
               | { type: 'debug' }
               | { type: 'run' }
               | { type: 'close' }
               | { type: 'end' }
               | { type: 'pause' }
               | { type: 'game-over' }
               | { type: 'spells' }
               | { type: 'win' }
               | { type: 'special' }
               | { type: 'resume' }
               | { type: 'restart' }
               | { type: 'instructions' }
     }
}).createMachine({
     id: "App",
     initial: "IDLE",
     states: {
          IDLE: {
               on: {
                    load: "LOADING"
               },
          },
          LOADING: {
               on: {
                    error: "LOAD_ERROR",
                    complete: "INIT"
               },
          },
          LOAD_ERROR: {
               on: {
                    reload: "LOADING"
               },
          },
          INIT: {
               on: {
                    begin: "TITLE_SCREEN"
               },
               always: "TITLE_SCREEN" // Auto-transition
          },
          TITLE_SCREEN: {
               on: {
                    next: "INSTRUCTIONS_CRYSTAL",
                    skip: "SETUP_GAME",
                    credits: "CREDITS",
                    endless: "SETUP_ENDLESS",
                    debug: "SCENE_DEBUG"
               },
          },
          INSTRUCTIONS_CRYSTAL: {
               on: {
                    next: "INSTRUCTIONS_DEMON"
               },
          },
          INSTRUCTIONS_DEMON: {
               on: {
                    next: "INSTRUCTIONS_CAST"
               },
          },
          INSTRUCTIONS_CAST: {
               on: {
                    next: "INSTRUCTIONS_SPELLS"
               },
          },
          INSTRUCTIONS_SPELLS: {
               on: {
                    next: "SETUP_GAME"
               },
          },
          SETUP_GAME: {
               on: {
                    run: "GAME_RUNNING"
               },
          },
          GAME_RUNNING: {
               on: {
                    pause: "PAUSED",
                    "game-over": "GAME_OVER_ANIMATION",
                    spells: "SPELL_OVERLAY",
                    win: "WIN_ANIMATION",
                    special: "SPECIAL_SPELL"
               },
          },
          PAUSED: {
               on: {
                    resume: "GAME_RUNNING",
                    end: "CLEAR_GAME"
               }
          },
          GAME_OVER_ANIMATION: {
               on: {
                    end: "GAME_OVER"
               }
          },
          GAME_OVER: {
               on: {
                    restart: "SETUP_GAME",
                    instructions: "RESETTING_FOR_INSTRUCTIONS",
                    credits: "RESETTING_FOR_CREDITS",
                    endless: "SETUP_ENDLESS"
               }
          },
          WIN_ANIMATION: {
               on: {
                    end: "WINNER"
               }
          },
          WINNER: {
               on: {
                    restart: "SETUP_GAME",
                    instructions: "INSTRUCTIONS_CRYSTAL",
                    credits: "CREDITS",
                    endless: "SETUP_ENDLESS"
               }
          },
          CREDITS: {
               on: {
                    close: "TITLE_SCREEN",
                    end: "TITLE_SCREEN"
               },
          },
          SETUP_ENDLESS: {
               on: {
                    run: "ENDLESS_MODE"
               }
          },
          ENDLESS_MODE: {
               on: {
                    end: "CLEAR_ENDLESS",
                    pause: "ENDLESS_PAUSE",
                    spells: "ENDLESS_SPELL_OVERLAY",
                    special: "ENDLESS_SPECIAL_SPELL"
               }
          },
          ENDLESS_PAUSE: {
               on: {
                    end: "CLEAR_ENDLESS",
                    resume: "ENDLESS_MODE"
               }
          },
          ENDLESS_SPELL_OVERLAY: {
               on: {
                    close: "ENDLESS_MODE"
               }
          },
          ENDLESS_SPECIAL_SPELL: {
               on: {
                    complete: "ENDLESS_MODE"
               }
          },
          CLEAR_ENDLESS: {
               on: {
                    end: "TITLE_SCREEN"
               }
          },
          SCENE_DEBUG: {
               on: {
                    close: "TITLE_SCREEN"
               }
          },
          SPECIAL_SPELL: {
               on: {
                    complete: "GAME_RUNNING",
                    win: "WIN_ANIMATION"
               }
          },
          SPELL_OVERLAY: {
               on: {
                    close: "GAME_RUNNING"
               }
          },
          CLEAR_GAME: {
               on: {
                    end: "TITLE_SCREEN"
               }
          },
          RESETTING_FOR_INSTRUCTIONS: {
               on: {
                    run: "INSTRUCTIONS_CRYSTAL"
               }
          },
          RESETTING_FOR_CREDITS: {
               on: {
                    run: "CREDITS"
               }
          }
     },
});

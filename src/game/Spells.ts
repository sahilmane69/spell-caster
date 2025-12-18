
import { Emitter } from "./Emitters";
import { PARTICLE_STYLES, DEFAULT_PARTICLE_SETTINGS } from "@/utils/constants";
import { Sim } from "./Sim";
import { vector } from "@/utils/math";

export class ArcaneSpellEmitter extends Emitter {
     constructor(sim: Sim, settings: any) {
          super(sim, {
               ...settings,
               group: 'arcane',
               emitRate: 0.01,
               particleOrder: ['point', 'smoke']
          }, {
               point: {
                    ...DEFAULT_PARTICLE_SETTINGS,
                    style: PARTICLE_STYLES.point,
                    color: { r: 0.5, g: 0, b: 1 },
                    size: 20
               },
               smoke: {
                    ...DEFAULT_PARTICLE_SETTINGS,
                    style: PARTICLE_STYLES.smoke,
                    color: { r: 0.3, g: 0, b: 0.8 },
                    size: 50,
                    life: 0.5
               }
          });
     }
}

export class FireSpellEmitter extends Emitter {
     constructor(sim: Sim, settings: any) {
          super(sim, {
               ...settings,
               group: 'fire',
               emitRate: 0.005
          }, {
               point: {
                    ...DEFAULT_PARTICLE_SETTINGS,
                    style: PARTICLE_STYLES.flame,
                    color: { r: 1, g: 0.2, b: 0 },
                    size: 40
               }
          });
     }
}

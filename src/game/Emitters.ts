
import { Sim } from "./Sim";
import { gsap } from "gsap";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { DEFAULT_EMITTER_SETTINGS, DEFAULT_PARTICLE_SETTINGS, PARTICLE_STYLES } from "@/utils/constants";
import { vector, math, randomFromArray, simplelerp, Vector3Like } from "@/utils/math";
import * as THREE from "three";

gsap.registerPlugin(MotionPathPlugin);

export class Emitter {
     sim: Sim;
     settings: any;
     particles: any;
     position: Vector3Like;
     direction: Vector3Like;
     remainingTime: number = 0;
     count: number = 0;
     active: boolean = true;
     destroyed: boolean = false;
     model: any = null;
     animations: any[] = [];
     previousPosition: Vector3Like | null = null;
     light: any;
     mixer: THREE.AnimationMixer | null = null;
     delay: number = 0;
     modelScale: number = 1;

     constructor(sim: Sim, emitterSettings: any, particleTypes: any, light?: any) {
          this.sim = sim;
          this.light = light;
          this.settings = { ...DEFAULT_EMITTER_SETTINGS, ...emitterSettings };
          this.particles = { ...particleTypes };
          this.position = { ...this.settings.startingPosition };
          this.direction = { ...this.settings.startingDirection };
          this.delay = this.settings.animationDelay;
          this.active = true;

          if (this.settings.model) {
               // Setup model
          }
     }

     emit(particle: any, group?: string, casted: boolean = false) {
          const targetGroup = group || this.settings.group || "magic";

          const positionAlongLine = this.previousPosition
               ? vector.lerpVectors(this.previousPosition, this.position, Math.random())
               : this.position;

          const position = {
               x: positionAlongLine.x + (Math.random() * 2 - 1) * (particle.positionSpread?.x || 0),
               y: positionAlongLine.y + (Math.random() * 2 - 1) * (particle.positionSpread?.y || 0),
               z: positionAlongLine.z + (Math.random() * 2 - 1) * (particle.positionSpread?.z || 0),
          };

          // Direction logic port...
          let direction = { ...this.direction };

          this.sim.createParticle(targetGroup, {
               ...DEFAULT_PARTICLE_SETTINGS,
               ...particle,
               position,
               direction,
          });
     }

     tick(delta: number, elapsedTime: number) {
          if (this.active && this.settings.emitRate > 0) {
               this.remainingTime += delta;

               if (this.mixer) this.mixer.update(delta);

               const emitCount = Math.floor(this.remainingTime / this.settings.emitRate);
               this.remainingTime -= emitCount * this.settings.emitRate;

               for (let i = 0; i < emitCount; i++) {
                    const pName = this.settings.particleOrder[this.count % this.settings.particleOrder.length] || 'point';
                    const p = this.particles[pName];
                    if (p) this.emit(p);
                    this.count++;
               }
          }
          this.previousPosition = { ...this.position };
     }

     destroy() {
          this.destroyed = true;
          this.active = false;
          this.animations.forEach(a => a.kill());
     }
}

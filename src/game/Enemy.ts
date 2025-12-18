
import * as THREE from 'three';
import { Sim } from './Sim';
import { Emitter } from './Emitters';
import { DEFAULT_ENEMY_SETTINGS } from '@/utils/constants';
import { vector } from '@/utils/math';

export class Enemy {
     sim: Sim;
     settings: any;
     model: THREE.Group | THREE.Mesh;
     active: boolean = true;
     position: { x: number, y: number, z: number };
     speed: number = 2.0;
     target: { x: number, y: number, z: number };
     destroyed: boolean = false;
     hitEmitter: Emitter | null = null;

     constructor(sim: Sim, settings: any, modelTemplate?: THREE.Group) {
          this.sim = sim;
          this.settings = { ...DEFAULT_ENEMY_SETTINGS, ...settings };
          this.position = { ...this.settings.position };
          this.target = { x: 0, y: 0.5, z: 0 }; // Target the crystal

          if (modelTemplate) {
               this.model = modelTemplate.clone();
               // Ensure animations are handled if we had a mixer
          } else {
               // Placeholder
               this.model = new THREE.Mesh(
                    new THREE.ConeGeometry(0.5, 1, 8),
                    new THREE.MeshStandardMaterial({ color: 0xff0000 })
               );
          }

          this.model.position.set(this.position.x, this.position.y, this.position.z);
     }

     tick(delta: number) {
          if (!this.active || this.destroyed) return;

          // Move towards target
          const direction = vector.normalize({
               x: this.target.x - this.position.x,
               y: this.target.y - this.position.y,
               z: this.target.z - this.position.z
          });

          this.position.x += direction.x * this.speed * delta;
          this.position.z += direction.z * this.speed * delta;

          if (this.model) {
               this.model.position.set(this.position.x, this.position.y, this.position.z);
               this.model.lookAt(this.target.x, this.target.y, this.target.z);
          }

          // Check collision with crystal
          const distToCrystal = vector.length({
               x: this.position.x - this.target.x,
               y: this.position.y - this.target.y,
               z: this.position.z - this.target.z
          });

          if (distToCrystal < 1.0) {
               this.attack();
          }
     }

     attack() {
          console.log("Enemy hit crystal!");
          this.destroy();
          // TODO: Reduce health
     }

     hit() {
          if (this.destroyed) return;
          this.destroyed = true;
          this.active = false;

          // Death effect could be spawned here
          if (this.model && this.model.parent) {
               this.model.parent.remove(this.model);
          }
     }

     destroy() {
          this.destroyed = true;
          this.active = false;
          if (this.model && this.model.parent) {
               this.model.parent.remove(this.model);
          }
     }
}

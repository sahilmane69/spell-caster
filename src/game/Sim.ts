
import * as THREE from 'three';
import { DEFAULT_PARTICLE_MATERIAL_SETTINGS } from '@/utils/constants';

// Recreated Sim class based on usage
export class Sim {
     scene: THREE.Scene;
     size: THREE.Vector3;
     startCoords: THREE.Vector3;
     particles: Map<string, any[]>;
     geometries: Map<string, THREE.BufferGeometry>;
     materials: Map<string, THREE.ShaderMaterial>;
     points: Map<string, THREE.Points>;

     constructor(scene: THREE.Scene) {
          this.scene = scene;
          this.size = new THREE.Vector3(1, 1, 1);
          this.startCoords = new THREE.Vector3(0, 0, 0);
          this.particles = new Map();
          this.geometries = new Map();
          this.materials = new Map();
          this.points = new Map();
     }

     createParticle(groupName: string, options: any) {
          if (!this.particles.has(groupName)) {
               this.initGroup(groupName);
          }

          const group = this.particles.get(groupName)!;
          const index = group.length;

          // In a real implementation we would recycle particles, 
          // but for now just push to array and update geometry occasionally
          group.push(options);

          // Update geometry attributes
          this.updateAttribute(groupName, index, options);

          return index;
     }

     initGroup(groupName: string) {
          const geometry = new THREE.BufferGeometry();
          // Reserve space for particles
          const maxParticles = 10000;

          geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(maxParticles * 3), 3));
          geometry.setAttribute('color', new THREE.BufferAttribute(new Float32Array(maxParticles * 3), 3));
          geometry.setAttribute('size', new THREE.BufferAttribute(new Float32Array(maxParticles), 1));
          geometry.setAttribute('life', new THREE.BufferAttribute(new Float32Array(maxParticles), 1));

          // Define shader material
          const material = new THREE.ShaderMaterial({
               ...DEFAULT_PARTICLE_MATERIAL_SETTINGS,
               uniforms: {
                    uSize: { value: 100 },
                    uTime: { value: 0 },
                    uGrow: { value: false }
               },
               transparent: true,
               depthWrite: false,
               blending: THREE.AdditiveBlending
          });

          const points = new THREE.Points(geometry, material);
          points.frustumCulled = false;

          this.scene.add(points);

          this.particles.set(groupName, []);
          this.geometries.set(groupName, geometry);
          this.materials.set(groupName, material);
          this.points.set(groupName, points);
     }

     setParticleProperty(groupName: string, index: number, property: string, value: any) {
          const geometry = this.geometries.get(groupName);
          if (!geometry) return;

          if (property === 'position') {
               const attr = geometry.attributes.position as THREE.BufferAttribute;
               attr.setXYZ(index, value.x, value.y, value.z);
               attr.needsUpdate = true;
          } else if (property === 'color') {
               const attr = geometry.attributes.color as THREE.BufferAttribute;
               attr.setXYZ(index, value.r, value.g, value.b);
               attr.needsUpdate = true;
          } else if (property === 'size') {
               const attr = geometry.attributes.size as THREE.BufferAttribute;
               attr.setX(index, value);
               attr.needsUpdate = true;
          } else if (property === 'life') {
               const attr = geometry.attributes.life as THREE.BufferAttribute;
               attr.setX(index, value);
               attr.needsUpdate = true;
          }
     }

     updateAttribute(groupName: string, index: number, options: any) {
          if (options.position) this.setParticleProperty(groupName, index, 'position', options.position);
          if (options.color) this.setParticleProperty(groupName, index, 'color', options.color);
          if (options.size) this.setParticleProperty(groupName, index, 'size', options.size);
          if (options.life) this.setParticleProperty(groupName, index, 'life', options.life || 1);
     }

     tick(delta: number, elapsedTime: number) {
          // Update uniforms
          this.materials.forEach(material => {
               if (material.uniforms.uTime) material.uniforms.uTime.value = elapsedTime;
          });
     }
}

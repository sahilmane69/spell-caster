
export const PARTICLE_STYLES = {
     invisible: 0,
     smoke: 1,
     plus: 2,
     soft: 3,
     point: 4,
     circle: 5,
     flame: 6,
}

export const SPELLS = {
     arcane: "arcane",
     fire: "fire",
     vortex: "vortex",
}

export const DEFAULT_EMITTER_SETTINGS = {
     startingPosition: { x: 0.5, y: 0.5, z: 0.5 },
     startingDirection: { x: 0, y: 0, z: 0 },
     emitRate: 0.001,
     particleOrder: [],
     model: null,
     animationDelay: 0,
     lightColor: { r: 1, g: 1, b: 1 },
     group: "magic",
}

export const DEFAULT_ENEMY_SETTINGS = {
     position: { x: 0, y: 0, z: 0 },
     model: null,
     animationDelay: 0,
}

export const DEFAULT_PARTICLE_SETTINGS = {
     speed: 0.2,
     speedDecay: 0.6,
     speedSpread: 0,
     force: 0.2,
     forceDecay: 0.1,
     forceSpread: 0,
     life: 1,
     lifeDecay: 0.6,
     directionSpread: { x: 0.001, y: 0.001, z: 0.001 },
     positionSpread: { x: 0.01, y: 0.01, z: 0.01 },
     color: { r: 1, g: 1, b: 1 },
     scale: 1,
     scaleSpread: 0,
     style: PARTICLE_STYLES.soft,
     acceleration: 0.1,
}

export const ENEMY_SETTINGS = {
     lastSent: 0,
     sendFrequency: 5,
     sendFrequencyReduceBy: 0.2,
     minSendFrequency: 2,
     totalSend: 42,
     sendCount: 0,
     killCount: 0,
}

export const ASSETS_TO_LOAD = {
     models: [
          { id: "room", file: "https://assets.codepen.io/557388/room.glb" },
          { id: "demon", file: "https://assets.codepen.io/557388/demon.glb" },
          { id: "crystal", file: "https://assets.codepen.io/557388/crystal.glb" },
     ],
     sounds: [
          { id: "music", file: "https://assets.codepen.io/557388/music.mp3" },
          { id: "kill-1", file: "https://assets.codepen.io/557388/kill-1.mp3" },
          { id: "kill-2", file: "https://assets.codepen.io/557388/kill-2.mp3" },
          { id: "kill-3", file: "https://assets.codepen.io/557388/kill-3.mp3" },
          { id: "enter-1", file: "https://assets.codepen.io/557388/enter-1.mp3" },
          { id: "enter-2", file: "https://assets.codepen.io/557388/enter-2.mp3" },
          { id: "error-1", file: "https://assets.codepen.io/557388/error-1.mp3" },
          { id: "cast-1", file: "https://assets.codepen.io/557388/cast-1.mp3" },
          { id: "cast-2", file: "https://assets.codepen.io/557388/cast-2.mp3" },
          { id: "ping-1", file: "https://assets.codepen.io/557388/ping-1.mp3" },
          { id: "ping-2", file: "https://assets.codepen.io/557388/ping-2.mp3" },
          { id: "laugh-1", file: "https://assets.codepen.io/557388/laugh-1.mp3" },
          { id: "laugh-2", file: "https://assets.codepen.io/557388/laugh-2.mp3" },
          { id: "laugh-3", file: "https://assets.codepen.io/557388/laugh-3.mp3" },
          { id: "spell-travel-1", file: "https://assets.codepen.io/557388/spell-travel-1.mp3" },
          { id: "spell-travel-2", file: "https://assets.codepen.io/557388/spell-travel-2.mp3" },
          { id: "spell-travel-3", file: "https://assets.codepen.io/557388/spell-travel-3.mp3" },
          { id: "spell-failed-1", file: "https://assets.codepen.io/557388/spell-failed-1.mp3" },
          { id: "spell-failed-2", file: "https://assets.codepen.io/557388/spell-failed-2.mp3" },
          { id: "trapdoor-close-1", file: "https://assets.codepen.io/557388/trapdoor-close-1.mp3" },
          { id: "trapdoor-close-2", file: "https://assets.codepen.io/557388/trapdoor-close-2.mp3" },
          { id: "torch-1", file: "https://assets.codepen.io/557388/torch-1.mp3" },
          { id: "torch-2", file: "https://assets.codepen.io/557388/torch-2.mp3" },
          { id: "torch-3", file: "https://assets.codepen.io/557388/torch-3.mp3" },
          { id: "crystal-explode", file: "https://assets.codepen.io/557388/crystal-explode.mp3" },
          { id: "crystal-reform", file: "https://assets.codepen.io/557388/crystal-reform.mp3" },
          { id: "glitch", file: "https://assets.codepen.io/557388/glitch.mp3" },
          { id: "portal", file: "https://assets.codepen.io/557388/portal.mp3" },
          { id: "crumble", file: "https://assets.codepen.io/557388/crumble.mp3" },
          { id: "reform", file: "https://assets.codepen.io/557388/reform.mp3" },
     ],
     textures: [
          { id: "magic-particles", file: "https://assets.codepen.io/557388/magic-particles.png" },
          { id: "smoke-particles", file: "https://assets.codepen.io/557388/smoke-particles.png" },
          { id: "spell-arcane", file: "https://assets.codepen.io/557388/spell-arcane.png" },
          { id: "crystal-matcap", file: "https://assets.codepen.io/557388/crystal-matcap.png" },
     ],
}

export const DEFAULT_PARTICLE_MATERIAL_SETTINGS = {
     vertexColors: true,
     vertexShader: `
uniform float uSize;
uniform float uTime;
uniform bool uGrow;

attribute float scale;
attribute float life;
attribute float type;
attribute vec3 random;

varying vec3 vColor;
varying float vLife;
varying float vType;
varying vec3 vRandom;

void main()
{
    vec4 modelPosition = modelMatrix * vec4(position, 1.0);
    vec4 viewPosition = viewMatrix * modelPosition;
    vec4 projectedPosition = projectionMatrix * viewPosition;
    gl_Position = projectedPosition;
    vColor = color;
    vLife = life;
    if(uGrow) {
      gl_PointSize = uSize * scale * (2.5 - life);
    }
    else {
      gl_PointSize = uSize * scale * life;
    }
    gl_PointSize *= (1.0 / - viewPosition.z);
}
	`,
     fragmentShader: `
    varying vec3 vColor;
    varying float vLife;
    void main() {
        if (vLife <= 0.0) discard;
        vec2 uv = gl_PointCoord;
        float dist = length(uv - 0.5);
        if (dist > 0.5) discard;
        gl_FragColor = vec4(vColor, vLife);
    }
  `
}

export const CAMERA_POSITIONS = {
     TITLE: {
          position: [0, 0, 3.5], // Closer, looking at crystal/center
          target: [0, 0.5, 0]
     },
     GAME: {
          position: [4, 5, 4],
          target: [0, 0, 0]
     },
     INSTRUCTIONS_CRYSTAL: {
          position: [0, 2, 2],
          target: [0, 0.5, 0]
     },
     INSTRUCTIONS_DEMON: {
          position: [-3, 2, 3],
          target: [0, 0, 0]
     },
     CREDITS: {
          position: [0, 6, 0.1], // Overhead view
          target: [0, 0, 0]
     }
}

export const TRANSITION_DURATION = 1.5;


import { useThree, useFrame } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import * as THREE from "three";
import { CAMERA_POSITIONS, TRANSITION_DURATION } from "@/utils/constants";
import { useMachine } from "@xstate/react";
import { AppMachine } from "@/machines/AppMachine";

// We need to pass the state down or use a context, but since we can't easily share the exact machine instance 
// without context, we'll accept the state value as a prop.
interface CameraRigProps {
     state: string;
}

export function CameraRig({ state }: CameraRigProps) {
     const { camera, controls } = useThree();
     const cameraRef = useRef(camera);
     // const controlsRef = useRef(controls); // OrbitControls logic if needed

     useEffect(() => {
          let targetConfig = CAMERA_POSITIONS.TITLE; // Default

          if (state === 'TITLE_SCREEN') {
               targetConfig = CAMERA_POSITIONS.TITLE;
          } else if (['GAME_RUNNING', 'SETUP_GAME', 'PAUSED', 'SPELL_OVERLAY'].includes(state)) {
               targetConfig = CAMERA_POSITIONS.GAME;
          } else if (state === 'INSTRUCTIONS_CRYSTAL') {
               targetConfig = CAMERA_POSITIONS.INSTRUCTIONS_CRYSTAL;
          } else if (state === 'INSTRUCTIONS_DEMON') {
               targetConfig = CAMERA_POSITIONS.INSTRUCTIONS_DEMON;
          } else if (state === 'CREDITS') {
               targetConfig = CAMERA_POSITIONS.CREDITS;
          }

          if (targetConfig) {
               // Animate Position
               gsap.to(camera.position, {
                    x: targetConfig.position[0],
                    y: targetConfig.position[1],
                    z: targetConfig.position[2],
                    duration: TRANSITION_DURATION,
                    ease: "power2.inOut",
                    onUpdate: () => {
                         // camera.lookAt(new THREE.Vector3(...targetConfig.target)); 
                         // OrbitControls usually handles lookAt, so we might need to animate the controls target instead
                    }
               });

               // If using OrbitControls, we should animate the target too
               // accessing controls via useThree().controls might be null initially
               // We'll handle lookAt manually if no controls, or animate controls.target
          }

     }, [state, camera]);

     useFrame((state) => {
          // any constant updates
          // Force lookAt if we aren't using OrbitControls or if we want to override
          // camera.lookAt(0, 0.5, 0); 
     });

     return null;
}

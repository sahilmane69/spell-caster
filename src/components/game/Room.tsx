import { useGLTF } from "@react-three/drei";
import { ASSETS_TO_LOAD } from "@/utils/constants";

export function Room() {

     const roomAsset = ASSETS_TO_LOAD.models.find(m => m.id === 'room');
     const { scene } = useGLTF(roomAsset?.file || '');

     scene.traverse((child: any) => {
          if (child.isMesh) {
               child.castShadow = true;
               child.receiveShadow = true;
          }
     });

     return (
          <group position={[0.08, -0.7, -1.6]} scale={0.35}>
               <primitive object={scene} />
          </group>
     );
}

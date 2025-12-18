import { useGLTF } from "@react-three/drei";
import { ASSETS_TO_LOAD } from "@/utils/constants";

export function Room() {
     // Find the URL for the room model
     const roomAsset = ASSETS_TO_LOAD.models.find(m => m.id === 'room');
     const { scene } = useGLTF(roomAsset?.file || '');

     return (
          <group position={[0.03, -0.26, -0.55]} scale={0.3}>
               <primitive object={scene} />
          </group>
     );
}

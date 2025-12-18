import { useGLTF } from "@react-three/drei";
import { ASSETS_TO_LOAD } from "@/utils/constants";

export function Room() {

     const roomAsset = ASSETS_TO_LOAD.models.find(m => m.id === 'room');
     const { scene } = useGLTF(roomAsset?.file || '');

     return (
          <group position={[0.06, -0.52, -1.1]} scale={0.3}>
               <primitive object={scene} />
          </group>
     );
}

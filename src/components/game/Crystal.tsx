import { useGLTF } from "@react-three/drei";
import { ASSETS_TO_LOAD } from "@/utils/constants";

export function Crystal() {
     const asset = ASSETS_TO_LOAD.models.find(m => m.id === 'crystal');
     const { scene } = useGLTF(asset?.file || '');

     return (
          <group position={[0, 0, 0]} scale={0.05}>
               <primitive object={scene} />
          </group>
     );
}

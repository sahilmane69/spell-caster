import { useGLTF } from "@react-three/drei";
import { ASSETS_TO_LOAD } from "@/utils/constants";

export function Crystal() {
     const asset = ASSETS_TO_LOAD.models.find(m => m.id === 'crystal');
     const { scene } = useGLTF(asset?.file || '');

     return (
          <group position={[0.02, 0.82, -0.5]} scale={0.2}>
               <primitive object={scene} />
          </group>
     );
}

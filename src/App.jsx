import { Canvas } from '@react-three/fiber'
import { OrbitControls, useGLTF } from '@react-three/drei'

export default function App() {
  const { scene } = useGLTF('models/Panda.glb')

  return (
    <div style={{ width: '100%', height: '500px' }}>
      <Canvas camera={{ position: [0, 2, 5] }}>
        <ambientLight intensity={0.8} />
        <primitive object={scene} scale={2} />
        <OrbitControls />
      </Canvas>
    </div>
  )
}

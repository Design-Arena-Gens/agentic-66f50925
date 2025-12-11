'use client'

import { Canvas } from '@react-three/fiber'
import { PointerLockControls, Sky } from '@react-three/drei'
import { Physics } from '@react-three/cannon'
import { Suspense, useState } from 'react'
import Player from './Player'
import Ground from './Ground'
import Cubes from './Cubes'
import { useStore } from '../store'

export default function Game() {
  const [selectedBlock, setSelectedBlock] = useState(0)
  const { blocks, inventory } = useStore()

  const blockTypes = ['grass', 'dirt', 'stone', 'wood', 'sand', 'glass', 'brick', 'coal']

  return (
    <>
      <div className="hud">
        <h3>MineCraft Web</h3>
        <p>Блоков добыто: {blocks}</p>
        <p>Материалы:</p>
        {Object.entries(inventory).map(([type, count]) => (
          <p key={type}>{type}: {count}</p>
        ))}
      </div>

      <div className="instructions">
        <h4>Управление:</h4>
        <p>WASD - движение</p>
        <p>Пробел - прыжок</p>
        <p>ЛКМ - удалить блок</p>
        <p>ПКМ - поставить блок</p>
        <p>1-8 - выбор блока</p>
        <p>Shift - ускорение</p>
      </div>

      <div className="hotbar">
        {blockTypes.map((type, i) => (
          <div
            key={type}
            className={`hotbar-slot ${selectedBlock === i ? 'active' : ''}`}
            onClick={() => setSelectedBlock(i)}
          >
            {type}
            <br />
            ({inventory[type] || 0})
          </div>
        ))}
      </div>

      <Canvas shadows>
        <Sky sunPosition={[100, 20, 100]} />
        <ambientLight intensity={0.6} />
        <directionalLight
          castShadow
          position={[50, 50, 25]}
          intensity={1}
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
        />
        <Suspense fallback={null}>
          <Physics gravity={[0, -30, 0]}>
            <Player />
            <Ground />
            <Cubes selectedBlock={blockTypes[selectedBlock]} />
          </Physics>
        </Suspense>
        <PointerLockControls />
      </Canvas>
    </>
  )
}

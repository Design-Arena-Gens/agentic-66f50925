'use client'

import { useBox } from '@react-three/cannon'
import { ThreeEvent } from '@react-three/fiber'
import { useStore } from '../store'

const blockColors: Record<string, string> = {
  grass: '#4a7c3b',
  dirt: '#8b6f47',
  stone: '#808080',
  wood: '#8b4513',
  sand: '#f4a460',
  glass: '#87ceeb',
  brick: '#b22222',
  coal: '#1a1a1a'
}

export default function Cube({
  position,
  texture,
  onRemove,
  onAdd
}: {
  position: [number, number, number]
  texture: string
  onRemove: () => void
  onAdd: (pos: [number, number, number]) => void
}) {
  const { addToInventory } = useStore()

  const [ref] = useBox(() => ({
    type: 'Static',
    position,
    args: [1, 1, 1]
  }))

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation()

    if (e.button === 0) {
      // Left click - remove block
      onRemove()
      addToInventory(texture)
    } else if (e.button === 2) {
      // Right click - add block
      const face = e.face
      if (face) {
        const newPos: [number, number, number] = [
          position[0] + face.normal.x,
          position[1] + face.normal.y,
          position[2] + face.normal.z
        ]
        onAdd(newPos)
      }
    }
  }

  return (
    <mesh
      ref={ref as any}
      castShadow
      receiveShadow
      onClick={handleClick}
      onContextMenu={(e) => {
        e.stopPropagation()
        handleClick(e)
      }}
    >
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial
        color={blockColors[texture] || '#808080'}
        transparent={texture === 'glass'}
        opacity={texture === 'glass' ? 0.6 : 1}
      />
    </mesh>
  )
}

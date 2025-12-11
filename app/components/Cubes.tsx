'use client'

import { useStore } from '../store'
import Cube from './Cube'

export default function Cubes({ selectedBlock }: { selectedBlock: string }) {
  const { cubes, addCube, removeCube } = useStore()

  return (
    <>
      {cubes.map((cube) => (
        <Cube
          key={`${cube.pos[0]}-${cube.pos[1]}-${cube.pos[2]}`}
          position={cube.pos}
          texture={cube.texture}
          onRemove={() => removeCube(cube.pos)}
          onAdd={(pos) => addCube(pos, selectedBlock)}
        />
      ))}
    </>
  )
}

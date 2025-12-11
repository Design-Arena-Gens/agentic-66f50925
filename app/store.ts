'use client'

import { create } from 'zustand'

type CubeData = {
  pos: [number, number, number]
  texture: string
}

type StoreState = {
  blocks: number
  inventory: Record<string, number>
  cubes: CubeData[]
  addCube: (pos: [number, number, number], texture: string) => void
  removeCube: (pos: [number, number, number]) => void
  addToInventory: (type: string) => void
  removeFromInventory: (type: string) => boolean
}

export const useStore = create<StoreState>((set) => ({
  blocks: 0,
  inventory: {
    grass: 10,
    dirt: 10,
    stone: 10,
    wood: 5,
    sand: 5,
    glass: 3,
    brick: 3,
    coal: 2
  },
  cubes: [
    // Initial blocks
    { pos: [0, 0, 0], texture: 'grass' },
    { pos: [1, 0, 0], texture: 'dirt' },
    { pos: [2, 0, 0], texture: 'stone' },
    { pos: [0, 0, 1], texture: 'wood' },
    { pos: [1, 0, 1], texture: 'sand' },
    { pos: [2, 0, 1], texture: 'brick' },
    { pos: [0, 0, 2], texture: 'glass' },
    { pos: [1, 0, 2], texture: 'coal' },
    { pos: [-1, 0, 0], texture: 'grass' },
    { pos: [-2, 0, 0], texture: 'dirt' },
    { pos: [-1, 0, 1], texture: 'stone' },
    { pos: [-2, 0, 1], texture: 'wood' },
  ],

  addCube: (pos, texture) =>
    set((state) => {
      // Check if player has the block
      if (!state.inventory[texture] || state.inventory[texture] <= 0) {
        return state
      }

      // Check if position is already occupied
      const exists = state.cubes.some(
        (cube) =>
          cube.pos[0] === pos[0] &&
          cube.pos[1] === pos[1] &&
          cube.pos[2] === pos[2]
      )

      if (exists) return state

      return {
        cubes: [...state.cubes, { pos, texture }],
        inventory: {
          ...state.inventory,
          [texture]: state.inventory[texture] - 1
        }
      }
    }),

  removeCube: (pos) =>
    set((state) => ({
      blocks: state.blocks + 1,
      cubes: state.cubes.filter(
        (cube) =>
          cube.pos[0] !== pos[0] ||
          cube.pos[1] !== pos[1] ||
          cube.pos[2] !== pos[2]
      )
    })),

  addToInventory: (type) =>
    set((state) => ({
      inventory: {
        ...state.inventory,
        [type]: (state.inventory[type] || 0) + 1
      }
    })),

  removeFromInventory: (type) => {
    let success = false
    set((state) => {
      if (state.inventory[type] && state.inventory[type] > 0) {
        success = true
        return {
          inventory: {
            ...state.inventory,
            [type]: state.inventory[type] - 1
          }
        }
      }
      return state
    })
    return success
  }
}))

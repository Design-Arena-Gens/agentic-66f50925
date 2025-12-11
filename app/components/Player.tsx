'use client'

import { useEffect, useRef } from 'react'
import { useThree, useFrame } from '@react-three/fiber'
import { useSphere } from '@react-three/cannon'
import { Vector3 } from 'three'

const SPEED = 5
const SPRINT_SPEED = 8
const JUMP_FORCE = 10

export default function Player() {
  const { camera } = useThree()

  const [ref, api] = useSphere(() => ({
    mass: 1,
    type: 'Dynamic',
    position: [0, 10, 0],
    args: [0.5]
  }))

  const velocity = useRef([0, 0, 0])
  const pos = useRef([0, 10, 0])

  useEffect(() => {
    api.velocity.subscribe((v) => (velocity.current = v))
    api.position.subscribe((p) => (pos.current = p))
  }, [api])

  const movement = useRef({
    forward: false,
    backward: false,
    left: false,
    right: false,
    jump: false,
    sprint: false
  })

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.code) {
        case 'KeyW':
          movement.current.forward = true
          break
        case 'KeyS':
          movement.current.backward = true
          break
        case 'KeyA':
          movement.current.left = true
          break
        case 'KeyD':
          movement.current.right = true
          break
        case 'Space':
          movement.current.jump = true
          break
        case 'ShiftLeft':
          movement.current.sprint = true
          break
      }
    }

    const handleKeyUp = (e: KeyboardEvent) => {
      switch (e.code) {
        case 'KeyW':
          movement.current.forward = false
          break
        case 'KeyS':
          movement.current.backward = false
          break
        case 'KeyA':
          movement.current.left = false
          break
        case 'KeyD':
          movement.current.right = false
          break
        case 'Space':
          movement.current.jump = false
          break
        case 'ShiftLeft':
          movement.current.sprint = false
          break
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    document.addEventListener('keyup', handleKeyUp)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('keyup', handleKeyUp)
    }
  }, [])

  useFrame(() => {
    camera.position.set(pos.current[0], pos.current[1], pos.current[2])

    const direction = new Vector3()
    const frontVector = new Vector3(0, 0, Number(movement.current.backward) - Number(movement.current.forward))
    const sideVector = new Vector3(Number(movement.current.left) - Number(movement.current.right), 0, 0)

    direction
      .subVectors(frontVector, sideVector)
      .normalize()
      .multiplyScalar(movement.current.sprint ? SPRINT_SPEED : SPEED)
      .applyEuler(camera.rotation)

    api.velocity.set(direction.x, velocity.current[1], direction.z)

    if (movement.current.jump && Math.abs(velocity.current[1]) < 0.05) {
      api.velocity.set(velocity.current[0], JUMP_FORCE, velocity.current[2])
    }
  })

  return null
}

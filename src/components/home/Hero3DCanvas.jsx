import { useEffect, useRef } from 'react'
import * as THREE from 'three'

const Hero3DCanvas = () => {
    const containerRef = useRef(null)

    useEffect(() => {
        const container = containerRef.current
        if (!container) return

        // 1. Scene, Camera, Renderer Setup
        const scene = new THREE.Scene()

        const width = container.clientWidth
        const height = container.clientHeight
        const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000)
        camera.position.set(0, 0, 7)

        const renderer = new THREE.WebGLRenderer({
            alpha: true,
            antialias: true,
            powerPreference: 'high-performance'
        })
        renderer.setSize(width, height)
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
        renderer.toneMapping = THREE.ACESFilmicToneMapping
        renderer.toneMappingExposure = 1.2
        container.appendChild(renderer.domElement)

        // 2. 3D Spark Core Object (Crystalline Polyhedron + Neon Shell)
        const coreGroup = new THREE.Group()
        scene.add(coreGroup)

        // Inner Metallic Core Geometry
        const innerGeo = new THREE.IcosahedronGeometry(1.4, 0)
        const innerMat = new THREE.MeshStandardMaterial({
            color: 0x111111,
            metalness: 0.85,
            roughness: 0.25,
            flatShading: true
        })
        const innerMesh = new THREE.Mesh(innerGeo, innerMat)
        coreGroup.add(innerMesh)

        // Outer Glowing Wireframe Shell (Neon Lime #D3FD50)
        const outerGeo = new THREE.IcosahedronGeometry(1.65, 1)
        const wireframeMat = new THREE.MeshBasicMaterial({
            color: 0xD3FD50,
            wireframe: true,
            transparent: true,
            opacity: 0.55
        })
        const outerMesh = new THREE.Mesh(outerGeo, wireframeMat)
        coreGroup.add(outerMesh)

        // Accent Orbiting Rings
        const ringGeo1 = new THREE.TorusGeometry(2.1, 0.015, 16, 100)
        const ringMat1 = new THREE.MeshBasicMaterial({ color: 0xD3FD50, transparent: true, opacity: 0.4 })
        const ringMesh1 = new THREE.Mesh(ringGeo1, ringMat1)
        ringMesh1.rotation.x = Math.PI / 3
        coreGroup.add(ringMesh1)

        const ringGeo2 = new THREE.TorusGeometry(2.4, 0.01, 16, 100)
        const ringMat2 = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.25 })
        const ringMesh2 = new THREE.Mesh(ringGeo2, ringMat2)
        ringMesh2.rotation.y = Math.PI / 4
        coreGroup.add(ringMesh2)

        // 3. Floating Particle Matrix Cloud
        const particleCount = 450
        const particlePositions = new Float32Array(particleCount * 3)

        for (let i = 0; i < particleCount; i++) {
            const r = 3.0 + Math.random() * 5.0
            const theta = Math.random() * Math.PI * 2
            const phi = Math.acos(2 * Math.random() - 1)

            particlePositions[i * 3] = r * Math.sin(phi) * Math.cos(theta)
            particlePositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
            particlePositions[i * 3 + 2] = r * Math.cos(phi)
        }

        const particleGeo = new THREE.BufferGeometry()
        particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3))

        const particleMat = new THREE.PointsMaterial({
            color: 0xD3FD50,
            size: 0.045,
            transparent: true,
            opacity: 0.75,
            blending: THREE.AdditiveBlending
        })
        const particleSystem = new THREE.Points(particleGeo, particleMat)
        scene.add(particleSystem)

        // 4. Lighting Setup
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.8)
        scene.add(ambientLight)

        const mainLight = new THREE.DirectionalLight(0xffffff, 2.5)
        mainLight.position.set(5, 5, 5)
        scene.add(mainLight)

        const limePointLight = new THREE.PointLight(0xD3FD50, 4, 12)
        limePointLight.position.set(-2, 2, 2)
        scene.add(limePointLight)

        const rimLight = new THREE.PointLight(0xffffff, 3, 10)
        rimLight.position.set(2, -3, -2)
        scene.add(rimLight)

        // 5. Mouse Interactivity Variables & Interpolation
        const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 }

        const handleMouseMove = (event) => {
            const rect = container.getBoundingClientRect()
            const x = (event.clientX - rect.left) / rect.width
            const y = (event.clientY - rect.top) / rect.height
            mouse.targetX = (x - 0.5) * 2
            mouse.targetY = (y - 0.5) * 2
        }

        window.addEventListener('mousemove', handleMouseMove)

        // 6. Responsive Window Resizing
        const handleResize = () => {
            if (!container) return
            const w = container.clientWidth
            const h = container.clientHeight
            camera.aspect = w / h
            camera.updateProjectionMatrix()
            renderer.setSize(w, h)
        }

        window.addEventListener('resize', handleResize)

        // 7. Animation Loop
        let animationFrameId
        const clock = new THREE.Clock()

        const animate = () => {
            const elapsedTime = clock.getElapsedTime()

            // Smooth lerp mouse tracking
            mouse.x += (mouse.targetX - mouse.x) * 0.05
            mouse.y += (mouse.targetY - mouse.y) * 0.05

            // Core rotations
            coreGroup.rotation.y = elapsedTime * 0.35 + mouse.x * 0.8
            coreGroup.rotation.x = Math.sin(elapsedTime * 0.25) * 0.2 + mouse.y * 0.5
            coreGroup.rotation.z = Math.cos(elapsedTime * 0.2) * 0.15

            // Ring counter-rotations
            ringMesh1.rotation.z = elapsedTime * 0.4
            ringMesh2.rotation.z = -elapsedTime * 0.3

            // Floating pulse for inner mesh
            const pulse = 1 + Math.sin(elapsedTime * 1.5) * 0.03
            innerMesh.scale.set(pulse, pulse, pulse)

            // Slow particle system rotation
            particleSystem.rotation.y = elapsedTime * 0.05 + mouse.x * 0.2
            particleSystem.rotation.x = mouse.y * 0.2

            renderer.render(scene, camera)
            animationFrameId = requestAnimationFrame(animate)
        }

        animate()

        // 8. Cleanup resources on unmount
        return () => {
            window.removeEventListener('mousemove', handleMouseMove)
            window.removeEventListener('resize', handleResize)
            cancelAnimationFrame(animationFrameId)

            innerGeo.dispose()
            innerMat.dispose()
            outerGeo.dispose()
            wireframeMat.dispose()
            ringGeo1.dispose()
            ringMat1.dispose()
            ringGeo2.dispose()
            ringMat2.dispose()
            particleGeo.dispose()
            particleMat.dispose()
            renderer.dispose()

            if (container.contains(renderer.domElement)) {
                container.removeChild(renderer.domElement)
            }
        }
    }, [])

    return (
        <div 
            ref={containerRef} 
            className='w-full h-full absolute inset-0 pointer-events-none z-5 overflow-hidden'
            aria-label="Interactive 3D WebGL Spark Canvas"
        />
    )
}

export default Hero3DCanvas

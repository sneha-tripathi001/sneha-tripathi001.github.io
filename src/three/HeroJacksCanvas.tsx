import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

type PaletteKind = 'blue' | 'white' | 'charcoal';

interface JackSpec {
  id: number;
  basePos: [number, number, number];
  rotSpeed: [number, number, number];
  initialRot: [number, number, number];
  scale: number;
  palette: PaletteKind;
  phase: number;
}

const JACK_SPECS: JackSpec[] = (() => {
  const specs: JackSpec[] = [];
  const cols = 6;
  const rows = 3;
  let id = 0;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const palette: PaletteKind =
        (r + c) % 3 === 0 ? 'blue' : (r + c) % 3 === 1 ? 'white' : 'charcoal';
      const x = (c - (cols - 1) / 2) * 2.15 + ((r % 2) * 0.55 - 0.25);
      const y = (r - (rows - 1) / 2) * 1.45 + Math.sin(c * 1.7) * 0.25;
      const z = Math.cos(id * 1.3) * 0.75;
      specs.push({
        id,
        basePos: [x, y, z],
        rotSpeed: [
          0.18 + ((id * 13) % 7) * 0.04,
          0.22 + ((id * 17) % 5) * 0.045,
          0.14 + ((id * 7) % 6) * 0.03,
        ],
        initialRot: [id * 0.7, id * 1.1, id * 0.45],
        scale: 0.62 + (id % 3) * 0.14,
        palette,
        phase: id * 0.85,
      });
      id++;
    }
  }
  return specs;
})();

/**
 * Framed Lusion Hero 3D Interactive Viewport (`#home-hero-visual-container`).
 * High-performance pure Three.js kinetic sculptures with pointer magnetic interaction.
 */
export function HeroJacksCanvas() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const width = container.clientWidth || 800;
    const height = container.clientHeight || 500;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0, 6.2);

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;

    // Studio Lighting
    const ambLight = new THREE.AmbientLight(0xffffff, 1.2);
    scene.add(ambLight);

    const dirLight1 = new THREE.DirectionalLight(0xffffff, 2.2);
    dirLight1.position.set(5, 8, 8);
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0x93c5fd, 1.1);
    dirLight2.position.set(-6, -4, 5);
    scene.add(dirLight2);

    const pointLight = new THREE.PointLight(0xffffff, 0.85);
    pointLight.position.set(0, 2, 6);
    scene.add(pointLight);

    // Shared Geometries
    const cylGeo = new THREE.CylinderGeometry(0.24, 0.24, 1.55, 20);
    const sphGeo = new THREE.SphereGeometry(0.31, 16, 16);

    // Shared Materials
    const blueMat = new THREE.MeshPhysicalMaterial({
      color: '#1a2ffb',
      roughness: 0.18,
      metalness: 0.05,
      clearcoat: 0.9,
      clearcoatRoughness: 0.1,
    });

    const whiteMat = new THREE.MeshPhysicalMaterial({
      color: '#ffffff',
      roughness: 0.15,
      metalness: 0.02,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
    });

    const charcoalMat = new THREE.MeshPhysicalMaterial({
      color: '#171923',
      roughness: 0.12,
      metalness: 0.28,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
    });

    const materials = { blue: blueMat, white: whiteMat, charcoal: charcoalMat };

    // Build Jacks
    interface JackRuntime {
      group: THREE.Group;
      spec: JackSpec;
      pushVel: THREE.Vector3;
    }

    const jacks: JackRuntime[] = [];
    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    JACK_SPECS.forEach((spec) => {
      const mat = materials[spec.palette];
      const group = new THREE.Group();
      group.position.set(...spec.basePos);
      group.rotation.set(...spec.initialRot);
      group.scale.setScalar(spec.scale);

      // X arm
      const armX = new THREE.Mesh(cylGeo, mat);
      armX.rotation.z = Math.PI / 2;
      group.add(armX);

      // Y arm
      const armY = new THREE.Mesh(cylGeo, mat);
      group.add(armY);

      // Z arm
      const armZ = new THREE.Mesh(cylGeo, mat);
      armZ.rotation.x = Math.PI / 2;
      group.add(armZ);

      // Center sphere
      const sphere = new THREE.Mesh(sphGeo, mat);
      group.add(sphere);

      rootGroup.add(group);
      jacks.push({ group, spec, pushVel: new THREE.Vector3() });
    });

    // Pointer Tracking
    let targetPointerX = 0;
    let targetPointerY = 0;
    let currentPointerX = 0;
    let currentPointerY = 0;

    const onPointerMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      targetPointerX = nx * 6.5;
      targetPointerY = ny * 3.0;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });

    // Resize Handler
    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w > 0 && h > 0) {
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    });
    resizeObserver.observe(container);

    // Animation Loop
    let animId: number;
    let lastTime = performance.now();

    const animate = (time: number) => {
      animId = requestAnimationFrame(animate);
      const dt = Math.min((time - lastTime) / 1000, 0.05);
      lastTime = time;
      const t = time / 1000;

      currentPointerX += (targetPointerX - currentPointerX) * 0.1;
      currentPointerY += (targetPointerY - currentPointerY) * 0.1;

      // Subtle global root float
      rootGroup.position.y = Math.sin(t * 1.2) * 0.1;

      jacks.forEach(({ group, spec, pushVel }) => {
        const floatX = spec.basePos[0] + Math.sin(t * 0.7 + spec.phase) * 0.25;
        const floatY = spec.basePos[1] + Math.cos(t * 0.85 + spec.phase) * 0.22;
        const floatZ = spec.basePos[2] + Math.sin(t * 0.5 + spec.phase) * 0.2;

        const dx = group.position.x - currentPointerX;
        const dy = group.position.y - currentPointerY;
        const dist = Math.hypot(dx, dy);
        if (dist < 2.2 && dist > 0.01) {
          const strength = (1 - dist / 2.2) * 14 * dt;
          pushVel.x += (dx / dist) * strength;
          pushVel.y += (dy / dist) * strength;
        }

        pushVel.multiplyScalar(0.92);

        group.position.x += (floatX + pushVel.x - group.position.x) * 0.08;
        group.position.y += (floatY + pushVel.y - group.position.y) * 0.08;
        group.position.z += (floatZ - group.position.z) * 0.08;

        group.rotation.x += spec.rotSpeed[0] * dt + pushVel.y * 0.06;
        group.rotation.y += spec.rotSpeed[1] * dt + pushVel.x * 0.06;
        group.rotation.z += spec.rotSpeed[2] * dt;
      });

      renderer.render(scene, camera);
    };

    animId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('pointermove', onPointerMove);
      resizeObserver.disconnect();
      cylGeo.dispose();
      sphGeo.dispose();
      blueMat.dispose();
      whiteMat.dispose();
      charcoalMat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="lusion-hero-stage"
      aria-label="Interactive 3D kinetic sculptures"
      style={{ position: 'relative', width: '100%', height: '100%' }}
    >
      <canvas
        ref={canvasRef}
        style={{ display: 'block', width: '100%', height: '100%' }}
      />
    </div>
  );
}

export default HeroJacksCanvas;

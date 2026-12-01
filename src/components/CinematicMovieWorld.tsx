import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { asset } from '../lib/asset';

interface Realm {
  id: string;
  chapter: string;
  title: string;
  aspect: string;
  quote: string;
  film: string;
  posterImage?: string;
  zPos: number;
  xOffset: number;
}

const REALMS: Realm[] = [
  {
    id: 'art',
    chapter: 'CHAPTER 01',
    title: 'Heritage Dome at Sunset',
    aspect: 'ORIGINAL WATERCOLOR PAINTING',
    quote: '‘A delicate architectural study of Rajasthani domes against a glowing twilight sky with swallows in flight.’',
    film: 'brush',
    posterImage: asset('/assets/work/painting_dome_sunset.jpg'),
    zPos: 0,
    xOffset: 0,
  },
  {
    id: 'dance',
    chapter: 'CHAPTER 02',
    title: 'Basti Stage Dance Performance',
    aspect: '2ND POSITION AWARD WINNER',
    quote: '‘Leading stage choreography and classical folk routines in Basti, celebrated for rhythm, poise, and synchrony.’',
    film: 'motion',
    posterImage: asset('/assets/work/dance_stage_gola.jpg'),
    zPos: -22,
    xOffset: 0.45,
  },
  {
    id: 'craft',
    chapter: 'CHAPTER 03',
    title: 'Royal Court Trio: Hand-Drawn Inks',
    aspect: 'SIGNED ORIGINAL ARTWORK (2023)',
    quote: '‘Intricate heraldic linework on paper depicting Jack, Queen, and King with vivid color saturation and precision.’',
    film: 'craft',
    posterImage: asset('/assets/work/drawing_cards_trio.jpg'),
    zPos: -44,
    xOffset: -0.45,
  },
  {
    id: 'content',
    chapter: 'CHAPTER 04',
    title: 'Jeweled Mandala Owl Body Art',
    aspect: 'ORNAMENTAL HARMONY & COLOR',
    quote: '‘Jeweled wrist mandala illustration blending amethyst, ruby, and turquoise with intricate feather patterns.’',
    film: 'reel',
    posterImage: asset('/assets/work/art_owl_bodyart.jpg'),
    zPos: -66,
    xOffset: 0.35,
  },
  {
    id: 'athletics',
    chapter: 'CHAPTER 05',
    title: 'Athletic Composure & Leadership',
    aspect: 'STATE-LEVEL ATHLETICS & CAPTAINCY',
    quote: '‘State-Level Basketball Athlete and Blue House Captain: teamwork, composure, and leading people forward together.’',
    film: 'court',
    posterImage: asset('/assets/films/court.jpg'),
    zPos: -88,
    xOffset: 0,
  },
];

export function CinematicMovieWorld() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [activeRealm, setActiveRealm] = useState<Realm>(REALMS[0]);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    let width = window.innerWidth;
    let height = window.innerHeight;

    const getFraming = (w: number, h: number) => {
      const aspect = w / Math.max(1, h);
      if (aspect < 0.75) {
        // Portrait phones: zoom back smoothly so 16:9 widescreen fits inside 86% of narrow viewport
        return { fov: 68, zExtra: 5.4, yCenter: 0.4, xScale: 0.05 };
      }
      if (aspect < 1.15) {
        // Tablets / Square screens
        return { fov: 56, zExtra: 2.8, yCenter: 0.25, xScale: 0.35 };
      }
      // Laptops & Desktops: bold centered cinema scale
      return { fov: 44, zExtra: -0.6, yCenter: 0.25, xScale: 0.85 };
    };

    const initialFraming = getFraming(width, height);

    // Scene & Camera
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf4f6fc);
    scene.fog = new THREE.FogExp2(0xf4f6fc, 0.011);

    const camera = new THREE.PerspectiveCamera(initialFraming.fov, width / height, 0.1, 160);
    camera.position.set(0, 0, 8 + initialFraming.zExtra);

    // Renderer
    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      powerPreference: 'high-performance',
      alpha: false,
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;

    // Studio Lights
    const ambient = new THREE.AmbientLight(0xffffff, 1.8);
    scene.add(ambient);

    const dirLight = new THREE.DirectionalLight(0xffffff, 1.5);
    dirLight.position.set(4, 10, 12);
    scene.add(dirLight);

    // Floating Stardust Particles (Lusion Electric Blue dots)
    const particleCount = 650;
    const particleGeo = new THREE.BufferGeometry();
    const particlePos = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      particlePos[i * 3] = (Math.random() - 0.5) * 24;
      particlePos[i * 3 + 1] = (Math.random() - 0.5) * 14;
      particlePos[i * 3 + 2] = -Math.random() * 105;
    }
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePos, 3));

    const particleMat = new THREE.PointsMaterial({
      color: 0x1a2ffb,
      size: 0.085,
      transparent: true,
      opacity: 0.42,
    });
    const particleSystem = new THREE.Points(particleGeo, particleMat);
    scene.add(particleSystem);

    // Build 3D Cinema Portals along Z-axis (True 16:9 Widescreen Ratio, rigid Group prevents half-black Z-clipping!)
    const textureLoader = new THREE.TextureLoader();
    const portalGroups: {
      group: THREE.Group;
      video: HTMLVideoElement;
      realm: Realm;
      screenMat: THREE.MeshBasicMaterial;
    }[] = [];

    const screenWidth = 6.0;
    const screenHeight = 3.375; // Exact 16:9 ratio
    const screenGeo = new THREE.PlaneGeometry(screenWidth, screenHeight, 1, 1);
    const frameGeo = new THREE.BoxGeometry(screenWidth + 0.16, screenHeight + 0.16, 0.05);
    const edgeGeo = new THREE.BoxGeometry(screenWidth + 0.24, screenHeight + 0.24, 0.02);

    const frameMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.25,
      metalness: 0.05,
    });
    const edgeMat = new THREE.MeshBasicMaterial({
      color: 0x1a2ffb,
      transparent: true,
      opacity: 0.32,
    });

    REALMS.forEach((realm) => {
      const group = new THREE.Group();
      group.position.set(realm.xOffset * initialFraming.xScale, initialFraming.yCenter, realm.zPos);

      // 1. Instant poster texture fallback so screen is never blank or half-black
      const posterTex = textureLoader.load(realm.posterImage || asset(`/assets/films/${realm.film}.jpg`));
      posterTex.colorSpace = THREE.SRGBColorSpace;
      posterTex.minFilter = THREE.LinearFilter;
      posterTex.magFilter = THREE.LinearFilter;

      const screenMat = new THREE.MeshBasicMaterial({
        map: posterTex,
        side: THREE.FrontSide,
        fog: false,
      });

      // Strictly in front of frame (+0.07) so frame NEVER clips through screen while rotating
      const mesh = new THREE.Mesh(screenGeo, screenMat);
      mesh.position.set(0, 0, 0.07);
      group.add(mesh);

      // Clean white architectural bezel cleanly behind plane (-0.01 -> front face at +0.015, never intersects +0.07)
      const frameMesh = new THREE.Mesh(frameGeo, frameMat);
      frameMesh.position.set(0, 0, -0.01);
      group.add(frameMesh);

      // Subtle electric-blue glowing perimeter outline behind bezel
      const edgeMesh = new THREE.Mesh(edgeGeo, edgeMat);
      edgeMesh.position.set(0, 0, -0.04);
      group.add(edgeMesh);

      scene.add(group);

      // 2. Video element for continuous live playback texture
      const video = document.createElement('video');
      video.src = asset(`/assets/films/${realm.film}.mp4`);
      video.poster = realm.posterImage || asset(`/assets/films/${realm.film}.jpg`);
      video.loop = true;
      video.muted = true;
      video.playsInline = true;
      video.preload = 'auto';
      video.setAttribute('playsinline', '');
      video.setAttribute('webkit-playsinline', '');

      const onCanPlay = () => {
        const videoTex = new THREE.VideoTexture(video);
        videoTex.colorSpace = THREE.SRGBColorSpace;
        videoTex.minFilter = THREE.LinearFilter;
        videoTex.magFilter = THREE.LinearFilter;
        screenMat.map = videoTex;
        screenMat.needsUpdate = true;
      };
      video.addEventListener('canplay', onCanPlay, { once: true });
      video.play().catch(() => {});

      portalGroups.push({ group, video, realm, screenMat });
    });

    // Pointer Tracking
    let targetMouseX = 0;
    let targetMouseY = 0;
    let mouseX = 0;
    let mouseY = 0;

    const onPointerMove = (e: MouseEvent) => {
      targetMouseX = (e.clientX / window.innerWidth) * 2 - 1;
      targetMouseY = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    // Scroll interpolation
    let targetCamZ = 8;
    let currentCamZ = 8;

    const onScroll = () => {
      const section = containerRef.current;
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const totalScrollable = section.clientHeight - window.innerHeight;
      if (totalScrollable <= 0) return;

      const scrolled = -rect.top;
      const rawPct = Math.max(0, Math.min(1, scrolled / totalScrollable));
      setProgress(rawPct);

      // Camera flies from z = 5.5 down to z = -90 (aligns directly on all 5 chapters)
      targetCamZ = 6 - rawPct * 96;

      // Determine active realm based on camera target proximity
      let closest = REALMS[0];
      let minDiff = 999;
      REALMS.forEach((r) => {
        const diff = Math.abs(targetCamZ - (r.zPos + 5.0));
        if (diff < minDiff) {
          minDiff = diff;
          closest = r;
        }
      });
      setActiveRealm(closest);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    // Resize Handler
    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      width = container.clientWidth;
      height = window.innerHeight;
      if (width > 0 && height > 0) {
        const framing = getFraming(width, height);
        camera.aspect = width / height;
        camera.fov = framing.fov;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height);
      }
    });
    resizeObserver.observe(container);

    // Animation Loop
    let animId: number;
    const animate = () => {
      animId = requestAnimationFrame(animate);

      const framing = getFraming(width, height);
      currentCamZ += (targetCamZ - currentCamZ) * 0.085;
      mouseX += (targetMouseX - mouseX) * 0.05;
      mouseY += (targetMouseY - mouseY) * 0.05;

      const isMobileDevice = width <= 812;
      camera.position.z = currentCamZ + framing.zExtra;
      camera.position.x = mouseX * (isMobileDevice ? 0.18 : 0.65);
      camera.position.y = mouseY * (isMobileDevice ? 0.14 : 0.35);
      camera.rotation.y = -mouseX * (isMobileDevice ? 0.015 : 0.04);
      camera.rotation.x = mouseY * (isMobileDevice ? 0.01 : 0.03);

      // Gently animate entire portal groups rigidly so bezel never slices through screen
      const t = performance.now() * 0.001;
      portalGroups.forEach(({ group, realm }) => {
        group.position.x = realm.xOffset * framing.xScale;
        group.rotation.y = Math.sin(t * 0.75 + realm.zPos * 0.1) * (isMobileDevice ? 0.025 : 0.05);
        group.position.y = framing.yCenter + Math.cos(t * 0.95 + realm.zPos * 0.1) * 0.07;
      });

      renderer.render(scene, camera);
    };

    animId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      resizeObserver.disconnect();
      portalGroups.forEach(({ video }) => {
        if (video) {
          video.pause();
          video.src = '';
        }
      });
      screenGeo.dispose();
      frameGeo.dispose();
      edgeGeo.dispose();
      frameMat.dispose();
      edgeMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <section ref={containerRef} className="cinematic-voyage-section" id="movie-voyage">
      <div className="cinematic-voyage-sticky">
        <canvas ref={canvasRef} className="cinematic-voyage-canvas" />

        {/* Top Cinematic HUD */}
        <div className="cinematic-voyage-hud-top">
          <div className="cinematic-voyage-badge-group">
            <span className="status-dot-lusion" />
            <span className="lusion-hud-tag cinematic-tag-desktop">VISUAL STORYTELLING · CREATIVE VOYAGE</span>
            <span className="lusion-hud-tag cinematic-tag-mobile">CREATIVE VOYAGE</span>
          </div>

          <div className="cinematic-voyage-meter">
            <span className="cinematic-chapter-tag">{activeRealm.chapter}</span>
            <div className="cinematic-voyage-progress-bar">
              <div
                className="cinematic-voyage-progress-fill"
                style={{ width: `${(progress * 100).toFixed(1)}%` }}
              />
            </div>
            <span className="cinematic-percent-tag">{Math.round(progress * 100)}%</span>
          </div>
        </div>

        {/* Bottom Cinematic Narrative Card */}
        <div className="cinematic-voyage-hud-bottom">
          <div className="cinematic-voyage-title-card">
            <div className="cinematic-title-card-header">
              <span className="lusion-hud-tag">{activeRealm.chapter} · {activeRealm.aspect}</span>
              <span className="cinematic-advance-hint">SCROLL TO ADVANCE</span>
            </div>

            <h3 className="cinematic-card-title">
              {activeRealm.title}
            </h3>

            <p className="cinematic-card-quote">
              {activeRealm.quote}
            </p>
          </div>

          {/* Stepper indicator */}
          <div className="cinematic-chapter-stepper">
            {REALMS.map((r, i) => (
              <div
                key={r.id}
                className={`cinematic-step-item ${activeRealm.id === r.id ? 'is-active' : ''}`}
              >
                <span className="cinematic-step-num">0{i + 1}</span>
                <span className="cinematic-step-bar" />
                <span className="cinematic-step-name">{r.title.toUpperCase()}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default CinematicMovieWorld;

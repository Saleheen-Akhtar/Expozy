"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function AtelierScene() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // 1. Scene, Camera, Renderer
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0a0a09, 0.035);

    const camera = new THREE.PerspectiveCamera(
      45,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.z = 24;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    container.appendChild(renderer.domElement);

    // 2. Flowing Bespoke Silk Mesh (Simulating Luxury Draped Fabric in Zero-G)
    const clothGeo = new THREE.PlaneGeometry(36, 24, 64, 64);
    const clothMat = new THREE.MeshStandardMaterial({
      color: 0x161514,
      roughness: 0.35,
      metalness: 0.65,
      wireframe: false,
      side: THREE.DoubleSide,
    });
    const clothMesh = new THREE.Mesh(clothGeo, clothMat);
    clothMesh.position.set(0, -2, -4);
    clothMesh.rotation.x = -Math.PI * 0.28;
    scene.add(clothMesh);

    // 3. Floating Bespoke Golden Silk Fiber Particles
    const particleCount = 650;
    const posArray = new Float32Array(particleCount * 3);
    const scaleArray = new Float32Array(particleCount);

    for (let i = 0; i < particleCount * 3; i += 3) {
      posArray[i] = (Math.random() - 0.5) * 40;
      posArray[i + 1] = (Math.random() - 0.5) * 40;
      posArray[i + 2] = (Math.random() - 0.5) * 20;
      scaleArray[i / 3] = Math.random() * 0.8 + 0.2;
    }

    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(posArray, 3)
    );

    // Circular soft particle texture
    const canvas = document.createElement("canvas");
    canvas.width = 32;
    canvas.height = 32;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      const gradient = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
      gradient.addColorStop(0, "rgba(225, 205, 170, 1)");
      gradient.addColorStop(0.4, "rgba(180, 150, 110, 0.4)");
      gradient.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, 32, 32);
    }
    const particleTex = new THREE.CanvasTexture(canvas);

    const particlesMat = new THREE.PointsMaterial({
      size: 0.35,
      map: particleTex,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      color: 0xc8b28a,
    });
    const particleSystem = new THREE.Points(particlesGeo, particlesMat);
    scene.add(particleSystem);

    // 4. Luxury Atelier Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambientLight);

    const goldKeyLight = new THREE.PointLight(0xe8d0a0, 2.4, 50);
    goldKeyLight.position.set(12, 10, 8);
    scene.add(goldKeyLight);

    const coldRimLight = new THREE.PointLight(0x758899, 1.2, 50);
    coldRimLight.position.set(-14, -8, 6);
    scene.add(coldRimLight);

    // 5. Mouse & Scroll Interaction state
    const interaction = {
      targetMouseX: 0,
      targetMouseY: 0,
      currentMouseX: 0,
      currentMouseY: 0,
      scrollProgress: 0,
      targetScrollProgress: 0,
    };

    const handleMouseMove = (e: MouseEvent) => {
      interaction.targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      interaction.targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const handleScroll = () => {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll > 0) {
        interaction.targetScrollProgress = window.scrollY / maxScroll;
      }
    };

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize);

    // Initial position array copy for procedural vertex waves
    const basePositions = clothGeo.attributes.position.array.slice() as Float32Array;

    // 6. Animation Loop
    let clock = new THREE.Clock();
    let animId = 0;

    const animate = () => {
      const elapsedTime = clock.getElapsedTime();

      // Smooth lerp mouse & scroll
      interaction.currentMouseX +=
        (interaction.targetMouseX - interaction.currentMouseX) * 0.05;
      interaction.currentMouseY +=
        (interaction.targetMouseY - interaction.currentMouseY) * 0.05;
      interaction.scrollProgress +=
        (interaction.targetScrollProgress - interaction.scrollProgress) * 0.06;

      // Deform cloth vertices in a hypnotic, fluid wave
      const posAttr = clothGeo.attributes.position;
      const count = posAttr.count;

      for (let i = 0; i < count; i++) {
        const u = basePositions[i * 3];
        const v = basePositions[i * 3 + 1];

        // Complex multi-frequency silk harmonic waves
        const wave1 = Math.sin(u * 0.35 + elapsedTime * 0.9) * 0.8;
        const wave2 = Math.cos(v * 0.45 + elapsedTime * 0.7) * 0.6;
        const wave3 =
          Math.sin((u + v) * 0.2 + elapsedTime * 1.1 + interaction.scrollProgress * 4) *
          0.7;

        posAttr.setZ(i, wave1 + wave2 + wave3);
      }
      posAttr.needsUpdate = true;
      clothGeo.computeVertexNormals();

      // Rotate & drift cloth based on scroll & mouse
      clothMesh.rotation.z =
        Math.sin(elapsedTime * 0.2) * 0.08 +
        interaction.currentMouseX * 0.15 +
        interaction.scrollProgress * 0.3;
      clothMesh.rotation.y =
        interaction.currentMouseX * 0.1 - interaction.scrollProgress * 0.2;
      clothMesh.position.y =
        -2 - interaction.scrollProgress * 8 + interaction.currentMouseY * 1.5;

      // Drifting golden fibers
      particleSystem.rotation.y = elapsedTime * 0.03 + interaction.scrollProgress * 0.5;
      particleSystem.rotation.x =
        Math.sin(elapsedTime * 0.02) * 0.1 + interaction.currentMouseY * 0.1;
      particleSystem.position.y = -interaction.scrollProgress * 12;

      // Subtle dynamic camera drift
      camera.position.x = interaction.currentMouseX * 1.8;
      camera.position.y = -interaction.currentMouseY * 1.5;
      camera.lookAt(0, 0, 0);

      // Light response
      goldKeyLight.position.x = 12 + interaction.currentMouseX * 6;
      goldKeyLight.position.y = 10 - interaction.currentMouseY * 6;

      renderer.render(scene, camera);
      animId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
      clothGeo.dispose();
      clothMat.dispose();
      particlesGeo.dispose();
      particlesMat.dispose();
      particleTex.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#0A0A09]"
      aria-hidden="true"
    />
  );
}
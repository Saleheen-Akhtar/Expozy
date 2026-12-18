"use client";

import { useEffect, useRef } from "react";
import {
  ACESFilmicToneMapping, AmbientLight, CanvasTexture, Color, DirectionalLight, DoubleSide,
  Mesh, MeshPhysicalMaterial, PerspectiveCamera, PlaneGeometry, RepeatWrapping, Scene,
  WebGLRenderer,
} from "three";

function createWeave() {
  const tile = document.createElement("canvas");
  tile.width = 128;
  tile.height = 128;
  const paint = tile.getContext("2d");
  if (!paint) return null;
  const pixels = paint.createImageData(tile.width, tile.height);

  for (let y = 0; y < tile.height; y++) {
    for (let x = 0; x < tile.width; x++) {
      const grain = ((x * 73 + y * 29 + x * y * 31) % 83) / 83;
      const warp = Math.sin(x * Math.PI / 2) * 16;
      const weft = Math.sin(y * Math.PI / 2) * 19;
      const index = (y * tile.width + x) * 4;
      const value = 125 + warp + weft + grain * 31;
      pixels.data.set([value, value, value, 255], index);
    }
  }

  paint.putImageData(pixels, 0, 0);
  const map = new CanvasTexture(tile);
  map.wrapS = map.wrapT = RepeatWrapping;
  map.repeat.set(3.8, 3.2);
  return map;
}

export default function ClothScene({ tint, roughness }: { tint: string; roughness: number }) {
  const mount = useRef<HTMLDivElement>(null);
  const palette = useRef({ tint, roughness });
  const invalidate = useRef<() => void>(undefined);

  useEffect(() => {
    palette.current = { tint, roughness };
    invalidate.current?.();
  }, [tint, roughness]);

  useEffect(() => {
    const holder = mount.current;
    const chapter = holder?.closest<HTMLElement>("[data-cloth-scroll]");
    if (!holder || !chapter) return;

    let renderer: WebGLRenderer;
    try {
      renderer = new WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.toneMapping = ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.26;
    renderer.setClearColor(0x000000, 0);
    holder.appendChild(renderer.domElement);

    const scene = new Scene();
    const camera = new PerspectiveCamera(38, 1, 0.1, 40);
    camera.position.set(0, 0.13, 8.5);
    camera.lookAt(0, 0, 0);

    const key = new DirectionalLight(0xfff4df, 2.8);
    key.position.set(-3, 3, 4);
    const rim = new DirectionalLight(0xe4dfc8, 1.7);
    rim.position.set(3, -1, -2);
    const fill = new DirectionalLight(0xe4d3cb, 0.82);
    fill.position.set(4, 2, 2.5);
    scene.add(new AmbientLight(0xffebe1, 0.76), key, rim, fill);

    const weave = createWeave();
    if (weave) weave.anisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 8);
    const geometry = new PlaneGeometry(4.9, 3.85, 72, 56);
    const position = geometry.getAttribute("position");
    const plane = Float32Array.from(position.array);
    const stage = new MeshPhysicalMaterial({
      color: palette.current.tint,
      roughness: palette.current.roughness,
      map: weave,
      bumpMap: weave,
      bumpScale: 0.043,
      side: DoubleSide,
      sheen: 0.78,
      sheenRoughness: 0.84,
      sheenColor: new Color(palette.current.tint),
    });
    const cloth = new Mesh(geometry, stage);
    cloth.frustumCulled = false;
    scene.add(cloth);

    const desiredTint = new Color(palette.current.tint);
    let frame = 0;
    let active = true;
    let contextLost = false;
    let progress = -1;
    let lastProgress = -1;

    function render() {
      frame = 0;
      if (!active || contextLost) return;
      const rect = chapter!.getBoundingClientRect();
      const span = rect.height + window.innerHeight * .55;
      const target = Math.min(1, Math.max(0, (window.innerHeight * .78 - rect.top) / span));
      progress = progress < 0 ? target : progress + (target - progress) * 0.17;
      const p = progress;

      if (Math.abs(p - lastProgress) > 0.0004) {
        for (let index = 0; index < position.count; index++) {
          const x = plane[index * 3];
          const y = plane[index * 3 + 1];
          const across = x / 2.45;
          const along = y / 1.925;
          const wave = Math.sin(across * 6.1 + along * 1.45 + p * 2.3) * (0.38 + 0.17 * (1 - p));
          const fineFold = Math.sin(across * 12.5 - along * 2.2 + p * 1.2) * 0.14;
          const curl = Math.pow(Math.abs(across), 6) * Math.sin(along * 2.1 + across * 2.7 + p * 1.4) * 0.68;
          const turn = 0.37 * along + 0.28 - p * 0.48;
          const folded = wave + fineFold + curl + 0.25 * Math.cos(along * 2.0 - across * 2.7);
          position.setXYZ(
            index,
            x * Math.cos(turn) - folded * Math.sin(turn) + 0.26 * along * along - 0.13,
            y + 0.23 * Math.sin(across * 2.4 + along * 0.8) + 0.2 * across,
            folded * Math.cos(turn) + x * Math.sin(turn),
          );
        }
        position.needsUpdate = true;
        geometry.computeVertexNormals();
        cloth.rotation.y = -0.49 + p * 0.96;
        cloth.rotation.x = 0.18 - p * 0.47;
        cloth.rotation.z = -0.30 + p * 0.42;
        lastProgress = p;
      }

      desiredTint.set(palette.current.tint);
      stage.color.lerp(desiredTint, 0.22);
      stage.sheenColor.copy(stage.color);
      stage.roughness += (palette.current.roughness - stage.roughness) * 0.22;
      renderer.render(scene, camera);
      holder!.dataset.ready = "true";
      const tintDelta = Math.abs(stage.color.r - desiredTint.r) +
        Math.abs(stage.color.g - desiredTint.g) + Math.abs(stage.color.b - desiredTint.b);
      if (Math.abs(progress - target) > 0.001 || tintDelta > 0.002) schedule();
    }

    function schedule() {
      if (!frame && active && !contextLost) frame = window.requestAnimationFrame(render);
    }

    function resize() {
      const { clientWidth: width, clientHeight: height } = holder!;
      if (!width || !height) return;
      camera.aspect = width / height;
      camera.position.z = camera.aspect < 1.13 ? 8.45 * (1.13 / camera.aspect) : 8.45;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
      schedule();
    }

    function lost(event: Event) {
      event.preventDefault();
      contextLost = true;
      delete holder!.dataset.ready;
    }

    function restored() {
      contextLost = false;
      schedule();
    }

    const visibility = new IntersectionObserver(([entry]) => {
      active = entry.isIntersecting;
      schedule();
    }, { rootMargin: "90px" });
    const sizes = new ResizeObserver(resize);
    visibility.observe(holder);
    sizes.observe(holder);
    invalidate.current = schedule;
    window.addEventListener("scroll", schedule, { passive: true });
    renderer.domElement.addEventListener("webglcontextlost", lost);
    renderer.domElement.addEventListener("webglcontextrestored", restored);
    resize();

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      invalidate.current = undefined;
      visibility.disconnect();
      sizes.disconnect();
      renderer.domElement.removeEventListener("webglcontextlost", lost);
      renderer.domElement.removeEventListener("webglcontextrestored", restored);
      renderer.domElement.remove();
      delete holder.dataset.ready;
      geometry.dispose();
      stage.dispose();
      weave?.dispose();
      renderer.dispose();
    };
  }, []);

  return <div className="ex-cloth-canvas" ref={mount} aria-hidden />;
}

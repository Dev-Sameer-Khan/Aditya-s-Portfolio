"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export function Hero3D() {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const width = mount.clientWidth;
    const height = mount.clientHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 5);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);

    // Lighting
    const ambient = new THREE.AmbientLight(0xffffff, 0.6);
    const directional = new THREE.DirectionalLight(0xffffff, 0.8);
    directional.position.set(3, 5, 5);
    scene.add(ambient, directional);

    // Material in accent green
    const material = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#57564F"),
      metalness: 0.4,
      roughness: 0.25,
      emissive: new THREE.Color("#00331f"),
      emissiveIntensity: 0.2,
    });

    // Modern analytic-like shape: torus knot + wireframe overlay
    const baseGeom = new THREE.TorusKnotGeometry(1, 0.35, 220, 28);
    const knot = new THREE.Mesh(baseGeom, material);
    knot.position.set(0, 0, 0);
    scene.add(knot);

    const wire = new THREE.LineSegments(
      new THREE.WireframeGeometry(new THREE.TorusKnotGeometry(1, 0.35, 100, 16)),
      new THREE.LineBasicMaterial({ color: "#57564F", transparent: true, opacity: 0.25 })
    );
    wire.position.set(0, 0, 0);
    scene.add(wire);

    let mouseX = 0;
    let mouseY = 0;

    const onPointerMove = (e: PointerEvent) => {
      const rect = mount.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      mouseX = nx * Math.PI * 0.25; // limit rotation
      mouseY = ny * Math.PI * 0.25;
    };

    const rescale = (w: number, h: number) => {
      const shortest = Math.min(w, h);
      const s = Math.max(0.6, Math.min(1.2, shortest / 350));
      knot.scale.set(s, s, s);
      wire.scale.set(s, s, s);
    };

    const onResize = () => {
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      rescale(w, h);
    };

    mount.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("resize", onResize);

    // Initial scale
    rescale(width, height);

    let raf = 0;
    const tick = () => {
      knot.rotation.x += 0.005 + (mouseY - knot.rotation.x) * 0.05;
      knot.rotation.y += 0.007 + (mouseX - knot.rotation.y) * 0.05;
      wire.rotation.copy(knot.rotation);
      renderer.render(scene, camera);
      raf = requestAnimationFrame(tick);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      mount.removeEventListener("pointermove", onPointerMove);
      renderer.dispose();
      mount.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="h-[280px] sm:h-[320px] md:h-[380px] w-full"
      aria-hidden
    />
  );
}

"use client";

import * as React from "react";
import * as THREE from "three";

export function WaterRippleCanvas() {
  const mountRef = React.useRef<HTMLDivElement | null>(null);
  const mouse = React.useRef(new THREE.Vector2(0.5, 0.5));

  React.useEffect(() => {
    const mount = mountRef.current; if (!mount) return;
    const width = mount.clientWidth;
    const height = mount.clientHeight;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    renderer.setSize(width, height);
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const uniforms: Record<string, THREE.IUniform> = {
      uTime: { value: 0 },
      uResolution: { value: new THREE.Vector2(width, height) },
      uMouse: { value: mouse.current.clone() },
    };

    const material = new THREE.ShaderMaterial({
      transparent: true,
      uniforms,
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        precision highp float;
        varying vec2 vUv;
        uniform vec2 uResolution;
        uniform vec2 uMouse;
        uniform float uTime;

        // Simple procedural water-like ripple using sin waves
        float ripple(vec2 p, vec2 c, float t) {
          float d = distance(p, c);
          return 0.03 * sin(40.0 * d - 1.6 * t) / (1.0 + 20.0 * d);
        }

        void main() {
          vec2 uv = vUv;
          vec2 m = uMouse;
          float t = uTime;

          float r = ripple(uv, m, t)
                  + ripple(uv, vec2(0.2+0.1*sin(t*0.2), 0.3), t*0.8)
                  + ripple(uv, vec2(0.8, 0.7+0.1*cos(t*0.15)), t*0.9);

          // Subtle light/dark variation for water sheen
          vec3 base = vec3(0.0, 0.0, 0.0);
          vec3 glow = vec3(1.0);
          float sheen = 0.25 + 0.75 * smoothstep(0.0, 1.0, r + 0.02);
          vec3 color = mix(base, glow, sheen) * 0.12; // keep subtle

          gl_FragColor = vec4(color, 1.0);
        }
      `,
    });

    const geom = new THREE.PlaneGeometry(2, 2);
    const mesh = new THREE.Mesh(geom, material);
    scene.add(mesh);

    const onResize = () => {
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      uniforms.uResolution.value.set(w, h);
      renderer.setSize(w, h);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = mount.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      mouse.current.set(x, 1.0 - y);
      (uniforms.uMouse.value as THREE.Vector2).copy(mouse.current);
    };

    let raf = 0;
    const clock = new THREE.Clock();
    const tick = () => {
      uniforms.uTime.value = clock.getElapsedTime();
      renderer.render(scene, camera);
      raf = requestAnimationFrame(tick);
    };
    tick();

    window.addEventListener("resize", onResize);
    mount.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      mount.removeEventListener("pointermove", onPointerMove);
      renderer.dispose();
      mount.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} className="absolute inset-0 -z-10" aria-hidden />;
}



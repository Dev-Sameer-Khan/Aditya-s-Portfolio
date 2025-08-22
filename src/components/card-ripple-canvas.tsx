"use client";

import * as React from "react";
import * as THREE from "three";
import { motion, useAnimation } from "framer-motion";
import { gsap } from "gsap";

export interface CardRippleHandle {
  triggerRipple: (x?: number, y?: number) => void;
}

interface CardRippleCanvasProps {
  speed?: number;
  strength?: number;
}

export const CardRippleCanvas = React.forwardRef<CardRippleHandle, CardRippleCanvasProps>(
  function CardRippleCanvas({ speed = 0.6, strength = 0.4 }, ref) {
    const mountRef = React.useRef<HTMLDivElement | null>(null);
    const controls = useAnimation();
    const uniformsRef = React.useRef<Record<string, THREE.IUniform> | null>(null);

    React.useEffect(() => {
      const mount = mountRef.current;
      if (!mount) return;

      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
      const w = mount.clientWidth, h = mount.clientHeight;
      renderer.setSize(w, h);
      mount.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
      const uniforms: Record<string, THREE.IUniform> = {
        uTime: { value: 0 },
        uRes: { value: new THREE.Vector2(w, h) },
        uSpeed: { value: speed },
        uStrength: { value: strength },
        uFlow: { value: new THREE.Vector2(0.7, 0.6) },
        uPulse: { value: 0 },
        uRippleCenter: { value: new THREE.Vector2(0.5, 0.5) },
        uRippleRadius: { value: 0.0 },
        uRippleAmp: { value: 0.0 },
      };
      uniformsRef.current = uniforms;

      const material = new THREE.ShaderMaterial({
        transparent: true,
        depthTest: false,
        uniforms,
        vertexShader: `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = vec4(position,1.0);
          }
        `,
        fragmentShader: `
          precision highp float;
          varying vec2 vUv;
          uniform vec2 uRes;
          uniform float uTime;
          uniform float uSpeed;
          uniform float uStrength;
          uniform vec2 uFlow;
          uniform float uPulse;
          uniform vec2 uRippleCenter;
          uniform float uRippleRadius;
          uniform float uRippleAmp;

          float flow(vec2 p, float t) {
            float v = 0.0;
            v += sin((p.y*14.0 - t*1.2)) * 0.35;
            v += sin((p.y*22.0 + t*1.6) + p.x*2.0) * 0.25;
            v += sin((p.y*36.0 - t*2.2) - p.x*3.0) * 0.15;
            return v;
          }

          float ripple(vec2 p, vec2 c, float radius, float amp) {
            vec2 d = p - c;
            float dist = length(d);
            float edge = smoothstep(radius, radius - 0.08, dist);
            float w = sin(36.0*(dist - radius)) * edge * amp;
            return w;
          }
          
          void main() {
            vec2 uv = vUv;
            float t = uTime * uSpeed;
            uv += normalize(uFlow) * t * 0.06;
            float f = flow(uv, t);
            float r = ripple(vUv, uRippleCenter, uRippleRadius, uRippleAmp);
            float pulse = smoothstep(0.0, 1.0, uPulse);
            float alpha = (0.10 + 0.45*uStrength + 0.22*pulse) * (f*0.25 + 0.75) + 0.25*abs(r);
            alpha = clamp(alpha, 0.0, 0.45);
            vec3 tint = vec3(1.0);
            gl_FragColor = vec4(tint * 0.10, alpha);
          }
        `,
      });

      const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
      scene.add(quad);

      const onResize = () => {
        const nw = mount.clientWidth, nh = mount.clientHeight;
        (uniforms.uRes.value as THREE.Vector2).set(nw, nh);
        renderer.setSize(nw, nh);
      };
      window.addEventListener('resize', onResize);

      const clock = new THREE.Clock();
      let raf = 0;
      const tick = () => {
        uniforms.uTime.value = clock.getElapsedTime();
        renderer.render(scene, camera);
        raf = requestAnimationFrame(tick);
      };
      tick();

      return () => {
        cancelAnimationFrame(raf);
        window.removeEventListener('resize', onResize);
        renderer.dispose();
        mount.removeChild(renderer.domElement);
      };
    }, [speed, strength]);

    React.useImperativeHandle(ref, () => ({
      triggerRipple: (x = 0.5, y = 0.5) => {
        const uniforms = uniformsRef.current;
        if (!uniforms) return;

        (uniforms.uRippleCenter.value as THREE.Vector2).set(x, 1.0 - y);

        const tl = gsap.timeline();
        tl.to(uniforms.uRippleRadius, { value: 0.0, duration: 0 });
        tl.to(uniforms.uRippleAmp, { value: 0.9, duration: 0.15, ease: 'power2.out' }, 0);
        tl.to(uniforms.uRippleRadius, { value: 0.85, duration: 1, ease: 'power3.out' }, 0);
        tl.to(uniforms.uRippleAmp, { value: 0.0, duration: 0.9, ease: 'power2.in' }, 0.15);

        controls.start({
          opacity: [0.15, 0.4, 0],
          transition: { duration: 1.2, ease: "easeOut" }
        });
      }
    }), [controls]);

    return (
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div ref={mountRef} className="absolute inset-0" />
        <motion.div
          animate={controls}
          className="absolute inset-y-0 -skew-x-6 w-1/2"
          style={{ background: "radial-gradient(40% 60% at 50% 50%, white, transparent)" }}
        />
      </div>
    );
  }
);

"use client";

import * as React from "react";
import * as THREE from "three";

interface LiquidShaderCanvasProps {
  intensity?: number; // 0..1
}

export function LiquidShaderCanvas({ intensity = 0 }: LiquidShaderCanvasProps) {
  const mountRef = React.useRef<HTMLDivElement | null>(null);
  const uniformsRef = React.useRef<Record<string, THREE.IUniform> | null>(null);

  React.useEffect(() => {
    const mount = mountRef.current; if (!mount) return;
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    const width = mount.clientWidth;
    const height = mount.clientHeight;
    renderer.setSize(width, height);
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const uniforms: Record<string, THREE.IUniform> = {
      uTime: { value: 0 },
      uResolution: { value: new THREE.Vector2(width, height) },
      uIntensity: { value: intensity },
    };
    uniformsRef.current = uniforms;

    const material = new THREE.ShaderMaterial({
      transparent: true,
      depthTest: false,
      uniforms,
      vertexShader: `
        varying vec2 vUv;
        void main(){ vUv = uv; gl_Position = vec4(position, 1.0); }
      `,
      fragmentShader: `
        precision highp float;
        varying vec2 vUv;
        uniform vec2 uResolution;
        uniform float uTime;
        uniform float uIntensity; // 0..1

        // Simple domain-warped sine noise to emulate liquid
        float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float noise(in vec2 p){
          vec2 i = floor(p);
          vec2 f = fract(p);
          float a = hash(i);
          float b = hash(i + vec2(1.0,0.0));
          float c = hash(i + vec2(0.0,1.0));
          float d = hash(i + vec2(1.0,1.0));
          vec2 u = f*f*(3.0-2.0*f);
          return mix(a,b,u.x)+ (c-a)*u.y*(1.0-u.x) + (d-b)*u.x*u.y;
        }

        void main(){
          vec2 uv = vUv * 3.0;
          float t = uTime * 0.4;
          // domain warp
          vec2 q = vec2( noise(uv + vec2(0.0, t)), noise(uv + vec2(5.2, -t)) );
          vec2 r = vec2( noise(uv + 4.0*q + vec2(1.7,9.2) + t), noise(uv + 4.0*q + vec2(8.3,2.8) - t) );
          float n = noise(uv + 4.0*r);

          float intensity = clamp(uIntensity, 0.0, 1.0);
          float alpha = smoothstep(0.0, 1.0, intensity) * 0.35; // cap opacity
          vec3 color = mix(vec3(0.0), vec3(1.0), n * 0.2 + intensity * 0.3);
          gl_FragColor = vec4(color, alpha);
        }
      `,
    });

    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2,2), material);
    scene.add(mesh);

    const onResize = () => {
      const w = mount.clientWidth, h = mount.clientHeight;
      (uniforms.uResolution.value as THREE.Vector2).set(w, h);
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock(); let raf = 0;
    const tick = () => { uniforms.uTime.value = clock.getElapsedTime(); renderer.render(scene, camera); raf = requestAnimationFrame(tick); };
    tick();

    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', onResize); renderer.dispose(); mount.removeChild(renderer.domElement); };
  }, []);

  React.useEffect(() => {
    if (uniformsRef.current) uniformsRef.current.uIntensity.value = intensity;
  }, [intensity]);

  return <div ref={mountRef} className="absolute inset-0 -z-10" aria-hidden />;
}



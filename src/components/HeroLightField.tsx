"use client";

import React, { useEffect, useRef, useState } from "react";

interface HeroLightFieldProps {
  paused?: boolean;
}

export function HeroLightField({ paused = false }: HeroLightFieldProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglReady, setWebglReady] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isMobileViewport =
      window.innerWidth < 768 ||
      window.matchMedia("(pointer: coarse)").matches;
    if (prefersReduced || paused || isMobileViewport) {
      setWebglReady(false);
      return;
    }

    let rafId = 0;
    let idleId: number | null = null;
    let timeoutId: ReturnType<typeof setTimeout> | null = null;
    let disposed = false;
    let renderer: import("three").WebGLRenderer | null = null;
    let bgGeo: import("three").PlaneGeometry | null = null;
    let bgMat: import("three").ShaderMaterial | null = null;
    let particleGeo: import("three").BufferGeometry | null = null;
    let particleMat: import("three").PointsMaterial | null = null;
    let fallbackWireGeo: import("three").EdgesGeometry | null = null;
    let fallbackWireMat: import("three").LineBasicMaterial | null = null;
    let gltfDisposables: Array<{ dispose: () => void }> = [];
    let observer: IntersectionObserver | null = null;
    let isVisible = true;
    let cleanupListeners: (() => void) | undefined;

    const pointer = { x: 0.5, y: 0.5, targetX: 0.5, targetY: 0.5 };

    const teardownWebGL = () => {
      cancelAnimationFrame(rafId);
      observer?.disconnect();
      cleanupListeners?.();
      bgGeo?.dispose();
      bgMat?.dispose();
      particleGeo?.dispose();
      particleMat?.dispose();
      fallbackWireGeo?.dispose();
      fallbackWireMat?.dispose();
      gltfDisposables.forEach((d) => d.dispose());
      gltfDisposables = [];
      if (renderer) {
        renderer.dispose();
        renderer.domElement.remove();
        renderer = null;
      }
      setWebglReady(false);
    };

    async function init() {
      try {
        if (disposed || !container) return;

        const testCanvas = document.createElement("canvas");
        const gl = (testCanvas.getContext("webgl2") ||
          testCanvas.getContext("webgl")) as WebGLRenderingContext | null;
        if (!gl) {
          setWebglReady(false);
          return;
        }

        const debugInfo = gl.getExtension("WEBGL_debug_renderer_info");
        if (debugInfo) {
          const rendererName = String(
            gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL) || ""
          ).toLowerCase();
          if (
            rendererName.includes("swiftshader") ||
            rendererName.includes("llvmpipe") ||
            rendererName.includes("software")
          ) {
            setWebglReady(false);
            return;
          }
        }

        const [THREE, { GLTFLoader }] = await Promise.all([
          import("three"),
          import("three/examples/jsm/loaders/GLTFLoader.js"),
        ]);
        if (disposed || !container) return;

        // 1. Background Custom GLSL Atmospheric Field
        const bgScene = new THREE.Scene();
        const bgCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

        // 2. Foreground 3D Blender GLB Scene + Dynamic Lighting & Particles
        const fgScene = new THREE.Scene();
        const fgCamera = new THREE.PerspectiveCamera(
          38,
          container.clientWidth / Math.max(container.clientHeight, 1),
          0.1,
          50
        );
        fgCamera.position.set(0, 0.08, 5.8);

        renderer = new THREE.WebGLRenderer({
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        });
        renderer.autoClear = false;
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
        renderer.setSize(container.clientWidth, container.clientHeight);
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.15;
        renderer.domElement.style.width = "100%";
        renderer.domElement.style.height = "100%";
        renderer.domElement.style.display = "block";
        container.appendChild(renderer.domElement);

        const uniforms = {
          uTime: { value: 0 },
          uResolution: {
            value: new THREE.Vector2(
              container.clientWidth,
              container.clientHeight
            ),
          },
          uMouse: { value: new THREE.Vector2(0.5, 0.5) },
          uScroll: { value: 0 },
        };

        const vertexShader = `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = vec4(position, 1.0);
          }
        `;

        const fragmentShader = `
          precision mediump float;
          varying vec2 vUv;
          uniform float uTime;
          uniform vec2 uResolution;
          uniform vec2 uMouse;
          uniform float uScroll;

          float hash(vec2 p) {
            return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
          }

          float noise(vec2 p) {
            vec2 i = floor(p);
            vec2 f = fract(p);
            vec2 u = f * f * (3.0 - 2.0 * f);
            return mix(
              mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
              mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
              u.y
            );
          }

          float fbm(vec2 p) {
            float v = 0.0;
            float a = 0.5;
            for (int i = 0; i < 3; i++) {
              v += a * noise(p);
              p *= 2.02;
              a *= 0.5;
            }
            return v;
          }

          void main() {
            vec2 st = vUv;
            float aspect = uResolution.x / max(uResolution.y, 1.0);
            vec2 p = vec2((st.x - 0.5) * aspect, st.y - 0.5);
            vec2 m = vec2((uMouse.x - 0.5) * aspect, (1.0 - uMouse.y) - 0.5);

            float t = uTime * 0.14;
            float field = fbm(p * 2.1 + vec2(t, -t * 0.6 + uScroll * 0.4));
            float ripple = fbm(p * 3.0 - m * 0.4 + field * 0.6);

            vec2 focus = vec2(0.28 * aspect, 0.06 - uScroll * 0.15) + m * 0.18;
            float dist = length(p - focus);
            float light = smoothstep(1.05, 0.08, dist + ripple * 0.22);

            float ring = smoothstep(0.012, 0.0, abs(fract(dist * 5.0 - field * 0.35) - 0.5) - 0.485);

            vec3 obsidian = vec3(0.043, 0.043, 0.051);
            vec3 slate = vec3(0.09, 0.09, 0.11);
            vec3 bronze = vec3(0.784, 0.663, 0.494);
            vec3 ivory = vec3(0.949, 0.937, 0.914);

            vec3 col = mix(obsidian, slate, field * 0.65);
            col += bronze * light * 0.22;
            col += ivory * ring * 0.055 * light;

            float grain = (hash(st * uResolution + fract(uTime) * 100.0) - 0.5) * 0.024;
            col += grain;

            gl_FragColor = vec4(col, 1.0);
          }
        `;

        bgGeo = new THREE.PlaneGeometry(2, 2);
        bgMat = new THREE.ShaderMaterial({
          vertexShader,
          fragmentShader,
          uniforms,
          depthWrite: false,
          depthTest: false,
        });
        bgScene.add(new THREE.Mesh(bgGeo, bgMat));

        // Studio PBR Lighting Rig
        const ambientLight = new THREE.AmbientLight(0xf2efe9, 0.65);
        const keyLight = new THREE.DirectionalLight(0xf2efe9, 2.4);
        keyLight.position.set(4, 5, 4);
        const bronzeRim = new THREE.PointLight(0xc8a97e, 6.5, 16);
        bronzeRim.position.set(-2.5, -1.8, 3.2);
        const backLight = new THREE.DirectionalLight(0xc8a97e, 1.4);
        backLight.position.set(-4, 3, -3);
        fgScene.add(ambientLight, keyLight, bronzeRim, backLight);

        // Subtle drifting spatial dust particles (140 vertices, 1 draw call)
        const count = 140;
        const positions = new Float32Array(count * 3);
        for (let i = 0; i < count; i++) {
          positions[i * 3] = (Math.random() - 0.5) * 9.5;
          positions[i * 3 + 1] = (Math.random() - 0.5) * 5.5;
          positions[i * 3 + 2] = (Math.random() - 0.5) * 4.0 - 0.5;
        }
        particleGeo = new THREE.BufferGeometry();
        particleGeo.setAttribute(
          "position",
          new THREE.BufferAttribute(positions, 3)
        );
        particleMat = new THREE.PointsMaterial({
          color: 0xc8a97e,
          size: 0.026,
          transparent: true,
          opacity: 0.42,
        });
        const particles = new THREE.Points(particleGeo, particleMat);
        fgScene.add(particles);

        // Sculpture Holder (loads Blender studio-prism.glb, falls back to procedural wireframe)
        const sculpture = new THREE.Group();
        sculpture.position.set(1.38, 0.14, 0);
        fgScene.add(sculpture);

        const baseOcta = new THREE.OctahedronGeometry(1.05, 0);
        fallbackWireGeo = new THREE.EdgesGeometry(baseOcta);
        baseOcta.dispose();
        fallbackWireMat = new THREE.LineBasicMaterial({
          color: 0xc8a97e,
          transparent: true,
          opacity: 0.25,
        });
        const fallbackMesh = new THREE.LineSegments(
          fallbackWireGeo,
          fallbackWireMat
        );
        sculpture.add(fallbackMesh);

        const loader = new GLTFLoader();
        loader.load(
          "/models/studio-prism.glb",
          (gltf) => {
            if (disposed) return;
            sculpture.remove(fallbackMesh);
            gltf.scene.scale.setScalar(1.05);
            gltf.scene.traverse((obj) => {
              const mesh = obj as import("three").Mesh;
              if (mesh.isMesh) {
                if (mesh.geometry) gltfDisposables.push(mesh.geometry);
                if (Array.isArray(mesh.material)) {
                  mesh.material.forEach((m) => gltfDisposables.push(m));
                } else if (mesh.material) {
                  gltfDisposables.push(mesh.material);
                }
              }
            });
            sculpture.add(gltf.scene);
          },
          undefined,
          () => {
            // Keep procedural fallback silently if GLB fails to load
          }
        );

        // First-frame budget check
        const t0 = performance.now();
        renderer.clear();
        renderer.render(bgScene, bgCamera);
        renderer.clearDepth();
        renderer.render(fgScene, fgCamera);
        if (performance.now() - t0 > 32) {
          teardownWebGL();
          return;
        }

        setWebglReady(true);

        const handlePointerMove = (e: PointerEvent) => {
          const rect = container.getBoundingClientRect();
          if (!rect.width || !rect.height) return;
          pointer.targetX = (e.clientX - rect.left) / rect.width;
          pointer.targetY = (e.clientY - rect.top) / rect.height;
        };

        const handleResize = () => {
          if (!container || !renderer || !bgMat) return;
          const w = container.clientWidth;
          const h = container.clientHeight;
          renderer.setSize(w, h);
          bgMat.uniforms.uResolution.value.set(w, h);
          fgCamera.aspect = w / Math.max(h, 1);
          fgCamera.updateProjectionMatrix();
        };

        window.addEventListener("pointermove", handlePointerMove, {
          passive: true,
        });
        window.addEventListener("resize", handleResize, { passive: true });
        cleanupListeners = () => {
          window.removeEventListener("pointermove", handlePointerMove);
          window.removeEventListener("resize", handleResize);
        };

        observer = new IntersectionObserver(
          (entries) => {
            isVisible = entries[0]?.isIntersecting ?? true;
          },
          { threshold: 0.05 }
        );
        observer.observe(container);

        const clock = new THREE.Clock();
        let lastFrame = 0;
        const renderLoop = (now: number) => {
          if (disposed) return;
          rafId = requestAnimationFrame(renderLoop);
          if (!isVisible || document.hidden) return;
          if (now - lastFrame < 20) return;
          lastFrame = now;

          const elapsed = clock.getElapsedTime();
          const scrollNorm = Math.min(1, window.scrollY / 900);

          pointer.x += (pointer.targetX - pointer.x) * 0.06;
          pointer.y += (pointer.targetY - pointer.y) * 0.06;

          if (bgMat) {
            bgMat.uniforms.uTime.value = elapsed;
            bgMat.uniforms.uMouse.value.set(pointer.x, pointer.y);
            bgMat.uniforms.uScroll.value = scrollNorm;
          }

          sculpture.rotation.y = elapsed * 0.16 + (pointer.x - 0.5) * 0.55;
          sculpture.rotation.x =
            Math.sin(elapsed * 0.3) * 0.16 +
            (pointer.y - 0.5) * 0.35 +
            scrollNorm * 0.45;
          sculpture.position.y = 0.14 + Math.sin(elapsed * 0.55) * 0.07;

          fgCamera.position.x = (pointer.x - 0.5) * 0.35;
          fgCamera.position.y = 0.08 + (0.5 - pointer.y) * 0.25 - scrollNorm * 0.35;
          fgCamera.lookAt(0.55, 0, 0);

          particles.rotation.y = elapsed * 0.025;
          particles.rotation.x = scrollNorm * 0.12;

          renderer?.clear();
          renderer?.render(bgScene, bgCamera);
          renderer?.clearDepth();
          renderer?.render(fgScene, fgCamera);
        };
        rafId = requestAnimationFrame(renderLoop);
      } catch {
        setWebglReady(false);
      }
    }

    const scheduleInit = () => {
      if (typeof window.requestIdleCallback === "function") {
        idleId = window.requestIdleCallback(() => void init(), {
          timeout: 1200,
        });
      } else {
        timeoutId = setTimeout(() => void init(), 450);
      }
    };
    scheduleInit();

    return () => {
      disposed = true;
      if (idleId !== null && typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(idleId);
      }
      if (timeoutId !== null) clearTimeout(timeoutId);
      teardownWebGL();
    };
  }, [paused]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Static / Reduced-Motion / Fallback Architectural Frame */}
      <div
        className={`absolute inset-0 transition-opacity duration-700 ${
          webglReady ? "opacity-0" : "opacity-100"
        }`}
        style={{
          background:
            "radial-gradient(ellipse 68% 58% at 72% 42%, rgba(200, 169, 126, 0.14), rgba(19, 19, 23, 0.92) 56%, #0B0B0D 100%)",
        }}
      >
        <svg
          className="h-full w-full opacity-20"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="drafting-grid"
              width="72"
              height="72"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 72 0 L 0 0 0 72"
                fill="none"
                stroke="#F2EFE9"
                strokeOpacity="0.14"
                strokeWidth="0.6"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#drafting-grid)" />
        </svg>
      </div>
    </div>
  );
}

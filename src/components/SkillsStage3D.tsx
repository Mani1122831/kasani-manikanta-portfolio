"use client";

import React, { useEffect, useRef, useState } from "react";

interface SkillsStage3DProps {
  activeDomainId: string;
  domainIndex: string;
  domainTitle: string;
  itemCount: number;
}

const domainShapeMap: Record<string, number> = {
  programming: 0,
  frontend: 1,
  "ai-ml": 2,
  genai: 3,
  cloud: 4,
  tools: 5,
  "cs-fundamentals": 6,
};

export function SkillsStage3D({
  activeDomainId,
  domainIndex,
  domainTitle,
  itemCount,
}: SkillsStage3DProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const shapeIdxRef = useRef<number>(domainShapeMap[activeDomainId] ?? 0);
  const [webglActive, setWebglActive] = useState(false);

  useEffect(() => {
    shapeIdxRef.current = domainShapeMap[activeDomainId] ?? 0;
  }, [activeDomainId]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isMobile =
      window.innerWidth < 768 ||
      window.matchMedia("(pointer: coarse)").matches;
    if (prefersReduced || isMobile) {
      setWebglActive(false);
      return;
    }

    let disposed = false;
    let rafId = 0;
    let renderer: import("three").WebGLRenderer | null = null;
    let observer: IntersectionObserver | null = null;
    let isVisible = false;
    const disposables: Array<{ dispose: () => void }> = [];

    async function setup() {
      if (disposed || !host) return;
      const testCanvas = document.createElement("canvas");
      const gl = (testCanvas.getContext("webgl2") ||
        testCanvas.getContext("webgl")) as WebGLRenderingContext | null;
      if (!gl) return;

      const debugInfo = gl.getExtension("WEBGL_debug_renderer_info");
      if (debugInfo) {
        const name = String(
          gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL) || ""
        ).toLowerCase();
        if (
          name.includes("swiftshader") ||
          name.includes("llvmpipe") ||
          name.includes("software")
        ) {
          return;
        }
      }

      const THREE = await import("three");
      if (disposed || !host) return;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(
        36,
        host.clientWidth / Math.max(host.clientHeight, 1),
        0.1,
        30
      );
      camera.position.set(0, 0, 4.4);

      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.setSize(host.clientWidth, host.clientHeight);
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";
      host.appendChild(renderer.domElement);

      const geometries = [
        new THREE.BoxGeometry(1.35, 1.35, 1.35),
        new THREE.OctahedronGeometry(1.15, 0),
        new THREE.IcosahedronGeometry(1.1, 1),
        new THREE.TorusKnotGeometry(0.75, 0.22, 64, 10),
        new THREE.DodecahedronGeometry(1.1, 0),
        new THREE.CylinderGeometry(0.85, 0.85, 1.3, 8),
        new THREE.IcosahedronGeometry(1.12, 0),
      ];

      const wireMat = new THREE.LineBasicMaterial({
        color: 0xc8a97e,
        transparent: true,
        opacity: 0.72,
      });
      const nodeMat = new THREE.PointsMaterial({
        color: 0xf2efe9,
        size: 0.075,
        transparent: true,
        opacity: 0.9,
      });
      disposables.push(wireMat, nodeMat);

      const meshes = geometries.map((g, idx) => {
        const edgeGeo = new THREE.EdgesGeometry(g);
        const line = new THREE.LineSegments(edgeGeo, wireMat);
        const pts = new THREE.Points(g, nodeMat);
        const grp = new THREE.Group();
        grp.add(line, pts);
        grp.visible = idx === shapeIdxRef.current;
        scene.add(grp);
        disposables.push(g, edgeGeo);
        return grp;
      });

      const ringGeo = new THREE.TorusGeometry(1.48, 0.008, 8, 64);
      const ringMat = new THREE.MeshBasicMaterial({
        color: 0xf2efe9,
        transparent: true,
        opacity: 0.22,
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.x = Math.PI * 0.4;
      scene.add(ring);
      disposables.push(ringGeo, ringMat);

      setWebglActive(true);

      const clock = new THREE.Clock();
      let lastFrame = 0;
      const tick = (now: number) => {
        if (disposed) return;
        rafId = requestAnimationFrame(tick);
        if (!isVisible || document.hidden) return;
        if (now - lastFrame < 24) return;
        lastFrame = now;

        const t = clock.getElapsedTime();
        const activeIdx = shapeIdxRef.current;
        meshes.forEach((m, idx) => {
          m.visible = idx === activeIdx;
          if (m.visible) {
            m.rotation.y = t * 0.42;
            m.rotation.x = Math.sin(t * 0.4) * 0.28;
          }
        });
        ring.rotation.z = -t * 0.22;
        renderer?.render(scene, camera);
      };
      rafId = requestAnimationFrame(tick);
    }

    observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? false;
        if (isVisible && !renderer && !disposed) {
          void setup();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(host);

    return () => {
      disposed = true;
      observer?.disconnect();
      cancelAnimationFrame(rafId);
      disposables.forEach((d) => d.dispose());
      if (renderer) {
        renderer.dispose();
        renderer.domElement.remove();
      }
    };
  }, []);

  return (
    <div className="relative h-44 w-full overflow-hidden rounded-xl border border-[var(--hairline)] bg-[var(--bg-obsidian)] sm:h-52">
      <div ref={hostRef} aria-hidden="true" className="absolute inset-0" />
      {/* Static / Mobile SVG Geometric Fallback */}
      {!webglActive && (
        <div
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center opacity-45"
        >
          <svg width="132" height="132" viewBox="0 0 132 132" fill="none">
            <circle
              cx="66"
              cy="66"
              r="54"
              stroke="#C8A97E"
              strokeOpacity="0.45"
              strokeDasharray="4 4"
            />
            <polygon
              points="66,18 108,42 108,90 66,114 24,90 24,42"
              stroke="#F2EFE9"
              strokeOpacity="0.5"
              strokeWidth="1.2"
            />
            <polygon
              points="66,34 94,50 94,82 66,98 38,82 38,50"
              stroke="#C8A97E"
              strokeOpacity="0.8"
              strokeWidth="1.2"
            />
          </svg>
        </div>
      )}
      <div className="pointer-events-none relative z-10 flex h-full flex-col justify-between p-4 font-mono-tech text-[11px]">
        <div className="flex items-center justify-between text-[var(--ink-ash)]">
          <span>3D TOPOLOGY · DOMAIN {domainIndex}</span>
          <span>{itemCount} VERIFIED</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-[var(--ink-ivory)]">{domainTitle}</span>
          <span className="text-[var(--accent-bronze)]">
            {webglActive ? "WebGL interactive" : "Architectural vector"}
          </span>
        </div>
      </div>
    </div>
  );
}

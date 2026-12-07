import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

function createWireframeShell(radius, ringCount, segments, colorHex, opacity) {
  const shellGroup = new THREE.Group();
  const material = new THREE.LineBasicMaterial({
    color: colorHex,
    transparent: true,
    opacity,
  });

  // Parametric latitude/meridian contour lines for sweeping architectural wave look
  for (let i = 0; i < ringCount; i += 1) {
    const t = (i / (ringCount - 1)) * Math.PI - Math.PI / 2;
    const ringRadius = Math.cos(t) * radius;
    const y = Math.sin(t) * radius;
    if (ringRadius < 0.05) continue;

    const points = [];
    for (let j = 0; j <= segments; j += 1) {
      const theta = (j / segments) * Math.PI * 2;
      const wave = Math.sin(theta * 3 + t * 2) * 0.08;
      points.push(
        new THREE.Vector3(
          Math.cos(theta) * (ringRadius + wave),
          y,
          Math.sin(theta) * (ringRadius + wave)
        )
      );
    }

    const geometry = new THREE.BufferGeometry().setFromPoints(points);
    const line = new THREE.Line(geometry, material);
    shellGroup.add(line);
  }

  return { shellGroup, material };
}

export default function Hero3DCanvas() {
  const containerRef = useRef(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || window.innerWidth < 768) {
      return undefined;
    }

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return undefined;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    camera.position.set(0, 0, 7.6);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Primary sweeping amber wireframe shell
    const primary = createWireframeShell(2.65, 34, 96, 0xf59e0b, 0.48);
    primary.shellGroup.position.set(0.35, 0.15, 0);
    primary.shellGroup.rotation.set(0.45, 0.25, -0.35);
    rootGroup.add(primary.shellGroup);

    // Secondary intersecting deep-amber contour shell
    const secondary = createWireframeShell(2.05, 26, 84, 0xd97706, 0.34);
    secondary.shellGroup.position.set(1.65, -0.85, -0.6);
    secondary.shellGroup.rotation.set(-0.55, 0.4, 0.45);
    rootGroup.add(secondary.shellGroup);

    // Subtle warm amber particle dust
    const particleCount = 140;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i += 1) {
      const r = 1.6 + Math.random() * 2.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      particlePositions[i * 3] = r * Math.sin(phi) * Math.cos(theta) + 0.5;
      particlePositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      particlePositions[i * 3 + 2] = r * Math.cos(phi);
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0xfbbf24,
      size: 0.032,
      transparent: true,
      opacity: 0.45,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    rootGroup.add(particles);

    const updateSize = () => {
      const width = container.clientWidth || 1;
      const height = container.clientHeight || 1;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };

    updateSize();
    const resizeObserver = new ResizeObserver(updateSize);
    resizeObserver.observe(container);

    let targetRotX = 0;
    let targetRotY = 0;
    const onPointerMove = (event) => {
      const nx = (event.clientX / window.innerWidth) * 2 - 1;
      const ny = (event.clientY / window.innerHeight) * 2 - 1;
      targetRotY = nx * 0.16;
      targetRotX = ny * 0.1;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    let isVisible = true;
    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(container);

    let frameId = null;
    const clock = new THREE.Clock();

    const animate = () => {
      frameId = window.requestAnimationFrame(animate);
      if (!isVisible || document.hidden) return;

      const t = clock.getElapsedTime();
      rootGroup.rotation.y += (targetRotY - rootGroup.rotation.y) * 0.035;
      rootGroup.rotation.x += (targetRotX - rootGroup.rotation.x) * 0.035;

      primary.shellGroup.rotation.y = 0.25 + t * 0.045;
      primary.shellGroup.rotation.z = -0.35 + Math.sin(t * 0.18) * 0.06;

      secondary.shellGroup.rotation.y = 0.4 - t * 0.038;
      secondary.shellGroup.rotation.x = -0.55 + Math.cos(t * 0.15) * 0.05;

      particles.rotation.y = t * 0.02;

      renderer.render(scene, camera);
    };

    frameId = window.requestAnimationFrame(animate);

    return () => {
      if (frameId !== null) window.cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      window.removeEventListener('pointermove', onPointerMove);

      primary.shellGroup.traverse((child) => {
        if (child.geometry) child.geometry.dispose();
      });
      primary.material.dispose();

      secondary.shellGroup.traverse((child) => {
        if (child.geometry) child.geometry.dispose();
      });
      secondary.material.dispose();

      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglFailed) return null;

  return <div ref={containerRef} className="ent-hero-3d-canvas" aria-hidden="true" />;
}

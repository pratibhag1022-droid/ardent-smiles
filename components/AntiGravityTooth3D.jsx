'use client';

import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';

export default function AntiGravityTooth3D({ className = '' }) {
  const mountRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const width = mount.clientWidth || 340;
    const height = mount.clientHeight || 380;

    // 1. Scene, Camera, Renderer
    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 0, 5.6);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.35;
    mount.appendChild(renderer.domElement);

    // 2. Lighting Setup for Luminous Pearl-White Enamel with Golden Rim
    // Key Light (pure white main directional light)
    const keyLight = new THREE.DirectionalLight(0xffffff, 3.2);
    keyLight.position.set(4, 5, 5);
    scene.add(keyLight);

    // Top Overhead Light (illuminates the occlusal table cusps brilliantly)
    const topLight = new THREE.DirectionalLight(0xffffff, 2.8);
    topLight.position.set(0, 8, 2);
    scene.add(topLight);

    // Fill Light (soft cyan-blue fill matching dental clinic theme)
    const fillLight = new THREE.DirectionalLight(0x7dd3fc, 1.8);
    fillLight.position.set(-5, 2, 3);
    scene.add(fillLight);

    // Golden Rim Backlight (produces the warm golden rim glow seen in Image 2)
    const rimLight = new THREE.PointLight(0xf5cb5b, 5.0, 12);
    rimLight.position.set(-2, 0, -2);
    scene.add(rimLight);

    // Ambient Navy Light
    const ambientLight = new THREE.AmbientLight(0x0f2b48, 2.2);
    scene.add(ambientLight);

    // 3. Main Group for zero-gravity levitation
    const toothGroup = new THREE.Group();
    scene.add(toothGroup);

    // 4. Procedural Watertight White Molar Geometry with Correct Outward Normals
    function createWhiteMolarGeometry() {
      const geom = new THREE.BufferGeometry();
      const vertices = [];
      const indices = [];
      const uvs = [];

      const radialSegments = 40;
      const occlusalRings = 4;
      const crownRings = 16;
      const rootRings = 18;

      // 4.1 Occlusal Table (Top of tooth with 4 rounded anatomical cusps)
      const centerIdx = 0;
      vertices.push(0, 0.95, 0);
      uvs.push(0.5, 0.5);

      for (let o = 1; o <= occlusalRings; o++) {
        const t = o / occlusalRings;
        const ringRadius = t * 0.76;

        for (let s = 0; s < radialSegments; s++) {
          const angle = (s / radialSegments) * Math.PI * 2;
          const cosA = Math.cos(angle);
          const sinA = Math.sin(angle);

          const squircle = Math.pow(Math.abs(cosA), 3.2) + Math.pow(Math.abs(sinA), 3.2);
          const rScale = 1.0 / Math.pow(squircle, 0.22);

          const x = cosA * ringRadius * rScale;
          const z = sinA * ringRadius * rScale * 0.92;

          const cuspPattern = Math.sin(angle * 2);
          const cuspHeight = Math.pow(t, 1.4) * 0.22 * Math.abs(cuspPattern);
          const y = 0.95 - (1.0 - t) * 0.08 + cuspHeight;

          vertices.push(x, y, z);
          uvs.push(0.5 + x / 1.6, 0.5 + z / 1.6);
        }
      }

      // Connect occlusal center to first ring (Normals point UP +Y)
      for (let s = 0; s < radialSegments; s++) {
        const nextS = (s + 1) % radialSegments;
        indices.push(centerIdx, 1 + nextS, 1 + s);
      }

      // Connect occlusal concentric rings (Normals point UP +Y)
      for (let o = 1; o < occlusalRings; o++) {
        const ring1 = 1 + (o - 1) * radialSegments;
        const ring2 = 1 + o * radialSegments;
        for (let s = 0; s < radialSegments; s++) {
          const nextS = (s + 1) % radialSegments;
          const a = ring1 + s;
          const b = ring2 + s;
          const c = ring2 + nextS;
          const d = ring1 + nextS;
          indices.push(a, c, b);
          indices.push(a, d, c);
        }
      }

      // 4.2 Crown Side Walls (from outermost occlusal ring down to cervix)
      const outerOccRingStart = 1 + (occlusalRings - 1) * radialSegments;
      const crownBodyStartIdx = vertices.length / 3;

      for (let r = 1; r <= crownRings; r++) {
        const t = r / crownRings;
        const y = 1.05 * (1.0 - t) + 0.04 * t;
        const bulge = 0.82 + 0.28 * Math.sin(t * Math.PI * 0.85);

        for (let s = 0; s < radialSegments; s++) {
          const angle = (s / radialSegments) * Math.PI * 2;
          const cosA = Math.cos(angle);
          const sinA = Math.sin(angle);

          const squircle = Math.pow(Math.abs(cosA), 3.2) + Math.pow(Math.abs(sinA), 3.2);
          const rScale = bulge / Math.pow(squircle, 0.22);

          const x = cosA * 0.76 * rScale;
          const z = sinA * 0.72 * rScale;

          vertices.push(x, y, z);
          uvs.push(s / radialSegments, t * 0.4);
        }
      }

      // Connect outer occlusal ring to first crown body ring (Normals point radially OUTWARD)
      for (let s = 0; s < radialSegments; s++) {
        const nextS = (s + 1) % radialSegments;
        const a = outerOccRingStart + s;
        const b = crownBodyStartIdx + s;
        const c = crownBodyStartIdx + nextS;
        const d = outerOccRingStart + nextS;
        indices.push(a, c, b);
        indices.push(a, d, c);
      }

      // Connect crown body rings (Normals point radially OUTWARD)
      for (let r = 0; r < crownRings - 1; r++) {
        const ring1 = crownBodyStartIdx + r * radialSegments;
        const ring2 = crownBodyStartIdx + (r + 1) * radialSegments;
        for (let s = 0; s < radialSegments; s++) {
          const nextS = (s + 1) % radialSegments;
          const a = ring1 + s;
          const b = ring2 + s;
          const c = ring2 + nextS;
          const d = ring1 + nextS;
          indices.push(a, c, b);
          indices.push(a, d, c);
        }
      }

      // 4.3 Two Anatomical Roots (Mesial and Distal with smooth inward taper)
      function buildRoot(xOffset, zCurve, isLeft) {
        const rootStartIdx = vertices.length / 3;
        const rootSegs = 24;

        for (let r = 0; r <= rootRings; r++) {
          const t = r / rootRings;
          const y = 0.08 - t * 1.42;
          const radius = (1.0 - t * 0.82) * 0.36;

          const currentX = xOffset * (1.0 - t * 0.26);
          const currentZ = Math.sin(t * Math.PI) * zCurve;

          for (let s = 0; s < rootSegs; s++) {
            const angle = (s / rootSegs) * Math.PI * 2;
            const rx = currentX + Math.cos(angle) * radius * (isLeft ? 1.05 : 0.95);
            const rz = currentZ + Math.sin(angle) * radius * 0.95;

            vertices.push(rx, y, rz);
            uvs.push(s / rootSegs, 0.4 + t * 0.6);
          }
        }

        // Connect root rings (Normals point OUTWARD)
        for (let r = 0; r < rootRings; r++) {
          const ring1 = rootStartIdx + r * rootSegs;
          const ring2 = rootStartIdx + (r + 1) * rootSegs;
          for (let s = 0; s < rootSegs; s++) {
            const nextS = (s + 1) % rootSegs;
            const a = ring1 + s;
            const b = ring2 + s;
            const c = ring2 + nextS;
            const d = ring1 + nextS;
            indices.push(a, c, b);
            indices.push(a, d, c);
          }
        }

        // Rounded Apex Tip (Normals point DOWNWARD & OUTWARD)
        const tipCenterIdx = vertices.length / 3;
        vertices.push(xOffset * 0.74, -1.38, 0);
        uvs.push(0.5, 1.0);

        const lastRing = rootStartIdx + rootRings * rootSegs;
        for (let s = 0; s < rootSegs; s++) {
          const nextS = (s + 1) % rootSegs;
          indices.push(lastRing + s, lastRing + nextS, tipCenterIdx);
        }
      }

      buildRoot(-0.35, 0.08, true);
      buildRoot(0.35, -0.06, false);

      geom.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
      geom.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
      geom.setIndex(indices);
      geom.computeVertexNormals();

      return geom;
    }

    const toothGeometry = createWhiteMolarGeometry();

    // 5. Realistic Premium White Ceramic Enamel Material
    const enamelMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      roughness: 0.12,
      metalness: 0.02,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      reflectivity: 0.98,
      ior: 1.52,
      sheen: 0.7,
      sheenColor: new THREE.Color(0xfef08a),
      side: THREE.FrontSide,
    });

    const toothMesh = new THREE.Mesh(toothGeometry, enamelMaterial);
    toothMesh.scale.set(1.18, 1.18, 1.18);
    toothGroup.add(toothMesh);

    // 6. Elegant Golden Light Orbiting Rings (matches Image 2)
    // Primary Golden Orbit Ring
    const goldRing1Geom = new THREE.TorusGeometry(1.48, 0.024, 16, 120);
    const goldRing1Mat = new THREE.MeshBasicMaterial({
      color: 0xfde047,
      transparent: true,
      opacity: 0.95,
    });
    const goldRing1 = new THREE.Mesh(goldRing1Geom, goldRing1Mat);
    goldRing1.rotation.x = Math.PI * 0.36;
    goldRing1.rotation.y = Math.PI * 0.18;
    scene.add(goldRing1);

    // Secondary Accent Golden Ring
    const goldRing2Geom = new THREE.TorusGeometry(1.7, 0.018, 16, 120);
    const goldRing2Mat = new THREE.MeshBasicMaterial({
      color: 0xf59e0b,
      transparent: true,
      opacity: 0.8,
    });
    const goldRing2 = new THREE.Mesh(goldRing2Geom, goldRing2Mat);
    goldRing2.rotation.x = -Math.PI * 0.26;
    goldRing2.rotation.z = Math.PI * 0.22;
    scene.add(goldRing2);

    // 7. Drifting Golden Sparkles & Light Particles
    const particleCount = 40;
    const particleGeom = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    const particleSpeeds = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      const theta = Math.random() * Math.PI * 2;
      const radius = 1.1 + Math.random() * 1.3;
      particlePositions[i * 3] = Math.cos(theta) * radius;
      particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 3.2;
      particlePositions[i * 3 + 2] = Math.sin(theta) * radius;
      particleSpeeds[i] = 0.005 + Math.random() * 0.008;
    }

    particleGeom.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));

    // Glow sprite for sparkles
    const pCanvas = document.createElement('canvas');
    pCanvas.width = 32;
    pCanvas.height = 32;
    const pCtx = pCanvas.getContext('2d');
    const pGrad = pCtx.createRadialGradient(16, 16, 0, 16, 16, 16);
    pGrad.addColorStop(0, 'rgba(255, 255, 255, 1)');
    pGrad.addColorStop(0.35, 'rgba(253, 224, 71, 0.9)');
    pGrad.addColorStop(0.75, 'rgba(245, 158, 11, 0.4)');
    pGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    pCtx.fillStyle = pGrad;
    pCtx.fillRect(0, 0, 32, 32);

    const pTexture = new THREE.CanvasTexture(pCanvas);
    const pMat = new THREE.PointsMaterial({
      size: 0.14,
      map: pTexture,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const particles = new THREE.Points(particleGeom, pMat);
    scene.add(particles);

    // 8. GSAP Continuous Floating Levitation
    const floatingTimeline = gsap.to(toothGroup.position, {
      y: 0.18,
      duration: 2.4,
      ease: 'sine.inOut',
      yoyo: true,
      repeat: -1,
    });

    // 9. Interactive Mouse Response & Drag Rotation
    const mouseState = {
      x: 0,
      y: 0,
      targetRotX: 0,
      targetRotY: 0,
      isDown: false,
      prevX: 0,
      prevY: 0,
    };

    const handleMouseMove = (e) => {
      const rect = mount.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      mouseState.x = x;
      mouseState.y = y;

      if (mouseState.isDown) {
        const deltaX = e.clientX - mouseState.prevX;
        const deltaY = e.clientY - mouseState.prevY;
        toothGroup.rotation.y += deltaX * 0.012;
        toothGroup.rotation.x += deltaY * 0.012;
        mouseState.prevX = e.clientX;
        mouseState.prevY = e.clientY;
      } else {
        gsap.to(mouseState, {
          targetRotX: y * 0.35,
          targetRotY: x * 0.45,
          duration: 0.8,
          ease: 'power2.out',
        });
      }
    };

    const handleMouseDown = (e) => {
      mouseState.isDown = true;
      mouseState.prevX = e.clientX;
      mouseState.prevY = e.clientY;
    };

    const handleMouseUp = () => {
      mouseState.isDown = false;
    };

    const handleMouseEnter = () => setIsHovered(true);
    const handleMouseLeave = () => {
      setIsHovered(false);
      mouseState.isDown = false;
      gsap.to(mouseState, { targetRotX: 0, targetRotY: 0, duration: 1.0 });
    };

    mount.addEventListener('mousemove', handleMouseMove);
    mount.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    mount.addEventListener('mouseenter', handleMouseEnter);
    mount.addEventListener('mouseleave', handleMouseLeave);

    // Touch events for mobile
    const handleTouchStart = (e) => {
      if (e.touches.length > 0) {
        mouseState.isDown = true;
        mouseState.prevX = e.touches[0].clientX;
        mouseState.prevY = e.touches[0].clientY;
      }
    };

    const handleTouchMove = (e) => {
      if (e.touches.length > 0 && mouseState.isDown) {
        const deltaX = e.touches[0].clientX - mouseState.prevX;
        const deltaY = e.touches[0].clientY - mouseState.prevY;
        toothGroup.rotation.y += deltaX * 0.015;
        toothGroup.rotation.x += deltaY * 0.015;
        mouseState.prevX = e.touches[0].clientX;
        mouseState.prevY = e.touches[0].clientY;
      }
    };

    mount.addEventListener('touchstart', handleTouchStart, { passive: true });
    mount.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchend', handleMouseUp);

    // 10. Subtle Scroll-Based Animation
    const handleScroll = () => {
      const scrollY = window.scrollY;
      if (scrollY < 800) {
        gsap.to(toothGroup.rotation, {
          z: scrollY * 0.0006,
          duration: 0.5,
          ease: 'power1.out',
        });
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    // 11. Resize Observer
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = entry.contentRect.width;
        const h = entry.contentRect.height;
        if (w > 0 && h > 0) {
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        }
      }
    });
    resizeObserver.observe(mount);

    // 12. Animation Loop (60fps)
    let animationFrameId;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      // Smooth slow rotation around vertical axis
      if (!mouseState.isDown) {
        toothGroup.rotation.y += 0.007;

        // Apply mouse tilt smoothly
        toothGroup.rotation.x += (mouseState.targetRotX - toothGroup.rotation.x) * 0.06;
        toothGroup.rotation.z += (-mouseState.targetRotY * 0.4 - toothGroup.rotation.z) * 0.06;
      }

      // Golden Orbit Rings Animation
      goldRing1.position.y = toothGroup.position.y * 0.85;
      goldRing1.rotation.z += 0.014;
      goldRing1.rotation.y = Math.sin(elapsed * 0.5) * 0.22 + 0.35;

      goldRing2.position.y = toothGroup.position.y * 0.65;
      goldRing2.rotation.z -= 0.01;
      goldRing2.rotation.x = -Math.PI * 0.26 + Math.cos(elapsed * 0.6) * 0.16;

      // Drifting particles upwards in zero-gravity loop
      const posAttr = particleGeom.attributes.position;
      const posArr = posAttr.array;
      for (let i = 0; i < particleCount; i++) {
        posArr[i * 3 + 1] += particleSpeeds[i];
        if (posArr[i * 3 + 1] > 2.2) {
          posArr[i * 3 + 1] = -2.2;
        }
      }
      posAttr.needsUpdate = true;

      renderer.render(scene, camera);
    };

    animate();

    // 13. Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
      floatingTimeline.kill();
      resizeObserver.disconnect();
      window.removeEventListener('scroll', handleScroll);
      mount.removeEventListener('mousemove', handleMouseMove);
      mount.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      mount.removeEventListener('mouseenter', handleMouseEnter);
      mount.removeEventListener('mouseleave', handleMouseLeave);
      mount.removeEventListener('touchstart', handleTouchStart);
      mount.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleMouseUp);

      renderer.dispose();
      toothGeometry.dispose();
      enamelMaterial.dispose();
      goldRing1Geom.dispose();
      goldRing1Mat.dispose();
      goldRing2Geom.dispose();
      goldRing2Mat.dispose();
      particleGeom.dispose();
      pMat.dispose();
      pTexture.dispose();

      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className={`relative flex items-center justify-center select-none ${className}`}>
      {/* Three.js Canvas Container */}
      <div
        ref={mountRef}
        className={`w-full h-full cursor-grab active:cursor-grabbing transition-transform duration-300 ${
          isHovered ? 'scale-105' : 'scale-100'
        }`}
        style={{ touchAction: 'none' }}
      />
    </div>
  );
}
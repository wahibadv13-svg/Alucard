import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

export type SculptureMode = 'orbital' | 'exploded' | 'wireframe';

interface SpaceEngineeringStageProps {
  isDark: boolean;
  mode: SculptureMode;
  blueprintGrid: boolean;
  resetTrigger: number;
  dragPrompt: string;
}

const _targetColor = new THREE.Color();
const _targetCoreColor = new THREE.Color();

export function SpaceEngineeringStage({
  isDark,
  mode,
  blueprintGrid,
  resetTrigger,
  dragPrompt,
}: SpaceEngineeringStageProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const modeRef = useRef<SculptureMode>(mode);
  const isDarkRef = useRef<boolean>(isDark);
  const resetCallbackRef = useRef<(() => void) | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    isDarkRef.current = isDark;
  }, [isDark]);

  useEffect(() => {
    if (resetTrigger > 0 && resetCallbackRef.current) {
      resetCallbackRef.current();
    }
  }, [resetTrigger]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const isSoftwareGl = (() => {
      try {
        const probe = document.createElement('canvas');
        const gl = probe.getContext('webgl2');
        if (!gl) return true;
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param));
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
        alpha: false,
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const width = Math.max(container.clientWidth, 320);
    const height = Math.max(container.clientHeight, 320);

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const canvasEl = renderer.domElement;
    canvasEl.style.display = 'block';
    canvasEl.style.width = '100%';
    canvasEl.style.height = '100%';
    container.innerHTML = '';
    container.appendChild(canvasEl);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setWebglFailed(true);
    };
    const handleContextRestored = () => {
      setWebglFailed(false);
    };
    canvasEl.addEventListener('webglcontextlost', handleContextLost);
    canvasEl.addEventListener('webglcontextrestored', handleContextRestored);

    const scene = new THREE.Scene();
    const initialBg = isDarkRef.current ? 0x07090e : 0xeef2f7;
    scene.background = new THREE.Color(initialBg);
    scene.fog = new THREE.FogExp2(initialBg, 0.042);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTexture = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTexture;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 80);
    camera.position.set(0, 0.75, 7.6);

    const controls = new OrbitControls(camera, canvasEl);
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.minPolarAngle = Math.PI * 0.22;
    controls.maxPolarAngle = Math.PI * 0.78;

    let userInteracting = false;
    controls.addEventListener('start', () => {
      userInteracting = true;
    });
    controls.addEventListener('end', () => {
      userInteracting = false;
    });

    resetCallbackRef.current = () => {
      camera.position.set(0, 0.75, 7.6);
      controls.target.set(0, 0, 0);
      controls.update();
    };

    // 3-Point Warm / Cool Studio Lighting Rig
    const hemiLight = new THREE.HemisphereLight(0x38bdf8, 0x0f172a, 0.85);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff4e6, 2.35);
    keyLight.position.set(5.5, 6.5, 5.0);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(512, 512);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 20;
    keyLight.shadow.camera.left = -4;
    keyLight.shadow.camera.right = 4;
    keyLight.shadow.camera.top = 4;
    keyLight.shadow.camera.bottom = -4;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x06b6d4, 2.1);
    rimLight.position.set(-5.0, -2.5, -4.5);
    scene.add(rimLight);

    const amberPoint = new THREE.PointLight(0xf59e0b, 2.2, 12, 2);
    amberPoint.position.set(2.4, -2.0, 2.6);
    scene.add(amberPoint);

    // Materials (varied metalness & roughness >= 0.25 contrast)
    const obsidianCoreMat = new THREE.MeshPhysicalMaterial({
      color: 0x0f172a,
      metalness: 0.35,
      roughness: 0.42,
      clearcoat: 0.85,
      clearcoatRoughness: 0.14,
    });

    const brushedTitaniumMat = new THREE.MeshPhysicalMaterial({
      color: 0xdbe4ee,
      metalness: 0.94,
      roughness: 0.16,
      anisotropy: 0.75,
      anisotropyRotation: 0.4,
    });

    const cyanAccentMat = new THREE.MeshStandardMaterial({
      color: 0x06b6d4,
      emissive: 0x0891b2,
      emissiveIntensity: 0.55,
      metalness: 0.6,
      roughness: 0.22,
    });

    const amberNodeMat = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      emissive: 0xd97706,
      emissiveIntensity: 0.4,
      metalness: 0.85,
      roughness: 0.18,
    });

    const wireframeMat = new THREE.MeshBasicMaterial({
      color: 0x06b6d4,
      wireframe: true,
      transparent: true,
      opacity: 0.45,
    });

    const disposableGeometries: THREE.BufferGeometry[] = [];
    const disposableMaterials: THREE.Material[] = [
      obsidianCoreMat,
      brushedTitaniumMat,
      cyanAccentMat,
      amberNodeMat,
      wireframeMat,
    ];

    // Root Composite Group (10-part procedural aerospace astrolabe sculpture)
    const sculptureRoot = new THREE.Group();
    scene.add(sculptureRoot);

    // Part 1: Beveled Hexagonal Engineering Prism Core
    const hexShape = new THREE.Shape();
    const hexRadius = 0.92;
    for (let i = 0; i < 6; i += 1) {
      const angle = (i / 6) * Math.PI * 2 + Math.PI / 6;
      const px = Math.cos(angle) * hexRadius;
      const py = Math.sin(angle) * hexRadius;
      if (i === 0) hexShape.moveTo(px, py);
      else hexShape.lineTo(px, py);
    }
    hexShape.closePath();

    const coreGeo = new THREE.ExtrudeGeometry(hexShape, {
      depth: 0.68,
      bevelEnabled: true,
      bevelThickness: 0.1,
      bevelSize: 0.08,
      bevelSegments: 3,
    });
    coreGeo.center();
    disposableGeometries.push(coreGeo);

    const coreMesh = new THREE.Mesh(coreGeo, obsidianCoreMat);
    coreMesh.castShadow = !isSoftwareGl;
    coreMesh.receiveShadow = !isSoftwareGl;
    sculptureRoot.add(coreMesh);

    const coreWireOverlay = new THREE.Mesh(coreGeo, wireframeMat);
    coreWireOverlay.scale.setScalar(1.018);
    coreMesh.add(coreWireOverlay);

    // Part 2: Equatorial Calibration Collar (Cyan)
    const collarGeo = new THREE.TorusGeometry(1.14, 0.036, 16, 64);
    disposableGeometries.push(collarGeo);
    const collarMesh = new THREE.Mesh(collarGeo, cyanAccentMat);
    collarMesh.rotation.x = Math.PI / 2;
    sculptureRoot.add(collarMesh);

    // Part 3: Inner Titanium Gimbal Ring
    const innerRingGeo = new THREE.TorusGeometry(1.52, 0.06, 20, 84);
    disposableGeometries.push(innerRingGeo);
    const innerRingGroup = new THREE.Group();
    const innerRingMesh = new THREE.Mesh(innerRingGeo, brushedTitaniumMat);
    innerRingMesh.castShadow = !isSoftwareGl;
    innerRingGroup.add(innerRingMesh);
    innerRingGroup.rotation.set(0.45, 0.25, 0.15);
    sculptureRoot.add(innerRingGroup);

    // Part 4: Outer Azimuth Astrolabe Ring
    const outerRingGeo = new THREE.TorusGeometry(2.08, 0.075, 22, 96);
    disposableGeometries.push(outerRingGeo);
    const outerRingGroup = new THREE.Group();
    const outerRingMesh = new THREE.Mesh(outerRingGeo, brushedTitaniumMat);
    outerRingMesh.castShadow = !isSoftwareGl;
    outerRingGroup.add(outerRingMesh);
    outerRingGroup.rotation.set(-0.55, 0.4, 0.2);
    sculptureRoot.add(outerRingGroup);

    // Part 5: Tilted Cyan Orbital Track
    const trackRingGeo = new THREE.TorusGeometry(2.42, 0.022, 14, 110);
    disposableGeometries.push(trackRingGeo);
    const trackRingGroup = new THREE.Group();
    const trackRingMesh = new THREE.Mesh(trackRingGeo, cyanAccentMat);
    trackRingGroup.add(trackRingMesh);
    trackRingGroup.rotation.set(1.12, -0.35, 0.42);
    sculptureRoot.add(trackRingGroup);

    // Parts 6-9: 4 Explodable Radial Calibration Fins around Core
    const finGeo = new THREE.BoxGeometry(0.14, 0.56, 0.24);
    disposableGeometries.push(finGeo);
    const radialFins: { mesh: THREE.Mesh; dir: THREE.Vector3; baseRadius: number }[] = [];
    for (let i = 0; i < 4; i += 1) {
      const theta = (i / 4) * Math.PI * 2 + Math.PI / 4;
      const dir = new THREE.Vector3(Math.cos(theta), 0, Math.sin(theta)).normalize();
      const fin = new THREE.Mesh(finGeo, brushedTitaniumMat);
      fin.position.copy(dir).multiplyScalar(1.22);
      fin.rotation.y = -theta;
      fin.castShadow = !isSoftwareGl;
      sculptureRoot.add(fin);
      radialFins.push({ mesh: fin, dir, baseRadius: 1.22 });
    }

    // Part 10: Orbiting Amber & Cyan Satellite Octahedrons
    const satGeo = new THREE.OctahedronGeometry(0.13, 0);
    disposableGeometries.push(satGeo);
    const satA = new THREE.Mesh(satGeo, amberNodeMat);
    satA.position.set(2.42, 0, 0);
    trackRingGroup.add(satA);

    const satB = new THREE.Mesh(satGeo, cyanAccentMat);
    satB.position.set(-2.08, 0, 0);
    outerRingGroup.add(satB);

    const satC = new THREE.Mesh(satGeo, amberNodeMat);
    satC.scale.setScalar(0.82);
    satC.position.set(0, 1.52, 0);
    innerRingGroup.add(satC);

    // Instanced Degree Ticks on Outer Ring (48 ticks via InstancedMesh)
    const tickGeo = new THREE.BoxGeometry(0.025, 0.11, 0.03);
    disposableGeometries.push(tickGeo);
    const tickCount = 48;
    const ticksInstanced = new THREE.InstancedMesh(tickGeo, cyanAccentMat, tickCount);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < tickCount; i += 1) {
      const a = (i / tickCount) * Math.PI * 2;
      dummy.position.set(Math.cos(a) * 2.08, Math.sin(a) * 2.08, 0);
      dummy.rotation.set(0, 0, a + Math.PI / 2);
      dummy.scale.set(1, i % 4 === 0 ? 1.55 : 0.85, 1);
      dummy.updateMatrix();
      ticksInstanced.setMatrixAt(i, dummy.matrix);
    }
    ticksInstanced.instanceMatrix.needsUpdate = true;
    ticksInstanced.computeBoundingSphere();
    outerRingGroup.add(ticksInstanced);

    // Instanced Ambient Orbital Constellation (140 micro octahedrons)
    const starGeo = new THREE.OctahedronGeometry(0.028, 0);
    disposableGeometries.push(starGeo);
    const starMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    disposableMaterials.push(starMat);

    const starCount = 72;
    const stars = new THREE.InstancedMesh(starGeo, starMat, starCount);
    stars.frustumCulled = false;
    const starColorA = new THREE.Color(0x06b6d4);
    const starColorB = new THREE.Color(0x64748b);
    const starColorC = new THREE.Color(0xf59e0b);

    for (let i = 0; i < starCount; i += 1) {
      const r = 3.2 + (i % 7) * 0.48;
      const theta = i * 2.39996;
      const phi = Math.acos(1 - (2 * (i + 0.5)) / starCount);
      dummy.position.set(
        r * Math.sin(phi) * Math.cos(theta),
        r * Math.cos(phi) * 0.72,
        r * Math.sin(phi) * Math.sin(theta),
      );
      dummy.rotation.set(i * 0.3, i * 0.5, 0);
      const scale = 0.65 + (i % 5) * 0.22;
      dummy.scale.setScalar(scale);
      dummy.updateMatrix();
      stars.setMatrixAt(i, dummy.matrix);
      stars.setColorAt(i, i % 9 === 0 ? starColorC : i % 3 === 0 ? starColorA : starColorB);
    }
    stars.instanceMatrix.needsUpdate = true;
    if (stars.instanceColor) stars.instanceColor.needsUpdate = true;
    stars.computeBoundingSphere();
    scene.add(stars);

    // Subtle Ground Contact Shadow Plane (prevents floating sensation)
    const shadowCanvas = document.createElement('canvas');
    shadowCanvas.width = 128;
    shadowCanvas.height = 128;
    const sCtx = shadowCanvas.getContext('2d');
    if (sCtx) {
      const grad = sCtx.createRadialGradient(64, 64, 6, 64, 64, 60);
      grad.addColorStop(0, 'rgba(6, 182, 212, 0.26)');
      grad.addColorStop(0.55, 'rgba(2, 6, 23, 0.22)');
      grad.addColorStop(1, 'rgba(2, 6, 23, 0)');
      sCtx.fillStyle = grad;
      sCtx.fillRect(0, 0, 128, 128);
    }
    const shadowTex = new THREE.CanvasTexture(shadowCanvas);
    shadowTex.colorSpace = THREE.SRGBColorSpace;
    const shadowPlaneGeo = new THREE.PlaneGeometry(5.6, 5.6);
    const shadowPlaneMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.7,
    });
    disposableGeometries.push(shadowPlaneGeo);
    disposableMaterials.push(shadowPlaneMat);

    const contactShadow = new THREE.Mesh(shadowPlaneGeo, shadowPlaneMat);
    contactShadow.rotation.x = -Math.PI / 2;
    contactShadow.position.y = -2.42;
    scene.add(contactShadow);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Pointer tracking with normalized -1..1 target
    let targetMouseX = 0;
    let targetMouseY = 0;
    const onPointerMove = (event: PointerEvent) => {
      const rect = canvasEl.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      targetMouseX = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      targetMouseY = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    };
    const onPointerLeave = () => {
      targetMouseX = 0;
      targetMouseY = 0;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    canvasEl.addEventListener('pointerleave', onPointerLeave);

    const onResize = () => {
      if (!container) return;
      const w = Math.max(container.clientWidth, 320);
      const h = Math.max(container.clientHeight, 320);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const resizeObserver = new ResizeObserver(onResize);
    resizeObserver.observe(container);

    let frameId = 0;
    let disposed = false;
    let isInViewport = true;
    let isPageVisible = !document.hidden;
    let isRunning = false;
    let lastTime = performance.now();
    let explodeFactor = 0;
    let smoothedPointerX = 0;
    let smoothedPointerY = 0;

    function afterDraw(cb: () => void) {
      try {
        const gl = renderer.getContext() as WebGL2RenderingContext;
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed || !isInViewport || !isPageVisible) {
            if (sync) gl.deleteSync(sync);
            isRunning = false;
            return;
          }
          const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      } catch {
        frameId = window.setTimeout(cb, 80);
      }
    }

    const tick = (now = performance.now()) => {
      if (disposed || !isInViewport || !isPageVisible) {
        isRunning = false;
        return;
      }
      isRunning = true;
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const currentMode = modeRef.current;
      const dark = isDarkRef.current;

      // Sync Theme Background, Fog, and Core Tint smoothly
      _targetColor.setHex(dark ? 0x07090e : 0xedf2f8);
      if (scene.background instanceof THREE.Color) {
        scene.background.lerp(_targetColor, 1 - Math.exp(-8 * dt));
      }
      if (scene.fog instanceof THREE.FogExp2 && scene.background instanceof THREE.Color) {
        scene.fog.color.copy(scene.background);
      }

      _targetCoreColor.setHex(dark ? 0x0f172a : 0x1e293b);
      obsidianCoreMat.color.lerp(_targetCoreColor, 1 - Math.exp(-6 * dt));
      brushedTitaniumMat.color.setHex(dark ? 0xdbe4ee : 0x64748b);
      wireframeMat.opacity = currentMode === 'wireframe' ? 0.72 : 0.14;
      coreWireOverlay.visible = currentMode === 'wireframe';

      // Exploded View & Wireframe Mode Kinematics via Exponential Damping
      const targetExplode = currentMode === 'exploded' ? 1 : 0;
      explodeFactor = THREE.MathUtils.damp(explodeFactor, targetExplode, 6.5, dt);

      // Apply Exploded Part Offsets
      collarMesh.position.y = THREE.MathUtils.lerp(0, 0.72, explodeFactor);
      innerRingGroup.scale.setScalar(1 + explodeFactor * 0.22);
      outerRingGroup.scale.setScalar(1 + explodeFactor * 0.34);
      trackRingGroup.scale.setScalar(1 + explodeFactor * 0.42);
      for (const item of radialFins) {
        item.mesh.position
          .copy(item.dir)
          .multiplyScalar(item.baseRadius + explodeFactor * 0.78);
      }

      // Smooth Cursor Steer + Gentle Autonomous Orbit
      smoothedPointerX = THREE.MathUtils.damp(smoothedPointerX, targetMouseX, 5.5, dt);
      smoothedPointerY = THREE.MathUtils.damp(smoothedPointerY, targetMouseY, 5.5, dt);

      if (!prefersReducedMotion) {
        coreMesh.rotation.y += dt * 0.26;
        coreMesh.rotation.x += dt * 0.11;
        innerRingGroup.rotation.z += dt * 0.32;
        innerRingGroup.rotation.y += dt * 0.14;
        outerRingGroup.rotation.z -= dt * 0.22;
        outerRingGroup.rotation.x += dt * 0.08;
        trackRingGroup.rotation.z += dt * 0.18;
        stars.rotation.y += dt * 0.035;
      }

      if (!userInteracting) {
        sculptureRoot.rotation.y = THREE.MathUtils.damp(
          sculptureRoot.rotation.y,
          smoothedPointerX * 0.48,
          5.0,
          dt,
        );
        sculptureRoot.rotation.x = THREE.MathUtils.damp(
          sculptureRoot.rotation.x,
          -smoothedPointerY * 0.32,
          5.0,
          dt,
        );
      }

      controls.update();
      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(() => tick(performance.now()));
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    const syncPlayback = () => {
      if (disposed) return;
      if (isInViewport && isPageVisible) {
        if (!isRunning) {
          lastTime = performance.now();
          tick(lastTime);
        }
      } else {
        isRunning = false;
        cancelAnimationFrame(frameId);
        clearTimeout(frameId);
      }
    };

    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isInViewport = entry ? entry.isIntersecting : true;
        syncPlayback();
      },
      { threshold: 0.02 },
    );
    visibilityObserver.observe(container);

    const onVisibilityChange = () => {
      isPageVisible = !document.hidden;
      syncPlayback();
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      visibilityObserver.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      canvasEl.removeEventListener('pointerleave', onPointerLeave);
      canvasEl.removeEventListener('webglcontextlost', handleContextLost);
      canvasEl.removeEventListener('webglcontextrestored', handleContextRestored);
      controls.dispose();
      envTexture.dispose();
      shadowTex.dispose();
      for (const geo of disposableGeometries) geo.dispose();
      for (const mat of disposableMaterials) mat.dispose();
      renderer.dispose();
    };
  }, []);

  if (webglFailed) {
    return (
      <div className="relative w-full h-full flex items-center justify-center bg-[#EEF2F8] dark:bg-[#07090E] overflow-hidden">
        <div className="text-center space-y-2 p-8">
          <p className="font-mono text-xs text-[#0284C7] dark:text-[#06B6D4]">
            3D ORBITAL SPECIMEN
          </p>
          <p className="font-display text-lg font-semibold text-slate-900 dark:text-[#F1F5F9]">
            Youssef Studio · Orbital Geometry
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full overflow-hidden">
      {/* Dedicated WebGL Mount Node */}
      <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

      {/* Subtle Blueprint Coordinate Overlay (Zero backdrop-blur over WebGL) */}
      {blueprintGrid && (
        <div
          className="pointer-events-none absolute inset-0 grid grid-cols-6 gap-4 px-5 opacity-45"
          aria-hidden="true"
        >
          {Array.from({ length: 6 }).map((_, idx) => (
            <div
              key={idx}
              className="h-full border-x border-[#0284C7]/45 dark:border-[#06B6D4]/45"
            />
          ))}
        </div>
      )}

      {/* Subtle Corner Prompt inside Viewport (solid/rgba surface, no backdrop-filter) */}
      <div
        className="pointer-events-none absolute top-4 left-4 px-2.5 py-1 text-[10px] font-mono bg-[#F4F6FA]/90 dark:bg-[#0D121B]/90 border border-slate-200 dark:border-[#1E293B] text-slate-700 dark:text-[#94A3B8]"
        aria-hidden="true"
      >
        {dragPrompt}
      </div>
    </div>
  );
}

import { useEffect, useRef } from "react";

function hasWebGLSupport(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") ||
          canvas.getContext("webgl") ||
          canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

function createStudioEnvironment(THREE: any, renderer: any) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x07080b);

  const panelGeo = new THREE.PlaneGeometry(1, 1);

  const addPanel = (
    color: number,
    intensity: number,
    position: [number, number, number],
    lookAt: [number, number, number],
    scale: [number, number]
  ) => {
    const mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(color).multiplyScalar(intensity),
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(panelGeo, mat);
    mesh.position.set(...position);
    mesh.scale.set(...scale);
    mesh.lookAt(...lookAt);
    envScene.add(mesh);
    return mat;
  };

  // Warm champagne studio key strip + soft cool rim strip for crisp glass/metal reflections
  const materials = [
    addPanel(0xe3b873, 2.2, [6, 5, 5], [0, 0, 0], [8, 3.2]),
    addPanel(0xf4f1ea, 1.5, [-5, 7, 3], [0, 0, 0], [6, 2.2]),
    addPanel(0x4f637f, 1.35, [-6, -2, -5], [0, 0, 0], [10, 4]),
    addPanel(0xe3b873, 0.9, [2, -6, 2], [0, 0, 0], [7, 2.5]),
  ];

  const envRT = pmrem.fromScene(envScene, 0.04);

  panelGeo.dispose();
  materials.forEach((m) => m.dispose());
  pmrem.dispose();

  return envRT;
}

function Hero3DScene() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || typeof window === "undefined") return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !hasWebGLSupport()) return;

    let cancelled = false;
    let frameId = 0;
    let resizeObserver: ResizeObserver | null = null;
    let cleanupFn: (() => void) | null = null;

    const initScene = async () => {
      try {
        const THREE = await import("three");
        if (cancelled || !containerRef.current) return;

        const el = containerRef.current;
        const isMobile = window.innerWidth < 768;
        const isTablet = window.innerWidth >= 768 && window.innerWidth < 1024;

        const getSize = () => ({
          width: Math.max(el.clientWidth || window.innerWidth, 1),
          height: Math.max(el.clientHeight || window.innerHeight, 1),
        });

        const initial = getSize();

        // Renderer
        const renderer = new THREE.WebGLRenderer({
          antialias: !isMobile,
          alpha: true,
          powerPreference: "high-performance",
        });
        renderer.setPixelRatio(
          Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 2)
        );
        renderer.setSize(initial.width, initial.height);
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.15;
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.shadowMap.enabled = !isMobile;
        renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        renderer.domElement.className = "hero-3d-canvas";
        el.appendChild(renderer.domElement);

        // Scene & Depth Fog
        const scene = new THREE.Scene();
        scene.fog = new THREE.FogExp2(0x050505, 0.068);

        // Studio Reflections
        const envRT = createStudioEnvironment(THREE, renderer);
        scene.environment = envRT.texture;

        // Camera
        const camera = new THREE.PerspectiveCamera(
          38,
          initial.width / initial.height,
          0.1,
          80
        );
        const baseCamZ = isMobile ? 13.5 : isTablet ? 11.8 : 10.6;
        camera.position.set(0, 0.35, baseCamZ);

        // Lighting
        const ambient = new THREE.AmbientLight(0xf4f1ea, 0.38);
        scene.add(ambient);

        const keyLight = new THREE.DirectionalLight(0xf0cb8a, 2.4);
        keyLight.position.set(6, 7, 6);
        if (!isMobile) {
          keyLight.castShadow = true;
          keyLight.shadow.mapSize.set(512, 512);
          keyLight.shadow.bias = -0.0005;
        }
        scene.add(keyLight);

        const rimLight = new THREE.DirectionalLight(0x88a4c8, 1.1);
        rimLight.position.set(-7, 2.5, -5);
        scene.add(rimLight);

        const accentPoint = new THREE.PointLight(0xe3b873, 4.2, 18, 2);
        accentPoint.position.set(1.5, -1.8, 3.2);
        scene.add(accentPoint);

        // Root Group (shifted subtly right on desktop so headline stays crystal-clear)
        const root = new THREE.Group();
        const rootBaseX = isMobile ? 0 : isTablet ? 1.1 : 2.1;
        const rootBaseY = isMobile ? -0.3 : 0.05;
        root.position.set(rootBaseX, rootBaseY, 0);
        scene.add(root);

        // Track geometries & materials for clean disposal
        const disposables: Array<{ dispose: () => void }> = [];
        const track = <T extends { dispose: () => void }>(item: T): T => {
          disposables.push(item);
          return item;
        };

        // Shared Materials
        const obsidianGlassMat = track(
          new THREE.MeshPhysicalMaterial({
            color: new THREE.Color(0x161922),
            metalness: 0.18,
            roughness: 0.06,
            clearcoat: 1.0,
            clearcoatRoughness: 0.04,
            reflectivity: 1.0,
            transparent: true,
            opacity: 0.42,
            envMapIntensity: 1.85,
          })
        );

        const champagneGoldMat = track(
          new THREE.MeshPhysicalMaterial({
            color: new THREE.Color(0xe3b873),
            metalness: 0.92,
            roughness: 0.22,
            clearcoat: 0.4,
            clearcoatRoughness: 0.15,
            envMapIntensity: 1.5,
          })
        );

        const brushedTitaniumMat = track(
          new THREE.MeshPhysicalMaterial({
            color: new THREE.Color(0x232834),
            metalness: 0.85,
            roughness: 0.34,
            envMapIntensity: 1.25,
          })
        );

        const goldWireMat = track(
          new THREE.MeshBasicMaterial({
            color: new THREE.Color(0xe3b873),
            wireframe: true,
            transparent: true,
            opacity: 0.28,
          })
        );

        const glassShardMat = track(
          new THREE.MeshPhysicalMaterial({
            color: new THREE.Color(0xf4f1ea),
            metalness: 0.12,
            roughness: 0.08,
            clearcoat: 1.0,
            clearcoatRoughness: 0.05,
            transparent: true,
            opacity: 0.26,
            envMapIntensity: 1.9,
          })
        );

        // 1. Fluid Morphing Glass Core
        const coreGroup = new THREE.Group();
        root.add(coreGroup);

        const morphDetail = isMobile ? 2 : 4;
        const morphGeo = track(new THREE.IcosahedronGeometry(1.55, morphDetail));
        const posAttr = morphGeo.attributes.position;
        const basePositions = new Float32Array(posAttr.array.length);
        basePositions.set(posAttr.array);

        const morphShell = new THREE.Mesh(morphGeo, obsidianGlassMat);
        morphShell.castShadow = !isMobile;
        morphShell.receiveShadow = !isMobile;
        coreGroup.add(morphShell);

        // Inner sculptural wireframe + metallic core
        const innerGeo = track(new THREE.IcosahedronGeometry(0.95, 1));
        const innerWire = new THREE.Mesh(innerGeo, goldWireMat);
        coreGroup.add(innerWire);

        const innerSolidGeo = track(new THREE.OctahedronGeometry(0.62, 0));
        const innerSolid = new THREE.Mesh(innerSolidGeo, champagneGoldMat);
        coreGroup.add(innerSolid);

        // 2. Interconnected Orbital Rings
        const ringConfigs = [
          {
            radius: 2.38,
            tube: 0.032,
            mat: champagneGoldMat,
            tilt: [Math.PI * 0.36, Math.PI * 0.12, 0.2],
            speed: [0.16, 0.24, 0.08],
            satellites: 2,
          },
          {
            radius: 2.95,
            tube: 0.022,
            mat: brushedTitaniumMat,
            tilt: [Math.PI * 0.58, -Math.PI * 0.22, -0.35],
            speed: [-0.11, 0.14, 0.06],
            satellites: isMobile ? 1 : 3,
          },
          {
            radius: 3.45,
            tube: 0.012,
            mat: champagneGoldMat,
            tilt: [Math.PI * 0.22, Math.PI * 0.42, 0.5],
            speed: [0.08, -0.1, 0.12],
            satellites: isMobile ? 1 : 2,
          },
        ];

        const satelliteGeo = track(new THREE.SphereGeometry(0.085, 16, 16));
        const ringEntries: Array<{
          group: any;
          speed: [number, number, number];
        }> = [];

        ringConfigs.forEach((cfg) => {
          const group = new THREE.Group();
          group.rotation.set(cfg.tilt[0], cfg.tilt[1], cfg.tilt[2]);

          const torusGeo = track(
            new THREE.TorusGeometry(cfg.radius, cfg.tube, isMobile ? 12 : 20, isMobile ? 64 : 112)
          );
          const ringMesh = new THREE.Mesh(torusGeo, cfg.mat);
          group.add(ringMesh);

          for (let s = 0; s < cfg.satellites; s++) {
            const angle = (s / cfg.satellites) * Math.PI * 2;
            const node = new THREE.Mesh(
              satelliteGeo,
              s % 2 === 0 ? champagneGoldMat : glassShardMat
            );
            node.position.set(
              Math.cos(angle) * cfg.radius,
              Math.sin(angle) * cfg.radius,
              0
            );
            group.add(node);
          }

          root.add(group);
          ringEntries.push({
            group,
            speed: cfg.speed as [number, number, number],
          });
        });

        // 3. Floating Geometric Elements at Varied Depths
        const floatGeoOcta = track(new THREE.OctahedronGeometry(0.28, 0));
        const floatGeoBox = track(new THREE.BoxGeometry(0.32, 0.32, 0.32));
        const floatGeoTetra = track(new THREE.TetrahedronGeometry(0.26, 0));
        const floatGeos = [floatGeoOcta, floatGeoBox, floatGeoTetra];

        const floatCount = isMobile ? 6 : isTablet ? 10 : 14;
        const floaters: Array<{
          mesh: any;
          basePos: [number, number, number];
          dir: [number, number, number];
          phase: number;
          rotSpeed: [number, number];
        }> = [];

        for (let i = 0; i < floatCount; i++) {
          const angle = (i / floatCount) * Math.PI * 2 + 0.4;
          const dist = 2.6 + (i % 4) * 0.78;
          const y = Math.sin(i * 1.7) * 2.1;
          const z = Math.cos(i * 2.1) * 2.4 - 0.6;
          const x = Math.cos(angle) * dist * 0.92;

          const mat =
            i % 3 === 0
              ? champagneGoldMat
              : i % 3 === 1
                ? glassShardMat
                : brushedTitaniumMat;
          const mesh = new THREE.Mesh(floatGeos[i % floatGeos.length], mat);
          const scale = 0.55 + (i % 5) * 0.22;
          mesh.scale.setScalar(scale);
          mesh.position.set(x, y, z);
          mesh.rotation.set(i * 0.5, i * 0.8, 0);
          root.add(mesh);

          floaters.push({
            mesh,
            basePos: [x, y, z],
            dir: [Math.cos(angle), Math.sin(i * 1.3) * 0.5, Math.sin(angle)],
            phase: i * 0.85,
            rotSpeed: [0.22 + (i % 3) * 0.12, 0.18 + (i % 4) * 0.08],
          });
        }

        // Mouse parallax state
        const pointer = { x: 0, y: 0 };
        const handleMouseMove = (event: MouseEvent) => {
          pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
          pointer.y = -(event.clientY / window.innerHeight) * 2 + 1;
        };

        if (!isMobile) {
          window.addEventListener("mousemove", handleMouseMove, { passive: true });
        }

        // Resize handling
        const handleResize = () => {
          const { width, height } = getSize();
          camera.aspect = width / height;
          camera.updateProjectionMatrix();
          renderer.setSize(width, height);
        };

        if (typeof ResizeObserver !== "undefined") {
          resizeObserver = new ResizeObserver(handleResize);
          resizeObserver.observe(el);
        }
        window.addEventListener("resize", handleResize);

        // Smooth animation loop
        const clock = new THREE.Clock();

        const animate = () => {
          frameId = window.requestAnimationFrame(animate);
          const t = clock.getElapsedTime();

          // Fluid morph cycle: gently alternates between crystalline & organic wave states
          const morphBlend = 0.5 + 0.5 * Math.sin(t * 0.42);
          const arr = posAttr.array as Float32Array;

          for (let i = 0; i < arr.length; i += 3) {
            const bx = basePositions[i];
            const by = basePositions[i + 1];
            const bz = basePositions[i + 2];

            const wave1 =
              Math.sin(bx * 1.85 + t * 0.9) *
              Math.cos(by * 1.65 + t * 0.72) *
              Math.sin(bz * 1.7 + t * 0.65);
            const wave2 =
              Math.sin((bx + by) * 2.2 - t * 0.6) * 0.5 +
              Math.cos((by - bz) * 1.9 + t * 0.55) * 0.5;

            const disp =
              1 + wave1 * (0.14 + 0.12 * morphBlend) + wave2 * 0.08 * (1 - morphBlend);

            arr[i] = bx * disp;
            arr[i + 1] = by * disp;
            arr[i + 2] = bz * disp;
          }
          posAttr.needsUpdate = true;
          morphGeo.computeVertexNormals();

          // Sculptural core breathing & recombination
          const coreBreath = 1 + Math.sin(t * 0.55) * 0.05;
          morphShell.scale.setScalar(coreBreath);
          coreGroup.rotation.y = t * 0.16;
          coreGroup.rotation.x = Math.sin(t * 0.25) * 0.18;

          innerWire.rotation.y = -t * 0.28;
          innerWire.rotation.z = t * 0.14;
          innerSolid.rotation.x = t * 0.35;
          innerSolid.rotation.y = -t * 0.42;

          // Subtle separation & recombination pulse across rings and floating forms
          const expand = Math.sin(t * 0.36) * 0.24;
          ringEntries.forEach(({ group, speed }, idx) => {
            group.rotation.x += speed[0] * 0.008;
            group.rotation.y += speed[1] * 0.008;
            group.rotation.z += speed[2] * 0.008;
            const ringScale = 1 + expand * (0.18 + idx * 0.08);
            group.scale.setScalar(ringScale);
          });

          floaters.forEach(({ mesh, basePos, dir, phase, rotSpeed }) => {
            const drift = Math.sin(t * 0.65 + phase) * 0.28 + expand * 0.65;
            mesh.position.set(
              basePos[0] + dir[0] * drift,
              basePos[1] + dir[1] * drift + Math.cos(t * 0.5 + phase) * 0.16,
              basePos[2] + dir[2] * drift * 0.6
            );
            mesh.rotation.x += rotSpeed[0] * 0.012;
            mesh.rotation.y += rotSpeed[1] * 0.012;
          });

          // Subtle damped camera parallax
          const targetX = pointer.x * 0.85;
          const targetY = 0.35 + pointer.y * 0.45;
          camera.position.x += (targetX - camera.position.x) * 0.04;
          camera.position.y += (targetY - camera.position.y) * 0.04;
          camera.lookAt(rootBaseX * 0.35, 0, 0);

          renderer.render(scene, camera);
        };

        animate();

        cleanupFn = () => {
          window.cancelAnimationFrame(frameId);
          window.removeEventListener("resize", handleResize);
          window.removeEventListener("mousemove", handleMouseMove);
          resizeObserver?.disconnect();
          disposables.forEach((item) => item.dispose());
          envRT.dispose();
          renderer.dispose();
          if (renderer.domElement.parentNode === el) {
            el.removeChild(renderer.domElement);
          }
        };
      } catch (error) {
        if (import.meta.env.DEV) {
          console.error("[Hero3DScene] Three.js initialization failed:", error);
        }
      }
    };

    initScene();

    return () => {
      cancelled = true;
      if (cleanupFn) {
        cleanupFn();
      } else {
        window.cancelAnimationFrame(frameId);
        resizeObserver?.disconnect();
      }
    };
  }, []);

  return (
    <div className="hero-3d-layer" aria-hidden="true">
      <div className="hero-3d-mount" ref={containerRef} />
      <div className="hero-3d-scrim" />
    </div>
  );
}

export default Hero3DScene;

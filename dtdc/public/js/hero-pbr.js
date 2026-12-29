/**
 * DK Enterprise Hero 3D PBR Logistics Showcase (Three.js r128 + WebGL)
 * Renders an interactive 3D PBR logistics globe, orbital express airliner,
 * delivery van, and beveled kraft corrugated cargo parcels behind the hero banner,
 * with a lightweight 2D canvas fallback if WebGL or CDN script is unavailable.
 */
(function () {
  'use strict';

  function start2DFallback(canvas) {
    if (!canvas || canvas.dataset.fallbackStarted) return;
    canvas.dataset.fallbackStarted = '1';
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function resize() {
      const hero = canvas.parentElement;
      if (!hero) return;
      canvas.width = hero.offsetWidth;
      canvas.height = hero.offsetHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    function drawBox(x, y, s, a) {
      ctx.save();
      ctx.globalAlpha = a;
      ctx.strokeStyle = '#90caf9';
      ctx.lineWidth = 1.6 * s;
      const hw = 12 * s, hh = 10 * s;
      ctx.strokeRect(x - hw, y - hh, hw * 2, hh * 2);
      ctx.strokeStyle = '#e31837';
      ctx.beginPath();
      ctx.moveTo(x - 4 * s, y - hh);
      ctx.lineTo(x - 4 * s, y + hh);
      ctx.moveTo(x + 4 * s, y - hh);
      ctx.lineTo(x + 4 * s, y + hh);
      ctx.stroke();
      ctx.restore();
    }

    const items = Array.from({ length: 14 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      s: 0.7 + Math.random() * 0.65,
      vy: -0.25 - Math.random() * 0.25,
      a: 0.1 + Math.random() * 0.15
    }));

    function drawFrame() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      items.forEach((p) => {
        drawBox(p.x, p.y, p.s, p.a);
        if (!reduced) {
          p.y += p.vy;
          if (p.y < -30) { p.y = canvas.height + 30; p.x = Math.random() * canvas.width; }
        }
      });
      if (!reduced && !canvas.dataset.webglActive) {
        requestAnimationFrame(drawFrame);
      }
    }
    drawFrame();
  }

  /**
   * Procedural CanvasTexture maps for kraft corrugated cardboard, continents/globe bump,
   * brushed anodized metal, and parcel barcode labels.
   */
  function createHeroPbrMaps(THREE) {
    function buildTex(size, drawFn, repeat) {
      const c = document.createElement('canvas');
      c.width = size;
      c.height = size;
      const ctx = c.getContext('2d');
      drawFn(ctx, size);
      const tex = new THREE.CanvasTexture(c);
      if (repeat > 1) {
        tex.wrapS = THREE.RepeatWrapping;
        tex.wrapT = THREE.RepeatWrapping;
        tex.repeat.set(repeat, repeat);
      }
      return tex;
    }

    // Corrugated kraft cardboard albedo + bump + roughness
    const kraftAlbedo = buildTex(256, (ctx, s) => {
      ctx.fillStyle = '#c59764';
      ctx.fillRect(0, 0, s, s);
      for (let y = 0; y < s; y += 3) {
        ctx.fillStyle = (y % 6 === 0) ? 'rgba(92,58,28,0.14)' : 'rgba(255,228,196,0.10)';
        ctx.fillRect(0, y, s, 2);
      }
      for (let i = 0; i < 900; i++) {
        ctx.fillStyle = i % 2 === 0 ? 'rgba(65,38,16,0.10)' : 'rgba(255,245,230,0.08)';
        ctx.fillRect((i * 67) % s, (i * 41) % s, 5, 1);
      }
      // Subtle carton seam edge
      ctx.strokeStyle = 'rgba(72,44,18,0.35)';
      ctx.lineWidth = 3;
      ctx.strokeRect(4, 4, s - 8, s - 8);
    }, 1);

    const kraftBump = buildTex(256, (ctx, s) => {
      ctx.fillStyle = '#888888';
      ctx.fillRect(0, 0, s, s);
      for (let y = 0; y < s; y += 4) {
        ctx.fillStyle = (y % 8 === 0) ? '#b8b8b8' : '#646464';
        ctx.fillRect(0, y, s, 2);
      }
      ctx.strokeStyle = '#333333';
      ctx.lineWidth = 4;
      ctx.strokeRect(4, 4, s - 8, s - 8);
    }, 1);

    // Shipping barcode sticker decal texture
    const labelTex = buildTex(128, (ctx, s) => {
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(0, 0, s, s);
      ctx.fillStyle = '#e31837';
      ctx.fillRect(0, 0, s, 22);
      ctx.fillStyle = '#0c2340';
      ctx.fillRect(10, 32, s - 20, 8);
      ctx.fillStyle = '#64748b';
      ctx.fillRect(10, 48, s - 38, 6);
      // Barcode stripes
      let bx = 12;
      const widths = [3, 2, 5, 2, 3, 6, 2, 4, 2, 5, 3, 2, 4, 3, 5];
      ctx.fillStyle = '#0f172a';
      widths.forEach((w, idx) => {
        if (idx % 2 === 0) ctx.fillRect(bx, 68, w * 2, 44);
        bx += w * 2 + 2;
      });
    }, 1);

    // Globe continents relief bump + glowing landmass mask
    const globeTex = buildTex(512, (ctx, s) => {
      ctx.fillStyle = '#081b34';
      ctx.fillRect(0, 0, s, s);

      // Stylized procedural continental clusters (Americas, Europe/Africa, India/Asia, Australia)
      const blobs = [
        [110, 140, 52, 44], [140, 260, 38, 62],
        [260, 120, 44, 32], [268, 220, 42, 60],
        [350, 140, 74, 48], [336, 200, 24, 30], // India hub highlight region
        [415, 290, 34, 26], [395, 195, 42, 32]
      ];
      ctx.fillStyle = '#194a82';
      blobs.forEach(([bx, by, rx, ry]) => {
        ctx.beginPath();
        ctx.ellipse(bx, by, rx, ry, 0.25, 0, Math.PI * 2);
        ctx.fill();
      });

      // Latitude / Longitude telemetry grid lines
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.22)';
      ctx.lineWidth = 1.2;
      for (let lat = 40; lat < s; lat += 48) {
        ctx.beginPath();
        ctx.moveTo(0, lat);
        ctx.lineTo(s, lat);
        ctx.stroke();
      }
      for (let lon = 32; lon < s; lon += 48) {
        ctx.beginPath();
        ctx.moveTo(lon, 0);
        ctx.lineTo(lon, s);
        ctx.stroke();
      }
    }, 1);

    const brushedMetal = buildTex(256, (ctx, s) => {
      ctx.fillStyle = '#909090';
      ctx.fillRect(0, 0, s, s);
      for (let i = 0; i < 800; i++) {
        const y = (i * 31) % s;
        const c = 115 + (i % 65);
        ctx.fillStyle = `rgb(${c},${c},${c})`;
        ctx.fillRect(0, y, s, 1);
      }
    }, 2);

    return { kraftAlbedo, kraftBump, labelTex, globeTex, brushedMetal };
  }

  function createHeroEnv(THREE, renderer) {
    const pmrem = new THREE.PMREMGenerator(renderer);
    const env = new THREE.Scene();
    env.background = new THREE.Color(0x091930);

    const lights = [
      { p: [0, 9, 4], r: [Math.PI / 2, 0, 0], s: [14, 14], c: 0xffffff },
      { p: [-9, 3, 5], r: [0, Math.PI / 3, 0], s: [10, 12], c: 0x38bdf8 },
      { p: [9, 2, 4], r: [0, -Math.PI / 3, 0], s: [10, 12], c: 0xffe4e6 },
      { p: [0, -8, 2], r: [-Math.PI / 2, 0, 0], s: [16, 16], c: 0x102a4e }
    ];
    lights.forEach((l) => {
      const m = new THREE.Mesh(
        new THREE.PlaneGeometry(l.s[0], l.s[1]),
        new THREE.MeshBasicMaterial({ color: l.c, side: THREE.DoubleSide })
      );
      m.position.set(l.p[0], l.p[1], l.p[2]);
      m.rotation.set(l.r[0], l.r[1], l.r[2]);
      env.add(m);
    });
    const rt = pmrem.fromScene(env, 0.04);
    pmrem.dispose();
    return rt.texture;
  }

  /**
   * Builds a multi-part beveled 3D cargo parcel with cardboard grain, metallic crimson straps,
   * navy corner protectors, and a barcode label.
   */
  function buildCargoParcel(THREE, mats, scale) {
    const grp = new THREE.Group();
    const box = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.56, 0.68), mats.kraft);
    grp.add(box);

    // Top lid bevel overlap
    const lid = new THREE.Mesh(new THREE.BoxGeometry(0.70, 0.07, 0.70), mats.kraft);
    lid.position.y = 0.255;
    grp.add(lid);

    // Cross crimson clearcoat DTDC strapping tape bands
    const strapA = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.585, 0.11), mats.crimson);
    grp.add(strapA);
    const strapB = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.585, 0.72), mats.crimson);
    grp.add(strapB);

    // Shipping barcode sticker on front face
    const sticker = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 0.24), mats.label);
    sticker.position.set(0.18, 0.04, 0.346);
    grp.add(sticker);

    // Corner protector brackets
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => {
      const cap = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.11, 0.11), mats.navyTitanium);
      cap.position.set(sx * 0.31, 0.26, sz * 0.31);
      grp.add(cap);
    });

    grp.scale.setScalar(scale);
    return grp;
  }

  /**
   * Builds an aerodynamic 3D Express Cargo Airplane with twin jets and crimson tail.
   */
  function buildCargoPlane(THREE, mats) {
    const plane = new THREE.Group();

    const fuselage = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.07, 0.68, 16), mats.pearlMetal);
    fuselage.rotation.z = Math.PI / 2;
    plane.add(fuselage);

    const nose = new THREE.Mesh(new THREE.SphereGeometry(0.08, 14, 12), mats.crimson);
    nose.scale.set(1.5, 1, 1);
    nose.position.x = 0.34;
    plane.add(nose);

    const wing = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.018, 0.88), mats.pearlMetal);
    wing.position.set(0.03, -0.01, 0);
    plane.add(wing);

    [-0.24, 0.24].forEach((wz) => {
      const jet = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.03, 0.16, 12), mats.navyTitanium);
      jet.rotation.z = Math.PI / 2;
      jet.position.set(0.06, -0.04, wz);
      plane.add(jet);
    });

    const tail = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.18, 0.02), mats.crimson);
    tail.position.set(-0.28, 0.09, 0);
    tail.rotation.z = 0.35;
    plane.add(tail);

    const hStab = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.015, 0.32), mats.navyTitanium);
    hStab.position.set(-0.30, 0.01, 0);
    plane.add(hStab);

    return plane;
  }

  /**
   * Builds a 3D Express Courier Delivery Van with crimson livery and spinning wheels.
   */
  function buildExpressVan(THREE, mats) {
    const van = new THREE.Group();

    const cargoBay = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.30, 0.28), mats.pearlMetal);
    cargoBay.position.set(-0.07, 0.05, 0);
    van.add(cargoBay);

    const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.055, 0.29), mats.crimson);
    stripe.position.set(-0.07, 0.01, 0);
    van.add(stripe);

    const cab = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.22, 0.26), mats.navyTitanium);
    cab.position.set(0.28, 0.01, 0);
    van.add(cab);

    const windshield = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.11, 0.23), mats.obsidianGlass);
    windshield.position.set(0.38, 0.05, 0);
    van.add(windshield);

    const headlight = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.04, 0.22), mats.cyanBeacon);
    headlight.position.set(0.39, -0.05, 0);
    van.add(headlight);

    [[-0.20, 0.14], [0.24, 0.14], [-0.20, -0.14], [0.24, -0.14]].forEach(([wx, wz]) => {
      const tire = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.04, 14), mats.tireRubber);
      tire.rotation.x = Math.PI / 2;
      tire.position.set(wx, -0.10, wz);
      van.add(tire);
    });

    van.scale.setScalar(0.95);
    return van;
  }

  function initHeroPbrScene() {
    const heroCanvas = document.getElementById('hero-canvas');
    if (!heroCanvas || heroCanvas.dataset.heroPbrInit) return;
    heroCanvas.dataset.heroPbrInit = '1';

    start2DFallback(heroCanvas);

    // Check WebGL support before loading Three.js
    try {
      const probe = document.createElement('canvas');
      if (!(probe.getContext('webgl') || probe.getContext('experimental-webgl'))) return;
    } catch (e) {
      return;
    }

    function mountWebGL() {
      if (!window.THREE || heroCanvas.dataset.webglActive) return;
      const THREE = window.THREE;
      const heroSection = heroCanvas.parentElement;
      if (!heroSection) return;

      const w = Math.max(heroSection.offsetWidth || window.innerWidth, 320);
      const h = Math.max(heroSection.offsetHeight || 520, 320);
      const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      let renderer;
      try {
        renderer = new THREE.WebGLRenderer({ canvas: heroCanvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
      } catch (e) {
        return;
      }

      heroCanvas.dataset.webglActive = '1';
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(w, h, false);
      renderer.outputEncoding = THREE.sRGBEncoding;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.08;
      renderer.setClearColor(0x000000, 0);

      const scene = new THREE.Scene();
      scene.environment = createHeroEnv(THREE, renderer);

      const camera = new THREE.PerspectiveCamera(40, w / h, 0.1, 60);
      camera.position.set(0, 0.35, 7.6);

      // Studio lighting balanced so Hero text remains clean & high contrast
      const hemi = new THREE.HemisphereLight(0xdbeafe, 0x061426, 0.65);
      scene.add(hemi);

      const keyLight = new THREE.DirectionalLight(0xffffff, 1.35);
      keyLight.position.set(4.5, 6.0, 5.2);
      scene.add(keyLight);

      const rimLight = new THREE.DirectionalLight(0x38bdf8, 1.15);
      rimLight.position.set(-5.0, 3.0, -3.5);
      scene.add(rimLight);

      const crimsonGlow = new THREE.PointLight(0xe31837, 0.8, 11);
      crimsonGlow.position.set(2.2, 1.8, 2.5);
      scene.add(crimsonGlow);

      const maps = createHeroPbrMaps(THREE);
      const mats = {
        globe: new THREE.MeshPhysicalMaterial({
          map: maps.globeTex,
          bumpMap: maps.globeTex,
          bumpScale: 0.045,
          metalness: 0.42,
          roughness: 0.28,
          clearcoat: 0.85,
          clearcoatRoughness: 0.14,
          envMapIntensity: 1.2
        }),
        kraft: new THREE.MeshStandardMaterial({
          map: maps.kraftAlbedo,
          bumpMap: maps.kraftBump,
          bumpScale: 0.018,
          roughness: 0.72,
          metalness: 0.06,
          envMapIntensity: 0.8
        }),
        label: new THREE.MeshStandardMaterial({
          map: maps.labelTex,
          roughness: 0.35,
          metalness: 0.05
        }),
        crimson: new THREE.MeshPhysicalMaterial({
          color: 0xe31837,
          metalness: 0.58,
          roughness: 0.22,
          clearcoat: 1.0,
          clearcoatRoughness: 0.08,
          envMapIntensity: 1.35
        }),
        navyTitanium: new THREE.MeshPhysicalMaterial({
          color: 0x0f2d54,
          metalness: 0.82,
          roughness: 0.26,
          bumpMap: maps.brushedMetal,
          bumpScale: 0.01,
          clearcoat: 0.5,
          envMapIntensity: 1.35
        }),
        pearlMetal: new THREE.MeshPhysicalMaterial({
          color: 0xf1f5f9,
          metalness: 0.36,
          roughness: 0.22,
          clearcoat: 0.9,
          bumpMap: maps.brushedMetal,
          bumpScale: 0.008,
          envMapIntensity: 1.25
        }),
        obsidianGlass: new THREE.MeshPhysicalMaterial({
          color: 0x050e1c,
          metalness: 0.2,
          roughness: 0.05,
          clearcoat: 1.0
        }),
        tireRubber: new THREE.MeshStandardMaterial({
          color: 0x111827,
          roughness: 0.85,
          metalness: 0.08
        }),
        cyanRing: new THREE.MeshStandardMaterial({
          color: 0x38bdf8,
          emissive: 0x0284c7,
          emissiveIntensity: 0.85,
          metalness: 0.75,
          roughness: 0.2
        }),
        cyanBeacon: new THREE.MeshStandardMaterial({
          color: 0xe0f2fe,
          emissive: 0x7dd3fc,
          emissiveIntensity: 1.4,
          roughness: 0.1
        })
      };

      const stageGroup = new THREE.Group();
      // Position hero showcase toward the center-right gap on desktop
      function updateStagePosition(vw) {
        stageGroup.position.set(vw > 860 ? 0.35 : 0.0, vw > 860 ? -0.05 : -0.1, -0.4);
      }
      updateStagePosition(w);
      scene.add(stageGroup);

      // 1. Detailed 3D PBR Logistics Globe
      const globeGroup = new THREE.Group();
      stageGroup.add(globeGroup);

      const globeMesh = new THREE.Mesh(new THREE.SphereGeometry(1.58, 48, 36), mats.globe);
      globeGroup.add(globeMesh);

      // Latitude titanium orbital collar & diagonal express flight rings
      const orbitRingA = new THREE.Mesh(new THREE.TorusGeometry(2.12, 0.022, 12, 72), mats.navyTitanium);
      orbitRingA.rotation.x = Math.PI / 2.35;
      orbitRingA.rotation.y = 0.25;
      globeGroup.add(orbitRingA);

      const orbitRingB = new THREE.Mesh(new THREE.TorusGeometry(2.42, 0.016, 10, 72), mats.cyanRing);
      orbitRingB.rotation.x = Math.PI / 2.8;
      orbitRingB.rotation.y = -0.38;
      globeGroup.add(orbitRingB);

      // Bengaluru + International beacon nodes on globe surface
      const beacons = [];
      [[0.9, 0.45], [-0.4, 0.75], [0.2, 0.92], [-1.05, 0.2]].forEach(([lon, lat]) => {
        const pin = new THREE.Mesh(new THREE.SphereGeometry(0.055, 12, 10), mats.crimson);
        const r = 1.60;
        pin.position.set(
          r * Math.cos(lat) * Math.sin(lon),
          r * Math.sin(lat),
          r * Math.cos(lat) * Math.cos(lon)
        );
        globeMesh.add(pin);
        beacons.push(pin);
      });

      // 2. Orbiting Express Cargo Aircraft & Delivery Van
      const planeGroup = buildCargoPlane(THREE, mats);
      const planePivot = new THREE.Group();
      planePivot.rotation.z = -0.24;
      planePivot.rotation.x = 0.22;
      planeGroup.position.set(2.42, 0, 0);
      planeGroup.rotation.y = -Math.PI / 2;
      planePivot.add(planeGroup);
      globeGroup.add(planePivot);

      const vanGroup = buildExpressVan(THREE, mats);
      const vanPivot = new THREE.Group();
      vanPivot.rotation.z = 0.16;
      vanPivot.rotation.x = 0.18;
      vanGroup.position.set(2.12, 0, 0);
      vanGroup.rotation.y = Math.PI / 2;
      vanPivot.add(vanGroup);
      globeGroup.add(vanPivot);

      // 3. Detailed Floating 3D PBR Cargo Parcels
      const parcelConfigs = [
        { pos: [-2.75, 1.15, 0.65], scale: 0.78, rotSpd: [0.35, 0.45], phase: 0.0 },
        { pos: [-3.15, -1.05, 0.25], scale: 0.64, rotSpd: [-0.28, 0.38], phase: 1.5 },
        { pos: [2.78, 1.25, 0.45], scale: 0.72, rotSpd: [0.32, -0.42], phase: 2.8 },
        { pos: [2.95, -1.15, 0.85], scale: 0.68, rotSpd: [-0.24, 0.36], phase: 4.1 }
      ];
      const parcels = parcelConfigs.map((cfg) => {
        const mesh = buildCargoParcel(THREE, mats, cfg.scale);
        mesh.position.set(cfg.pos[0], cfg.pos[1], cfg.pos[2]);
        stageGroup.add(mesh);
        return { mesh, base: cfg };
      });

      // Interactive subtle camera parallax over the Hero section
      let pointerX = 0, pointerY = 0;
      if (!reducedMotion) {
        heroSection.addEventListener('pointermove', (e) => {
          const rect = heroSection.getBoundingClientRect();
          pointerX = ((e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 0.55;
          pointerY = ((e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 0.35;
        }, { passive: true });
      }

      window.addEventListener('resize', () => {
        const nw = Math.max(heroSection.offsetWidth || window.innerWidth, 320);
        const nh = Math.max(heroSection.offsetHeight || 520, 320);
        camera.aspect = nw / nh;
        camera.updateProjectionMatrix();
        renderer.setSize(nw, nh, false);
        updateStagePosition(nw);
      });

      // Pause automatically when hero scrolls offscreen
      let isVisible = true;
      if ('IntersectionObserver' in window) {
        const obs = new IntersectionObserver((entries) => {
          isVisible = entries[0] ? entries[0].isIntersecting : true;
        }, { threshold: 0.02 });
        obs.observe(heroSection);
      }

      if (reducedMotion) {
        globeMesh.rotation.y = 0.6;
        renderer.render(scene, camera);
        return;
      }

      const tStart = performance.now();
      function animate(now) {
        requestAnimationFrame(animate);
        if (document.hidden || !isVisible) return;

        const t = (now - tStart) * 0.001;

        globeMesh.rotation.y = t * 0.16;
        planePivot.rotation.y = t * 0.42;
        vanPivot.rotation.y = -t * 0.34 + 1.4;

        beacons.forEach((b, idx) => {
          const s = 0.88 + Math.sin(t * 3.0 + idx) * 0.25;
          b.scale.setScalar(s);
        });

        parcels.forEach((p) => {
          p.mesh.position.y = p.base.pos[1] + Math.sin(t * 1.35 + p.base.phase) * 0.14;
          p.mesh.rotation.x = t * p.base.rotSpd[0] + p.base.phase;
          p.mesh.rotation.y = t * p.base.rotSpd[1];
        });

        camera.position.x += (pointerX - camera.position.x) * 0.04;
        camera.position.y += (0.35 - pointerY - camera.position.y) * 0.04;
        camera.lookAt(stageGroup.position.x * 0.35, -0.05, 0);

        renderer.render(scene, camera);
      }
      requestAnimationFrame(animate);
    }

    if (window.THREE) {
      mountWebGL();
      return;
    }

    const existing = document.querySelector('script[data-threejs-pbr]');
    if (existing) {
      existing.addEventListener('load', mountWebGL, { once: true });
      return;
    }

    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
    script.async = true;
    script.crossOrigin = 'anonymous';
    script.setAttribute('data-threejs-pbr', '1');
    script.addEventListener('load', mountWebGL, { once: true });
    document.head.appendChild(script);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initHeroPbrScene, { once: true });
  } else {
    initHeroPbrScene();
  }
})();

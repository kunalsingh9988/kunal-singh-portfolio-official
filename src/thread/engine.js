import * as THREE from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";

/* ------------------------------------------------------------------ */
/* helpers                                                             */
/* ------------------------------------------------------------------ */

const UP = new THREE.Vector3(0, 1, 0);
const clamp01 = (v) => Math.min(1, Math.max(0, v));
const smooth = (a, b, v) => {
  const t = clamp01((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
// pulse: 0 outside [a,b], smooth in/out with feather f
const pulse = (p, a, b, f = 0.05) => smooth(a - f, a + f, p) * (1 - smooth(b - f, b + f, p));

function softTexture(inner = "rgba(255,255,255,1)", mid = "rgba(255,120,90,.35)", size = 128) {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const g = c.getContext("2d");
  const grad = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, inner);
  grad.addColorStop(0.35, mid);
  grad.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, size, size);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function rockGeometry(r = 1, seed = 1) {
  const g = new THREE.IcosahedronGeometry(r, 2);
  const pos = g.attributes.position;
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const n =
      1 +
      0.34 * Math.sin(v.x * 4.1 + seed * 12.9) * Math.cos(v.y * 3.7 + seed * 7.1) +
      0.18 * Math.sin(v.z * 6.3 + seed * 3.3);
    v.multiplyScalar(n);
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  g.computeVertexNormals();
  return g;
}

const additive = (opts) =>
  new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, ...opts });

/* ------------------------------------------------------------------ */
/* palettes — one per environment                                      */
/* ------------------------------------------------------------------ */

const PAL = [
  { fog: 0x04040a, density: 0.0035, top: 0x020208, horizon: 0x0a0612, sun: 0x000000, amb: 0.4 },
  { fog: 0x0a0204, density: 0.0042, top: 0x050105, horizon: 0x160206, sun: 0x000000, amb: 0.3 },
  { fog: 0x020507, density: 0.0048, top: 0x010403, horizon: 0x04231a, sun: 0x000000, amb: 0.28 },
  { fog: 0x180503, density: 0.0032, top: 0x200502, horizon: 0x6e2008, sun: 0xff7a1e, amb: 0.45 },
  { fog: 0x0c0307, density: 0.0040, top: 0x0a0205, horizon: 0x2c0710, sun: 0x000000, amb: 0.3 },
  { fog: 0x1c0a04, density: 0.0030, top: 0x2e1408, horizon: 0xa8481a, sun: 0xffa44c, amb: 0.5 },
  { fog: 0x030205, density: 0.0045, top: 0x050208, horizon: 0x12030c, sun: 0x000000, amb: 0.3 },
];

// environment windows in scroll-progress space
const ENV_WIN = [
  [-0.05, 0.14],
  [0.07, 0.24],
  [0.20, 0.36],
  [0.32, 0.50],
  [0.46, 0.68],
  [0.64, 0.84],
  [0.80, 1.05],
];

/* ------------------------------------------------------------------ */
/* engine                                                              */
/* ------------------------------------------------------------------ */

export function createEngine(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.8));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x04040a, 0.0035);
  const camera = new THREE.PerspectiveCamera(58, 1, 0.1, 1600);

  const composer = new EffectComposer(renderer);
  const renderPass = new RenderPass(scene, camera);
  const bloom = new UnrealBloomPass(new THREE.Vector2(1, 1), 0.7, 0.55, 0.28);
  const outPass = new OutputPass();
  composer.addPass(renderPass);
  composer.addPass(bloom);
  composer.addPass(outPass);

  /* ------- sky dome ------- */
  const skyUniforms = {
    uTop: { value: new THREE.Color(PAL[0].top) },
    uHorizon: { value: new THREE.Color(PAL[0].horizon) },
    uSunColor: { value: new THREE.Color(PAL[0].sun) },
    uSunDir: { value: new THREE.Vector3(0, -0.06, -1).normalize() },
    uSunAmt: { value: 0 },
  };
  const sky = new THREE.Mesh(
    new THREE.SphereGeometry(900, 32, 20),
    new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
      uniforms: skyUniforms,
      vertexShader: `varying vec3 vW; void main(){ vW = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `
        uniform vec3 uTop, uHorizon, uSunColor, uSunDir; uniform float uSunAmt;
        varying vec3 vW;
        void main(){
          float h = smoothstep(-.35, .55, vW.y);
          vec3 c = mix(uHorizon, uTop, h);
          float s = pow(max(dot(vW, uSunDir), 0.), 160.) * uSunAmt;
          float halo = pow(max(dot(vW, uSunDir), 0.), 10.) * .22 * uSunAmt;
          c += uSunColor * (s * 1.4 + halo);
          gl_FragColor = vec4(c, 1.);
        }`,
    })
  );
  sky.frustumCulled = false;
  scene.add(sky);

  /* ------- lights ------- */
  const ambient = new THREE.AmbientLight(0xffffff, PAL[0].amb);
  scene.add(ambient);
  const camLight = new THREE.PointLight(0xff5a3c, 40, 60, 1.8);
  scene.add(camLight);

  /* ------- the thread ------- */
  const pathPts = [
    [0, -0.5, 40],
    [-7, 1.5, -38],
    [9, -2.5, -115],
    [-11, 3.5, -195],
    [-2, -1.5, -275],
    [0, 0, -395],
    [13, -2, -472],
    [-9, 2.5, -548],
    [0, -2, -618],
    [2, 7, -692],
    [0, 16, -762],
  ].map((p) => new THREE.Vector3(...p));
  const path = new THREE.CatmullRomCurve3(pathPts, false, "centripetal", 0.4);

  const threadUniforms = { uTime: { value: 0 }, uColor: { value: new THREE.Color(0xff3a26) } };
  const threadMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: threadUniforms,
    vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `
      uniform float uTime; uniform vec3 uColor; varying vec2 vUv;
      void main(){
        float pulse = .72 + .5*sin(vUv.x*260. - uTime*6.0) * .5 + .25*sin(vUv.x*40. - uTime*2.2);
        float core = pow(1. - abs(vUv.y - .5) * 2., 1.6);
        vec3 c = mix(uColor, vec3(1., .92, .82), core * .25);
        gl_FragColor = vec4(c * (pulse * .75), 1.);
      }`,
  });
  const thread = new THREE.Mesh(new THREE.TubeGeometry(path, 900, 0.05, 10, false), threadMat);
  thread.frustumCulled = false;
  scene.add(thread);
  const threadHalo = new THREE.Mesh(
    new THREE.TubeGeometry(path, 300, 0.32, 8, false),
    additive({ color: 0xff3a26, opacity: 0.05 })
  );
  threadHalo.frustumCulled = false;
  scene.add(threadHalo);
  const threadIndexCount = thread.geometry.index.count;

  // small head glow riding the current tip
  const tipGlow = new THREE.Sprite(
    new THREE.SpriteMaterial({ map: softTexture(), color: 0xff6a4a, transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending })
  );
  tipGlow.scale.setScalar(2.4);
  scene.add(tipGlow);

  /* ------- stars ------- */
  const starTex = softTexture("rgba(255,255,255,1)", "rgba(160,170,255,.4)", 64);
  const starGeo = new THREE.BufferGeometry();
  {
    const N = 2600, arr = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 900;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 500;
      arr[i * 3 + 2] = 60 - Math.random() * 1000;
    }
    starGeo.setAttribute("position", new THREE.BufferAttribute(arr, 3));
  }
  const starMat = new THREE.PointsMaterial({
    map: starTex, size: 1.5, transparent: true, opacity: 0.85,
    depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true, color: 0xbfc6ff,
  });
  const stars = new THREE.Points(starGeo, starMat);
  stars.frustumCulled = false;
  scene.add(stars);

  /* ------- environment groups ------- */
  // each env: { group, mats:[{m, o}], weight(p) }
  const envs = [];
  const reg = (env, mat, base = 1) => env.mats.push({ m: mat, o: base });
  const newEnv = () => ({ group: new THREE.Group(), mats: [] });
  const setEnv = (env, w) => {
    env.group.visible = w > 0.001;
    for (const { m, o } of env.mats) m.opacity = o * w;
  };

  /* ===== E0: asteroid ring + crosshair beam ===== */
  const E0 = newEnv();
  const beamCenter = new THREE.Vector3(0, 0, -52);
  {
    const beamMat = additive({ color: 0xff5038, opacity: 0.9 });
    const beamGeo = new THREE.CylinderGeometry(0.35, 0.35, 210, 8, 1, true);
    const bV = new THREE.Mesh(beamGeo, beamMat);
    bV.position.copy(beamCenter);
    const bH = new THREE.Mesh(beamGeo, beamMat);
    bH.rotation.z = Math.PI / 2;
    bH.position.copy(beamCenter);
    E0.group.add(bV, bH);
    reg(E0, beamMat, 0.6);

    const core = new THREE.Sprite(new THREE.SpriteMaterial({ map: softTexture(), color: 0xff5a3c, transparent: true, opacity: 0.85, depthWrite: false, blending: THREE.AdditiveBlending }));
    core.scale.setScalar(9);
    core.position.copy(beamCenter);
    E0.group.add(core);
    reg(E0, core.material, 0.85);

    const rocks = new THREE.InstancedMesh(
      rockGeometry(1.9, 2),
      new THREE.MeshStandardMaterial({ color: 0x5a4a42, roughness: 0.9, metalness: 0.08, transparent: true }),
      46
    );
    const dummy = new THREE.Object3D();
    const rockData = [];
    for (let i = 0; i < 40; i++) {
      const a = (i / 40) * Math.PI * 2 + Math.random() * 0.3;
      const r = 24 + Math.random() * 16;
      const y = Math.sin(a * 2.3 + i) * 10 + (Math.random() - 0.5) * 7;
      const p = new THREE.Vector3(beamCenter.x + Math.cos(a) * r, y, beamCenter.z + Math.sin(a) * r);
      const s = 1.8 + Math.random() * 3.6;
      rockData.push({ p, s, rot: new THREE.Euler(Math.random() * 6, Math.random() * 6, Math.random() * 6), spd: (Math.random() - 0.5) * 0.25 });
      dummy.position.copy(p);
      dummy.scale.setScalar(s);
      dummy.rotation.copy(rockData[i].rot);
      dummy.updateMatrix();
      rocks.setMatrixAt(i, dummy.matrix);
    }
    E0.rocks = rocks;
    E0.rockData = rockData;
    E0.group.add(rocks);
    reg(E0, rocks.material, 1);

    const beamLight = new THREE.PointLight(0xff3520, 2400, 260, 1.7);
    beamLight.position.copy(beamCenter);
    E0.group.add(beamLight);
    E0.light = beamLight;
    envs.push(E0);
  }

  /* ===== E1: warp tunnel — streaks + particle rush ===== */
  const E1 = newEnv();
  {
    const N = 420;
    const geo = new THREE.BoxGeometry(0.05, 0.05, 1);
    const mat = additive({ color: 0xff4430, opacity: 0.55 });
    const inst = new THREE.InstancedMesh(geo, mat, N);
    const dummy = new THREE.Object3D();
    const data = [];
    for (let i = 0; i < N; i++) {
      const t0 = Math.random();
      const z = -70 - t0 * 130;
      const a = Math.random() * Math.PI * 2;
      const r = 2.5 + Math.random() * 9;
      const len = 3 + Math.random() * 14;
      data.push({ z, a, r, len, sp: 30 + Math.random() * 70 });
      dummy.position.set(Math.cos(a) * r, Math.sin(a) * r * 0.7, z);
      dummy.scale.set(1, 1, len);
      dummy.updateMatrix();
      inst.setMatrixAt(i, dummy.matrix);
    }
    E1.streaks = inst;
    E1.streakData = data;
    E1.group.add(inst);
    reg(E1, mat, 0.55);

    const rushGeo = new THREE.BufferGeometry();
    const rn = 900, rp = new Float32Array(rn * 3);
    for (let i = 0; i < rn; i++) {
      const a = Math.random() * Math.PI * 2, r = Math.random() * 10;
      rp[i * 3] = Math.cos(a) * r;
      rp[i * 3 + 1] = Math.sin(a) * r;
      rp[i * 3 + 2] = -70 - Math.random() * 130;
    }
    rushGeo.setAttribute("position", new THREE.BufferAttribute(rp, 3));
    const rushMat = new THREE.PointsMaterial({ map: starTex, size: 0.5, transparent: true, color: 0xff6a50, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.9 });
    const rush = new THREE.Points(rushGeo, rushMat);
    E1.rush = rush;
    E1.group.add(rush);
    reg(E1, rushMat, 0.9);
    envs.push(E1);
  }

  /* ===== E2: dark void + green nebula ===== */
  const E2 = newEnv();
  {
    const nebTex = softTexture("rgba(30,220,140,.55)", "rgba(10,90,60,.22)", 256);
    const nebMat = new THREE.SpriteMaterial({ map: nebTex, color: 0x1aff9c, transparent: true, opacity: 0.6, depthWrite: false, blending: THREE.AdditiveBlending });
    const neb = new THREE.Sprite(nebMat);
    neb.position.set(2, 1, -240);
    neb.scale.set(120, 75, 1);
    E2.group.add(neb);
    reg(E2, nebMat, 0.6);
    const neb2 = new THREE.Sprite(nebMat.clone());
    neb2.position.set(-18, -8, -215);
    neb2.scale.set(60, 36, 1);
    E2.group.add(neb2);
    reg(E2, neb2.material, 0.25);

    // scattered dark shards
    const shards = new THREE.InstancedMesh(
      rockGeometry(1.4, 5),
      new THREE.MeshStandardMaterial({ color: 0x0c0f0e, roughness: 1, transparent: true }),
      60
    );
    const d = new THREE.Object3D();
    for (let i = 0; i < 60; i++) {
      d.position.set((Math.random() - 0.5) * 90, (Math.random() - 0.5) * 50, -160 - Math.random() * 130);
      d.scale.setScalar(0.4 + Math.random() * 2.4);
      d.rotation.set(Math.random() * 6, Math.random() * 6, Math.random() * 6);
      d.updateMatrix();
      shards.setMatrixAt(i, d.matrix);
    }
    E2.group.add(shards);
    reg(E2, shards.material, 1);
    const greenLight = new THREE.PointLight(0x2affa0, 160, 140, 1.9);
    greenLight.position.set(6, 4, -245);
    E2.group.add(greenLight);
    envs.push(E2);
  }

  /* ===== E3: sunset terrain + portal frame ===== */
  const E3 = newEnv();
  const tagAnchors = [];
  {
    // terrain
    const tg = new THREE.PlaneGeometry(420, 240, 90, 50);
    tg.rotateX(-Math.PI / 2);
    const tp = tg.attributes.position;
    for (let i = 0; i < tp.count; i++) {
      const x = tp.getX(i), z = tp.getZ(i);
      const d = Math.hypot(x * 0.02, (z + 40) * 0.02);
      tp.setY(i, Math.sin(x * 0.05) * Math.cos(z * 0.045) * 4.5 * d + Math.sin(x * 0.013 + z * 0.017) * 9 * d);
    }
    tg.computeVertexNormals();
    const tmat = new THREE.MeshStandardMaterial({ color: 0x160906, roughness: 1, fog: false, transparent: true });
    const terrain = new THREE.Mesh(tg, tmat);
    terrain.position.set(0, -5.5, -400);
    E3.group.add(terrain);
    reg(E3, tmat, 1);

    // portal frame at z=-395
    const frameMat = new THREE.MeshStandardMaterial({ color: 0x1a0d08, roughness: 0.55, metalness: 0.3, emissive: 0xff2a10, emissiveIntensity: 0.4, transparent: true });
    const frame = new THREE.Group();
    const fw = 10, fh = 15, th = 0.6;
    const mk = (w, h, x, y) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, th), frameMat);
      m.position.set(x, y, 0);
      frame.add(m);
    };
    mk(th, fh, -fw / 2, fh / 2);
    mk(th, fh, fw / 2, fh / 2);
    mk(fw + th, th, 0, fh);
    mk(fw + th, th, 0, 0);
    frame.position.set(0, -8.5, -392);
    E3.group.add(frame);
    reg(E3, frameMat, 1);
    E3.frame = frame;

    const portalGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: softTexture(), color: 0xff5a2a, transparent: true, opacity: 0.6, depthWrite: false, blending: THREE.AdditiveBlending }));
    portalGlow.position.set(0, -2, -397);
    portalGlow.scale.set(10, 8, 1);
    E3.group.add(portalGlow);
    reg(E3, portalGlow.material, 0.6);

    // embers / dust
    const dGeo = new THREE.BufferGeometry();
    const dn = 500, dp = new Float32Array(dn * 3);
    for (let i = 0; i < dn; i++) {
      dp[i * 3] = (Math.random() - 0.5) * 90;
      dp[i * 3 + 1] = -9 + Math.random() * 26;
      dp[i * 3 + 2] = -300 - Math.random() * 140;
    }
    dGeo.setAttribute("position", new THREE.BufferAttribute(dp, 3));
    const dMat = new THREE.PointsMaterial({ map: starTex, size: 0.55, transparent: true, color: 0xffb070, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.85 });
    const dust = new THREE.Points(dGeo, dMat);
    E3.dust = dust;
    E3.group.add(dust);
    reg(E3, dMat, 0.85);

    const sunLight = new THREE.PointLight(0xff6a20, 700, 400, 1.7);
    sunLight.position.set(0, 6, -480);
    E3.group.add(sunLight);

    // tag anchors (HTML labels projected onto these points)
    const anchors = [
      [-26, 9, -366], [24, 13, -384], [-22, -7, -392], [24, -8, -406], [10, 20, -424],
    ];
    for (const a of anchors) tagAnchors.push(new THREE.Vector3(...a));
    envs.push(E3);
  }

  /* ===== E4: work tunnel — wireframe walls + glass sphere + rocks ===== */
  const E4 = newEnv();
  const workAnchors = [];
  {
    // wireframe blocks walls
    const bgeo = new THREE.BoxGeometry(3.4, 3.4, 3.4);
    const egeo = new THREE.EdgesGeometry(bgeo);
    const wmat = new THREE.LineBasicMaterial({ color: 0xff4a30, transparent: true, opacity: 0.5 });
    const blocks = new THREE.InstancedMesh(egeo.type === "BufferGeometry" ? bgeo : bgeo, new THREE.MeshBasicMaterial({ color: 0x140505, transparent: true, opacity: 0.55 }), 130);
    const edges = [];
    const d = new THREE.Object3D();
    for (let i = 0; i < 130; i++) {
      const side = i % 2 ? 1 : -1;
      const z = -425 - Math.random() * 140;
      const x = side * (6 + Math.random() * 20);
      const y = (Math.random() - 0.5) * 26;
      const s = 0.6 + Math.random() * 2.2;
      d.position.set(x, y, z);
      d.scale.setScalar(s);
      d.rotation.set(0, Math.random() * 0.4, 0);
      d.updateMatrix();
      blocks.setMatrixAt(i, d.matrix);
      edges.push({ x, y, z, s });
    }
    E4.group.add(blocks);
    reg(E4, blocks.material, 0.55);

    // wire outlines on a subset
    const wgrp = new THREE.Group();
    const wgeo = new THREE.EdgesGeometry(bgeo);
    for (let i = 0; i < 48; i++) {
      const e = edges[Math.floor(Math.random() * edges.length)];
      const l = new THREE.LineSegments(wgeo, wmat);
      l.position.set(e.x, e.y, e.z);
      l.scale.setScalar(e.s);
      wgrp.add(l);
    }
    E4.group.add(wgrp);
    reg(E4, wmat, 0.28);

    // glass/fresnel sphere
    const sphereUniforms = { uColor: { value: new THREE.Color(0xffd8cc) }, uPower: { value: 2.4 } };
    const sphere = new THREE.Mesh(
      new THREE.SphereGeometry(9, 48, 32),
      new THREE.ShaderMaterial({
        transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
        uniforms: sphereUniforms,
        vertexShader: `varying vec3 vN, vV; void main(){ vec4 wp = modelMatrix*vec4(position,1.); vN = normalize(mat3(modelMatrix)*normal); vV = normalize(cameraPosition - wp.xyz); gl_Position = projectionMatrix*viewMatrix*wp; }`,
        fragmentShader: `uniform vec3 uColor; uniform float uPower; varying vec3 vN,vV; void main(){ float f = pow(1.-abs(dot(normalize(vN), normalize(vV))), uPower); gl_FragColor = vec4(uColor * f * 1.6, f); }`,
      })
    );
    sphere.position.set(7, 1, -492);
    E4.sphere = sphere;
    E4.group.add(sphere);
    reg(E4, sphere.material, 1);
    const inner = new THREE.Mesh(new THREE.SphereGeometry(7.8, 32, 24), additive({ color: 0xff2a18, opacity: 0.12 }));
    inner.position.copy(sphere.position);
    E4.group.add(inner);
    reg(E4, inner.material, 0.12);

    // red rocks
    const rocks = new THREE.InstancedMesh(rockGeometry(1.5, 9), new THREE.MeshStandardMaterial({ color: 0x2a0d08, roughness: 0.9, transparent: true }), 40);
    for (let i = 0; i < 40; i++) {
      d.position.set((Math.random() - 0.5) * 60, (Math.random() - 0.5) * 40, -430 - Math.random() * 135);
      d.scale.setScalar(0.5 + Math.random() * 1.8);
      d.rotation.set(Math.random() * 6, Math.random() * 6, Math.random() * 6);
      d.updateMatrix();
      rocks.setMatrixAt(i, d.matrix);
    }
    E4.rocks = rocks;
    E4.group.add(rocks);
    reg(E4, rocks.material, 1);

    const wlight = new THREE.PointLight(0xff2a14, 600, 220, 1.8);
    wlight.position.set(0, 2, -495);
    E4.group.add(wlight);

    for (const z of [-450, -480, -512, -545]) workAnchors.push(new THREE.Vector3(0, -1.2, z));
    envs.push(E4);
  }

  /* ===== E5: orange sun wash ===== */
  const E5 = newEnv();
  {
    const sunMat = additive({ color: 0xff8a30, opacity: 0.9 });
    const sun = new THREE.Mesh(new THREE.SphereGeometry(16, 48, 32), sunMat);
    sun.position.set(0, 2, -668);
    E5.group.add(sun);
    reg(E5, sunMat, 0.9);

    const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: softTexture(), color: 0xff9a40, transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending }));
    halo.position.copy(sun.position);
    halo.scale.set(26, 26, 1);
    E5.group.add(halo);
    reg(E5, halo.material, 0.55);

    const spGeo = new THREE.BufferGeometry();
    const sn = 400, sp = new Float32Array(sn * 3);
    for (let i = 0; i < sn; i++) {
      const a = Math.random() * Math.PI * 2, r = 3 + Math.random() * 30;
      sp[i * 3] = Math.cos(a) * r;
      sp[i * 3 + 1] = Math.sin(a) * r * 0.6;
      sp[i * 3 + 2] = -600 - Math.random() * 90;
    }
    spGeo.setAttribute("position", new THREE.BufferAttribute(sp, 3));
    const spMat = new THREE.PointsMaterial({ map: starTex, size: 0.7, transparent: true, color: 0xffc080, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.9 });
    E5.group.add(new THREE.Points(spGeo, spMat));
    reg(E5, spMat, 0.9);
    envs.push(E5);
  }

  /* ===== E6: wireframe network ===== */
  const E6 = newEnv();
  {
    const ngeo = new THREE.BoxGeometry(1, 1, 1);
    const nmat = new THREE.MeshBasicMaterial({ color: 0x12060a, transparent: true, opacity: 0.8 });
    const towers = new THREE.InstancedMesh(ngeo, nmat, 170);
    const wmat = new THREE.LineBasicMaterial({ color: 0xff3a26, transparent: true, opacity: 0.4 });
    const wgeo = new THREE.EdgesGeometry(ngeo);
    const d = new THREE.Object3D();
    const tops = [];
    for (let i = 0; i < 170; i++) {
      const gx = (i % 17) - 8, gz = Math.floor(i / 17) - 5;
      const h = 2 + Math.random() * 16;
      const x = gx * 7 + (Math.random() - 0.5) * 3;
      const z = -660 + gz * 9 + (Math.random() - 0.5) * 3;
      d.position.set(x, -14 + h / 2, z);
      d.scale.set(3 + Math.random() * 2, h, 3 + Math.random() * 2);
      d.updateMatrix();
      towers.setMatrixAt(i, d.matrix);
      tops.push(new THREE.Vector3(x, -14 + h, z));
      if (i % 6 === 0) {
        const l = new THREE.LineSegments(wgeo, wmat);
        l.position.copy(d.position);
        l.scale.copy(d.scale);
        E6.group.add(l);
      }
    }
    E6.group.add(towers);
    reg(E6, nmat, 0.8);
    reg(E6, wmat, 0.4);

    // glowing nodes on tower tops + connecting lines
    const nTop = tops.length;
    const nodeGeo = new THREE.BufferGeometry().setFromPoints(tops);
    const nodeMat = new THREE.PointsMaterial({ map: starTex, size: 1.6, transparent: true, color: 0xff5030, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.9 });
    E6.group.add(new THREE.Points(nodeGeo, nodeMat));
    reg(E6, nodeMat, 0.9);

    const linePts = [];
    for (let i = 0; i < nTop; i++) {
      for (let j = i + 1; j < nTop; j++) {
        if (tops[i].distanceTo(tops[j]) < 12 && Math.random() < 0.5) linePts.push(tops[i], tops[j]);
      }
    }
    const lmat = new THREE.LineBasicMaterial({ color: 0xff4a30, transparent: true, opacity: 0.3 });
    E6.group.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(linePts), lmat));
    reg(E6, lmat, 0.3);

    const netLight = new THREE.PointLight(0xff3a20, 800, 300, 1.8);
    netLight.position.set(0, 4, -700);
    E6.group.add(netLight);
    envs.push(E6);
  }

  for (const e of envs) scene.add(e.group);

  /* ------- state ------- */
  const state = {
    p: 0,            // smoothed progress
    target: 0,
    t: 0,
    mx: 0, my: 0,    // mouse
    fps: 60,
  };
  const camQ = { pos: new THREE.Vector3(), look: new THREE.Vector3(), tan: new THREE.Vector3(), side: new THREE.Vector3() };
  const colA = new THREE.Color(), colB = new THREE.Color();

  // per-env eased weights, applied to sky + fog by dominant env
  const envWeights = new Array(envs.length).fill(0);

  function applyPalette() {
    // blend all palettes by weight
    let tw = 0;
    const fog = colA.set(0, 0, 0), top = new THREE.Color(0, 0, 0), hor = new THREE.Color(0, 0, 0), sunC = new THREE.Color(0, 0, 0);
    let den = 0, amb = 0, sunAmt = 0;
    for (let i = 0; i < envs.length; i++) {
      const w = envWeights[i];
      if (w <= 0) continue;
      tw += w;
      fog.add(colB.set(PAL[i].fog).multiplyScalar(w));
      top.add(colB.set(PAL[i].top).multiplyScalar(w));
      hor.add(colB.set(PAL[i].horizon).multiplyScalar(w));
      sunC.add(colB.set(PAL[i].sun).multiplyScalar(w));
      den += PAL[i].density * w;
      amb += PAL[i].amb * w;
      sunAmt += (PAL[i].sun !== 0 ? 1 : 0) * w;
    }
    if (tw > 0) { fog.multiplyScalar(1 / tw); top.multiplyScalar(1 / tw); hor.multiplyScalar(1 / tw); sunC.multiplyScalar(1 / tw); den /= tw; amb /= tw; }
    scene.fog.color.copy(fog);
    scene.fog.density = den;
    skyUniforms.uTop.value.copy(top);
    skyUniforms.uHorizon.value.copy(hor);
    skyUniforms.uSunColor.value.copy(sunC);
    skyUniforms.uSunAmt.value += (sunAmt - skyUniforms.uSunAmt.value) * 0.08;
    ambient.intensity += (amb - ambient.intensity) * 0.1;
  }

  const V = new THREE.Vector3();

  function update(dt) {
    state.t += dt;
    const t = state.t;
    // smooth scroll
    state.p += (state.target - state.p) * Math.min(1, dt * 4.2);
    const p = state.p;

    // camera along path (thread ahead)
    const q = clamp01(p * 0.985 + 0.004);
    path.getPointAt(q, camQ.pos);
    path.getTangentAt(q, camQ.tan);
    camQ.side.crossVectors(camQ.tan, UP).normalize();
    camera.position.copy(camQ.pos)
      .addScaledVector(camQ.side, 3.2)
      .addScaledVector(UP, 1.7);
    // idle sway + mouse parallax
    const sway = 0.35;
    camera.position.x += Math.sin(t * 0.5) * sway + state.mx * 0.9;
    camera.position.y += Math.cos(t * 0.42) * sway * 0.7 + state.my * 0.6;
    path.getPointAt(Math.min(1, q + 0.035), camQ.look);
    camera.lookAt(camQ.look);
    camera.rotation.z += Math.sin(t * 0.3) * 0.012 + state.mx * 0.02;

    camLight.position.copy(camera.position).addScaledVector(camQ.tan, 6);

    // thread draw-on: revealed slightly ahead of camera
    const reveal = clamp01(q * 1.05 + 0.02);
    thread.geometry.setDrawRange(0, Math.floor(threadIndexCount * reveal));
    threadHalo.geometry.setDrawRange(0, Math.floor(threadHalo.geometry.index.count * reveal));
    threadUniforms.uTime.value = t;
    path.getPointAt(reveal, V);
    tipGlow.position.copy(V);

    // env weights
    for (let i = 0; i < envs.length; i++) {
      const [a, b] = ENV_WIN[i];
      envWeights[i] += (pulse(p, a, b, 0.045) - envWeights[i]) * Math.min(1, dt * 5);
      setEnv(envs[i], envWeights[i]);
    }
    applyPalette();

    // per-env animation
    if (E0.group.visible) {
      const d2 = new THREE.Object3D();
      E0.rockData.forEach((r, i) => {
        r.rot.y += r.spd * dt;
        r.rot.x += r.spd * 0.6 * dt;
        d2.position.copy(r.p);
        d2.rotation.copy(r.rot);
        d2.scale.setScalar(r.s);
        d2.updateMatrix();
        E0.rocks.setMatrixAt(i, d2.matrix);
      });
      E0.rocks.instanceMatrix.needsUpdate = true;
      E0.light.intensity = (900 + Math.sin(t * 2.4) * 160) * envWeights[0];
    }
    if (E1.group.visible) {
      const d2 = new THREE.Object3D();
      E1.streakData.forEach((s, i) => {
        s.z += s.sp * dt * (1 + p * 3);
        if (s.z > -55) s.z = -200;
        d2.position.set(Math.cos(s.a) * s.r, Math.sin(s.a) * s.r * 0.7, s.z);
        d2.scale.set(1, 1, s.len);
        d2.updateMatrix();
        E1.streaks.setMatrixAt(i, d2.matrix);
      });
      E1.streaks.instanceMatrix.needsUpdate = true;
      const pos = E1.rush.geometry.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        let z = pos.getZ(i) + (34 + (i % 40)) * dt;
        if (z > -60) z = -200;
        pos.setZ(i, z);
      }
      pos.needsUpdate = true;
    }
    if (E3.group.visible) {
      E3.frame.rotation.y = Math.sin(t * 0.4) * 0.05;
      const dp = E3.dust.geometry.attributes.position;
      for (let i = 0; i < dp.count; i += 2) {
        let y = dp.getY(i) + dt * (0.6 + (i % 7) * 0.1);
        if (y > 18) y = -9;
        dp.setY(i, y);
      }
      dp.needsUpdate = true;
    }
    if (E4.group.visible) {
      E4.sphere.rotation.y += dt * 0.2;
      E4.sphere.position.y = 1 + Math.sin(t * 0.7) * 0.8;
    }
    if (E6.group.visible) {
      // subtle network pulse handled by light
    }
    stars.rotation.z = t * 0.004;
    starMat.opacity = 0.5 + 0.4 * (1 - envWeights[5]);

    // fps estimate
    state.fps += (1 / Math.max(dt, 1e-4) - state.fps) * 0.03;
  }

  function render() {
    composer.render();
  }

  function resize() {
    const w = canvas.clientWidth || innerWidth;
    const h = canvas.clientHeight || innerHeight;
    renderer.setSize(w, h, false);
    composer.setSize(w, h);
    bloom.setSize(w / 2, h / 2);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  resize();

  /* project a world point to screen pixels */
  const proj = new THREE.Vector3();
  function project(v3, out) {
    proj.copy(v3).project(camera);
    out.x = (proj.x * 0.5 + 0.5) * innerWidth;
    out.y = (-proj.y * 0.5 + 0.5) * innerHeight;
    out.behind = proj.z > 1;
    return out;
  }

  function setMouse(x, y) {
    state.mx = (x / innerWidth - 0.5) * 2;
    state.my = -(y / innerHeight - 0.5) * 2;
  }

  return {
    update, render, resize, project, setMouse,
    tagAnchors, workAnchors,
    get progress() { return state.p; },
    set progress(v) { state.target = v; },
    get fps() { return state.fps; },
    dispose() {
      renderer.dispose();
      composer.dispose?.();
    },
  };
}

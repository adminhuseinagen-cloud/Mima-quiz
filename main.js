import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";

const loading = document.getElementById("loading");
const app = document.getElementById("app");
const canvas = document.getElementById("world");
const startBtn = document.getElementById("startBtn");
const notice = document.getElementById("notice");

let scene, camera, renderer, clock, particles = [], frameId;
let pointerX = 0, pointerY = 0;

function initScene() {
  scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x1b1020, 0.035);
  camera = new THREE.PerspectiveCamera(42, innerWidth / innerHeight, 0.1, 100);
  camera.position.set(0, 3.2, 11.8);

  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setSize(innerWidth, innerHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;

  clock = new THREE.Clock();
  scene.add(new THREE.HemisphereLight(0xffdce8, 0x21172b, 2.0));

  const key = new THREE.SpotLight(0xffc6d9, 170, 35, Math.PI / 4, 0.55, 1.4);
  key.position.set(-3, 8, 5); key.target.position.set(0, 1, -3);
  key.castShadow = true; scene.add(key, key.target);

  const fill = new THREE.PointLight(0xd59acb, 65, 25);
  fill.position.set(5, 3, -3); scene.add(fill);

  const floorMat = new THREE.MeshStandardMaterial({ color: 0x302334, roughness: 0.22, metalness: 0.28 });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), floorMat);
  floor.rotation.x = -Math.PI / 2; floor.position.y = -0.04; floor.receiveShadow = true; scene.add(floor);

  // Polished floor inlay
  const inlayMat = new THREE.MeshStandardMaterial({ color: 0x8d536d, metalness: 0.65, roughness: 0.24 });
  for (let i = -5; i <= 5; i++) {
    const line = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.008, 16), inlayMat);
    line.position.set(i * 1.25, 0.005, -1); scene.add(line);
  }

  // Architectural walls and raised stage
  const wallMat = new THREE.MeshStandardMaterial({ color: 0x281b2b, roughness: 0.72 });
  const backWall = new THREE.Mesh(new THREE.BoxGeometry(18, 8, 0.5), wallMat);
  backWall.position.set(0, 3.8, -7); backWall.receiveShadow = true; scene.add(backWall);

  const sideMat = new THREE.MeshStandardMaterial({ color: 0x211725, roughness: 0.7 });
  [-9, 9].forEach(x => {
    const wall = new THREE.Mesh(new THREE.BoxGeometry(0.5, 8, 15), sideMat);
    wall.position.set(x, 3.8, 0); scene.add(wall);
  });

  const platform = new THREE.Mesh(
    new THREE.CylinderGeometry(3.4, 3.55, 0.28, 96),
    new THREE.MeshStandardMaterial({ color: 0x493044, metalness: 0.45, roughness: 0.28 })
  );
  platform.position.set(0, 0.12, -3.4); platform.receiveShadow = true; platform.castShadow = true; scene.add(platform);

  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(3.15, 0.035, 12, 100),
    new THREE.MeshStandardMaterial({ color: 0xe8b8c9, emissive: 0x6e344d, emissiveIntensity: 0.7, metalness: 0.65 })
  );
  ring.rotation.x = Math.PI / 2; ring.position.set(0, 0.28, -3.4); scene.add(ring);

  // Decorative vertical light columns
  for (let i = -4; i <= 4; i++) {
    const x = i * 1.65;
    const pillar = new THREE.Mesh(
      new THREE.BoxGeometry(0.045, 4.8, 0.06),
      new THREE.MeshBasicMaterial({ color: i % 2 === 0 ? 0xe9afc7 : 0xd7bd8c })
    );
    pillar.position.set(x, 3.3, -6.68); scene.add(pillar);
    const glow = new THREE.PointLight(i % 2 === 0 ? 0xeaa6c6 : 0xe7c88f, 5, 4);
    glow.position.set(x, 3.2, -5.9); scene.add(glow);
  }

  // Floating dust / soft ambient particles
  const dustGeo = new THREE.BufferGeometry();
  const positions = [];
  for (let i = 0; i < 180; i++) {
    positions.push((Math.random() - 0.5) * 18, Math.random() * 6, (Math.random() - 0.5) * 18 - 2);
  }
  dustGeo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  const dust = new THREE.Points(dustGeo, new THREE.PointsMaterial({ color: 0xf4d6e3, size: 0.035, transparent: true, opacity: 0.55 }));
  scene.add(dust); particles.push(dust);

  // Abstract glass display sculpture
  const glass = new THREE.MeshPhysicalMaterial({ color: 0xf5c9dc, metalness: 0.05, roughness: 0.08, transmission: 0.72, thickness: 0.4, transparent: true, opacity: 0.5 });
  const caseBox = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.65, 1.1), glass);
  caseBox.position.set(0, 1.25, -3.4); caseBox.castShadow = true; scene.add(caseBox);
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.28, 1.4), new THREE.MeshStandardMaterial({ color: 0x211722, metalness: 0.65, roughness: 0.25 }));
  plinth.position.set(0, 0.42, -3.4); plinth.castShadow = true; scene.add(plinth);

  // Glowing heart-like abstract jewel (stylized, not a character)
  const jewel = new THREE.Mesh(new THREE.IcosahedronGeometry(0.42, 2), new THREE.MeshPhysicalMaterial({
    color: 0xf3a8c5, emissive: 0x6e1e45, emissiveIntensity: 0.65, metalness: 0.35, roughness: 0.18, clearcoat: 1
  }));
  jewel.position.set(0, 1.35, -3.4); jewel.scale.set(1, 1.08, 0.72); scene.add(jewel); particles.push(jewel);

  // Ceiling beams
  for (let i = -3; i <= 3; i++) {
    const beam = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 13), new THREE.MeshStandardMaterial({ color: 0x594153, metalness: 0.5, roughness: 0.4 }));
    beam.position.set(i * 2.1, 7.25, -1); scene.add(beam);
  }

  window.addEventListener("pointermove", e => {
    pointerX = (e.clientX / innerWidth - 0.5) * 0.5;
    pointerY = (e.clientY / innerHeight - 0.5) * 0.18;
  });
  window.addEventListener("resize", resize);
  animate();
}

function resize() {
  if (!camera || !renderer) return;
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
}

function animate() {
  frameId = requestAnimationFrame(animate);
  const t = clock.getElapsedTime();
  camera.position.x += (pointerX * 1.8 - camera.position.x) * 0.025;
  camera.position.y += (3.2 - pointerY * 2 - camera.position.y) * 0.025;
  camera.lookAt(0, 1.9, -2.5);
  particles.forEach(obj => {
    if (obj.isMesh) { obj.rotation.y = t * 0.35; obj.position.y = 1.35 + Math.sin(t * 1.1) * 0.12; }
  });
  renderer.render(scene, camera);
}

function showNotice(message) {
  notice.textContent = message;
  notice.classList.add("show");
  setTimeout(() => notice.classList.remove("show"), 2600);
}

startBtn.addEventListener("click", () => {
  showNotice("Ruang pemeriksaan sedang dikunci. Tahap 2 segera dibuka!");
  startBtn.innerHTML = "<span>BERKAS SEDANG DIPROSES...</span><b>✓</b>";
  startBtn.disabled = true;
  startBtn.style.opacity = ".75";
});

try {
  initScene();
  loading.classList.add("hidden");
  app.classList.remove("hidden");
} catch (error) {
  console.error(error);
  loading.innerHTML = "<p>Browser belum berhasil memuat visual 3D. Coba buka kembali dengan koneksi internet stabil.</p>";
}

import * as THREE from "https://unpkg.com/three@0.165.0/build/three.module.js";

const bgCanvas = document.getElementById("bg-canvas");
const bgCtx = bgCanvas.getContext("2d");

const bgParticles = Array.from({ length: 46 }, () => ({
  x: Math.random(),
  y: Math.random(),
  vx: (Math.random() - 0.5) * 0.001,
  vy: (Math.random() - 0.5) * 0.001,
  r: Math.random() * 2 + 0.8
}));

function resizeBackground() {
  bgCanvas.width = window.innerWidth * window.devicePixelRatio;
  bgCanvas.height = window.innerHeight * window.devicePixelRatio;
}

function renderBackground() {
  const w = bgCanvas.width;
  const h = bgCanvas.height;
  const g = bgCtx.createLinearGradient(0, 0, w, h);
  g.addColorStop(0, "#07131f");
  g.addColorStop(0.4, "#0b2237");
  g.addColorStop(1, "#0f2f3f");
  bgCtx.fillStyle = g;
  bgCtx.fillRect(0, 0, w, h);

  for (const p of bgParticles) {
    p.x += p.vx;
    p.y += p.vy;
    if (p.x < 0 || p.x > 1) p.vx *= -1;
    if (p.y < 0 || p.y > 1) p.vy *= -1;
    bgCtx.beginPath();
    bgCtx.arc(p.x * w, p.y * h, p.r * window.devicePixelRatio, 0, Math.PI * 2);
    bgCtx.fillStyle = "rgba(120, 236, 206, 0.33)";
    bgCtx.fill();
  }
}

function setupThreeHero() {
  const heroCanvas = document.getElementById("hero-3d");
  const container = heroCanvas.parentElement;

  const renderer = new THREE.WebGLRenderer({ canvas: heroCanvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
  camera.position.set(0, 0, 6);
  scene.add(camera);

  const ambient = new THREE.AmbientLight(0xffffff, 0.8);
  scene.add(ambient);

  const keyLight = new THREE.DirectionalLight(0x87ffe5, 1.35);
  keyLight.position.set(4, 4, 6);
  scene.add(keyLight);

  const rimLight = new THREE.PointLight(0xffa362, 1.2, 20);
  rimLight.position.set(-4, -2, 3);
  scene.add(rimLight);

  const glassMaterial = new THREE.MeshPhysicalMaterial({
    color: 0x73ffe0,
    metalness: 0.1,
    roughness: 0.08,
    transmission: 0.85,
    thickness: 0.8,
    transparent: true,
    opacity: 0.9
  });

  const torus = new THREE.Mesh(new THREE.TorusKnotGeometry(1.1, 0.35, 220, 24), glassMaterial);
  scene.add(torus);

  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(2.1, 0.04, 16, 100),
    new THREE.MeshBasicMaterial({ color: 0xffa362, transparent: true, opacity: 0.58 })
  );
  ring.rotation.x = Math.PI / 3.5;
  scene.add(ring);

  const stars = new THREE.Group();
  const dotGeo = new THREE.SphereGeometry(0.055, 10, 10);
  const dotMat = new THREE.MeshStandardMaterial({ color: 0xd8fff4, emissive: 0x11463a, emissiveIntensity: 0.65 });
  for (let i = 0; i < 28; i++) {
    const dot = new THREE.Mesh(dotGeo, dotMat);
    const theta = Math.random() * Math.PI * 2;
    const rad = 1.9 + Math.random() * 1.2;
    dot.position.set(Math.cos(theta) * rad, (Math.random() - 0.5) * 2.5, Math.sin(theta) * rad);
    stars.add(dot);
  }
  scene.add(stars);

  const mouse = { x: 0, y: 0 };
  window.addEventListener("mousemove", (e) => {
    mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
    mouse.y = (e.clientY / window.innerHeight) * 2 - 1;
  });

  function onResize() {
    const rect = container.getBoundingClientRect();
    const width = Math.max(100, rect.width);
    const height = Math.max(200, rect.height);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    resizeBackground();
  }

  window.addEventListener("resize", onResize);
  onResize();

  function frame() {
    renderBackground();
    torus.rotation.x += 0.004;
    torus.rotation.y += 0.006;
    ring.rotation.z += 0.0042;
    stars.rotation.y += 0.0028;
    stars.rotation.x = mouse.y * 0.12;
    torus.position.x = mouse.x * 0.18;
    torus.position.y = -mouse.y * 0.15;
    renderer.render(scene, camera);
    requestAnimationFrame(frame);
  }
  frame();
}

setupThreeHero();

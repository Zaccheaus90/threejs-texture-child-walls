// JS: paste into the JS pane of CodePen (ensure Three.js and OrbitControls are added as external scripts)

// Inline SVG textures as strings
const svgTextures = {
  sun: `<?xml version="1.0" encoding="UTF-8"?>
  <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200' width='512' height='512'>
    <rect width='100%' height='100%' fill='#FFEE93'/>
    <circle cx='100' cy='80' r='45' fill='#FFD54A' stroke='#ffb300' stroke-width='6'/>
    <g stroke='#ffb300' stroke-width='6'>
      <line x1='100' y1='3' x2='100' y2='35'/>
      <line x1='100' y1='165' x2='100' y2='197'/>
      <line x1='3' y1='100' x2='35' y2='100'/>
      <line x1='165' y1='100' x2='197' y2='100'/>
      <line x1='30' y1='30' x2='55' y2='55'/>
      <line x1='145' y1='145' x2='170' y2='170'/>
      <line x1='145' y1='55' x2='170' y2='30'/>
      <line x1='30' y1='170' x2='55' y2='145'/>
    </g>
    <g>
      <ellipse cx='85' cy='70' rx='6' ry='6' fill='#fff' opacity='0.6'/>
      <ellipse cx='115' cy='70' rx='6' ry='6' fill='#fff' opacity='0.6'/>
      <path d='M85 95 Q100 110 115 95' fill='none' stroke='#6d4c41' stroke-width='4' stroke-linecap='round'/>
    </g>
  </svg>`,
  balloons: `<?xml version="1.0" encoding="UTF-8"?>
  <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200' width='512' height='512'>
    <rect width='100%' height='100%' fill='#e6f7ff' />
    <g>
      <ellipse cx='75' cy='90' rx='24' ry='35' fill='#FF6B6B' />
      <rect x='73' y='125' width='4' height='30' rx='2' fill='#6d4c41' transform='skewX(-10)' />
      <ellipse cx='125' cy='90' rx='24' ry='35' fill='#FFD166' />
      <rect x='123' y='125' width='4' height='30' rx='2' fill='#6d4c41' transform='skewX(10)' />
      <ellipse cx='100' cy='60' rx='20' ry='28' fill='#6BCB77' />
      <rect x='98' y='88' width='4' height='30' rx='2' fill='#6d4c41' />
    </g>
  </svg>`,
  star: `<?xml version="1.0" encoding="UTF-8"?>
  <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200' width='512' height='512'>
    <rect width='100%' height='100%' fill='#d7f3ff' />
    <polygon points='100,22 119,78 178,78 131,116 150,172 100,140 50,172 69,116 22,78 81,78' fill='#f4f142' stroke='#f3b61a' stroke-width='4' />
    <circle cx='140' cy='40' r='10' fill='#fff' opacity='0.6' />
  </svg>`,
  plane: `<?xml version="1.0" encoding="UTF-8"?>
  <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200' width='512' height='512'>
    <rect width='100%' height='100%' fill='#E3F9FF' />
    <g fill='#8AB4F8' stroke='#3B86FF' stroke-width='3'>
      <path d='M20 110 L80 90 L160 80 L130 100 L165 116 L125 120 L20 110 Z' />
      <path d='M80 90 L90 50 L110 60 L100 92 Z' fill='#fff' stroke='none' opacity='0.8' />
    </g>
    <circle cx='150' cy='40' r='16' fill='#FFD166' opacity='0.9' />
  </svg>`
};

// Helper: convert SVG string to data URL
function svgToDataURL(svg) {
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}

// Dynamically load Three.js and OrbitControls if needed, then init the scene.
function loadScript(url) {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = url;
    script.onload = () => resolve(url);
    script.onerror = () => reject(new Error(`Failed to load script: ${url}`));
    document.head.appendChild(script);
  });
}

function ensureThreeAndInit() {
  // Use stable CDN versions
  const threeUrl = 'https://cdn.jsdelivr.net/npm/three@0.152.0/build/three.min.js';
  const orbitUrl = 'https://cdn.jsdelivr.net/npm/three@0.152.0/examples/js/controls/OrbitControls.min.js';

  let load = Promise.resolve();
  if (typeof THREE === 'undefined') {
    load = loadScript(threeUrl).then(() => loadScript(orbitUrl));
  } else if (!THREE.OrbitControls) {
    load = loadScript(orbitUrl);
  }

  load.then(init).catch((err) => {
    console.error('Auto-load failed:', err);
    alert('Failed to load Three.js or OrbitControls. Add them as external scripts in CodePen settings or check network access.');
  });
}

// The original initialization logic is wrapped inside init so it runs after libraries are available
function init() {
  const container = document.getElementById('container');
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, window.innerWidth / (window.innerHeight * 0.85), 0.1, 100);
  camera.position.set(0, 1.2, 3);
  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight * 0.85);
  renderer.setPixelRatio(window.devicePixelRatio);
  container.appendChild(renderer.domElement);

  // Lighting
  const ambient = new THREE.AmbientLight(0xffffff, 0.6);
  scene.add(ambient);
  const directional = new THREE.DirectionalLight(0xffffff, 0.8);
  directional.position.set(5, 10, 7.5);
  scene.add(directional);

  // Controls
  const controls = new THREE.OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.12;
  controls.enablePan = false;

  // Load textures
  const loader = new THREE.TextureLoader();
  const textures = [
    loader.load(svgToDataURL(svgTextures.sun)),
    loader.load(svgToDataURL(svgTextures.balloons)),
    loader.load(svgToDataURL(svgTextures.star)),
    loader.load(svgToDataURL(svgTextures.plane)),
  ];

  // Materials for cube faces (4 textured + 2 color)
  const boxMaterials = [];
  for (let i = 0; i < 6; i++) {
    if (i < 4) {
      textures[i].wrapS = THREE.RepeatWrapping;
      textures[i].wrapT = THREE.RepeatWrapping;
      textures[i].repeat.set(1, 1);
      boxMaterials.push(new THREE.MeshStandardMaterial({ map: textures[i] }));
    } else {
      boxMaterials.push(new THREE.MeshStandardMaterial({ color: 0xFFEFD5 }));
    }
  }

  const boxGeometry = new THREE.BoxGeometry(1.6, 1.6, 1.6);
  const cube = new THREE.Mesh(boxGeometry, boxMaterials);
  scene.add(cube);

  // Ground for perception
  const planeGeometry = new THREE.PlaneGeometry(10, 10);
  const planeMaterial = new THREE.MeshStandardMaterial({ color: 0xffffff, side: THREE.DoubleSide });
  const ground = new THREE.Mesh(planeGeometry, planeMaterial);
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -1.1;
  scene.add(ground);

  // Auto rotation and controls logic
  let autoRotate = true;
  let rotationSpeed = 0.02; // positive -> clockwise from above
  const toggleBtn = document.getElementById('toggleRotation');

  toggleBtn.addEventListener('click', () => {
    autoRotate = !autoRotate;
    toggleBtn.textContent = autoRotate ? 'Pause Rotation' : 'Resume Rotation';
  });

  // Keyboard interactions
  window.addEventListener('keydown', (e) => {
    switch (e.key) {
      case 'ArrowLeft':
        cube.rotation.y += 0.2;
        autoRotate = false;
        toggleBtn.textContent = 'Resume Rotation';
        break;
      case 'ArrowRight':
        cube.rotation.y -= 0.2;
        autoRotate = false;
        toggleBtn.textContent = 'Resume Rotation';
        break;
      case 'ArrowUp':
        cube.rotation.x -= 0.2;
        break;
      case 'ArrowDown':
        cube.rotation.x += 0.2;
        break;
      case ' ': // space toggles auto rotate
        autoRotate = !autoRotate;
        toggleBtn.textContent = autoRotate ? 'Pause Rotation' : 'Resume Rotation';
        break;
    }
  });

  // Click logic (short click toggles rotation)
  renderer.domElement.addEventListener('pointerdown', (ev) => {
    if (ev.isPrimary && ev.detail === 1) {
      autoRotate = !autoRotate;
      toggleBtn.textContent = autoRotate ? 'Pause Rotation' : 'Resume Rotation';
    }
  });

  function animate() {
    requestAnimationFrame(animate);

    if (autoRotate) {
      cube.rotation.y -= rotationSpeed; // clockwise visual effect
    }

    controls.update();
    renderer.render(scene, camera);
  }

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / (window.innerHeight * 0.85);
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight * 0.85);
  });

  animate();
}

// Start: ensure Three & OrbitControls are present, otherwise load them then init
ensureThreeAndInit();

// main.js
// Three.js scene: Rotating cube with 4 child-friendly textures
// Controls: Auto rotate (clockwise) + OrbitControls for mouse + Keyboard (arrow keys)

const container = document.getElementById('container');

// Scene setup
const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(45, window.innerWidth / (window.innerHeight * 0.85), 0.1, 100);
camera.position.set(0, 1.2, 3);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight * 0.85);
renderer.setPixelRatio(window.devicePixelRatio);
container.appendChild(renderer.domElement);

// Lighting
const ambient = new THREE.AmbientLight(0xffffff, 0.6); // soft ambient light
scene.add(ambient);
const directional = new THREE.DirectionalLight(0xffffff, 0.8);
directional.position.set(5, 10, 7.5);
scene.add(directional);

// Controls for mouse interaction
const controls = new THREE.OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.12;
controls.enablePan = false;

// Load textures (SVG/PNG) - these files are stored in textures/ folder
const loader = new THREE.TextureLoader();

const textures = [
  loader.load('textures/sun.svg'),
  loader.load('textures/balloons.svg'),
  loader.load('textures/star.svg'),
  loader.load('textures/plane.svg'),
];

// Create materials array for box geometry. We'll use the four textures on faces 0..3
const boxMaterials = [];
for (let i = 0; i < 6; i++) {
  let material;
  if (i < 4) {
    // Keep textures visible without repeating
    textures[i].wrapS = THREE.RepeatWrapping;
    textures[i].wrapT = THREE.RepeatWrapping;
    textures[i].repeat.set(1, 1);
    material = new THREE.MeshStandardMaterial({ map: textures[i] });
  } else {
    // For remaining faces, use plain color to keep the cube simple
    material = new THREE.MeshStandardMaterial({ color: 0xFFEFD5 });
  }
  boxMaterials.push(material);
}

const boxGeometry = new THREE.BoxGeometry(1.6, 1.6, 1.6);
const cube = new THREE.Mesh(boxGeometry, boxMaterials);
scene.add(cube);

// Ground plane (subtle) to help perception of rotation
const planeGeometry = new THREE.PlaneGeometry(10, 10);
const planeMaterial = new THREE.MeshStandardMaterial({ color: 0xffffff, side: THREE.DoubleSide });
const ground = new THREE.Mesh(planeGeometry, planeMaterial);
ground.rotation.x = -Math.PI / 2;
ground.position.y = -1.1;
scene.add(ground);

// Auto-rotation configuration
let autoRotate = true;
let rotationSpeed = 0.02; // radians per frame; positive value will rotate in -Y direction for clockwise effect from above viewpoint

// Button toggle to pause/resume auto-rotation
const toggleBtn = document.getElementById('toggleRotation');
toggleBtn.addEventListener('click', () => {
  autoRotate = !autoRotate;
  toggleBtn.textContent = autoRotate ? 'Pause Rotation' : 'Resume Rotation';
});

// Keyboard controls: Arrow keys for rotating manually and pausing auto rotation
window.addEventListener('keydown', (e) => {
  switch (e.key) {
    case 'ArrowLeft':
      // rotate left (counter-clockwise)
      cube.rotation.y += 0.2;
      autoRotate = false; // manual input pauses auto rotate
      toggleBtn.textContent = 'Resume Rotation';
      break;
    case 'ArrowRight':
      // rotate right (clockwise)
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

// Clicking on the cube toggles auto-rotation as well
renderer.domElement.addEventListener('pointerdown', (ev) => {
  // Do not interfere with dragging
  if (ev.isPrimary && ev.detail === 1) {
    // short click toggles
    // We detect clicks and not drags: a quick click toggles auto rotation
    // We'll keep this simple; dragging is handled by OrbitControls
    autoRotate = !autoRotate;
    toggleBtn.textContent = autoRotate ? 'Pause Rotation' : 'Resume Rotation';
  }
});

// Ensure this rotates clockwise as viewed from above the cube (negative Y-axis rotation)
function animate() {
  requestAnimationFrame(animate);

  if (autoRotate) {
    cube.rotation.y -= rotationSpeed; // clockwise effect
  }

  controls.update();
  renderer.render(scene, camera);
}

function onWindowResize() {
  camera.aspect = window.innerWidth / (window.innerHeight * 0.85);
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight * 0.85);
}
window.addEventListener('resize', onWindowResize, false);

animate();
// End of main.js

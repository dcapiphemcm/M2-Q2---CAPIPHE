// SCENE
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x202020);

const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
camera.position.set(13, 10, 13);
camera.lookAt(0, 0, 0);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
document.body.appendChild(renderer.domElement);

// RESIZE
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// LIGHT
const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
scene.add(ambientLight);

const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
directionalLight.position.set(5, 10, 7);
directionalLight.castShadow = true;
scene.add(directionalLight);

const pointLight = new THREE.PointLight(0xffaa33, 1, 50);
pointLight.position.set(-5, 5, -5);
scene.add(pointLight);

// TEXTURES
const textureLoader = new THREE.TextureLoader();
const metalTex = textureLoader.load("https://raw.githubusercontent.com/pizza3/asset/master/63689814-gray-scratched-metal-surface-abstract-background-and-texture-for-design.jpg");
const woodTex = textureLoader.load("https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/textures/floors/FloorsCheckerboard_S_Diffuse.jpg");
const floorTex = textureLoader.load("https://raw.githubusercontent.com/mrdoob/three.js/refs/heads/dev/examples/textures/planets/moon_1024.jpg");

// FLOOR
const floorMat = new THREE.MeshStandardMaterial({ map: floorTex });
const floor = new THREE.Mesh(new THREE.PlaneGeometry(20, 20), floorMat);
floor.rotation.x = -Math.PI / 2;
floor.receiveShadow = true;
scene.add(floor);

// WALLSS
const wallMat = new THREE.MeshStandardMaterial({ map: woodTex });
const backWall = new THREE.Mesh(new THREE.PlaneGeometry(20, 10), wallMat);
backWall.position.z = -10;
backWall.position.y = 5;
scene.add(backWall);

const sideWall = new THREE.Mesh(new THREE.PlaneGeometry(20, 10), wallMat);
sideWall.position.x = -10;
sideWall.position.y = 5;
sideWall.rotation.y = Math.PI / 2;
scene.add(sideWall);

// CAR GROUP
const car = new THREE.Group();
scene.add(car);

// CAR BODY
const carMat = new THREE.MeshStandardMaterial({ map: metalTex, color: 0xA9A9A9 });
const carBody = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1, 1.5), carMat);
carBody.position.y = 0.75;
carBody.castShadow = true;
car.add(carBody);

// CAR ROOF
const carRoof = new THREE.Mesh(new THREE.BoxGeometry(2, 0.7, 1.4), carMat);
carRoof.position.set(0.3, 1.3, 0);
carRoof.castShadow = true;
car.add(carRoof);

car.scale.set(3, 3, 3);

// WHEELS
const wheelGeo = new THREE.CylinderGeometry(0.4, 0.4, 0.3, 32);
const wheelMat = new THREE.MeshStandardMaterial({ color: 0x3b3b3b });
const wheelPositions = [
  [-1, 0.4, 0.7],
  [1, 0.4, 0.7],
  [-1, 0.4, -0.7],
  [1, 0.4, -0.7],
];
const wheels = [];

wheelPositions.forEach((pos) => {
  const wheel = new THREE.Mesh(wheelGeo, wheelMat);

  wheel.rotation.z = Math.PI / 2;

  wheel.rotation.y = Math.PI / 2; 

  wheel.position.set(...pos);
  wheel.castShadow = true;
  car.add(wheel);
  wheels.push(wheel);
});

let manualRotationSpeed = 0;

window.addEventListener("keydown", (e) => {
  if (e.code === "ArrowUp") manualRotationSpeed = 0.1; 
  if (e.code === "ArrowDown") manualRotationSpeed = -0.1; 
});

window.addEventListener("keyup", (e) => {
  if (e.code === "ArrowUp" || e.code === "ArrowDown") manualRotationSpeed = 0;
});

// ANIMATION
function animate() {
  requestAnimationFrame(animate);

  car.rotation.y += 0.005;

  wheels.forEach((wheel) => {
    wheel.rotation.x += manualRotationSpeed;
  });

  renderer.render(scene, camera);
}
animate();

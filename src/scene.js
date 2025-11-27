import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

export function initScene(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.autoClear = false;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x000000);

  // perspective camera
  const cameraMain = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 500);
  cameraMain.position.set(5, 5, 7);

  // orthographic camera
  const aspect = window.innerWidth / window.innerHeight;
  const cameraOrtho = new THREE.OrthographicCamera(-5 * aspect, 5 * aspect, 5, -5, 0.1, 100);
  cameraOrtho.position.set(10, 10, 10);
  cameraOrtho.lookAt(0, 0, 0);

  // lights
  const dirLight = new THREE.DirectionalLight(0x00ffff, 1.2);
  dirLight.position.set(5, 10, 5);
  scene.add(dirLight);

  const amb = new THREE.AmbientLight(0x202028, 0.8);
  scene.add(amb);

  const point = new THREE.PointLight(0x66ffff, 0.6, 30);
  point.position.set(0, 5, 0);
  scene.add(point);

  const controls = new OrbitControls(cameraMain, renderer.domElement);
  controls.enableDamping = true;

  // state defaults
  return {
    renderer,
    scene,
    cameraMain,
    cameraOrtho,
    controls,
    objects: {},
    surfaces: {},
    currentSurface: "torus",
    textureEnabled: false,
    shading: "phong",
    wireframe: false,
    cullingEnabled: true,
    frustumCullingEnabled: false,
    lastTime: performance.now(),
    delta: 0
  };
}

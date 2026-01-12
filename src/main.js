import './style.css'
import * as THREE from 'three';
import vertexShader from './vertex.glsl?raw';
import fragmentShader from './fragment.glsl?raw';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { injectSpeedInsights } from '@vercel/speed-insights';

// register the plugin
gsap.registerPlugin(ScrollTrigger);

// Initialize Vercel Speed Insights
injectSpeedInsights();


// 1. CREATE THE SCENE (The World)
const scene = new THREE.Scene();

// 2. CREATE THE CAMERA (The Eyes)
const camera = new THREE.PerspectiveCamera(
  20,                                     // Field of View (FOV)
  window.innerWidth / window.innerHeight, // Aspect Ratio
  0.1,                                    // Near Clipping Plane
  100                                   // Far Clipping Plane
);
camera.position.z = 8; // Move camera back so we can see the center

// 3. CREATE THE RENDERER (The Painter)
const canvas = document.querySelector("#canvas");
const renderer = new THREE.WebGLRenderer({ antialias: true, canvas, alpha: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

// 4. ADD AN OBJECT
const geometry = new THREE.IcosahedronGeometry(2, 50);
const material = new THREE.ShaderMaterial({
  vertexShader,
  fragmentShader,
  uniforms: {
    uTime: { value: 0.0 },
    uColorChange: { value: 0.0 }
  },
  // wireframe: true
});
const cube = new THREE.Mesh(geometry, material);
cube.position.y = -2.5;
scene.add(cube);

const clock = new THREE.Clock();

// 5. ANIMATION LOOP
function animate() {
  requestAnimationFrame(animate);
  material.uniforms.uTime.value = clock.getElapsedTime();
  // Draw the scene
  renderer.render(scene, camera);
}

var tl = gsap.timeline({
  scrollTrigger: {
    trigger: "#landing",
    start: "top top",
    end: "80% 30%",
    scrub: 1,
    // markers: true
  }
});
tl.to(cube.position,
  {
    y: 0,
    z: -2,
    ease: "power2.out"
  },
  "main-blob"
)
  .to(material.uniforms.uColorChange,
    {
      value: 1, ease: "power2.out"
    },
    "main-blob"
  )
  .to("#landing-text",{
    opacity: 0,
    ease: "power2.out"
  }, "main-blob")


// 6. HANDLE WINDOW RESIZE (Keep things sharp)
window.addEventListener('resize', () => {
  // Update camera info
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();

  // Update renderer size
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// Start the loop
animate();
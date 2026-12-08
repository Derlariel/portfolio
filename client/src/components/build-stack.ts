import {
  ACESFilmicToneMapping, AmbientLight, BoxGeometry, CanvasTexture, Color, CylinderGeometry,
  DirectionalLight, Group, HemisphereLight, Mesh, MeshStandardMaterial, PerspectiveCamera,
  Scene, SRGBColorSpace, WebGLRenderer,
} from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

type Rotation = { yaw: number; pitch: number };

export function createStack(host: HTMLElement) {
  const renderer = new WebGLRenderer({ alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.65));
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.3;
  renderer.domElement.setAttribute("aria-hidden", "true");

  const scene = new Scene();
  const camera = new PerspectiveCamera(30, 1, 0.1, 40);
  camera.position.set(6.15, 5.1, 7.9);
  camera.lookAt(0, 0.12, 0);
  scene.add(new AmbientLight(0xc7d8e5, 0.7), new HemisphereLight(0xe5f0e6, 0x354134, 1.2));

  const key = new DirectionalLight(0xf2ffe7, 3.5);
  key.position.set(-3, 6, 3);
  const rim = new DirectionalLight(0xd7ff65, 2.6);
  rim.position.set(-3, 1, -4);
  const fill = new DirectionalLight(0xc0cddd, 1.1);
  fill.position.set(4, 0, 5);
  scene.add(key, rim, fill);

  const stack = new Group();
  scene.add(stack);

  const metal = new MeshStandardMaterial({ color: 0xa6aea8, metalness: 0.63, roughness: 0.26 });
  const graphite = new MeshStandardMaterial({ color: 0x282f2a, metalness: 0.36, roughness: 0.34 });
  const dark = new MeshStandardMaterial({ color: 0x141a15, metalness: 0.26, roughness: 0.49 });
  const board = new MeshStandardMaterial({ color: 0x354b2c, metalness: 0.44, roughness: 0.35 });
  const gold = new MeshStandardMaterial({ color: 0xa6b77d, metalness: 0.67, roughness: 0.32 });
  const glow = new MeshStandardMaterial({
    color: 0xd8ff5e, emissive: new Color(0xb5f737), emissiveIntensity: 0.95,
    metalness: 0.18, roughness: 0.32,
  });

  function block(
    parent: Group, width: number, height: number, depth: number,
    x: number, y: number, z: number, material: MeshStandardMaterial, radius = 0,
  ) {
    const shape = radius
      ? new RoundedBoxGeometry(width, height, depth, 2, radius)
      : new BoxGeometry(width, height, depth);
    const mesh = new Mesh(shape, material);
    mesh.position.set(x, y, z);
    parent.add(mesh);
    return mesh;
  }

  function screw(parent: Group, x: number, y: number, z: number) {
    const mesh = new Mesh(new CylinderGeometry(0.075, 0.075, 0.045, 12), metal);
    mesh.position.set(x, y, z);
    parent.add(mesh);
    block(parent, 0.079, 0.006, 0.014, x, y + 0.024, z, dark);
  }

  const enclosure = new Group();
  enclosure.position.y = -0.98;
  stack.add(enclosure);
  block(enclosure, 3.68, 0.31, 3.48, 0, 0, 0, metal, 0.1);
  block(enclosure, 3.60, 0.18, 3.4, 0, 0.16, 0, graphite, 0.085);
  block(enclosure, 3.32, 0.065, 3.13, 0, 0.27, 0, dark, 0.028);
  block(enclosure, 1.59, 0.05, 0.025, -0.38, 0.02, 1.743, dark);
  block(enclosure, 0.33, 0.024, 0.032, -0.99, 0.02, 1.747, glow);
  block(enclosure, 0.33, 0.024, 0.032, 0.17, 0.02, 1.747, graphite);
  for (const x of [-1.49, 1.49]) {
    for (const z of [-1.39, 1.39]) screw(enclosure, x, 0.31, z);
  }
  for (let slot = 0; slot < 10; slot++) {
    block(enclosure, 0.028, 0.095, 0.041, 0.78 + slot * 0.069, 0.006, 1.739, graphite);
    block(enclosure, 0.042, 0.082, 0.031, 1.837, 0.006, -1.15 + slot * 0.135, graphite);
  }

  const circuit = new Group();
  circuit.position.y = -0.17;
  stack.add(circuit);
  block(circuit, 3.28, 0.13, 3.10, 0, 0, 0, board, 0.047);
  block(circuit, 3.25, 0.025, 3.06, 0, -0.068, 0, gold, 0.01);

  for (let index = 0; index < 16; index++) {
    const offset = -1.31 + index * 0.172;
    block(circuit, 0.065, 0.012, 0.145, offset, 0.07, 1.458, gold);
    block(circuit, 0.145, 0.012, 0.065, 1.546, 0.07, offset * 0.9, gold);
  }

  for (const direction of [-1, 1]) {
    for (let index = 0; index < 5; index++) {
      const z = direction * (0.44 + index * 0.17);
      const x = direction * (0.97 + index * 0.09);
      block(circuit, Math.abs(x) - 0.32, 0.009, 0.023, (x + direction * 0.32) / 2, 0.073, z, gold);
      block(circuit, 0.022, 0.009, 0.28, x, 0.073, z + direction * 0.14, gold);
      block(circuit, 0.055, 0.013, 0.055, x, 0.075, z + direction * 0.28, index === 2 ? glow : gold);
    }
  }

  for (let index = 0; index < 4; index++) {
    const z = -1.03 + index * 0.13;
    block(circuit, 0.40, 0.09, 0.11, 1.12, 0.10, z, dark, 0.022);
    block(circuit, 0.21, 0.09, 0.11, -1.23, 0.10, -z, metal, 0.022);
    block(circuit, 0.098, 0.055, 0.075, -1.08 + index * 0.23, 0.095, -1.22, gold);
  }

  const chip = new Group();
  chip.position.y = 0.67;
  stack.add(chip);
  block(chip, 2.14, 0.28, 2.12, 0, 0, 0, graphite, 0.106);
  block(chip, 2.01, 0.05, 1.99, 0, 0.137, 0, glow, 0.023);
  block(chip, 1.93, 0.12, 1.91, 0, 0.207, 0, dark, 0.055);

  for (let pad = 0; pad < 9; pad++) {
    const offset = -0.77 + pad * 0.1925;
    for (const side of [-1, 1]) {
      block(chip, 0.083, 0.052, 0.17, offset, -0.11, side * 1.099, metal, 0.02);
      block(chip, 0.17, 0.052, 0.083, side * 1.107, -0.11, offset, metal, 0.02);
    }
  }

  const label = document.createElement("canvas");
  label.width = 512;
  label.height = 512;
  const context = label.getContext("2d");
  if (context) {
    context.fillStyle = "#151b15";
    context.fillRect(0, 0, 512, 512);
    context.strokeStyle = "#414e36";
    context.lineWidth = 2;
    context.strokeRect(22, 22, 468, 468);
    context.fillStyle = "#a7ba8d";
    context.font = "22px monospace";
    context.fillText("KONGPHOB  /  WEB", 48, 69);
    context.fillText("APPLICATION STACK", 48, 458);
    context.strokeStyle = "#c9ff55";
    context.lineWidth = 17;
    context.lineJoin = "bevel";
    context.beginPath();
    context.moveTo(181, 198);
    context.lineTo(111, 256);
    context.lineTo(181, 314);
    context.moveTo(241, 326);
    context.lineTo(274, 185);
    context.moveTo(333, 198);
    context.lineTo(403, 256);
    context.lineTo(333, 314);
    context.stroke();

    const texture = new CanvasTexture(label);
    texture.colorSpace = SRGBColorSpace;
    texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
    const labelMaterial = new MeshStandardMaterial({ map: texture, roughness: 0.85 });
    block(chip, 1.82, 0.002, 1.81, 0, 0.269, 0, labelMaterial);
  }

  host.append(renderer.domElement);

  function draw({ yaw, pitch }: Rotation) {
    stack.rotation.set(pitch, yaw, 0, "YXZ");
    renderer.render(scene, camera);
  }

  return {
    draw,
    resize() {
      const { clientWidth, clientHeight } = host;
      if (!clientWidth || !clientHeight) return;
      camera.aspect = clientWidth / clientHeight;
      camera.fov = camera.aspect < 1 ? 30 / camera.aspect : 30;
      camera.updateProjectionMatrix();
      renderer.setSize(clientWidth, clientHeight, false);
    },
    dispose() {
      const materials = new Set<MeshStandardMaterial>();
      stack.traverse((object) => {
        if (object instanceof Mesh) {
          object.geometry.dispose();
          materials.add(object.material);
        }
      });
      for (const material of materials) {
        material.map?.dispose();
        material.dispose();
      }
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}

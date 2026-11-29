import {
  BufferAttribute,
  BufferGeometry,
  Group,
  IcosahedronGeometry,
  Line,
  LineBasicMaterial,
  LineSegments,
  Mesh,
  MeshBasicMaterial,
  PerspectiveCamera,
  Points,
  PointsMaterial,
  QuadraticBezierCurve3,
  Scene,
  TorusGeometry,
  Vector3,
  WebGLRenderer,
  WireframeGeometry,
} from "three";

function createSpherePoints(count, radius) {
  const positions = new Float32Array(count * 3);
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));

  for (let index = 0; index < count; index += 1) {
    const y = 1 - (index / (count - 1)) * 2;
    const ringRadius = Math.sqrt(1 - y * y);
    const angle = goldenAngle * index;
    positions[index * 3] = Math.cos(angle) * ringRadius * radius;
    positions[index * 3 + 1] = y * radius;
    positions[index * 3 + 2] = Math.sin(angle) * ringRadius * radius;
  }

  return positions;
}

function disposeScene(scene) {
  scene.traverse((object) => {
    object.geometry?.dispose();
    if (Array.isArray(object.material)) {
      object.material.forEach((material) => material.dispose());
    } else {
      object.material?.dispose();
    }
  });
}

export function createNeuralScene(canvas) {
  const scene = new Scene();
  const camera = new PerspectiveCamera(36, 1, 0.1, 40);
  camera.position.z = 5.2;
  const globe = new Group();
  scene.add(globe);

  const renderer = new WebGLRenderer({
    alpha: true,
    antialias: true,
    canvas,
    powerPreference: "low-power",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.setClearColor(0x000000, 0);

  const shellGeometry = new IcosahedronGeometry(1.34, 3);
  globe.add(
    new LineSegments(
      new WireframeGeometry(shellGeometry),
      new LineBasicMaterial({
        color: 0x9b91ff,
        opacity: 0.23,
        transparent: true,
      }),
    ),
  );
  shellGeometry.dispose();

  const pointGeometry = new BufferGeometry();
  pointGeometry.setAttribute("position", new BufferAttribute(createSpherePoints(420, 1.36), 3));
  globe.add(
    new Points(
      pointGeometry,
      new PointsMaterial({
        color: 0xd4d0ff,
        size: 0.018,
        transparent: true,
        opacity: 0.82,
        sizeAttenuation: true,
      }),
    ),
  );

  globe.add(
    new Mesh(
      new IcosahedronGeometry(0.35, 2),
      new MeshBasicMaterial({
        color: 0xc6f278,
        opacity: 0.6,
        transparent: true,
        wireframe: true,
      }),
    ),
  );

  const orbitA = new Mesh(
    new TorusGeometry(1.67, 0.006, 6, 180),
    new MeshBasicMaterial({
      color: 0xd0ee85,
      opacity: 0.5,
      transparent: true,
    }),
  );
  orbitA.rotation.set(0.8, 0.1, 0.25);
  globe.add(orbitA);

  const orbitB = new Mesh(
    new TorusGeometry(1.57, 0.004, 6, 180),
    new MeshBasicMaterial({
      color: 0x8e83ff,
      opacity: 0.36,
      transparent: true,
    }),
  );
  orbitB.rotation.set(1.05, 0.72, -0.55);
  globe.add(orbitB);

  const positions = pointGeometry.getAttribute("position");
  for (let index = 0; index < 14; index += 1) {
    const from = index * 29;
    const to = (index * 29 + 113) % positions.count;
    const start = new Vector3().fromBufferAttribute(positions, from);
    const end = new Vector3().fromBufferAttribute(positions, to);
    const control = start.clone().add(end).multiplyScalar(0.5).normalize().multiplyScalar(1.72);
    const curve = new QuadraticBezierCurve3(start, control, end);
    globe.add(
      new Line(
        new BufferGeometry().setFromPoints(curve.getPoints(24)),
        new LineBasicMaterial({
          color: index % 3 === 0 ? 0xc6f278 : 0xaaa1ff,
          opacity: 0.42,
          transparent: true,
        }),
      ),
    );
  }

  return {
    resize(width, height) {
      const safeWidth = Math.max(1, width);
      const safeHeight = Math.max(1, height);
      renderer.setSize(safeWidth, safeHeight, false);
      camera.aspect = safeWidth / safeHeight;
      camera.updateProjectionMatrix();
    },
    render(elapsed) {
      globe.rotation.y = elapsed * 0.1;
      globe.rotation.x = Math.sin(elapsed * 0.16) * 0.07;
      orbitA.rotation.z = 0.25 + elapsed * 0.04;
      renderer.render(scene, camera);
    },
    dispose() {
      disposeScene(scene);
      renderer.dispose();
    },
  };
}

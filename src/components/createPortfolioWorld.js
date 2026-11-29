import {
  AmbientLight,
  BoxGeometry,
  BufferAttribute,
  BufferGeometry,
  CapsuleGeometry,
  Color,
  CylinderGeometry,
  Fog,
  Group,
  IcosahedronGeometry,
  Line,
  LineBasicMaterial,
  Mesh,
  MeshBasicMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  Points,
  PointsMaterial,
  Raycaster,
  Scene,
  SphereGeometry,
  TorusGeometry,
  Vector2,
  Vector3,
  WebGLRenderer,
} from "three";

const ZONE_SPACING = 18;
const ZONE_COUNT = 5;
const LIME = 0xd3ef79;
const VIOLET = 0x9c92ff;
const CYAN = 0x64e7e8;
const DARK = 0x10121a;

function box(width, height, depth, color, opacity = 1) {
  return new Mesh(
    new BoxGeometry(width, height, depth),
    new MeshBasicMaterial({ color, transparent: opacity < 1, opacity }),
  );
}

function addPortal(scene, zoneIndex) {
  const color = [LIME, VIOLET, CYAN, LIME, VIOLET][zoneIndex];
  const portal = new Group();
  portal.position.set(zoneIndex * ZONE_SPACING, 2.45, -4.1);
  scene.add(portal);

  const ring = new Mesh(
    new TorusGeometry(2.12, 0.075, 10, 88),
    new MeshBasicMaterial({ color, transparent: true, opacity: 0.9 }),
  );
  ring.userData.zoneIndex = zoneIndex;
  portal.add(ring);

  const innerRing = new Mesh(
    new TorusGeometry(1.86, 0.018, 6, 88),
    new MeshBasicMaterial({ color: VIOLET, transparent: true, opacity: 0.62 }),
  );
  innerRing.rotation.z = Math.PI / 2.7;
  portal.add(innerRing);

  const anchor = new Mesh(
    new IcosahedronGeometry(0.37, 1),
    new MeshBasicMaterial({ color, wireframe: true }),
  );
  portal.add(anchor);

  return { portal, ring };
}

function addPlatform(scene, zoneIndex) {
  const x = zoneIndex * ZONE_SPACING;
  const platform = box(12, 0.48, 14, DARK);
  platform.position.set(x, -0.3, -0.1);
  scene.add(platform);

  const top = box(11.9, 0.035, 13.9, zoneIndex % 2 ? VIOLET : LIME, 0.55);
  top.position.set(x, -0.045, -0.1);
  scene.add(top);

  for (const side of [-1, 1]) {
    const rail = box(0.045, 0.035, 11.6, CYAN, 0.72);
    rail.position.set(x + side * 5.85, 0, -0.1);
    scene.add(rail);
  }
}

function addExperienceLandmark(scene, x) {
  const bars = [1.4, 2.2, 1.8, 3.2, 2.65];
  bars.forEach((height, index) => {
    const bar = box(0.52, height, 0.52, index === bars.length - 1 ? LIME : VIOLET, 0.8);
    bar.position.set(x - 2.5 + index * 1.25, height / 2, -1.5);
    scene.add(bar);
  });
}

function addProjectLandmark(scene, x) {
  [-2.4, 0, 2.4].forEach((offset, index) => {
    const block = new Mesh(
      new IcosahedronGeometry(index === 1 ? 1.05 : 0.78, index === 1 ? 1 : 0),
      new MeshBasicMaterial({
        color: [VIOLET, LIME, CYAN][index],
        wireframe: true,
        transparent: true,
        opacity: 0.82,
      }),
    );
    block.position.set(x + offset, 1.8 + (index === 1 ? 0.7 : 0), -1.35);
    scene.add(block);
  });
}

function addToolkitLandmark(scene, x) {
  const points = [
    new Vector3(x - 2.5, 1.2, -1.2),
    new Vector3(x, 3.1, -1.2),
    new Vector3(x + 2.5, 1.2, -1.2),
    new Vector3(x, 0.9, -3.1),
  ];

  points.forEach((point, index) => {
    const node = new Mesh(
      new SphereGeometry(index === 1 ? 0.48 : 0.3, 16, 12),
      new MeshBasicMaterial({
        color: [VIOLET, LIME, CYAN, VIOLET][index],
        wireframe: true,
      }),
    );
    node.position.copy(point);
    scene.add(node);
  });

  [
    [0, 1],
    [1, 2],
    [0, 3],
    [1, 3],
    [2, 3],
  ].forEach(([from, to]) => {
    scene.add(
      new Line(
        new BufferGeometry().setFromPoints([points[from], points[to]]),
        new LineBasicMaterial({ color: VIOLET, transparent: true, opacity: 0.64 }),
      ),
    );
  });
}

function addImpactLandmark(scene, x) {
  const pedestal = new Mesh(
    new CylinderGeometry(0.55, 0.82, 1.15, 6, 1, true),
    new MeshBasicMaterial({ color: VIOLET, wireframe: true }),
  );
  pedestal.position.set(x, 0.6, -1.4);
  scene.add(pedestal);

  const star = new Mesh(
    new IcosahedronGeometry(1.05, 0),
    new MeshBasicMaterial({ color: LIME, wireframe: true }),
  );
  star.position.set(x, 2.45, -1.4);
  scene.add(star);
}

function addAvatar(scene) {
  const avatar = new Group();
  scene.add(avatar);

  const body = new Mesh(
    new CapsuleGeometry(0.36, 0.64, 5, 8),
    new MeshBasicMaterial({ color: LIME }),
  );
  body.position.y = 0.94;
  avatar.add(body);

  [-1, 1].forEach((side) => {
    const arm = new Mesh(
      new CapsuleGeometry(0.11, 0.42, 3, 7),
      new MeshBasicMaterial({ color: LIME }),
    );
    arm.position.set(side * 0.43, 1.05, 0);
    arm.rotation.z = side * -0.22;
    avatar.add(arm);

    const hand = new Mesh(
      new SphereGeometry(0.13, 10, 8),
      new MeshBasicMaterial({ color: 0xf3f1eb }),
    );
    hand.position.set(side * 0.52, 0.72, 0.02);
    avatar.add(hand);
  });

  const head = new Mesh(
    new SphereGeometry(0.34, 16, 12),
    new MeshBasicMaterial({ color: 0xf3f1eb }),
  );
  head.position.set(0, 1.82, 0);
  avatar.add(head);

  const capBrim = new Mesh(
    new CylinderGeometry(0.43, 0.43, 0.065, 12),
    new MeshBasicMaterial({ color: VIOLET }),
  );
  capBrim.position.set(0, 2.13, 0);
  avatar.add(capBrim);

  const cap = new Mesh(
    new CylinderGeometry(0.3, 0.38, 0.2, 10),
    new MeshBasicMaterial({ color: VIOLET }),
  );
  cap.position.set(0, 2.23, -0.025);
  avatar.add(cap);

  const eyeMaterial = new MeshBasicMaterial({ color: 0x171820 });
  [-0.12, 0.12].forEach((offset) => {
    const eye = new Mesh(new SphereGeometry(0.035, 8, 6), eyeMaterial);
    eye.position.set(offset, 1.86, 0.31);
    avatar.add(eye);
  });

  const pack = box(0.48, 0.58, 0.24, VIOLET);
  pack.position.set(0, 0.99, -0.36);
  avatar.add(pack);

  [-0.22, 0.22].forEach((offset) => {
    const foot = box(0.22, 0.35, 0.48, 0xf3f1eb);
    foot.position.set(offset, 0.22, 0.08);
    avatar.add(foot);
  });

  avatar.position.set(0, 0, 4.1);
  return avatar;
}

function addStars(scene) {
  const count = 380;
  const positions = new Float32Array(count * 3);
  let seed = 217;
  const random = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let index = 0; index < count; index += 1) {
    positions[index * 3] = random() * (ZONE_SPACING * ZONE_COUNT + 30) - 13;
    positions[index * 3 + 1] = random() * 15 + 1;
    positions[index * 3 + 2] = random() * -30 - 6;
  }

  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new BufferAttribute(positions, 3));
  scene.add(
    new Points(
      geometry,
      new PointsMaterial({ color: 0xcac6ff, size: 0.045, transparent: true, opacity: 0.7 }),
    ),
  );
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

export function createPortfolioWorld(canvas, onZoneSelect, reducedMotion = false) {
  const scene = new Scene();
  scene.background = new Color(0x0b0c11);
  scene.fog = new Fog(0x0b0c11, 24, 82);

  const camera = new PerspectiveCamera(43, 1, 0.1, 120);
  camera.position.set(0, 7.1, 17);
  const renderer = new WebGLRenderer({
    alpha: true,
    antialias: true,
    canvas,
    powerPreference: "low-power",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.setClearColor(0x0b0c11, 1);
  scene.add(new AmbientLight(0xffffff, 1));

  const ground = new Mesh(new PlaneGeometry(118, 38), new MeshBasicMaterial({ color: 0x10121a }));
  ground.rotation.x = -Math.PI / 2;
  ground.position.set(36, -0.57, -1);
  scene.add(ground);

  const grid = new Group();
  const gridLines = new LineBasicMaterial({ color: 0x282b38, transparent: true, opacity: 0.52 });
  for (let x = -18; x <= 92; x += 2) {
    grid.add(
      new Line(
        new BufferGeometry().setFromPoints([new Vector3(x, -0.55, -18), new Vector3(x, -0.55, 14)]),
        gridLines,
      ),
    );
  }
  for (let z = -18; z <= 14; z += 2) {
    grid.add(
      new Line(
        new BufferGeometry().setFromPoints([new Vector3(-18, -0.55, z), new Vector3(92, -0.55, z)]),
        gridLines,
      ),
    );
  }
  scene.add(grid);

  const portals = [];
  for (let index = 0; index < ZONE_COUNT; index += 1) {
    const x = index * ZONE_SPACING;
    addPlatform(scene, index);
    portals.push(addPortal(scene, index));

    if (index === 1) addExperienceLandmark(scene, x);
    if (index === 2) addProjectLandmark(scene, x);
    if (index === 3) addToolkitLandmark(scene, x);
    if (index === 4) addImpactLandmark(scene, x);
  }

  const avatar = addAvatar(scene);
  addStars(scene);

  const pointer = new Vector2();
  const raycaster = new Raycaster();
  const portalMeshes = portals.map(({ ring }) => ring);
  let targetX = 0;
  let currentX = 0;
  let elapsedTime = 0;

  function getIntersections(event) {
    const bounds = canvas.getBoundingClientRect();
    pointer.x = ((event.clientX - bounds.left) / bounds.width) * 2 - 1;
    pointer.y = -((event.clientY - bounds.top) / bounds.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    return raycaster.intersectObjects(portalMeshes, false);
  }

  function onPointerMove(event) {
    canvas.style.cursor = getIntersections(event).length ? "pointer" : "default";
  }

  function onPointerDown(event) {
    const [hit] = getIntersections(event);
    if (hit && Number.isInteger(hit.object.userData.zoneIndex)) {
      onZoneSelect(hit.object.userData.zoneIndex);
    }
  }

  canvas.addEventListener("pointermove", onPointerMove);
  canvas.addEventListener("pointerdown", onPointerDown);

  return {
    moveTo(zoneIndex) {
      targetX = zoneIndex * ZONE_SPACING;
    },
    resize(width, height) {
      const safeWidth = Math.max(1, width);
      const safeHeight = Math.max(1, height);
      renderer.setSize(safeWidth, safeHeight, false);
      camera.aspect = safeWidth / safeHeight;
      camera.updateProjectionMatrix();
    },
    render(elapsed) {
      elapsedTime = elapsed;
      const nextX = reducedMotion ? targetX : currentX + (targetX - currentX) * 0.045;
      currentX = Math.abs(targetX - nextX) < 0.001 ? targetX : nextX;
      avatar.position.x = currentX;
      avatar.position.y = reducedMotion ? 0 : Math.sin(elapsedTime * 3.1) * 0.075;

      camera.position.x = currentX;
      camera.position.y = 7.1 + (reducedMotion ? 0 : Math.sin(elapsedTime * 0.42) * 0.12);
      camera.lookAt(currentX, 1.8, -0.4);

      portals.forEach(({ portal }, index) => {
        if (!reducedMotion) {
          portal.rotation.y = Math.sin(elapsedTime * 0.4 + index) * 0.1;
          portal.rotation.z = Math.sin(elapsedTime * 0.32 + index) * 0.035;
        }
      });

      renderer.render(scene, camera);
    },
    dispose() {
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerdown", onPointerDown);
      disposeScene(scene);
      gridLines.dispose();
      renderer.dispose();
    },
  };
}

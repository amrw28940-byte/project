import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  Clock,
  Color,
  DoubleSide,
  FogExp2,
  Group,
  IcosahedronGeometry,
  LineBasicMaterial,
  LineSegments,
  Mesh,
  PerspectiveCamera,
  PlaneGeometry,
  Points,
  Raycaster,
  RingGeometry,
  Scene,
  ShaderMaterial,
  SRGBColorSpace,
  TextureLoader,
  Vector2,
  WebGLRenderer,
  WireframeGeometry,
  type Texture,
} from "three";

export type SceneOptions = {
  canvas: HTMLCanvasElement;
  textures: string[];
  portrait?: { src: string; aspect: number };
  onReady?: () => void;
};

const EMERALD = new Color("#34d399");
const TEAL = new Color("#63adad");

const CARD_VERT = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const CARD_FRAG = `
  uniform sampler2D uMap;
  uniform float uHasMap;
  uniform float uHover;
  uniform float uOpacity;
  uniform vec2 uSize;
  varying vec2 vUv;

  float roundedBox(vec2 p, vec2 b, float r) {
    vec2 q = abs(p) - b + r;
    return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
  }

  void main() {
    vec2 p = (vUv - 0.5) * uSize;
    float d = roundedBox(p, uSize * 0.5, 0.09);
    float aa = fwidth(d);
    float shape = 1.0 - smoothstep(-aa, aa, d);
    if (shape < 0.01) discard;

    float edge = 1.0 - smoothstep(0.0, 0.035, abs(d));
    vec3 emerald = vec3(0.204, 0.827, 0.6);

    vec3 color;
    float alpha;
    if (gl_FrontFacing) {
      vec3 tex = uHasMap > 0.5 ? texture2D(uMap, vUv).rgb : vec3(0.03, 0.07, 0.14);
      float sheen = smoothstep(0.55, 1.0, vUv.y) * 0.08;
      color = tex * (0.86 + uHover * 0.14) + sheen;
      color = mix(color, emerald, edge * (0.55 + uHover * 0.45));
      alpha = 1.0;
    } else {
      color = mix(vec3(0.02, 0.05, 0.1), emerald, edge * 0.6);
      alpha = 0.35 + edge * 0.5;
    }
    gl_FragColor = vec4(color, alpha * shape * uOpacity);

    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

const PORTRAIT_FRAG = `
  uniform sampler2D uMap;
  uniform float uOpacity;
  uniform float uTime;
  uniform vec2 uTexel;
  varying vec2 vUv;

  void main() {
    vec4 tex = texture2D(uMap, vUv);
    float a = tex.a;
    float around = 0.0;
    for (int i = 0; i < 8; i++) {
      float ang = float(i) * 0.785398;
      around += texture2D(uMap, vUv + vec2(cos(ang), sin(ang)) * uTexel * 6.0).a;
    }
    around /= 8.0;
    float rim = clamp(a - around, 0.0, 1.0) + clamp(around - a, 0.0, 1.0) * 0.6;
    vec3 emerald = vec3(0.204, 0.827, 0.6);
    float scan = 0.5 + 0.5 * sin(vUv.y * 420.0 - uTime * 3.0);
    vec3 color = tex.rgb + emerald * rim * (1.6 + scan * 0.4);
    float glow = clamp(around - a, 0.0, 1.0) * 0.55;
    float fade = smoothstep(0.0, 0.16, vUv.y);
    float alpha = max(a, glow) * fade * uOpacity;
    if (alpha < 0.02) discard;
    gl_FragColor = vec4(mix(emerald * 1.2, color, a), alpha);

    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

export function createHeroScene({ canvas, textures, portrait, onReady }: SceneOptions) {
  const renderer = new WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.setClearColor(0x000000, 0);

  const scene = new Scene();
  scene.fog = new FogExp2(0x040b17, 0.055);

  const camera = new PerspectiveCamera(34, 1, 0.1, 100);
  camera.position.set(0, 0.5, 11);

  const CARD_W = portrait ? 1.45 : 1.85;
  const CARD_H = CARD_W * (857 / 640);
  const RADIUS = portrait ? 4.1 : 3.9;
  const count = textures.length;

  const carousel = new Group();
  carousel.rotation.set(-0.08, 0, 0.06);
  if (portrait) carousel.position.y = -1.35;
  scene.add(carousel);

  const cardGeo = new PlaneGeometry(CARD_W, CARD_H, 1, 1);
  const cards: { mesh: Mesh; mat: ShaderMaterial; phase: number; hover: number }[] = [];
  const loader = new TextureLoader();
  const loadedTextures: Texture[] = [];
  let pending = count + (portrait ? 1 : 0);

  textures.forEach((url, i) => {
    const mat = new ShaderMaterial({
      vertexShader: CARD_VERT,
      fragmentShader: CARD_FRAG,
      transparent: true,
      side: DoubleSide,
      depthWrite: true,
      uniforms: {
        uMap: { value: null },
        uHasMap: { value: 0 },
        uHover: { value: 0 },
        uOpacity: { value: 0 },
        uSize: { value: new Vector2(CARD_W, CARD_H) },
      },
    });
    const mesh = new Mesh(cardGeo, mat);
    const angle = (i / count) * Math.PI * 2;
    mesh.position.set(Math.sin(angle) * RADIUS, 0, Math.cos(angle) * RADIUS);
    mesh.lookAt(0, 0, 0);
    mesh.rotateY(Math.PI);
    mesh.userData.index = i;
    mesh.renderOrder = -1;
    carousel.add(mesh);
    cards.push({ mesh, mat, phase: i * 1.37, hover: 0 });

    loader.load(
      url,
      (tex) => {
        tex.colorSpace = SRGBColorSpace;
        tex.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
        mat.uniforms.uMap.value = tex;
        mat.uniforms.uHasMap.value = 1;
        loadedTextures.push(tex);
        if (--pending === 0) onReady?.();
      },
      undefined,
      () => {
        if (--pending === 0) onReady?.();
      }
    );
  });
  if (pending === 0) onReady?.();

  const PORTRAIT_H = 6.4;
  const portraitW = portrait ? PORTRAIT_H * portrait.aspect : 0;
  const portraitMat = new ShaderMaterial({
    vertexShader: CARD_VERT,
    fragmentShader: PORTRAIT_FRAG,
    transparent: true,
    depthWrite: false,
    uniforms: {
      uMap: { value: null },
      uOpacity: { value: 0 },
      uTime: { value: 0 },
      uTexel: { value: new Vector2(1 / 900, 1 / 1000) },
    },
  });
  const portraitMesh = new Mesh(new PlaneGeometry(portraitW || 1, PORTRAIT_H), portraitMat);
  portraitMesh.position.set(0, 0.45, 0.5);
  portraitMesh.visible = false;
  scene.add(portraitMesh);
  if (portrait) {
    loader.load(
      portrait.src,
      (tex) => {
        tex.colorSpace = SRGBColorSpace;
        tex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
        const img = tex.image as { width?: number; height?: number } | undefined;
        if (img?.width && img?.height) portraitMat.uniforms.uTexel.value.set(1 / img.width, 1 / img.height);
        portraitMat.uniforms.uMap.value = tex;
        portraitMesh.visible = true;
        loadedTextures.push(tex);
        if (--pending === 0) onReady?.();
      },
      undefined,
      () => {
        if (--pending === 0) onReady?.();
      }
    );
  }

  const core = new Group();
  scene.add(core);

  const icoWire = new LineSegments(
    new WireframeGeometry(new IcosahedronGeometry(1.25, 1)),
    new LineBasicMaterial({ color: EMERALD, transparent: true, opacity: 0.55, blending: AdditiveBlending, depthWrite: false })
  );
  if (!portrait) core.add(icoWire);

  const icoInner = new LineSegments(
    new WireframeGeometry(new IcosahedronGeometry(0.72, 0)),
    new LineBasicMaterial({ color: TEAL, transparent: true, opacity: 0.8, blending: AdditiveBlending, depthWrite: false })
  );
  if (!portrait) core.add(icoInner);

  const haloMat = new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
    uniforms: { uColor: { value: EMERALD.clone() }, uStrength: { value: 0.55 } },
    vertexShader: CARD_VERT,
    fragmentShader: `
      uniform vec3 uColor; uniform float uStrength; varying vec2 vUv;
      void main() {
        float d = length(vUv - 0.5) * 2.0;
        float g = pow(max(1.0 - d, 0.0), 2.4) * uStrength;
        gl_FragColor = vec4(uColor * g, g);
      }
    `,
  });
  const halo = new Mesh(new PlaneGeometry(portrait ? 9 : 7, portrait ? 9 : 7), haloMat);
  if (portrait) halo.position.set(0, 1.2, -1.5);
  core.add(halo);

  const orbit = new Mesh(
    new RingGeometry(RADIUS + 0.9, RADIUS + 0.93, 160),
    new ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: AdditiveBlending,
      side: DoubleSide,
      uniforms: { uColor: { value: EMERALD.clone() } },
      vertexShader: CARD_VERT,
      fragmentShader: `
        uniform vec3 uColor; varying vec2 vUv;
        void main() { gl_FragColor = vec4(uColor * 0.45, 0.45); }
      `,
    })
  );
  orbit.rotation.x = -Math.PI / 2;
  orbit.position.y = -CARD_H * 0.62;
  carousel.add(orbit);

  const PARTICLES = 1400;
  const positions = new Float32Array(PARTICLES * 3);
  const colors = new Float32Array(PARTICLES * 3);
  const tmp = new Color();
  for (let i = 0; i < PARTICLES; i++) {
    const r = 5 + Math.random() * 11;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.cos(phi) * 0.6;
    positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    tmp.copy(Math.random() > 0.3 ? EMERALD : TEAL).multiplyScalar(0.5 + Math.random() * 0.5);
    colors.set([tmp.r, tmp.g, tmp.b], i * 3);
  }
  const particleGeo = new BufferGeometry();
  particleGeo.setAttribute("position", new BufferAttribute(positions, 3));
  particleGeo.setAttribute("color", new BufferAttribute(colors, 3));
  const particleMat = new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
    vertexColors: true,
    uniforms: { uPixelRatio: { value: renderer.getPixelRatio() } },
    vertexShader: `
      uniform float uPixelRatio;
      varying vec3 vColor;
      void main() {
        vColor = color;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = (2.2 * uPixelRatio) * (9.0 / -mv.z);
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: `
      varying vec3 vColor;
      void main() {
        float d = length(gl_PointCoord - 0.5);
        float a = smoothstep(0.5, 0.0, d);
        gl_FragColor = vec4(vColor * a, a);
      }
    `,
  });
  const particles = new Points(particleGeo, particleMat);
  particles.renderOrder = 2;
  scene.add(particles);

  const pointer = new Vector2(0, 0);
  const pointerTarget = new Vector2(0, 0);
  const ndc = new Vector2(10, 10);
  const raycaster = new Raycaster();
  let hovered = -1;
  let speed = 0.12;

  const onPointerMove = (e: PointerEvent) => {
    const rect = canvas.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    pointerTarget.set(Math.max(-1, Math.min(1, x)), Math.max(-1, Math.min(1, y)));
    ndc.set(x, y);
  };
  const onPointerLeave = () => {
    pointerTarget.set(0, 0);
    ndc.set(10, 10);
  };
  window.addEventListener("pointermove", onPointerMove, { passive: true });
  canvas.addEventListener("pointerleave", onPointerLeave);

  let camDistance = 11;
  const resize = () => {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    const halfFov = ((camera.fov / 2) * Math.PI) / 180;
    const needed = RADIUS + CARD_W * 0.5 + 0.15;
    camDistance = Math.max(9.5, needed / (Math.tan(halfFov) * camera.aspect));
    camera.updateProjectionMatrix();
  };
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  resize();

  const clock = new Clock();
  let raf = 0;
  let running = false;
  let fadeIn = 0;

  const tick = () => {
    raf = requestAnimationFrame(tick);
    const dt = Math.min(clock.getDelta(), 0.05);
    const t = clock.elapsedTime;

    pointer.lerp(pointerTarget, 0.05);
    fadeIn = Math.min(1, fadeIn + dt * 0.8);

    raycaster.setFromCamera(ndc, camera);
    const hit = raycaster.intersectObjects(cards.map((c) => c.mesh), false)[0];
    hovered = hit ? (hit.object.userData.index as number) : -1;

    const targetSpeed = hovered >= 0 ? 0.03 : 0.12;
    speed += (targetSpeed - speed) * 0.05;
    carousel.rotation.y += speed * dt;

    cards.forEach((c, i) => {
      c.hover += ((i === hovered ? 1 : 0) - c.hover) * 0.1;
      c.mat.uniforms.uHover.value = c.hover;
      c.mat.uniforms.uOpacity.value = fadeIn;
      c.mesh.position.y = Math.sin(t * 0.8 + c.phase) * 0.12;
      const s = 1 + c.hover * 0.06;
      c.mesh.scale.set(s, s, s);
    });

    if (!portrait) core.rotation.y = t * 0.25;
    icoWire.rotation.x = t * 0.15;
    icoInner.rotation.y = -t * 0.5;
    icoInner.rotation.z = t * 0.3;
    haloMat.uniforms.uStrength.value = (0.45 + Math.sin(t * 1.4) * 0.08) * fadeIn;
    halo.quaternion.copy(camera.quaternion);

    particles.rotation.y = t * 0.02;

    if (portrait) {
      portraitMat.uniforms.uOpacity.value = fadeIn;
      portraitMat.uniforms.uTime.value = t;
      portraitMesh.position.y = 0.45 + Math.sin(t * 0.9) * 0.06;
      portraitMesh.rotation.y = pointer.x * 0.22;
      portraitMesh.rotation.x = -pointer.y * 0.08;
    }

    camera.position.x = pointer.x * 1.1;
    camera.position.y = 0.5 + pointer.y * 0.6;
    camera.position.z = camDistance;
    camera.lookAt(0, 0, 0);

    renderer.render(scene, camera);
  };

  const start = () => {
    if (running) return;
    running = true;
    clock.getDelta();
    raf = requestAnimationFrame(tick);
  };
  const stop = () => {
    running = false;
    cancelAnimationFrame(raf);
  };

  let visible = true;
  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible && !document.hidden) start();
    else stop();
  });
  io.observe(canvas);
  const onVisibility = () => (document.hidden || !visible ? stop() : start());
  document.addEventListener("visibilitychange", onVisibility);

  start();

  return () => {
    stop();
    io.disconnect();
    ro.disconnect();
    document.removeEventListener("visibilitychange", onVisibility);
    window.removeEventListener("pointermove", onPointerMove);
    canvas.removeEventListener("pointerleave", onPointerLeave);
    loadedTextures.forEach((t) => t.dispose());
    scene.traverse((obj) => {
      const o = obj as Mesh;
      o.geometry?.dispose();
      const m = o.material as ShaderMaterial | ShaderMaterial[] | undefined;
      if (Array.isArray(m)) m.forEach((x) => x.dispose());
      else m?.dispose();
    });
    renderer.dispose();
  };
}

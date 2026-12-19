import {
  LinearFilter,
  LinearMipmapLinearFilter,
  Mesh,
  NoColorSpace,
  PerspectiveCamera,
  PlaneGeometry,
  Scene,
  ShaderMaterial,
  TextureLoader,
  WebGLRenderer,
  type Texture,
} from 'three';
import gsap from 'gsap';
import behindDeskUrl from './assets/hero-behind-desk.jpg';
import behindObjectsUrl from './assets/hero-behind-objects.jpg';
import layersUrl from './assets/hero-layers.png';

const PHOTO_ASPECT = 2720 / 1530;
const FIELD_OF_VIEW = 40;
// The camera turns around a point between the book and the shelves, so both move a little
// in opposite directions instead of the shelves sliding behind a frozen desk.
const FOCUS_DISTANCE = 1 / 0.6;
// Only touch screens drift by themselves: they have no pointer to follow.
const TOUCH_SWAY = { x: 0.022, y: 0.01 };
const POINTER_REACH = { x: 0.03, y: 0.015 };
// Moving in as the camera moves sideways keeps the photo's borders out of view.
const PUSH_PER_OFFSET = 0.5;
const PUSH_SOFTNESS = 0.01;
const SCROLL_PUSH = 0.1;
const FOLLOW_SPEED = 5;
const MAX_PIXEL_RATIO = 2;
// Mirrored photo past each edge, fading to black, so a camera move never shows a border.
const BLEED = 0.06;

// Every vertex starts on the ray of its own photo pixel, pushed out to that pixel's
// distance. From the resting camera the scene is therefore identical to the photo.
const vertexShader = /* glsl */ `
  uniform sampler2D layers;
  uniform float halfHeight;
  varying vec2 photoUv;

  // Keep in step with desk_disparity() in scripts/build-hero-depth.py.
  float deskDisparity(vec2 p) {
    return 0.35 + 0.65 * (1.0 - p.y);
  }

  float roomDisparity(vec2 p) {
    vec2 chair = (p - vec2(0.2, 0.69)) / vec2(0.13, 0.2);
    return 0.44 - 0.08 * p.x + 0.07 * exp(-dot(chair, chair));
  }

  float objectDisparity(vec2 p) {
    return textureLod(layers, clamp(p, 0.0, 1.0), 0.0).b;
  }

  void main() {
    photoUv = uv * ${(1 + 2 * BLEED).toFixed(2)} - ${BLEED.toFixed(2)};
    float depth = 1.0 / LAYER_DISPARITY(photoUv);
    vec2 ray = (photoUv * 2.0 - 1.0) * halfHeight * vec2(${PHOTO_ASPECT.toFixed(6)}, 1.0);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(ray * depth, -depth, 1.0);
  }
`;

// Colours pass through untouched, with no colour-space conversion, to match the <img>.
const fragmentShader = /* glsl */ `
  uniform sampler2D photo;
  uniform sampler2D layers;
  uniform sampler2D behind;
  varying vec2 photoUv;

  void main() {
    vec2 p = 1.0 - abs(1.0 - abs(photoUv));
    vec4 layer = texture2D(layers, p);
    float hidden = LAYER_HIDDEN;
    vec3 color = texture2D(photo, p).rgb;
    #ifdef HAS_BEHIND
      color = mix(color, texture2D(behind, p).rgb, smoothstep(0.0, 0.2, hidden));
    #endif
    vec2 outside = max(abs(photoUv - 0.5) - 0.5, 0.0);
    color *= 1.0 - smoothstep(0.0, 0.02, max(outside.x, outside.y));
    gl_FragColor = vec4(color, LAYER_ALPHA);
  }
`;

const loadTexture = async (loader: TextureLoader, url: string, mipmaps: boolean) => {
  const texture = await loader.loadAsync(url);
  texture.colorSpace = NoColorSpace;
  texture.generateMipmaps = mipmaps;
  texture.minFilter = mipmaps ? LinearMipmapLinearFilter : LinearFilter;
  return texture;
};

/** Draws the hero photo as a 3D scene. Returns a function that stops and frees it. */
export const startHeroScene = async (
  canvas: HTMLCanvasElement,
  photo: HTMLImageElement,
  signal: AbortSignal,
): Promise<() => void> => {
  const loader = new TextureLoader();
  const loaded = await Promise.allSettled([
    loadTexture(loader, photo.src, true),
    loadTexture(loader, layersUrl, false),
    loadTexture(loader, behindDeskUrl, false),
    loadTexture(loader, behindObjectsUrl, false),
  ]);
  const textures = loaded.flatMap((result) => (result.status === 'fulfilled' ? [result.value] : []));
  const disposeTextures = () => textures.forEach((texture) => texture.dispose());
  const [photoMap, layers, behindDesk, behindObjects] = textures;
  if (signal.aborted) {
    disposeTextures();
    return () => undefined;
  }
  if (textures.length !== loaded.length || !photoMap || !layers || !behindDesk || !behindObjects) {
    disposeTextures();
    throw new Error('A hero scene image failed to load');
  }

  // Without a real GPU this throws, and the visitor keeps the photo instead of a slow page.
  const renderer = new WebGLRenderer({
    canvas,
    antialias: false,
    alpha: false,
    failIfMajorPerformanceCaveat: true,
  });
  const scene = new Scene();
  const camera = new PerspectiveCamera(FIELD_OF_VIEW, PHOTO_ASPECT, 0.1, 20);
  const geometry = new PlaneGeometry(2, 2, 240, 135);
  const halfHeight = Math.tan((FIELD_OF_VIEW * Math.PI) / 360);

  const addLayer = (order: number, defines: Record<string, string>, behind?: Texture) => {
    const material = new ShaderMaterial({
      vertexShader,
      fragmentShader,
      defines: behind ? { ...defines, HAS_BEHIND: '' } : defines,
      uniforms: {
        photo: { value: photoMap },
        layers: { value: layers },
        behind: { value: behind ?? null },
        halfHeight: { value: halfHeight },
      },
      transparent: true,
      depthTest: false,
      depthWrite: false,
    });
    const mesh = new Mesh(geometry, material);
    mesh.renderOrder = order;
    mesh.frustumCulled = false;
    scene.add(mesh);
    return material;
  };

  const materials = [
    addLayer(
      0,
      { LAYER_DISPARITY: 'roomDisparity', LAYER_HIDDEN: 'max(layer.r, layer.g)', LAYER_ALPHA: '1.0' },
      behindDesk,
    ),
    addLayer(
      1,
      { LAYER_DISPARITY: 'deskDisparity', LAYER_HIDDEN: 'layer.g', LAYER_ALPHA: 'layer.r' },
      behindObjects,
    ),
    addLayer(2, { LAYER_DISPARITY: 'objectDisparity', LAYER_HIDDEN: '0.0', LAYER_ALPHA: 'layer.g' }),
  ];

  // Same crop as the photo's object-fit: cover and object-position.
  const resize = () => {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (width === 0 || height === 0) return;
    const scale = Math.max(width / PHOTO_ASPECT, height);
    const fullWidth = scale * PHOTO_ASPECT;
    const [left = 50, top = 50] = getComputedStyle(photo).objectPosition.split(' ').map(parseFloat);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, MAX_PIXEL_RATIO));
    renderer.setSize(width, height, false);
    camera.setViewOffset(
      fullWidth,
      scale,
      ((fullWidth - width) * left) / 100,
      ((scale - height) * top) / 100,
      width,
      height,
    );
  };

  const sway = window.matchMedia('(hover: hover)').matches ? { x: 0, y: 0 } : TOUCH_SWAY;
  const pointer = { x: 0, y: 0 };
  // Easing twice makes the camera start as gently as it stops.
  const target = { x: 0, y: 0 };
  const eased = { x: 0, y: 0, push: 0 };
  let elapsed = 0;
  let onScreen = true;

  const render = (_time: number, deltaMs: number) => {
    if (!onScreen) return;
    const delta = Math.min(deltaMs / 1000, 0.1);
    elapsed += delta;
    const follow = 1 - Math.exp(-FOLLOW_SPEED * delta);
    const scrolled = Math.min(Math.max(window.scrollY / window.innerHeight, 0), 1);
    target.x += (pointer.x - target.x) * follow;
    target.y += (pointer.y - target.y) * follow;
    eased.x += (target.x - eased.x) * follow;
    eased.y += (target.y - eased.y) * follow;
    eased.push += (scrolled - eased.push) * follow;

    const x = eased.x * POINTER_REACH.x + Math.sin(elapsed * 0.45) * sway.x;
    const y = -eased.y * POINTER_REACH.y + Math.sin(elapsed * 0.3) * sway.y;
    const offset = Math.hypot(x, y, PUSH_SOFTNESS) - PUSH_SOFTNESS;
    camera.position.set(x, y, -eased.push * SCROLL_PUSH - offset * PUSH_PER_OFFSET);
    camera.lookAt(0, 0, -FOCUS_DISTANCE);
    renderer.render(scene, camera);
  };

  const followPointer = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse') return;
    pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
    pointer.y = (event.clientY / window.innerHeight) * 2 - 1;
  };

  // The photo sits under the canvas, so hiding the canvas is the whole fallback.
  const hide = () => {
    canvas.style.opacity = '0';
  };

  const resizeObserver = new ResizeObserver(resize);
  const visibility = new IntersectionObserver(([entry]) => {
    onScreen = entry?.isIntersecting ?? false;
  });
  resize();
  resizeObserver.observe(canvas);
  visibility.observe(canvas);
  window.addEventListener('pointermove', followPointer, { passive: true });
  canvas.addEventListener('webglcontextlost', hide);
  render(0, 0);
  gsap.ticker.add(render);
  canvas.style.opacity = '1';

  return () => {
    hide();
    gsap.ticker.remove(render);
    window.removeEventListener('pointermove', followPointer);
    canvas.removeEventListener('webglcontextlost', hide);
    resizeObserver.disconnect();
    visibility.disconnect();
    geometry.dispose();
    materials.forEach((material) => material.dispose());
    disposeTextures();
    renderer.dispose();
  };
};

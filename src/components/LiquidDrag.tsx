"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import "./LiquidDrag.css";

export interface LiquidDragItem {
  title: string;
  image: string;
  background?: string;
  color?: string;
  imageScale?: number;
  alt?: string;
}

export interface LiquidDragProps {
  items: LiquidDragItem[];
  initialIndex?: number;
  draggable?: boolean;
  rotateImages?: boolean;
  keyboard?: boolean;
  showArrows?: boolean;
  loop?: boolean;
  duration?: number;
  dragSensitivity?: number;
  distortion?: number;
  dispersion?: number;
  shine?: number;
  titleSize?: number;
  imageSize?: number;
  fontFamily?: string;
  fontWeight?: number;
  maxDpr?: number;
  onIndexChange?: (index: number) => void;
  onActiveClick?: (index: number) => void;
  className?: string;
  style?: CSSProperties;
  ariaLabel?: string;
}

const VERT_SRC = `#version 300 es
out vec2 uv;
void main() {
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  uv = vec2(p.x, 1.0 - p.y);
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;

const FRAG_SRC = `#version 300 es
precision highp float;
in vec2 uv;
out vec4 fragColor;
uniform sampler2D titleA, titleB, imageA, imageB;
uniform vec3 bgA, bgB;
uniform vec2 sizes;
uniform bool rotateImages;
uniform vec3 layoutA, layoutB;
uniform vec3 effects;
uniform float aspect, progress, velocity, pointerY;

float bell(float x) { return exp(-x * x); }

vec3 layer(sampler2D tex, vec2 p, float split, vec3 base) {
  vec2 dx = dFdx(p), dy = dFdy(p);
  vec4 c = textureGrad(tex, p, dx, dy);
  if (split < 0.00005) return c.rgb + base * (1.0 - c.a);
  vec4 r = textureGrad(tex, p - vec2(split, 0.0), dx, dy);
  vec4 b = textureGrad(tex, p + vec2(split, 0.0), dx, dy);
  return vec3(r.r, c.g, b.b) + base * (1.0 - vec3(r.a, c.a, b.a));
}

vec3 slide(vec2 p, float offset, vec3 bg, sampler2D title, sampler2D product, vec3 metrics, float split) {
  float scale = min(1.0, aspect / 1.9);
  float unit = min(1.0, aspect * 0.8);
  vec2 light = (p - vec2(0.5 - offset * 0.2, 0.28)) * vec2(aspect, 1.0);
  vec3 color = bg + 0.068 * exp(-2.8 * dot(light, light));

  vec2 t = (p - vec2(0.5 - offset * 0.2422, 0.145 + 0.03 * (1.0 - scale) + 0.06 * abs(offset))) * vec2(aspect, 1.0);
  t.y += 0.05 * offset * t.x;
  float textWidth = min(0.76 * aspect, max(0.32 * aspect, metrics.x * 0.18)) * sizes.x;
  vec2 q = t / max(0.001, textWidth) * vec2(1.0, metrics.y) + 0.5;
  color = layer(title, q, split / max(0.001, textWidth), color);

  vec2 i = (p - vec2(0.5 - offset * 0.26, 0.595 + 0.02 * (1.0 - scale))) * vec2(aspect, 1.0);
  if (rotateImages) {
    float a = offset * 0.42;
    i = mat2(cos(a), -0.74 * sin(a), 1.35 * sin(a), cos(a)) * i;
  }
  float side = max(0.001, 1.24 * unit * sizes.y * metrics.z);
  return layer(product, i / side + 0.5, split / side, color);
}

void main() {
  float amount = smoothstep(0.0, 0.18, min(progress, 1.0 - progress));
  float speed = clamp(velocity, -3.0, 3.0);
  float y = uv.y - pointerY;
  float bow = bell(y * 3.45);
  float curl = cos(uv.y * 6.28 - 0.45) * 0.017;
  float edge = 1.125 - 1.25 * progress + amount * (curl + 0.035 * speed - 0.185 * tanh(speed * 0.62) * bow);
  float d = uv.x - edge;
  float w = 1.0 + 0.08 * sin(uv.y * 5.4 - progress * 4.0) - 0.16 * bow;
  float x = d / w;
  float lens = bell(x * (14.0 + 2.0 * bow));
  float band = bell(x * 6.2);
  vec2 p = uv;
  p.x += (x * 1.22 * lens - 0.004 * sin(x * 48.0) * band + 0.012 * speed * band) * amount * effects.x;
  p.y += (y * 0.023 * lens + 0.013 * sin(uv.y * 7.5 + x * 21.0) * band) * amount * effects.x;
  float split = (0.006 * lens + 0.0018 * band) * effects.y * amount;
  float mixEdge = smoothstep(-0.014, 0.014, d);
  vec3 color;
  if (mixEdge < 1.0) color = slide(p, progress, bgA, titleA, imageA, layoutA, split);
  if (mixEdge > 0.0) {
    vec3 other = slide(p, progress - 1.0, bgB, titleB, imageB, layoutB, split);
    color = mixEdge == 1.0 ? other : mix(color, other, mixEdge);
  }
  float ridge = x + 0.023 * cos(uv.y * 6.28) + 0.008 + 0.008 * sin(uv.y * 14.0);
  float glint = smoothstep(-1.25, 1.25, speed);
  float gleam = 0.19 * bell(ridge * 63.0) + 0.095 * bell(ridge * 34.0);
  gleam += mix(0.23, 0.035, glint) * bell((ridge + 0.083) * 90.0);
  gleam += mix(0.052, 0.223, glint) * bell((ridge - 0.134) * 92.0);
  gleam += 0.075 * bell((ridge - 0.207) * 52.0) + 0.061 * bell((ridge + 0.174) * 44.0);
  color += amount * effects.z * (gleam * (1.0 - color * 0.62) + 0.13 * band * (0.53 - color));
  fragColor = vec4(color, 1.0);
}`;

const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));

interface CacheEntry {
  title: WebGLTexture;
  product: WebGLTexture;
  image: HTMLImageElement;
  bg: number[];
  metrics: number[];
  ready: boolean;
}

function makeProgram(gl: WebGL2RenderingContext): WebGLProgram | null {
  const program = gl.createProgram();
  if (!program) return null;
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERT_SRC],
    [gl.FRAGMENT_SHADER, FRAG_SRC],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) continue;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }
  gl.useProgram(program);
  return program;
}

function createRenderer(canvas: HTMLCanvasElement, items: LiquidDragItem[], refresh: () => void) {
  const gl = canvas.getContext("webgl2", { alpha: false, antialias: false, depth: false });
  if (!gl) return null;
  const program = makeProgram(gl);
  if (!program) return null;

  const uniforms: Record<string, WebGLUniformLocation | null> = {};
  for (const key of [
    "aspect",
    "progress",
    "velocity",
    "pointerY",
    "bgA",
    "bgB",
    "layoutA",
    "layoutB",
    "sizes",
    "rotateImages",
    "effects",
  ]) {
    uniforms[key] = gl.getUniformLocation(program, key);
  }
  ["titleA", "imageA", "titleB", "imageB"].forEach((name, i) =>
    gl.uniform1i(gl.getUniformLocation(program, name), i)
  );
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);

  const buffer = document.createElement("canvas");
  const ctx = buffer.getContext("2d");
  const swatch = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
  if (!ctx || !swatch) return null;
  swatch.canvas.width = swatch.canvas.height = 1;

  const cache = new Map<number, CacheEntry>();
  let lastFont = "";

  function upload(texture: WebGLTexture) {
    if (!gl) return;
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, buffer);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.generateMipmap(gl.TEXTURE_2D);
  }

  function paintTitle(index: number, entry: CacheEntry) {
    if (!ctx || !swatch) return;
    const { title, color, background } = items[index];
    buffer.width = Math.round(clamp(canvas.width * 1.4, 960, 1536));
    buffer.height = Math.round(buffer.width / 3.4);
    swatch.fillStyle = background || "#07080a";
    swatch.fillRect(0, 0, 1, 1);
    entry.bg = Array.from(swatch.getImageData(0, 0, 1, 1).data.slice(0, 3), (v) => v / 255);

    ctx.clearRect(0, 0, buffer.width, buffer.height);
    ctx.save();
    ctx.font = lastFont;
    const measured = ctx.measureText(title);
    const width = Math.max(1, measured.width);
    const fullWidth = Math.max(780, width + 100);
    const h = measured.actualBoundingBoxAscent || 120;
    // Scale proportionally to fill the crisp title banner width/height
    const scale = Math.min((buffer.width * 0.92) / fullWidth, (buffer.height * 0.62) / Math.max(1, h));
    ctx.translate(buffer.width / 2, buffer.height / 2);
    ctx.scale(scale, scale);
    ctx.fillStyle = color || "#f5f5f7";
    ctx.textAlign = "center";
    ctx.fillText(title, 0, h * 0.36);
    ctx.restore();

    // Normalized aspect metric so shader renders every title large & uniform
    entry.metrics = [Math.min(5.2, Math.max(2.6, (width / Math.max(1, h)) * 0.62)), buffer.width / buffer.height, items[index].imageScale ?? 1];
    upload(entry.title);
  }

  function drawRoundedImage(
    targetCtx: CanvasRenderingContext2D,
    img: HTMLImageElement,
    x: number,
    y: number,
    w: number,
    h: number,
    r: number
  ) {
    targetCtx.save();
    targetCtx.beginPath();
    targetCtx.roundRect(x, y, w, h, r);
    targetCtx.clip();
    targetCtx.drawImage(img, x, y, w, h);
    targetCtx.restore();
    // Hairline key specular edge
    targetCtx.save();
    targetCtx.beginPath();
    targetCtx.roundRect(x, y, w, h, r);
    targetCtx.strokeStyle = "rgba(255,255,255,0.18)";
    targetCtx.lineWidth = Math.max(1.5, w * 0.0022);
    targetCtx.stroke();
    targetCtx.restore();
  }

  function load(index: number): CacheEntry {
    const cached = cache.get(index);
    if (cached) return cached;
    const titleTex = gl!.createTexture()!;
    const productTex = gl!.createTexture()!;
    const image = new Image();
    const entry: CacheEntry = {
      title: titleTex,
      product: productTex,
      image,
      bg: [0.027, 0.031, 0.039],
      metrics: [4, 3.4, 1],
      ready: false,
    };
    cache.set(index, entry);
    paintTitle(index, entry);
    image.crossOrigin = "anonymous";
    image.decoding = "async";
    image.onload = () => {
      if (!ctx) return;
      const side = Math.round(clamp(canvas.width * 1.15, 768, 1280));
      buffer.width = buffer.height = side;
      ctx.clearRect(0, 0, side, side);
      const scale = (0.86 * side) / Math.max(image.naturalWidth, image.naturalHeight * 1.55);
      const w = image.naturalWidth * scale;
      const h = image.naturalHeight * scale;
      const x = (side - w) / 2;
      const y = (side - h) / 2;
      const radius = Math.max(14, w * 0.022);

      // Tactile drop shadow beneath the rounded cover slab
      ctx.save();
      ctx.shadowColor = "rgba(0,0,0,0.68)";
      ctx.shadowBlur = side * 0.055;
      ctx.shadowOffsetY = side * 0.026;
      ctx.fillStyle = "#07080a";
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, radius);
      ctx.fill();
      ctx.restore();

      drawRoundedImage(ctx, image, x, y, w, h, radius);
      upload(entry.product);
      entry.ready = true;
      refresh();
    };
    image.src = items[index].image;
    return entry;
  }

  function remove(entry: CacheEntry, index: number) {
    entry.image.onload = null;
    gl!.deleteTexture(entry.title);
    gl!.deleteTexture(entry.product);
    cache.delete(index);
  }

  function bind(entry: CacheEntry, start: number) {
    gl!.activeTexture(gl!.TEXTURE0 + start);
    gl!.bindTexture(gl!.TEXTURE_2D, entry.title);
    gl!.activeTexture(gl!.TEXTURE0 + start + 1);
    gl!.bindTexture(gl!.TEXTURE_2D, entry.product);
  }

  return {
    resetFont() {
      lastFont = "";
    },
    draw(
      position: number,
      speed: number,
      y: number,
      options: {
        distortion: number;
        dispersion: number;
        shine: number;
        titleSize: number;
        imageSize: number;
        rotateImages: boolean;
        fontFamily: string;
        fontWeight: number;
      },
      at: (n: number) => number
    ) {
      const { distortion, dispersion, shine, titleSize, imageSize, fontFamily, fontWeight } = options;
      const font = `${fontWeight} 150px ${fontFamily}`;
      if (lastFont !== font) {
        lastFont = font;
        cache.forEach((entry, index) => paintTitle(index, entry));
      }
      const base = Math.floor(position);
      const progress = position - base;
      const current = at(base);
      const next = at(base + 1);
      const prev = at(base - 1);
      const a = load(current);
      const b = progress ? load(next) : a;
      if (!progress) {
        if (a.ready) {
          load(next);
          load(prev);
        }
        cache.forEach((entry, index) => {
          if (index !== current && index !== next && index !== prev) remove(entry, index);
        });
      }
      if (!a.ready || !b.ready) return false;
      bind(a, 0);
      bind(b, 2);
      gl!.uniform3fv(uniforms.bgA, a.bg);
      gl!.uniform3fv(uniforms.bgB, b.bg);
      gl!.uniform3fv(uniforms.layoutA, a.metrics);
      gl!.uniform3fv(uniforms.layoutB, b.metrics);
      gl!.uniform2f(uniforms.sizes, titleSize, imageSize);
      gl!.uniform1i(uniforms.rotateImages, options.rotateImages ? 1 : 0);
      gl!.uniform3f(uniforms.effects, distortion, dispersion, shine);
      gl!.uniform1f(uniforms.aspect, canvas.width / canvas.height);
      gl!.uniform1f(uniforms.progress, progress);
      gl!.uniform1f(uniforms.velocity, speed);
      gl!.uniform1f(uniforms.pointerY, y);
      gl!.viewport(0, 0, canvas.width, canvas.height);
      gl!.drawArrays(gl!.TRIANGLES, 0, 3);
      return true;
    },
    dispose() {
      cache.forEach(remove);
      gl!.deleteProgram(program);
    },
  };
}

export default function LiquidDrag({
  items,
  initialIndex = 0,
  draggable = true,
  rotateImages = false,
  keyboard = true,
  showArrows = true,
  loop = true,
  duration = 0.85,
  dragSensitivity = 1,
  distortion = 1.6,
  dispersion = 0.9,
  shine = 1.35,
  titleSize = 0.92,
  imageSize = 1.02,
  fontFamily = "var(--font-anuphan), var(--font-jakarta), sans-serif",
  fontWeight = 400,
  maxDpr = 2,
  onIndexChange,
  onActiveClick,
  className = "",
  style,
  ariaLabel = "แกลเลอรีม็อดแนะนำ",
}: LiquidDragProps) {
  const root = useRef<HTMLDivElement>(null);
  const surface = useRef<HTMLCanvasElement>(null);
  const controls = useRef<{ go: (step: number) => void; refresh: () => void } | null>(null);
  const options = {
    draggable,
    rotateImages,
    loop,
    duration,
    dragSensitivity,
    distortion,
    dispersion,
    shine,
    titleSize,
    imageSize,
    fontFamily,
    fontWeight,
    maxDpr,
    onIndexChange,
    onActiveClick,
  };
  const latest = useRef(options);
  const count = items.length;
  const start = clamp(Math.round(initialIndex), 0, Math.max(0, count - 1));
  const [index, setIndex] = useState(start);
  const [fallback, setFallback] = useState(true);
  const playlist = JSON.stringify(items);

  useEffect(() => {
    latest.current = options;
  });

  useEffect(() => {
    controls.current?.refresh();
  }, [loop, titleSize, imageSize, rotateImages, distortion, dispersion, shine, fontFamily, fontWeight, maxDpr]);

  useEffect(() => {
    if (!count) return;
    const host = root.current;
    const canvas = surface.current;
    if (!host || !canvas) return;
    const slides = JSON.parse(playlist) as LiquidDragItem[];
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const at = (n: number) =>
      latest.current.loop ? ((n % count) + count) % count : clamp(n, 0, count - 1);

    let frame = 0;
    let last = 0;
    let selected = start;
    let position = start;
    let target = start;
    let velocity = 0;
    let pointerY = 0.5;
    let drag: {
      id: number;
      x: number;
      origin: number;
      time: number;
      speed: number;
      moved: boolean;
      bounds: DOMRect;
    } | null = null;
    let tween: {
      from: number;
      to: number;
      start: number;
      length: number;
      momentum: number | null;
    } | null = null;

    function refresh() {
      if (!frame) frame = requestAnimationFrame(tick);
    }

    let renderer = createRenderer(canvas, slides, refresh);
    setIndex(start);

    function tick(now: number) {
      frame = 0;
      const dt = clamp((now - last) / 1000, 0.001, 0.05);
      last = now;
      const opts = latest.current;
      const before = position;

      if (drag && renderer && !motionQuery.matches) {
        const offset = position - target;
        const decay = Math.exp(-20 * dt);
        const travel = (velocity + 20 * offset) * dt;
        position = target + (offset + travel) * decay;
        velocity = (velocity - 20 * travel) * decay;
        if (Math.abs(target - position) < 0.0001 && Math.abs(velocity) < 0.001) {
          position = target;
          velocity = 0;
        }
      } else if (tween) {
        const t =
          !renderer || motionQuery.matches || tween.length <= 0
            ? 1
            : clamp((now - tween.start) / tween.length, 0, 1);
        let ease = t * t * (3 - 2 * t);
        if (tween.momentum !== null) {
          const slope = 1 - tween.momentum;
          ease =
            (1 - (1 + 7 * t * slope) * Math.exp(-7 * t)) /
            (1 - (1 + 7 * slope) * Math.exp(-7));
        }
        position = tween.from + (tween.to - tween.from) * ease;
        velocity += ((position - before) / dt - velocity) * (1 - Math.exp(-dt / 0.035));
        if (t === 1) {
          selected = position = target = at(tween.to);
          tween = null;
          velocity = 0;
        }
      }

      const width = host!.clientWidth;
      const height = host!.clientHeight;
      if (width && height && renderer) {
        const dpr = Math.min(
          window.devicePixelRatio || 1,
          Math.max(0.5, opts.maxDpr),
          Math.sqrt(2400000 / (width * height))
        );
        const w = Math.round(width * dpr);
        const h = Math.round(height * dpr);
        if (canvas!.width !== w || canvas!.height !== h) {
          canvas!.width = w;
          canvas!.height = h;
        }
        const ready = renderer.draw(position, velocity, pointerY, opts, at);
        if (!tween && !drag) setFallback(!ready);
      } else if (!renderer) {
        setFallback(true);
      }
      if (
        tween ||
        (drag && renderer && !motionQuery.matches && (position !== target || Math.abs(velocity) > 0.001))
      ) {
        refresh();
      }
    }

    function animate(to: number, release: boolean) {
      const opts = latest.current;
      const lead = target - position;
      target = opts.loop ? to : at(to);
      const next = at(target);
      const distance = Math.min(1, Math.abs(target - position));
      const length = Math.max(0, opts.duration) * (release ? 800 : 1000 * Math.sqrt(distance));
      tween = {
        from: position,
        to: target,
        start: performance.now(),
        length: position === target ? 0 : length,
        momentum: release && distance > 0 ? clamp((1.38 * lead) / (target - position), 0, 1) : null,
      };
      if (next !== selected) {
        selected = next;
        setIndex(next);
        opts.onIndexChange?.(next);
      }
      refresh();
    }

    function go(step: number) {
      if (count < 2 || drag) return;
      pointerY = 0.5;
      const next = (tween?.to ?? selected) + step;
      if (Math.abs(next - position) > 2 || (!latest.current.loop && at(next) !== next)) return;
      animate(next, false);
    }

    function down(e: PointerEvent) {
      if (
        !e.isPrimary ||
        e.button !== 0 ||
        !latest.current.draggable ||
        count < 2 ||
        (e.target as HTMLElement).closest("button")
      ) {
        return;
      }
      const bounds = host!.getBoundingClientRect();
      host!.setPointerCapture(e.pointerId);
      host!.style.cursor = "grabbing";
      host!.focus({ preventScroll: true });
      drag = {
        id: e.pointerId,
        x: e.clientX,
        origin: position,
        time: e.timeStamp,
        speed: 0,
        moved: false,
        bounds,
      };
      tween = null;
      velocity = 0;
      target = position;
      pointerY = clamp((e.clientY - bounds.top) / bounds.height, 0, 1);
    }

    function move(e: PointerEvent) {
      const bounds = drag?.bounds ?? host!.getBoundingClientRect();
      pointerY = clamp((e.clientY - bounds.top) / Math.max(1, bounds.height), 0, 1);
      if (!drag || drag.id !== e.pointerId) return;
      if (Math.abs(e.clientX - drag.x) > 8) drag.moved = true;
      const delta = ((drag.x - e.clientX) * latest.current.dragSensitivity) / bounds.width;
      const value = clamp(drag.origin + delta, Math.ceil(drag.origin) - 1, Math.floor(drag.origin) + 1);
      const next = latest.current.loop ? value : at(value);
      const speed = ((next - target) * 1000) / Math.max(8, e.timeStamp - drag.time);
      drag.speed = 0.4 * drag.speed + 0.6 * speed;
      drag.time = e.timeStamp;
      target = next;
      refresh();
    }

    function up(e: PointerEvent) {
      if (!drag || drag.id !== e.pointerId) return;
      const { origin, speed, time, moved } = drag;
      const delta = target - origin;
      const flick = e.timeStamp - time < 100 && Math.abs(speed) > 0.55 && Math.abs(delta) > 0.025;
      const advance = e.type === "pointerup" && (Math.abs(delta) > 0.14 || flick);
      const to = advance
        ? delta > 0
          ? Math.floor(origin) + 1
          : Math.ceil(origin) - 1
        : Math.round(origin);
      drag = null;
      host!.style.cursor = latest.current.draggable ? "grab" : "";
      if (!moved && e.type === "pointerup") {
        latest.current.onActiveClick?.(selected);
        return;
      }
      animate(to, true);
    }

    function lost(event: Event) {
      event.preventDefault();
      renderer?.dispose();
      renderer = null;
      setFallback(true);
    }

    function restored() {
      renderer = createRenderer(canvas!, slides, refresh);
      refresh();
    }

    function fontsReady() {
      renderer?.resetFont();
      refresh();
    }

    controls.current = { go, refresh };
    const observer = new ResizeObserver(refresh);
    observer.observe(host);
    document.fonts?.addEventListener("loadingdone", fontsReady);
    host.addEventListener("pointerdown", down);
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerup", up);
    host.addEventListener("pointercancel", up);
    host.addEventListener("lostpointercapture", up);
    canvas.addEventListener("webglcontextlost", lost);
    canvas.addEventListener("webglcontextrestored", restored);
    refresh();

    return () => {
      controls.current = null;
      if (drag) host.style.cursor = latest.current.draggable ? "grab" : "";
      observer.disconnect();
      document.fonts?.removeEventListener("loadingdone", fontsReady);
      host.removeEventListener("pointerdown", down);
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerup", up);
      host.removeEventListener("pointercancel", up);
      host.removeEventListener("lostpointercapture", up);
      canvas.removeEventListener("webglcontextlost", lost);
      canvas.removeEventListener("webglcontextrestored", restored);
      cancelAnimationFrame(frame);
      renderer?.dispose();
    };
  }, [playlist, count, start]);

  if (!count) return null;
  const item = items[index] ?? items[start];
  const canDrag = draggable && count > 1;

  return (
    <div
      ref={root}
      className={`liquid-drag ${className}`}
      role="region"
      aria-label={ariaLabel}
      aria-roledescription="carousel"
      tabIndex={keyboard && count > 1 ? 0 : undefined}
      onKeyDown={(e) => {
        if (!keyboard || count < 2 || e.altKey || e.ctrlKey || e.metaKey || e.repeat) return;
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          controls.current?.go(e.key === "ArrowRight" ? 1 : -1);
        }
      }}
      style={{
        touchAction: canDrag ? "pan-y pinch-zoom" : "auto",
        cursor: canDrag ? "grab" : undefined,
        background: item.background || "#07080a",
        ...style,
      }}
    >
      <canvas
        ref={surface}
        aria-hidden="true"
        className="liquid-drag__canvas"
        style={{ visibility: fallback ? "hidden" : "visible" }}
      />
      {fallback && (
        <div className="liquid-drag__fallback" aria-hidden="true">
          <span
            style={{
              fontFamily,
              fontWeight,
              color: item.color || "#f5f5f7",
              fontSize: `min(${titleSize * 8.2}cqw, ${titleSize * 15}cqh)`,
            }}
          >
            {item.title}
          </span>
          <img
            alt=""
            src={item.image}
            draggable={false}
            style={{
              transform: `translate(-50%, -50%) scale(${imageSize * (item.imageScale ?? 1)})`,
            }}
          />
        </div>
      )}
      <span className="liquid-drag__status" aria-live="polite" aria-atomic="true">
        {index + 1} of {count}. {item.title} {item.alt}
      </span>
      {showArrows &&
        count > 1 &&
        [-1, 1].map((step) => (
          <button
            key={step}
            type="button"
            className={`liquid-drag__arrow liquid-drag__${step < 0 ? "prev" : "next"}`}
            aria-label={step < 0 ? "ม็อดก่อนหน้า" : "ม็อดถัดไป"}
            disabled={!loop && (index + step < 0 || index + step >= count)}
            onClick={() => controls.current?.go(step)}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              style={{ transform: step < 0 ? "rotate(180deg)" : undefined }}
            >
              <path d="M5 12h14m-6-6 6 6-6 6" />
            </svg>
          </button>
        ))}
    </div>
  );
}

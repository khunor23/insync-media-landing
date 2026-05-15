"use client";

import { useEffect, useRef } from "react";

const VERT = `
attribute vec2 a_position;
void main(){ gl_Position = vec4(a_position, 0.0, 1.0); }
`;

const FRAG = `
precision highp float;
uniform vec2  u_resolution;
uniform vec2  u_mouseSmooth;
uniform float u_time;
uniform vec4  u_click;
uniform float u_intensity;
uniform float u_speed;
uniform int   u_palette;

vec3 PAL(float t){
  t = clamp(t, 0.0, 1.0);
  vec3 a, b, c, d;
  if (u_palette == 0){
    a = vec3(0.012, 0.020, 0.055);
    b = vec3(0.118, 0.251, 0.686);
    c = vec3(0.231, 0.510, 0.965);
    d = vec3(0.800, 1.000, 0.000);
  } else if (u_palette == 1){
    a = vec3(0.030, 0.010, 0.045);
    b = vec3(0.420, 0.080, 0.380);
    c = vec3(1.000, 0.360, 0.100);
    d = vec3(1.000, 0.940, 0.700);
  } else if (u_palette == 2){
    a = vec3(0.018, 0.030, 0.055);
    b = vec3(0.050, 0.330, 0.380);
    c = vec3(0.300, 0.850, 0.760);
    d = vec3(0.800, 1.000, 0.000);
  } else {
    a = vec3(0.020); b = vec3(0.140); c = vec3(0.560); d = vec3(0.960);
  }
  if (t < 0.45) return mix(a, b, t / 0.45);
  if (t < 0.80) return mix(b, c, (t - 0.45) / 0.35);
  return mix(c, d, (t - 0.80) / 0.20);
}

vec2 hash22(vec2 p){
  p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
  return -1.0 + 2.0 * fract(sin(p) * 43758.5453);
}
float noise2(vec2 p){
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(dot(hash22(i),               f),
                 dot(hash22(i + vec2(1, 0)),  f - vec2(1, 0)), u.x),
             mix(dot(hash22(i + vec2(0, 1)),  f - vec2(0, 1)),
                 dot(hash22(i + vec2(1, 1)),  f - vec2(1, 1)), u.x), u.y);
}
float fbm(vec2 p){
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++){
    v += a * noise2(p);
    p *= 2.0; a *= 0.5;
  }
  return v;
}
vec2 toUV(vec2 fc){
  return (fc - 0.5 * u_resolution) / min(u_resolution.x, u_resolution.y);
}

void main(){
  vec2 uv = toUV(gl_FragCoord.xy);
  vec2 m  = toUV(u_mouseSmooth);

  float t = u_time * 0.45 * u_speed;
  vec2 p = uv * 2.4 + vec2(t * 0.9, t * 0.35);

  float h = fbm(p + vec2(0.0, t * 0.5));

  float md = length(uv - m);
  h += 0.55 * exp(-md * md * 7.0) * u_intensity;

  vec2 cuv = toUV(u_click.xy);
  float cd  = length(uv - cuv);
  float age = u_click.z;
  h += sin(cd * 22.0 - age * 7.0) * exp(-cd * 1.8) * exp(-age * 0.9) * u_click.w * 0.55;

  float contour = abs(fract(h * 10.0) - 0.5);
  float lines = smoothstep(0.07, 0.0, contour);

  float val = 0.12 + h * 0.55 + lines * 0.45;
  vec3 col = PAL(val);

  vec2 g = uv * 14.0;
  vec2 gf = abs(fract(g) - 0.5);
  float grid = smoothstep(0.485, 0.5, max(gf.x, gf.y));
  col += PAL(0.7) * grid * 0.06;

  col += PAL(1.0) * smoothstep(0.012, 0.0, contour) * 0.35;

  col *= 1.0 - 0.32 * dot(uv, uv);

  gl_FragColor = vec4(col, 1.0);
}
`;

type Props = {
  palette?: 0 | 1 | 2 | 3;
  intensity?: number;
  speed?: number;
};

export function TerrainBackground({
  palette = 0,
  intensity = 1.0,
  speed = 0.8,
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", {
      antialias: false,
      alpha: false,
      premultipliedAlpha: false,
    });
    if (!gl) {
      canvas.style.background =
        "linear-gradient(135deg,#050810 0%,#1e40af 100%)";
      return;
    }

    const compile = (src: string, type: number) => {
      const s = gl.createShader(type);
      if (!s) return null;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
        console.error(gl.getShaderInfoLog(s));
        return null;
      }
      return s;
    };

    const v = compile(VERT, gl.VERTEX_SHADER);
    const f = compile(FRAG, gl.FRAGMENT_SHADER);
    if (!v || !f) return;
    const prog = gl.createProgram();
    if (!prog) return;
    gl.attachShader(prog, v);
    gl.attachShader(prog, f);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      console.error("Link error:", gl.getProgramInfoLog(prog));
      return;
    }

    const loc = {
      pos: gl.getAttribLocation(prog, "a_position"),
      resolution: gl.getUniformLocation(prog, "u_resolution"),
      mouseSmooth: gl.getUniformLocation(prog, "u_mouseSmooth"),
      time: gl.getUniformLocation(prog, "u_time"),
      click: gl.getUniformLocation(prog, "u_click"),
      intensity: gl.getUniformLocation(prog, "u_intensity"),
      speed: gl.getUniformLocation(prog, "u_speed"),
      palette: gl.getUniformLocation(prog, "u_palette"),
    };

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW,
    );

    const state = {
      mouse: [0, 0] as [number, number],
      mouseSmooth: [0, 0] as [number, number],
      click: { x: 0, y: 0, time: -10000 },
      start: performance.now(),
    };

    const dpr = () => Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const r = dpr();
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.round(rect.width * r));
      canvas.height = Math.max(1, Math.round(rect.height * r));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();

    state.mouse[0] = state.mouseSmooth[0] = canvas.width * 0.5;
    state.mouse[1] = state.mouseSmooth[1] = canvas.height * 0.5;

    const ro = new ResizeObserver(() => resize());
    ro.observe(canvas);

    const onMove = (e: PointerEvent) => {
      const r = dpr();
      const rect = canvas.getBoundingClientRect();
      state.mouse[0] = (e.clientX - rect.left) * r;
      state.mouse[1] = (rect.height - (e.clientY - rect.top)) * r;
    };
    const onDown = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      )
        return;
      const r = dpr();
      state.click = {
        x: (e.clientX - rect.left) * r,
        y: (rect.height - (e.clientY - rect.top)) * r,
        time: performance.now(),
      };
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown);

    let raf = 0;
    let mounted = true;
    let visible = true;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visible = entry.isIntersecting;
        }
      },
      { threshold: 0 },
    );
    io.observe(canvas);

    const loop = () => {
      if (!mounted) return;

      if (visible) {
        const now = performance.now();
        const t = (now - state.start) / 1000;

        state.mouseSmooth[0] +=
          (state.mouse[0] - state.mouseSmooth[0]) * 0.12;
        state.mouseSmooth[1] +=
          (state.mouse[1] - state.mouseSmooth[1]) * 0.12;

        const age = (now - state.click.time) / 1000;
        const strength = age < 3.0 ? 1.0 : 0.0;

        gl.useProgram(prog);
        gl.bindBuffer(gl.ARRAY_BUFFER, buf);
        gl.enableVertexAttribArray(loc.pos);
        gl.vertexAttribPointer(loc.pos, 2, gl.FLOAT, false, 0, 0);

        gl.uniform2f(loc.resolution, canvas.width, canvas.height);
        gl.uniform2f(
          loc.mouseSmooth,
          state.mouseSmooth[0],
          state.mouseSmooth[1],
        );
        gl.uniform1f(loc.time, t);
        gl.uniform4f(loc.click, state.click.x, state.click.y, age, strength);
        gl.uniform1f(loc.intensity, intensity);
        gl.uniform1f(loc.speed, speed);
        gl.uniform1i(loc.palette, palette | 0);

        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      }

      raf = requestAnimationFrame(loop);
    };
    loop();

    return () => {
      mounted = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      gl.deleteProgram(prog);
      gl.deleteShader(v);
      gl.deleteShader(f);
      gl.deleteBuffer(buf);
    };
  }, [palette, intensity, speed]);

  return <canvas ref={canvasRef} className="terrain-canvas" aria-hidden />;
}

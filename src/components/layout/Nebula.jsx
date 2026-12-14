import { useEffect, useRef } from 'react';

// Painted nebula + a slowly turning spiral galaxy, drawn by a fragment shader.
// It renders at reduced resolution (the soft look hides it) and about 30 fps to stay light.
const VERT = `
attribute vec2 p;
void main() { gl_Position = vec4(p, 0.0, 1.0); }
`;

const FRAG = `
precision mediump float;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uMouse;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  mat2 m = mat2(1.6, 1.2, -1.2, 1.6);
  for (int i = 0; i < 5; i++) { v += a * noise(p); p = m * p; a *= 0.5; }
  return v;
}
mat2 rot(float a) { float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
  uv += uMouse * 0.015;
  float t = uTime;

  // deep space base: navy at the edges, indigo towards the middle
  vec3 col = mix(vec3(0.016, 0.024, 0.09), vec3(0.05, 0.06, 0.2), smoothstep(1.3, 0.0, length(uv * vec2(0.8, 1.1))));

  // drifting nebula clouds (domain-warped noise)
  vec2 q = uv * 1.5 + vec2(t * 0.006, -t * 0.004);
  vec2 w = vec2(fbm(q + vec2(1.7, 9.2)), fbm(q + vec2(8.3, 2.8)));
  float n = fbm(q + 1.8 * w + t * 0.01);
  float mask = smoothstep(0.35, 0.85, fbm(uv * 0.9 + vec2(4.0, 1.0) - t * 0.003));
  vec3 indigo = vec3(0.17, 0.19, 0.58);
  vec3 violet = vec3(0.45, 0.32, 0.86);
  vec3 blue = vec3(0.2, 0.45, 0.85);
  vec3 neb = mix(indigo, blue, smoothstep(0.3, 0.7, w.x));
  neb = mix(neb, violet, smoothstep(0.45, 0.8, w.y));
  col += neb * pow(n, 2.2) * (0.35 + 0.9 * mask);
  // darker dust lanes
  col *= 1.0 - 0.35 * smoothstep(0.55, 0.8, fbm(q * 2.3 - w));

  // spiral galaxy, upper right, tilted and slowly turning
  vec2 g = uv - vec2(0.38, 0.1);
  g = rot(-0.55) * g;
  g.y *= 1.9;
  g *= 0.8;
  float r = length(g);
  float a = atan(g.y, g.x) + t * 0.025;
  float arms = 0.5 + 0.5 * sin(2.0 * a - log(r + 0.001) * 5.5 + fbm(g * 6.0) * 2.0);
  float disk = exp(-r * 2.4);
  float spiral = pow(arms, 2.5) * disk * (0.55 + 0.6 * fbm(g * 9.0 + t * 0.02));
  vec3 armCol = mix(vec3(0.55, 0.5, 1.0), vec3(0.95, 0.7, 0.95), exp(-r * 6.0));
  col += armCol * spiral * 0.95;
  col += vec3(1.0, 0.9, 0.97) * exp(-r * 11.0) * 1.0;   // bright core
  col += vec3(0.62, 0.55, 1.0) * exp(-r * 3.5) * 0.18;   // halo

  // vignette keeps the edges dark so text stays readable
  col *= mix(0.55, 1.0, smoothstep(1.25, 0.3, length(uv)));
  gl_FragColor = vec4(col, 1.0);
}
`;

export default function Nebula({ still = false, scale = 0.5 }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas?.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' });
    if (!gl) return;
    const compile = (type, src) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram();
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'p');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const uRes = gl.getUniformLocation(prog, 'uRes');
    const uTime = gl.getUniformLocation(prog, 'uTime');
    const uMouse = gl.getUniformLocation(prog, 'uMouse');

    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    const onMove = e => {
      mouse.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.ty = -(e.clientY / window.innerHeight - 0.5) * 2;
    };

    const resize = () => {
      const w = Math.max(1, Math.round(window.innerWidth * scale));
      const h = Math.max(1, Math.round(window.innerHeight * scale));
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
      gl.uniform2f(uRes, w, h);
    };

    // Start partway in so the first frame already looks settled.
    const t0 = performance.now() - 40000;
    let raf = 0;
    let last = 0;
    const draw = now => {
      mouse.x += (mouse.tx - mouse.x) * 0.05;
      mouse.y += (mouse.ty - mouse.y) * 0.05;
      gl.uniform1f(uTime, (now - t0) / 1000);
      gl.uniform2f(uMouse, mouse.x, mouse.y);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const loop = now => {
      raf = requestAnimationFrame(loop);
      if (now - last < 33) return;
      last = now;
      draw(now);
    };

    resize();
    if (still) draw(performance.now());
    else {
      raf = requestAnimationFrame(loop);
      window.addEventListener('pointermove', onMove, { passive: true });
    }
    const onResize = () => {
      resize();
      if (still) draw(performance.now());
    };
    window.addEventListener('resize', onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onMove);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    };
  }, [still, scale]);

  return <canvas ref={ref} className="sky-nebula" />;
}

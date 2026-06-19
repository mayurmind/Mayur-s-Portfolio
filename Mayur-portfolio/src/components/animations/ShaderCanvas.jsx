import React, { useEffect, useRef } from 'react';

const VERT = `
attribute vec2 a_position;
varying vec2 v_uv;
void main() {
  v_uv = a_position * 0.5 + 0.5;
  gl_Position = vec4(a_position, 0.0, 1.0);
}`;

const FRAG = `
precision highp float;
uniform float u_time;
uniform vec2  u_resolution;
uniform vec2  u_mouse;
varying vec2  v_uv;

vec3 hash3(vec2 p) {
  vec3 q = vec3(dot(p, vec2(127.1, 311.7)),
                dot(p, vec2(269.5, 183.3)),
                dot(p, vec2(419.2, 371.9)));
  return fract(sin(q) * 43758.5453);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(dot(hash3(i + vec2(0,0)).xy, f - vec2(0,0)),
                 dot(hash3(i + vec2(1,0)).xy, f - vec2(1,0)), u.x),
             mix(dot(hash3(i + vec2(0,1)).xy, f - vec2(0,1)),
                 dot(hash3(i + vec2(1,1)).xy, f - vec2(1,1)), u.x), u.y);
}

void main() {
  vec2 uv = v_uv;
  vec2 mouse = u_mouse / u_resolution;

  float t = u_time * 0.25;

  float n1 = noise(uv * 4.0 + vec2(t * 0.8, t * 0.4));
  float n2 = noise(uv * 8.0 - vec2(t * 0.5, t * 0.9));
  float n3 = noise(uv * 2.0 + vec2(-t * 0.3, t * 0.6));

  float pattern = n1 * 0.5 + n2 * 0.3 + n3 * 0.2;
  pattern = pattern * 0.5 + 0.5;

  float dist = distance(uv, mouse);
  float glow = smoothstep(0.35, 0.0, dist) * 0.35;

  vec3 dark   = vec3(0.07, 0.03, 0.01);
  vec3 mid    = vec3(0.12, 0.06, 0.02);
  vec3 accent = vec3(0.87, 0.30, 0.02);

  vec3 col = mix(dark, mid, pattern);
  col = mix(col, accent, glow + pattern * 0.06);

  gl_FragColor = vec4(col, 1.0);
}`;

function compileShader(gl, type, src) {
  const s = gl.createShader(type);
  gl.shaderSource(s, src);
  gl.compileShader(s);
  return s;
}

export default function ShaderCanvas({ className = '' }) {
  const canvasRef = useRef(null);
  const rafRef    = useRef(null);
  const mouseRef  = useRef({ x: 0.5, y: 0.5 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    if (!gl) return;

    const prog = gl.createProgram();
    gl.attachShader(prog, compileShader(gl, gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compileShader(gl, gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER,
      new Float32Array([-1,-1, 1,-1, -1,1, 1,1]),
      gl.STATIC_DRAW);

    const pos = gl.getAttribLocation(prog, 'a_position');
    gl.enableVertexAttribArray(pos);
    gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0);

    const uTime  = gl.getUniformLocation(prog, 'u_time');
    const uRes   = gl.getUniformLocation(prog, 'u_resolution');
    const uMouse = gl.getUniformLocation(prog, 'u_mouse');

    function resize() {
      canvas.width  = canvas.clientWidth  || 1280;
      canvas.height = canvas.clientHeight || 720;
    }

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();

    function onMouseMove(e) {
      const r = canvas.getBoundingClientRect();
      mouseRef.current = {
        x: (e.clientX - r.left) / r.width  * canvas.width,
        y: (1 - (e.clientY - r.top) / r.height) * canvas.height,
      };
    }
    window.addEventListener('mousemove', onMouseMove);

    function render(t) {
      resize();
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform1f(uTime,  t * 0.001);
      gl.uniform2f(uRes,   canvas.width, canvas.height);
      gl.uniform2f(uMouse, mouseRef.current.x, mouseRef.current.y);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      rafRef.current = requestAnimationFrame(render);
    }
    rafRef.current = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('mousemove', onMouseMove);
      ro.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={{ display: 'block', width: '100%', height: '100%' }}
    />
  );
}

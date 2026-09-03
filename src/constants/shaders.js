export const PLASMA_VERTEX_SHADER = `
attribute vec2 position;
void main() {
  gl_Position = vec4(position, 0.0, 1.0);
}
`

export const PLASMA_FRAGMENT_SHADER = `
precision highp float;

uniform vec2  u_resolution;
uniform float u_time;

const vec3 NAVY   = vec3(0.043, 0.055, 0.180);
const vec3 BLUE   = vec3(0.000, 0.078, 0.545);
const vec3 RED    = vec3(0.843, 0.039, 0.251);
const vec3 YELLOW = vec3(1.000, 0.804, 0.000);
const vec3 SILVER = vec3(0.780, 0.816, 0.870);

vec2 hash(vec2 p) {
  p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
  return -1.0 + 2.0 * fract(sin(p) * 43758.5453123);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(dot(hash(i + vec2(0.0, 0.0)), f - vec2(0.0, 0.0)),
        dot(hash(i + vec2(1.0, 0.0)), f - vec2(1.0, 0.0)), u.x),
    mix(dot(hash(i + vec2(0.0, 1.0)), f - vec2(0.0, 1.0)),
        dot(hash(i + vec2(1.0, 1.0)), f - vec2(1.0, 1.0)), u.x),
    u.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 rot = mat2(1.6, 1.2, -1.2, 1.6);
  for (int i = 0; i < 6; i++) {
    v += a * noise(p);
    p = rot * p;
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_resolution.xy;
  vec2 p = (gl_FragCoord.xy - 0.5 * u_resolution.xy) / u_resolution.y;
  p *= 1.7;

  float t = u_time * 0.08;

  float warp = 3.5;

  vec2 q = vec2(
    fbm(p + t),
    fbm(p + vec2(5.2, 1.3) - t)
  );

  vec2 r = vec2(
    fbm(p + warp * q + vec2(1.7, 9.2) + 0.15 * u_time),
    fbm(p + warp * q + vec2(8.3, 2.8) - 0.12 * u_time)
  );

  float f = fbm(p + 3.2 * r);
  f = f * 0.5 + 0.5;

  vec2 hot = vec2(0.7 * sin(u_time * 0.11), 0.5 * cos(u_time * 0.09));
  float glow = smoothstep(0.55, 0.0, length(p - hot));

  vec3 col = NAVY;
  col = mix(col, BLUE,   smoothstep(0.15, 0.55, f + 0.25 * q.x));
  col = mix(col, RED,    smoothstep(0.44, 0.84, f + 0.30 * r.y));
  col = mix(col, YELLOW, smoothstep(0.70, 1.02, f + 0.32 * length(r) + 0.35 * glow));

  float ridge = smoothstep(0.52, 0.94, length(q));
  col = mix(col, SILVER, ridge * 0.22);

  float vig = smoothstep(1.25, 0.25, length(uv - 0.5));
  col *= 0.55 + 0.45 * vig;

  col *= 0.92 + 0.08 * sin(u_time * 0.6);

  gl_FragColor = vec4(col, 1.0);
}
`

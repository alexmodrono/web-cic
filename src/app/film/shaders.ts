// Full-screen triangle plus a compositing fragment shader.
// uMode: 0 = single clip, 1 = directional wipe with a crisp seam, 2 = zoom-through.
// Every effect is a pure function of uProgress so scrubbing backwards is exact.

export const VERTEX = `#version 300 es
const vec2 corners[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));
out vec2 vUv;
void main() {
  vec2 p = corners[gl_VertexID];
  vUv = vec2(p.x * 0.5 + 0.5, 0.5 - p.y * 0.5);
  gl_Position = vec4(p, 0.0, 1.0);
}`;

export const FRAGMENT = `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 outColor;
uniform sampler2D uA;
uniform sampler2D uB;
uniform vec2 uRes;
uniform vec2 uSizeA;
uniform vec2 uSizeB;
uniform float uScaleA;
uniform float uScaleB;
uniform float uProgress;
uniform int uMode;
uniform vec4 uGrade; // exposure, contrast, saturation, warmth

// object-fit: cover, centred, with an extra zoom.
vec2 cover(vec2 uv, vec2 size, float zoom) {
  float screen = uRes.x / uRes.y;
  float image = size.x / size.y;
  vec2 fit = image > screen ? vec2(screen / image, 1.0) : vec2(1.0, image / screen);
  return (uv - 0.5) * fit / zoom + 0.5;
}

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}

// One grade for every clip so separate generations read as one film.
vec3 grade(vec3 c) {
  c *= uGrade.x;
  c = (c - 0.5) * uGrade.y + 0.5;
  float l = dot(c, vec3(0.299, 0.587, 0.114));
  c = mix(vec3(l), c, uGrade.z);
  c *= vec3(1.0 + uGrade.w, 1.0, 1.0 - uGrade.w);
  return clamp(c, 0.0, 1.0);
}

// Radial blur by sampling along a zoom ramp; per-pixel jitter turns tap banding into fine grain.
vec4 zoomBlur(sampler2D tex, vec2 uv, vec2 size, float zoom, float spread) {
  vec4 acc = vec4(0.0);
  float jitter = hash(uv * uRes);
  for (int i = 0; i < 8; i++) {
    float t = (float(i) + jitter) / 8.0;
    acc += texture(tex, cover(uv, size, zoom * (1.0 + spread * t)));
  }
  return acc / 8.0;
}

void main() {
  vec2 uv = vUv;
  vec4 col;
  if (uMode == 1) {
    // Seam travels right to left, so the incoming clip grows in from the right.
    float e = smoothstep(0.0, 1.0, uProgress);
    float wave = sin(uv.y * 5.5 + 0.8) * 0.012 + (noise(uv * vec2(3.0, 18.0)) - 0.5) * 0.012;
    float seam = mix(1.08, -0.08, e);
    float x = uv.x + wave;
    float m = smoothstep(seam - 0.012, seam + 0.012, x);
    // Outgoing clip slides left; incoming clip arrives from the right. Both settle to rest.
    vec2 uvA = cover(uv + vec2(0.08 * e, 0.0), uSizeA, uScaleA * (1.0 + 0.1 * e));
    vec2 uvB = cover(uv - vec2(0.08 * (1.0 - e), 0.0), uSizeB, uScaleB * (1.0 + 0.1 * (1.0 - e)));
    // A little horizontal smear, strongest mid-wipe, sells the movement.
    float smear = 0.018 * sin(e * 3.14159);
    float jitter = hash(uv * uRes);
    vec4 a = vec4(0.0);
    vec4 b = vec4(0.0);
    for (int i = 0; i < 6; i++) {
      float t = (float(i) + jitter) / 6.0 - 0.5;
      a += texture(uA, uvA + vec2(smear * t, 0.0));
      b += texture(uB, uvB + vec2(smear * t, 0.0));
    }
    col = mix(a, b, m) / 6.0;
    float line = exp(-abs(x - seam) * 140.0);
    col.rgb *= 1.0 - 0.5 * line;
  } else if (uMode == 2) {
    float e = smoothstep(0.0, 1.0, uProgress);
    vec4 a = zoomBlur(uA, uv, uSizeA, uScaleA * (1.0 + 0.9 * e * e), 0.2 * e);
    vec4 b = zoomBlur(uB, uv, uSizeB, uScaleB * mix(1.45, 1.0, e), 0.14 * (1.0 - e));
    col = mix(a, b, smoothstep(0.3, 0.75, e));
    col.rgb *= 1.0 - 0.2 * sin(e * 3.14159);
  } else {
    col = texture(uA, cover(uv, uSizeA, uScaleA));
  }
  outColor = vec4(grade(col.rgb), 1.0);
}`;

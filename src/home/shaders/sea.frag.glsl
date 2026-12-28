uniform sampler2D uMaps;
uniform vec4 uArea;
uniform vec3 uSea, uTop;
uniform float uClouds;
varying vec3 vPlace;

vec2 slope(vec2 p) {
  return vec2(noise(p + vec2(0.3, 0.0)) - noise(p - vec2(0.3, 0.0)), noise(p + vec2(0.0, 0.3)) - noise(p - vec2(0.0, 0.3)));
}

void main() {
  vec2 map = (vPlace.xz - uArea.xy) / uArea.zw,
    edge = smoothstep(vec2(0.0), vec2(0.04), map) * smoothstep(vec2(0.0), vec2(0.04), 1.0 - map);
  float shore = texture2D(uMaps, (clamp(map, 0.002, 0.998) + 1.0) * 0.5).r * edge.x * edge.y,
    away = distance(vPlace, cameraPosition),
    fine = 1.0 - smoothstep(9.0, 30.0, away);
  vec3 sight = normalize(vPlace - cameraPosition);
  vec2 wave = slope(vPlace.xz * 0.55 + uTime * 0.05) * 0.05 + slope(vPlace.xz * 1.9 - uTime * 0.11) * 0.04;
  if (fine > 0.0) wave += slope(vPlace.xz * 9.0 + uTime * vec2(0.35, 0.2)) * 0.09 * fine;
  vec3 n = normalize(vec3(wave.x, 1.0, wave.y)),
    mirror = reflect(sight, n);
  float skim = pow(1.0 - max(dot(-sight, n), 0.0), 4.0),
    day = 1.0 - uNight,
    glitter = pow(max(dot(mirror, uSun), 0.0), 90.0) * 0.55 + pow(max(dot(mirror, uSun), 0.0), 12.0) * 0.07;
  vec3 colour = uSea * (0.62 + 0.5 * noise(vPlace.xz * 0.09) + 0.2 * noise(vPlace.xz * 0.3 + 5.0));
  colour += vec3(0.03, 0.17, 0.165) * pow(shore, 1.7) * (uSky * 1.5 + uSunColour * 0.16);
  colour = mix(colour, mix(uHaze, uTop, clamp(mirror.y * 1.6, 0.0, 1.0)), 0.04 + 0.62 * skim);
  if (uClouds > 0.0) colour *= 1.0 - 0.5 * uClouds * cloudAt(vPlace.xz + uSun.xz * 2.6);
  colour += uSunColour * glitter * mix(0.55, 1.0, day);
  gl_FragColor = vec4(finished(colour, away), 1.0);
}

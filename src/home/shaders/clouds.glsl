// thin clouds that drift over the sea and keep away from the land and the words
float cloudAt(vec2 p) {
  float away = length((p - vec2(-1.0, 1.0)) * vec2(1.0, 0.82)),
    words = smoothstep(8.0, 20.0, length((p - vec2(-22.0, 13.0)) * vec2(0.8, 1.0))),
    room = smoothstep(9.0, 19.0, away) * words;
  if (room == 0.0) return 0.0;
  mat2 turn = mat2(
     0.8,  0.6,
    -0.6,  0.8
  );
  vec2 q = p * vec2(0.15, 0.21) + vec2(uTime * 0.006, 0.0);
  float body = noise(q) * 0.5;
  q = turn * q * 2.1 + 4.0;
  body += noise(q) * 0.26;
  q = turn * q * 2.2 + 9.0;
  body += noise(q) * 0.14;
  q = turn * q * 2.3;
  body += noise(q) * 0.07 + noise(turn * q * 2.4) * 0.03;
  return pow(smoothstep(0.5, 0.86, body), 1.3) * room;
}

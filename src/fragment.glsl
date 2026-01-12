varying vec2 vUv;
varying float vElevation;
uniform float uColorChange;

void main() {
  vec4 c1 = vec4(1., 0.650, 0.776, 1.);
  vec4 c2 = vec4(1., 0.650, 0.776, .9);

  vec4 c3 = vec4(1., 0.9216, 0.8588, 1.);
  vec4 c4 = vec4(1., 0.9686, 0.9451, 1.);

  float v=smoothstep(-.14, .14, vElevation);
  vec4 mixRed = mix(c1, c2, v);
  vec4 mixYellow = mix(c3, c4, v);

  vec4 finalColor = mix(mixRed, mixYellow, uColorChange);
  gl_FragColor = finalColor;
}

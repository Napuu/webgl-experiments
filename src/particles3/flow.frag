varying vec4 dye;
void main() {
  float radius = length(gl_PointCoord - 0.5);
  float edge = min(0.18, 0.5 * fwidth(radius));
  float coverage = 1.0 - smoothstep(0.35 - edge, 0.35 + edge, radius);
  gl_FragColor = vec4(dye.rgb, dye.a * coverage);
}

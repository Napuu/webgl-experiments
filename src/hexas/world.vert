varying vec3 p;
varying vec3 n;
varying float face;
void main(){
  face = abs(normal.z);
  p = (modelMatrix * vec4(position,1.)).xyz;
  n = normalize(mat3(modelMatrix)*normal);
  gl_Position = projectionMatrix*viewMatrix*vec4(p,1.);
}

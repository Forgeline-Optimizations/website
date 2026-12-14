import type { Mesh } from './mesh.worker';
import { vertex, fragment, glowVertex, glowFragment } from './shaders';

function program(gl: WebGL2RenderingContext, vert: string, frag: string) {
  const program = gl.createProgram();
  if (!program) throw new Error('WebGL-programma niet beschikbaar');
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vert],
    [gl.FRAGMENT_SHADER, frag],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) throw new Error('WebGL-shader niet beschikbaar');
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    const reason = gl.getProgramInfoLog(program);
    gl.deleteProgram(program);
    throw new Error(reason || 'WebGL-programma kon niet worden gekoppeld');
  }
  const uniforms: Record<string, WebGLUniformLocation | null> = {};
  for (let i = 0; i < gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS); i++) {
    const name = gl.getActiveUniform(program, i)!.name;
    uniforms[name] = gl.getUniformLocation(program, name);
  }
  return { program, uniforms };
}

// De vonk beweegt met constante snelheid, ook waar de controlepunten dichter op elkaar liggen.
function sparkPosition(route: Mesh['route'], distance: number, turn: number[]) {
  const i = Math.max(
    1,
    route.findIndex((p) => p.distance >= distance),
  );
  const l = route[i - 1],
    r = route[i];
  const t = (distance - l.distance) / (r.distance - l.distance);
  const x = l.x + (r.x - l.x) * t - 500;
  const y = 420 - (l.y + (r.y - l.y) * t);
  const z = l.z + (r.z - l.z) * t;
  return [0, 1, 2].map((j) => turn[j] * x + turn[j + 3] * y + turn[j + 6] * z);
}

export function createRenderer(gl: WebGL2RenderingContext, { vertices, indices, route }: Mesh) {
  const solid = program(gl, vertex, fragment);
  const glow = program(gl, glowVertex, glowFragment);
  const vao = gl.createVertexArray();
  gl.bindVertexArray(vao);
  const positions = gl.createBuffer();
  const triangles = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, positions);
  gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, triangles);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW);
  // 13 floats per punt: positie, normaal, raaklijn en vier materiaaleigenschappen.
  for (let i = 0; i < 4; i++) {
    gl.enableVertexAttribArray(i);
    gl.vertexAttribPointer(i, i === 3 ? 4 : 3, gl.FLOAT, false, 52, 12 * i);
  }
  gl.enable(gl.DEPTH_TEST);
  gl.enable(gl.CULL_FACE);
  gl.blendFuncSeparate(gl.ONE, gl.ONE, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  const count = indices.length;
  const length = route[route.length - 1].distance;

  function draw(time: number, mouseX: number, mouseY: number) {
    const w = gl.drawingBufferWidth,
      h = gl.drawingBufferHeight;
    const scale = Math.min(w / 1050, h / 890) * 2;
    gl.viewport(0, 0, w, h);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

    const yaw = mouseX * 0.135 + 0.065 * Math.sin(time * 0.68);
    const pitch = -mouseY * 0.09 + 0.028 * Math.sin(time * 0.9);
    const c = Math.cos(yaw),
      s = Math.sin(yaw),
      a = Math.cos(pitch),
      b = Math.sin(pitch);
    const turn = [c, s * b, -s * a, 0, a, b, s, -c * b, c * a];
    const phase = (time / 7.6 + 0.52) % 1;
    const distance = phase * length;
    const power = Math.min(1, Math.min(phase, 1 - phase) * 12);
    const spark = sparkPosition(route, distance, turn);

    function use({ program, uniforms }: typeof solid) {
      gl.useProgram(program);
      gl.uniform2f(uniforms.scale, scale / w, scale / h);
      gl.uniform1f(uniforms.lift, 6 * Math.sin(time * 1.1));
      gl.uniform1f(uniforms.power, power);
      gl.uniform3fv(uniforms.spark, spark);
    }
    use(solid);
    gl.uniformMatrix3fv(solid.uniforms.turn, false, turn);
    gl.uniform1f(solid.uniforms.travel, distance);
    gl.uniform2f(solid.uniforms.mouse, mouseX, mouseY);
    gl.drawElements(gl.TRIANGLES, count, gl.UNSIGNED_INT, 0);

    gl.enable(gl.BLEND);
    gl.depthMask(false);
    use(glow);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.disable(gl.BLEND);
    gl.depthMask(true);
  }

  function dispose() {
    gl.deleteBuffer(positions);
    gl.deleteBuffer(triangles);
    gl.deleteVertexArray(vao);
    gl.deleteProgram(solid.program);
    gl.deleteProgram(glow.program);
  }

  return { draw, dispose };
}

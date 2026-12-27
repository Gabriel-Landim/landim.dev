const FRAGMENTO = `precision mediump float;uniform float t;uniform vec2 r;
void main(){vec2 p=(gl_FragCoord.xy*2.-r)/min(r.x,r.y);vec2 q=p;
for(float i=1.;i<4.;i++){q.x+=.55/i*sin(i*1.7*q.y+t*.35);q.y+=.45/i*cos(i*1.5*q.x+t*.27);}
vec3 c=vec3(.015,.02,.08);
c+=vec3(0.,.75,.5)*pow(.5+.5*sin(q.x*2.+q.y),6.)*.55;
c+=vec3(.05,.45,1.)*pow(.5+.5*sin(q.y*2.3-t*.2),5.)*.55;
c+=vec3(.5,.15,.95)*pow(.5+.5*cos(q.x*1.6-q.y*1.4+t*.15),5.)*.55;
c*=1.-.28*dot(p,p)*.35;gl_FragColor=vec4(c,1.);}`

export function criarAurora(alvo: HTMLCanvasElement) {
  const tela = document.createElement('canvas')
  const gl = tela.getContext('webgl')
  alvo.before(tela)
  const remover = () => tela.remove()
  const prog = gl?.createProgram()
  if (!gl || !prog) return { desenhar: (_w: number, _h: number, _t: number) => {}, remover }
  const fontes: [number, string][] = [
    [gl.VERTEX_SHADER, 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'],
    [gl.FRAGMENT_SHADER, FRAGMENTO],
  ]
  for (const [tipo, fonte] of fontes) {
    const sh = gl.createShader(tipo)!
    gl.shaderSource(sh, fonte); gl.compileShader(sh); gl.attachShader(prog, sh)
  }
  gl.linkProgram(prog); gl.useProgram(prog)
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)
  const uT = gl.getUniformLocation(prog, 't'), uR = gl.getUniformLocation(prog, 'r')
  return {
    remover,
    desenhar(W: number, H: number, t: number) {
      const w = Math.ceil(W * 0.4), h = Math.ceil(H * 0.4)
      if (tela.width !== w || tela.height !== h) { tela.width = w; tela.height = h; gl.viewport(0, 0, w, h) }
      gl.uniform2f(uR, w, h); gl.uniform1f(uT, t); gl.drawArrays(gl.TRIANGLES, 0, 3)
    },
  }
}

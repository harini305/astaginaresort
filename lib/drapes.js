// "Cabana drapes": a row of lit white drapes carries the next photo across the screen, then hangs flat and becomes it.
const V = `#version 300 es
in vec3 a; uniform float N,w,p,tie,t,wind,side,mx,ms; out vec2 uv; out float sl,fo,pk;
void main(){
  float u=(a.z+a.x)/N, v=a.y, o=side>0.?u:1.-u;
  float flat_=smoothstep(.56+.2*o,.8+.2*o,p); fo=1.-flat_;
  float g=(v-.6)/.24; pk=tie*fo*exp(-g*g);
  float U=(a.z+.5+(a.x-.5)*(1.-pk))/N;
  float x=side>0.?1.-w*(1.-U):w*U;
  float ph=u*N*15.7+.5*sin(t*.8+v*2.4);
  float A=.03*fo*(1.+.7*pk);
  x+=fo*v*v*(.012*sin(t*1.2+a.z*1.3)+wind*.05*sin(t*1.9+u*5.))*(.25+w);
  float d=x-mx; x+=fo*ms*.05*v*exp(-d*d*30.)*sign(d+.0001);
  float z=A*sin(ph)+fo*v*(.05+wind*.1)*sin(t*1.05+u*7.)*w;
  sl=cos(ph)*fo;
  float y=v*(1.-.05*fo+.012*fo*sin(ph*.5));
  float k=1./(1.-z); uv=vec2(u,1.-v);
  gl_Position=vec4((x*2.-1.)*k,(1.-y*2.)*mix(1.,k,v),0.,1.);
}`;
const F = `#version 300 es
precision highp float; in vec2 uv; in float sl,fo,pk; uniform sampler2D im; uniform vec2 sc; uniform float white; out vec4 c;
void main(){
  vec3 q=texture(im,.5+(uv-.5)*sc).rgb;
  q=mix(q,vec3(.95,.955,.94),fo*white);
  q*=1.+sl*.24-fo*.05-pk*.2*(1.-sl);
  float al=1.-fo*.05; c=vec4(clamp(q,0.,1.)*al,al);
}`;
const ease = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
export const WAYS = [{ N: 5, side: 1, wind: 0.5 }, { N: 7, side: -1, wind: 0.8 }, { N: 4, side: 1, wind: 0.35 }, { N: 6, side: -1, wind: 1 }];

export function drapes(cv, onState) {
  const gl = cv.getContext('webgl2', { alpha: true, antialias: true, premultipliedAlpha: true, powerPreference: 'high-performance' });
  if (!gl) return null;
  const pr = gl.createProgram();
  for (const [k, s] of [[gl.VERTEX_SHADER, V], [gl.FRAGMENT_SHADER, F]]) { const h = gl.createShader(k); gl.shaderSource(h, s); gl.compileShader(h); gl.attachShader(pr, h); }
  gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { console.error(gl.getProgramInfoLog(pr)); return null; }
  gl.useProgram(pr);
  const U = {}; ['N', 'w', 'p', 'tie', 't', 'wind', 'side', 'mx', 'ms', 'sc', 'white'].forEach((n) => { U[n] = gl.getUniformLocation(pr, n); });
  const C = 44, R = 22, vs = [], ix = [], first = [];
  for (let k = 0; k < 7; k++) {
    const b = vs.length / 3; first.push(ix.length);
    for (let r = 0; r <= R; r++) for (let c = 0; c <= C; c++) vs.push(c / C, r / R, k);
    for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) { const i = b + r * (C + 1) + c; ix.push(i, i + 1, i + C + 1, i + 1, i + C + 2, i + C + 1); }
  }
  const per = first[1];
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(vs), gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(ix), gl.STATIC_DRAW);
  const at = gl.getAttribLocation(pr, 'a'); gl.enableVertexAttribArray(at); gl.vertexAttribPointer(at, 3, gl.FLOAT, false, 0, 0);
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  let tex = null, size = [1, 1], way = WAYS[0], p = 0, run = false, raf = 0, last = 0, t = 0, mx = 2, ms = 0, play = 0, dead = false, done = null;
  const fit = () => { const d = Math.min(devicePixelRatio || 1, 1.5); cv.width = cv.clientWidth * d; cv.height = cv.clientHeight * d; gl.viewport(0, 0, cv.width, cv.height); };
  const frame = (now) => {
    raf = 0; if (!run || dead) return;
    const dt = Math.min(0.05, (now - last) / 1000 || 0.016); last = now; t += dt; ms *= 0.96;
    if (play) { p += (play * dt) / 2.2; if (p >= 1) { p = 1; play = 0; } if (p <= 0) { p = 0; play = 0; } }
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    if (tex) {
      const r = way.side > 0 ? (cv.clientWidth < 700 ? 0 : 0.13) : 0, w = r + (1 - r) * ease(Math.min(1, p / 0.8));
      const ca = cv.width / cv.height, ia = size[0] / size[1];
      if (w > 0.002) {
        gl.uniform1f(U.N, way.N); gl.uniform1f(U.w, w); gl.uniform1f(U.p, p); gl.uniform1f(U.t, t); gl.uniform1f(U.wind, way.wind); gl.uniform1f(U.side, way.side);
        gl.uniform1f(U.tie, 0.5 * Math.sin(Math.PI * Math.min(1, p / 0.85))); gl.uniform1f(U.mx, mx); gl.uniform1f(U.ms, ms);
        gl.uniform1f(U.white, 0.3 + 0.5 * Math.max(0, 1 - p * 3)); gl.uniform2f(U.sc, Math.min(1, ca / ia), Math.min(1, ia / ca));
        gl.drawElements(gl.TRIANGLES, per * way.N, gl.UNSIGNED_SHORT, 0);
      }
      if (p === 1 && done) { const f = done; done = null; f(); }
    }
    raf = requestAnimationFrame(frame);
  };
  const go = () => { if (run && !raf && !dead) { last = performance.now(); raf = requestAnimationFrame(frame); } };
  const ro = new ResizeObserver(fit); ro.observe(cv); fit();
  return {
    async load(url, i) {
      const b = await createImageBitmap(await (await fetch(url)).blob(), { imageOrientation: 'flipY' });
      if (dead) return;
      const n = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, n);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, b);
      for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
      if (tex) gl.deleteTexture(tex);
      tex = n; size = [b.width, b.height]; b.close(); way = WAYS[i % WAYS.length]; p = 0; play = 0;
    },
    draw(f) { done = f; play = 1; }, back() { play = -2; done = null; },
    pull(v) { play = 0; p = Math.max(0, Math.min(0.75, v)); }, get p() { return p; }, get side() { return way.side; }, get ready() { return !!tex; },
    stir(x, v) { mx = x; ms = Math.min(1, ms + v); },
    run(v) { run = v; go(); },
    stop() { dead = true; cancelAnimationFrame(raf); ro.disconnect(); if (tex) gl.deleteTexture(tex); gl.deleteProgram(pr); },
  };
}

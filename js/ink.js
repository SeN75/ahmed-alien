/* مشهد واحد: رسمة أحمد حبرًا، ثم تنكشف ألوانها تحت إصبعك، ثم تصحى.
   الحركة إزاحة لبكسلات الرسمة نفسها فقط، بدون رسم جديد. */
window.Ink = function (cv, reduce) {
  var gl = cv.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' });
  if (!gl) return null;
  var VS = '#version 300 es\nin vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
  var FS = '#version 300 es\nprecision highp float;out vec4 O;uniform sampler2D s,k;uniform vec2 R,P;uniform vec4 Q;uniform float t,S,b,life,show,wake,hot;uniform vec2 m,g,W;uniform vec3 N;' +
    'uniform vec4 h[4];uniform float ha[4];uniform vec4 e1[2];uniform vec2 e2[2];uniform vec3 ir[2];uniform float cu[11],cl[11],cv,ar;' +
    'const vec3 V=vec3(.016,.071,.043),D=vec3(.055,.231,.141),G=vec3(.239,.863,.518),L=vec3(.486,1.,.698);' +
    'float el(vec2 p,vec4 q){vec2 d=(p-q.xy)/q.zw;return 1.-smoothstep(0.,1.,dot(d,d));}' +
    'vec2 warp(vec2 p){p.y+=life*.0035*sin(t*1.5)*smoothstep(1.,.3,p.y);p-=m*life*.012*el(p,vec4(.5,.4,.42,.4));' +
    'for(int i=0;i<4;i++){if(ha[i]!=0.){float w=el(p,h[i])*life,q=clamp((p.y-(h[i].y-h[i].w))/(2.*h[i].w),0.,1.),f=float(i)*1.7;p.x+=ha[i]*w*(.35+q)*(sin(t*1.25-p.y*7.+f)+.4*sin(t*2.3-p.y*15.+f));p.y+=ha[i]*.25*w*sin(t*1.6+p.x*9.+f);}}' +
    'for(int i=0;i<2;i++){vec4 e=e1[i];if(e.z>0.){float x=(p.x-e.x)/e.z;if(abs(x)<1.){float c=1.-x*x,B=e.y+e2[i].y*(p.x-e.x),u=B-e.w*c,l=B+e2[i].x*c,d=(e.w+e2[i].x)*.75*c+.0001;' +
    'if(cv>0.&&i==0){float A=0.,C=0.,Z=0.,q=(x*.5+.5)*10.;for(int j=0;j<11;j++){float n=abs(q-float(j)),w=n<.5?.75-n*n:(n<1.5?.5*(1.5-n)*(1.5-n):0.);A+=w*cu[j];C+=w*cl[j];Z+=w;}u=A/Z;l=C/Z;d=(l-u)*.6+.0001;}' +
    'float y=mix(u,l,b*.96);if(p.y>u-d&&p.y<y)p.y=(u-d)+(p.y-(u-d))*d/(y-u+d);' +
    'else if(p.y>=y&&p.y<l){vec2 q=(p-ir[i].xy)*vec2(1.,ar)/ir[i].z;float w=1.-smoothstep(1.,1.6,length(q)),E=smoothstep(0.,.22,(p.y-u)/(l-u))*smoothstep(0.,.16,(l-p.y)/(l-u));p-=g*ir[i].z*vec2(1.,1./ar)*w*E*life;}}}}return p;}' +
    'float edge(vec2 p){vec2 o=max(-p,p-1.);float x=max(o.x,o.y*W.y);return 1.-smoothstep(-W.x,.02,x);}' +
    'float hash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}' +
    'void main(){vec2 p=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y),c=(floor(p/S)+.5)*S,f=p-c;vec2 uc=(c-Q.xy)/Q.zw,u=(p-Q.xy)/Q.zw;' +
    'float d=distance(c,P)/S,ap=exp(-d*d/60.)*hot;' +
    'float wv=clamp(show*1.9-length((c-R*vec2(.3,.45))/R.y)*.9-hash(floor(p/S))*.15,0.,1.);' +
    'float ed=edge(uc);vec3 C=textureLod(s,clamp(warp(clamp(uc,0.,1.)),0.,1.),3.).rgb;float l=dot(C,vec3(.3,.59,.11));l=pow(clamp((l-N.x)/(N.y-N.x),0.,1.),N.z);l=mix(l,smoothstep(.05,.9,l),.6);' +
    'float r=sqrt(l)*.74*S*ed*wv*(1.+.35*ap);' +
    /* نقاط الخلفية الخافتة تتنفس */
    'float n=.09*S*(1.+.8*sin(c.x*.011+c.y*.017+t*.7))+ap*.16*S;float q=length(f);vec3 mood=textureLod(s,clamp(uc,.04,.96),6.).rgb,bd=mix(D,mood*.75+.03,clamp((wake*2.2-d*S/R.y)*4.,0.,1.)*step(.0001,wake)*wv);n*=1.+.7*wake;vec3 col=mix(V,bd,1.-smoothstep(n-.7,n+.7,q));' +
    'vec3 inkc=mix(G,L,smoothstep(.35,1.,l));col=mix(col,inkc,1.-smoothstep(r-.8,r+.8,q));' +
    'float ma=texture(k,clamp(uc,0.,1.)).r*ed;' +
    'float rg=(wake*2.2-distance(c,P)/R.y)*4.;ma=max(ma,clamp(rg,0.,1.)*ed*step(.0001,wake));ma*=wv;' +
    'float H=ma*S*.8;vec3 art=texture(s,clamp(warp(clamp(u,0.,1.)),0.,1.)).rgb;col=mix(col,art,1.-smoothstep(H-.8,H+.8,q)*step(ma,.985));' +
    'float ring=exp(-pow(rg-.6,2.)*2.5)*step(.0001,wake)*step(wake,.999);col+=L*ring*.55*(1.-smoothstep(.2*S,.5*S,q));' +
    'O=vec4(col,1.);}';
  function sh(ty, src) { var o = gl.createShader(ty); gl.shaderSource(o, src); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(o)); return o; }
  var PR, cache; function boot() {
  cache = {}; PR = gl.createProgram(); gl.attachShader(PR, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(PR, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(PR); gl.useProgram(PR);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); var loc = gl.getAttribLocation(PR, 'a'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  T(0, true); T(1, false); gl.uniform1i(U('s'), 0); gl.uniform1i(U('k'), 1); }
  var U = function (n) { return n in cache ? cache[n] : (cache[n] = gl.getUniformLocation(PR, n)); };
  function T(unit, mip) { var x = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, x); [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T].forEach(function (w) { gl.texParameteri(gl.TEXTURE_2D, w, gl.CLAMP_TO_EDGE); }); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mip ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); return x; }
  boot();
  var MW = 108, MH = 135, mk = document.createElement('canvas'); mk.width = MW; mk.height = MH; var mx = mk.getContext('2d', { willReadFrequently: true }), dirty = true;
  var st = { show: 0, wake: 0, life: 0, hot: 0, px: -999, py: -999, g: [0, 0], m: [0, 0], blink: -1, next: 1e9, cast: null, rect: [0, 0, 1, 1], S: 9, dpr: 1, paused: false };
  function flat(a, i, j, z) { var o = []; for (var n = 0; n < z; n++) o = o.concat(a[n] ? a[n].slice(i, j) : Array(j - i).fill(0)); return new Float32Array(o); }
  st.clear = function () { mx.globalCompositeOperation = 'source-over'; mx.fillStyle = '#000'; mx.fillRect(0, 0, MW, MH); dirty = true; };
  st.brush = function (u, v, r) { var x = u * MW, y = v * MH, q = r * MW, gr = mx.createRadialGradient(x, y, q * .35, x, y, q); gr.addColorStop(0, '#fff'); gr.addColorStop(1, '#0000'); mx.globalCompositeOperation = 'lighten'; mx.fillStyle = gr; mx.save(); mx.beginPath(); mx.arc(x, y, q, 0, 7); mx.fill(); mx.restore(); dirty = true; };
  st.covered = function () { var d = mx.getImageData(0, 0, MW, MH).data, n = 0, a = 0; for (var i = 0; i < d.length; i += 64) { a++; if (d[i] > 120) n++; } return n / a; };
  var had = null; st.set = function (img, c) { had = [img, c];
    st.cast = c; gl.activeTexture(gl.TEXTURE0); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); gl.generateMipmap(gl.TEXTURE_2D);
    var x = document.createElement('canvas'); x.width = x.height = 16; st.iw = img.naturalWidth; st.ih = img.naturalHeight;
    gl.uniform1f(U('ar'), st.ih / st.iw); gl.uniform4fv(U('h'), flat(c.hair, 0, 4, 4)); gl.uniform1fv(U('ha'), flat(c.hair, 4, 5, 4)); gl.uniform4fv(U('e1'), flat(c.eyes, 0, 4, 2)); gl.uniform2fv(U('e2'), flat(c.eyes, 4, 6, 2)); gl.uniform3fv(U('ir'), flat(c.eyes, 6, 9, 2));
    gl.uniform1f(U('cv'), c.up ? 1 : 0); gl.uniform1fv(U('cu'), c.up || Array(11).fill(0)); gl.uniform1fv(U('cl'), c.lo || Array(11).fill(0)); st.layout();
  };
  st.layout = function () {
    var w = cv.clientWidth, h = cv.clientHeight, port = w < 860 && h > w * .9; st.dpr = Math.min(devicePixelRatio || 1, port ? 2 : 1.5); cv.width = w * st.dpr; cv.height = h * st.dpr;
    var ar = (st.ih || 5) / (st.iw || 4), W, H, x, y;
    if (port) { W = Math.max(w * 1.04, h * .66 / ar); H = W * ar; x = (w - W) / 2; y = 0; if (H > h * .74) y = -(H - h * .74) * .22; }
    else { H = Math.max(h * 1.06, w * .5 * ar); W = H / ar; if (W > w * .66) { W = w * .66; H = W * ar; } x = Math.max(-W * .04, w * .325 - W / 2); y = H > h ? -(H - h) * .3 : (h - H) / 2; }
    st.rect = [x, y, W, H]; st.S = port ? 6.4 : Math.max(8, h / 100); st.port = port;
  };
  st.toUV = function (x, y) { var r = st.rect; return [(x - r[0]) / r[2], (y - r[1]) / r[3]]; };
  st.doBlink = function () { if (st.blink < 0) st.blink = performance.now(); };
  var look = [0, 0], wander = 0, ptr = 0; st.pointer = function (x, y) { st.px = x; st.py = y; ptr = performance.now(); };
  st.draw = function (now) {
    var d = st.dpr, r = st.rect, c = st.cast; if (!c || gl.isContextLost()) return;
    if (now - ptr < 3500 && ptr) { var e = c.eyes[0] || [0, 0, 0, 0, 0, 0, .5, .4]; look = [Math.max(-1, Math.min(1, (st.px - r[0] - r[2] * e[6]) / (innerWidth * .3))), Math.max(-1, Math.min(1, (st.py - r[1] - r[3] * e[7]) / (innerHeight * .4)))]; }
    else if (now > wander) { look = [Math.random() * 1.8 - .9, Math.random() * .8 - .4]; wander = now + 900 + Math.random() * 1700; }
    for (var i = 0; i < 2; i++) { st.g[i] += (look[i] - st.g[i]) * .16; st.m[i] += (look[i] - st.m[i]) * .05; }
    if (st.life > .5 && now > st.next) { st.doBlink(); st.next = now + 2000 + Math.random() * 3200; }
    var b = 0; if (st.blink >= 0) { var q = (now - st.blink) / 300; if (q >= 1) st.blink = -1; else { b = q < .35 ? q / .35 : q < .5 ? 1 : 1 - (q - .5) / .5; b = b * b * (3 - 2 * b) * (c.id === 'eye-blue' ? .3 : 1); } }
    gl.viewport(0, 0, cv.width, cv.height);
    if (dirty) { gl.activeTexture(gl.TEXTURE1); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, mk); dirty = false; }
    gl.uniform2f(U('R'), cv.width, cv.height); gl.uniform2f(U('P'), st.px * d, st.py * d); gl.uniform4f(U('Q'), r[0] * d, r[1] * d, r[2] * d, r[3] * d); gl.uniform1f(U('t'), reduce ? 0 : now / 1000); gl.uniform1f(U('S'), st.S * d);
    gl.uniform2f(U('W'), st.port ? .1 : .16, st.port ? 1.8 : .4); gl.uniform1f(U('b'), b); gl.uniform1f(U('life'), reduce ? 0 : st.life); gl.uniform1f(U('show'), st.show); gl.uniform1f(U('wake'), st.wake); gl.uniform3fv(U('N'), c.tone || [.05, .95, 1]); gl.uniform1f(U('hot'), st.hot);
    gl.uniform2f(U('m'), st.m[0], st.m[1] * .6); gl.uniform2f(U('g'), st.g[0] * .38, st.g[1] * .2); gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  /* الجوال أحيانًا يسحب الرسم من الصفحة: نبنيه من جديد بنفس الرسمة */
  cv.addEventListener('webglcontextlost', function (e) { e.preventDefault(); cv.style.visibility = 'hidden'; });
  cv.addEventListener('webglcontextrestored', function () { boot(); dirty = true; if (had) st.set(had[0], had[1]); cv.style.visibility = ''; });
  st.clear(); return st;
};

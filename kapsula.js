// Logotip orqasida suzuvchi 3D kapsula va tabletkalar
import * as T from './vendor/three.module.min.js';

const hero = document.getElementById('hero'), cv = document.getElementById('gl');
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const small = innerWidth < 700;

try {
  const gl = new T.WebGLRenderer({canvas: cv, alpha: true, antialias: true, powerPreference: 'low-power'});
  gl.setPixelRatio(Math.min(devicePixelRatio, small ? 1.5 : 1.75));
  gl.toneMapping = T.NeutralToneMapping;
  gl.toneMappingExposure = .95;
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(35, 1, .1, 60);
  cam.position.z = 14;

  // aks etadigan yorug'lik: studiya chiroqlari
  const room = new T.Scene();
  room.add(new T.Mesh(new T.SphereGeometry(20), new T.MeshBasicMaterial({color: 0x39409a, side: T.BackSide})));
  [[0,9,2,9,.3,7,9],[-9,2,4,.3,8,4,4],[9,0,3,.3,6,3,3],[0,-8,0,8,.3,8,.8]].forEach(([x,y,z,w,h,d,p]) => {
    const b = new T.Mesh(new T.BoxGeometry(w,h,d), new T.MeshBasicMaterial({color: new T.Color(p,p,p)}));
    b.position.set(x,y,z); room.add(b);
  });
  const pm = new T.PMREMGenerator(gl);
  scene.environment = pm.fromScene(room, .03).texture;
  const sun = new T.DirectionalLight(0xffffff, 1.8); sun.position.set(-4,8,7); scene.add(sun);

  const mat = c => new T.MeshPhysicalMaterial({color: c, roughness: .22, clearcoat: 1, clearcoatRoughness: .06});
  const white = mat(0xf4f5ff), tints = [0xe0143c, 0xffae00, 0x2f6bff, 0x12b5c9].map(mat);
  const half = (r, len) => {
    const p = [new T.Vector2(r - .03,-.03), new T.Vector2(r,-.01), new T.Vector2(r,len)];
    for (let i = 1; i <= 14; i++) p.push(new T.Vector2(Math.cos(i/14*Math.PI/2)*r, len + Math.sin(i/14*Math.PI/2)*r));
    return new T.LatheGeometry(p, 36);
  };
  const body = half(.4,.5), cap = half(.425,.46);
  const e = [[0,-.17],[.46,-.17],[.55,-.12],[.58,-.05],[.58,.05],[.55,.12],[.46,.17],[0,.17]].map(p => new T.Vector2(...p));
  const tab = new T.LatheGeometry(e, 40), line = new T.BoxGeometry(.84,.012,.045), groove = mat(0xb9c0e6);

  const items = [], N = small ? 16 : 34;
  for (let i = 0; i < N; i++) {
    const g = new T.Group();
    if (i % 5 === 4) {
      g.add(new T.Mesh(tab, white));
      const l = new T.Mesh(line, groove); l.position.y = .171; g.add(l);
    } else {
      const b = new T.Mesh(body, white); b.rotation.x = Math.PI; g.add(b, new T.Mesh(cap, tints[[0,2,1,0,3,1,0,2,3,1,2,0,1][i % 13]]));
    }
    const z = -7 + (i * 7.3 % 10);
    g.position.set(0, 0, z);
    g.rotation.set(i*1.7, i*2.3, i*.9);
    items.push({g, z, fx: (i*.618034) % 1, fy: (i*.754877) % 1, v: .25 + (i*.37 % 1)*.4, a: .25 + (i*.53 % 1)*.6, b: .2 + (i*.71 % 1)*.5, dx: 0, dy: 0});
    scene.add(g);
  }

  let asp = 1, mx = 9, my = 9;
  const size = () => {
    const w = hero.clientWidth, h = hero.clientHeight; asp = w/h;
    gl.setSize(w, h, false); cam.aspect = asp; cam.updateProjectionMatrix();
  };
  const tan = Math.tan(35*Math.PI/360), clock = new T.Clock();
  const step = dt => {
    for (const o of items) {
      const H = tan*(14 - o.z), W = H*asp, scale = small ? .72 : 1;
      o.fy -= o.v*dt/(2*H); if (o.fy < -.12) { o.fy = 1.12; o.fx = (o.fx + .381966) % 1 }
      let x = (o.fx*2 - 1)*W*1.05, y = (o.fy*2 - 1)*H;
      // logotip va tugmalar atrofini bo'sh qoldirish
      const nx = x/W, ny = (y/H - .08), ew = small ? .98 : .7, eh = small ? .5 : .66, d = Math.hypot(nx/ew, ny/eh);
      if (d < 1) small ? y += (ny < 0 ? -1 : 1)*(1 - d)*eh*H*.9 : x += (nx < 0 ? -1 : 1)*(1 - d)*ew*W;
      // sichqonchadan qochish
      const px = x/W - mx, py = y/H - my, m = Math.hypot(px*asp, py), f = m < .45 ? (.45 - m)*3.2 : 0;
      o.dx += (px/(m||1)*f*asp - o.dx)*Math.min(1, dt*4); o.dy += (py/(m||1)*f - o.dy)*Math.min(1, dt*4);
      o.g.position.x = x + o.dx; o.g.position.y = y + o.dy; o.g.scale.setScalar(scale);
      const s = 1 + (Math.abs(o.dx) + Math.abs(o.dy))*2;
      o.g.rotation.x += o.a*dt*s; o.g.rotation.z += o.b*dt*s;
    }
    gl.render(scene, cam);
  };
  let on = true;
  const loop = () => { if (on && !document.hidden) step(Math.min(clock.getDelta(), .05)); };
  const ro = new ResizeObserver(() => { size(); step(0) }); ro.observe(hero); size(); step(0);
  cv.classList.add('on');
  if (!calm) {
    gl.setAnimationLoop(loop);
    const io = new IntersectionObserver(([v]) => { on = v.isIntersecting; clock.getDelta() }); io.observe(hero);
    hero.addEventListener('pointermove', v => { const r = hero.getBoundingClientRect(); mx = (v.clientX - r.left)/r.width*2 - 1; my = 1 - (v.clientY - r.top)/r.height*2 });
    hero.addEventListener('pointerleave', () => mx = my = 9);
  }
} catch (err) { cv.remove() } // WebGL yo'q bo'lsa, faqat yorug'lik foni qoladi

import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

// "I love you" in many languages (hand-written list, extend freely).
const ALL_LANGS = [
  ["English","i love u darling"],
  ["Mandarin Chinese","我爱你，亲爱的"],
  ["Hindi","मैं तुमसे प्यार करता हूँ, प्रिये"],
  ["Spanish","Te amo, cariño"],
  ["Modern Standard Arabic","أحبك يا حبيبتي"],
  ["French","Je t\u0027aime, mon amour"],
  ["Bengali","আমি তোমাকে ভালোবাসি, প্রিয়"],
  ["Portuguese","Eu te amo, meu amor"],
  ["Indonesian","Aku cinta kamu, sayang"],
  ["Urdu","مجھے تم سے محبت ہے، جان"],
  ["Russian","Я тебя люблю, дорогая"],
  ["German","Ich liebe dich, Liebling"],
  ["Japanese","愛してるよ、ダーリン"],
  ["Nigerian Pidgin","I love you, my darling"],
  ["Egyptian Arabic","بحبك يا حبيبتي"],
  ["Marathi","माझे तुझ्यावर प्रेम आहे, प्रिये"],
  ["Vietnamese","Anh yêu em, cưng à"],
  ["Telugu","నేను నిన్ను ప్రేమిస్తున్నాను, ప్రియా"],
  ["Swahili","Nakupenda, mpenzi"],
  ["Hausa","Ina son ka, masoyiya"],
  ["Turkish","Seni seviyorum, sevgilim"],
  ["Western Punjabi","میں تینوں پیار کردا ہاں، جان"],
  ["Tagalog","Mahal kita, mahal ko"],
  ["Tamil","நான் உன்னை காதலிக்கிறேன், அன்பே"],
  ["Yue Chinese","我愛你，親愛的"],
  ["Wu Chinese","我欢喜侬，宝贝"],
  ["Persian","دوستت دارم، عزیزم"],
  ["Korean","사랑해, 자기야"],
  ["Amharic","እወድሻለሁ ውዴ"],
  ["Thai","ฉันรักเธอ ที่รัก"],
  ["Javanese","Aku tresna marang sliramu, sayang"],
  ["Italian","Ti amo, tesoro"],
  ["Gujarati","હું તને પ્રેમ કરું છું, પ્રિય"],
  ["Levantine Arabic","بحبك يا قلبي"],
  ["Kannada","ನಾನು ನಿನ್ನನ್ನು ಪ್ರೀತಿಸುತ್ತೇನೆ, ಪ್ರಿಯೆ"],
  ["Bhojpuri","हम तोहरा से प्यार करींला, जान"],
  ["Hakka Chinese","涯愛你，親愛的"],
  ["Burmese","ချစ်တယ် အချစ်လေး"],
  ["Jin Chinese","我爱你，亲爱的"],
  ["Yoruba","Mo nífẹ̀ẹ́ rẹ, olólùfẹ́ mi"],
  ["Uzbek","Men seni sevaman, azizim"],
  ["Maithili","हम अहाँसँ प्रेम करैत छी, प्रिये"],
  ["Sindhi","مان توکي پيار ڪريان ٿو، جاني"],
  ["Moroccan Arabic","كنبغيك أ حبيبي"],
  ["Southern Min","我愛汝，心愛的"],
  ["Fula","Miɗo yiɗi ma, giɗo am"],
  ["Romanian","Te iubesc, iubito"],
  ["Oromo","Sin jaalladha, jaalallee koo"],
  ["Igbo","Ahụrụ m gị n\u0027anya, ezigbo m"],
  ["Azerbaijani","Səni sevirəm, əzizim"],
  ["Awadhi","हम तुमसे प्यार करित है, जान"],
  ["Gan Chinese","我愛你，親愛嗰"],
  ["Cebuano","Gihigugma tika, pinangga"],
  ["Dutch","Ik hou van je, schat"],
  ["Kurdish","Ez ji te hez dikim, delala min"],
  ["Serbo-Croatian","Volim te, dušo"],
  ["Malagasy","Tiako ianao, malala"],
  ["Saraiki","میں تیکوں پیار کریندا ہاں، جان"],
  ["Nepali","म तिमीलाई माया गर्छु, प्यारी"],
  ["Sinhala","මම ඔබට ආදරෙයි, රත්තරන්"],
  ["Chittagonian","আঁই তোঁয়ারে ভালোবাসি, জান"],
  ["Zhuang","Gou gyaez mwngz, baenz"],
  ["Khmer","ខ្ញុំស្រលាញ់អ្នក អូនសម្លាញ់"],
  ["Turkmen","Men seni söýýärin, ezizim"],
  ["Assamese","মই তোমাক ভালপাওঁ, মৰম"],
  ["Madurese","Sengko\u0027 tresna ka ba\u0027na, sayang"],
  ["Somali","Waan ku jeclahay, gacaliye"],
  ["Marwari","म्हैं थनै प्यार करूँ हूँ, जान"],
  ["Magahi","हम तोरा से प्यार करा ही, जान"],
  ["Haryanvi","मैं तन्ने प्यार करूँ सूँ, जान"],
  ["Hungarian","Szeretlek, drágám"],
  ["Chhattisgarhi","मैं तोला मया करथंव, जान"],
  ["Greek","Σ’ αγαπώ, αγάπη μου"],
  ["Chewa","Ndimakukonda, okondedwa wanga"],
  ["Kinyarwanda","Ndagukunda, mukunzi wanjye"],
  ["Deccan","मैं तुमसे प्यार करता हूँ, जानेमन"],
  ["Akan","Me dɔ wo, m\u0027adɔfo"],
  ["Kazakh","Мен сені жақсы көремін, жаным"],
  ["Northern Min","我愛汝，親愛的"],
  ["Sylheti","আমি তোমারে ভালোবাসি, জান"],
  ["Zulu","Ngiyakuthanda, sithandwa sami"],
  ["Czech","Miluji tě, miláčku"],
  ["Kirundi","Ndagukunda, mukunzi wanje"],
  ["Pashto","زه تا سره مینه لرم، ګرانې"],
  ["Uyghur","مەن سېنى ياخشى كۆرىمەن، جېنىم"],
  ["Eastern Min","我愛汝，心愛的"],
  ["Ilocano","Ay-ayatenka, dungngo"],
  ["Quechua","Munakuyki, kuyasqay"],
  ["Swedish","Jag älskar dig, älskling"],
  ["Hmong","Kuv hlub koj, tus neeg kuv hlub"],
  ["Shona","Ndinokuda, mudiwa wangu"],
  ["Hiligaynon","Palangga ta ka, palangga ko"],
  ["Balochi","من ترا دوست داراں، جان"],
  ["Belarusian","Я цябе кахаю, каханая"],
  ["Xhosa","Ndiyakuthanda, sithandwa sam"],
  ["Konkani","हांव तुजेर मोग करतां, म्हज्या मोगा"],
  ["Lombard","Te vöri ben, tesòr"],
  ["Gikuyu","Nĩngwendete, mwendwa wakwa"]
];
// default: all languages; add ?single to the URL for the single-phrase version
const MULTI = !new URLSearchParams(location.search).has('single');
const PHRASES = MULTI ? ALL_LANGS : [['English', 'i love u darling']];
if (!MULTI) document.getElementById('lg').remove();
const SENTENCES = 12000;           // instances on screen
const GROW_SECONDS = 14;

// ---------- text atlas: one cell per phrase ----------
const CW = 384, CH = 72, COLS = 4, ROWS = Math.ceil(PHRASES.length / COLS);
const cv = document.createElement('canvas');
cv.width = CW * COLS; cv.height = CH * ROWS;
const cx = cv.getContext('2d');
cx.fillStyle = '#fff'; cx.textAlign = 'center'; cx.textBaseline = 'middle';
PHRASES.forEach(([, t], i) => {
  let size = 46;
  do { cx.font = `${size}px "Noto Sans", "Segoe UI", sans-serif`; size -= 2; }
  while (cx.measureText(t).width > CW - 16 && size > 12);
  cx.fillText(t, (i % COLS) * CW + CW / 2, Math.floor(i / COLS) * CH + CH / 2);
});
const atlas = new THREE.CanvasTexture(cv);
atlas.anisotropy = 8;

// ---------- build instances on a rose ----------
const rnd = (a, b) => a + Math.random() * (b - a);
const inst = []; // {p, ex, ey, w, h, kind, order}

// Spider lily (Lycoris): umbel of flowers on a leafless stem; each has 6 narrow
// ruffled petals curling back and long arching stamens.
function flower(tiltAz, tilt, origin, scale) {
  const m = new THREE.Matrix4().makeRotationY(tiltAz).multiply(new THREE.Matrix4().makeRotationX(tilt));
  const add = (p, along, across, o) => {
    inst.push({
      p: p.applyMatrix4(m).multiplyScalar(scale).add(origin),
      ex: along.transformDirection(m), ey: across.transformDirection(m), ...o,
    });
  };
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const base = 0.5 + Math.random() * 0.1;
  // petals
  const per = Math.round(SENTENCES * 0.62 / 5 / 6);
  for (let i = 0; i < 6; i++) {
    const phi = i * Math.PI / 3 + rnd(-0.05, 0.05), c = Math.cos(phi), s = Math.sin(phi);
    for (let k = 0; k < per; k++) {
      const u = Math.random(), v = rnd(-1, 1);
      const w = 0.16 * Math.sin(Math.PI * Math.pow(u, 0.7)) * v;          // narrow strap
      const r = 1.9 * u, y = 0.15 * u + 0.95 * u * u * u;                  // tip curls up and back
      const ruffle = 0.045 * Math.sin(u * 28 + i) * Math.abs(v);
      const dr = 1.9, dy = 0.15 + 2.85 * u * u;                            // d/du of the path
      const along = V(c * dr, dy, s * dr).normalize(), across = V(-s, 0, c);
      add(V(c * r - s * (w + ruffle), y, s * r + c * (w + ruffle)), along, across,
        { w: rnd(0.14, 0.24), h: rnd(0.06, 0.09), kind: 0, order: base + 0.25 * u + Math.random() * 0.05 });
    }
  }
  // stamens: long thin filaments arching up past the petals
  const sper = Math.round(SENTENCES * 0.1 / 5 / 6);
  for (let i = 0; i < 6; i++) {
    const phi = i * Math.PI / 3 + 0.5 + rnd(-0.1, 0.1), c = Math.cos(phi), s = Math.sin(phi);
    for (let k = 0; k < sper; k++) {
      const u = Math.random(), r = 2.6 * u, y = 0.2 + 1.1 * Math.sin(u * 2.0);
      const dy = 2.2 * Math.cos(u * 2.0), dr = 2.6;
      add(V(c * r, y, s * r), V(c * dr, dy, s * dr).normalize(), V(-s, 0, c),
        { w: rnd(0.08, 0.14), h: 0.05, kind: 0, order: base + 0.3 + 0.2 * u });
    }
  }
}
const flowers = 5;
for (let f = 0; f < flowers; f++) {
  flower(f * 2 * Math.PI / flowers + rnd(-0.2, 0.2), rnd(0.55, 0.95), new THREE.Vector3(0, rnd(-0.1, 0.1), 0), 1.2);
}
// leafless stem, growing first
const stemN = Math.round(SENTENCES * 0.16);
for (let k = 0; k < stemN; k++) {
  const y = rnd(-3.8, 0.1), a = Math.random() * Math.PI * 2, r = 0.08 + 0.015 * Math.sin(y * 2.0);
  inst.push({
    p: new THREE.Vector3(r * Math.cos(a), y, r * Math.sin(a)),
    ex: new THREE.Vector3(0, 1, 0), ey: new THREE.Vector3(-Math.sin(a), 0, Math.cos(a)),
    w: rnd(0.25, 0.4), h: 0.06, kind: 1, order: 0.02 + 0.4 * (y + 3.8) / 3.9,
  });
}
inst.sort((a, b) => a.order - b.order);

// ---------- three.js scene ----------
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
document.getElementById('stage').appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x03050c);
const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
camera.position.set(0, 1.5, 12.5);
const controls = new OrbitControls(camera, renderer.domElement);
controls.target.set(0, -0.8, 0);
controls.enableDamping = true; controls.autoRotate = true; controls.autoRotateSpeed = 0.9;

const n = inst.length;
const g = new THREE.InstancedBufferGeometry().copy(new THREE.PlaneGeometry(1, 1));
const A = (name, size) => { const a = new THREE.InstancedBufferAttribute(new Float32Array(n * size), size); g.setAttribute(name, a); return a.array; };
const aP = A('iPos', 3), aX = A('iX', 3), aY = A('iY', 3), aS = A('iSize', 2), aM = A('iMeta', 4); // cell, kind, order, seed
inst.forEach((o, i) => {
  aP.set(o.p.toArray(), i * 3); aX.set(o.ex.toArray(), i * 3); aY.set(o.ey.toArray(), i * 3);
  aS.set([o.w, o.h], i * 2); aM.set([Math.floor(Math.random() * PHRASES.length), o.kind, o.order, Math.random()], i * 4);
});
g.instanceCount = n;

const mat = new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
  uniforms: { uAtlas: { value: atlas }, uGrow: { value: 0 }, uTime: { value: 0 }, uGrid: { value: new THREE.Vector2(COLS, ROWS) } },
  vertexShader: /* glsl */`
    attribute vec3 iPos, iX, iY; attribute vec2 iSize; attribute vec4 iMeta;
    uniform float uGrow, uTime; uniform vec2 uGrid;
    varying vec2 vUv; varying float vKind, vAlpha, vShade;
    void main() {
      float cell = iMeta.x; vKind = iMeta.y;
      float k = smoothstep(iMeta.z, iMeta.z + 0.16, uGrow);              // pop-in as growth passes this order
      vec3 drift = (1.0 - k) * vec3(iMeta.w - .5, fract(iMeta.w * 7.) - .5, fract(iMeta.w * 13.) - .5) * 3.0;
      float breathe = 1.0 + 0.012 * sin(uTime * 1.3 + iPos.y * 2.0);
      vec3 pos = (iPos + drift) * breathe + iX * position.x * iSize.x * k + iY * position.y * iSize.y * k;
      vec2 c = vec2(mod(cell, uGrid.x), floor(cell / uGrid.x));
      vUv = (c + vec2(position.x + .5, .5 - position.y)) / uGrid;
      vAlpha = k; vShade = 0.55 + 0.45 * fract(iMeta.w * 31.);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
    }`,
  fragmentShader: /* glsl */`
    uniform sampler2D uAtlas; varying vec2 vUv; varying float vKind, vAlpha, vShade;
    void main() {
      float a = texture2D(uAtlas, vUv).a;
      vec3 petal = mix(vec3(0.1, 0.3, 1.0), vec3(0.5, 0.72, 1.0), vShade * .6);
      vec3 stem = vec3(0.0, 0.95, 1.0);
      gl_FragColor = vec4(mix(petal, stem, vKind) * vShade * mix(0.65, 0.55, vKind), a * vAlpha * mix(0.8, 0.55, vKind));
    }`,
});
const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));
composer.addPass(new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), 0.45, 0.5, 0.25));
composer.addPass(new OutputPass());
const mesh = new THREE.Mesh(g, mat);
mesh.frustumCulled = false;
scene.add(mesh);

// dust
scene.add(new THREE.Points(
  new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(Array.from({ length: 900 }, () => rnd(-9, 9)), 3)),
  new THREE.PointsMaterial({ size: 0.03, color: 0x6677aa, transparent: true, opacity: 0.6 })));

// ---------- HUD ----------
const $ = (id) => document.getElementById(id);
const stages = [['bud', 0], ['stem', 0.05], ['bloom', 0.5], ['quote', 0.95]];
function resize() {
  renderer.setSize(innerWidth, innerHeight); composer.setSize(innerWidth, innerHeight);
  camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix();
}
addEventListener('resize', resize); resize();

let t0 = performance.now();
$('replay').onclick = () => { t0 = performance.now(); };
const clock = new THREE.Clock();
renderer.setAnimationLoop(() => {
  const grow = Math.min(1, (performance.now() - t0) / 1000 / GROW_SECONDS);
  const e = grow * grow * (3 - 2 * grow);              // ease in/out so growth is smooth
  mat.uniforms.uGrow.value = e * 1.25;
  mat.uniforms.uTime.value = clock.getElapsedTime();
  $('count').textContent = Math.floor(grow * n).toLocaleString();
  if (MULTI) $('langs').textContent = Math.min(PHRASES.length, Math.ceil(grow * PHRASES.length));
  const st = stages.filter(([, at]) => grow >= at).pop()[0];
  document.querySelectorAll('.step').forEach((el) => el.classList.toggle('on', el.dataset.s === st));
  $('quote').classList.toggle('show', grow >= 0.95);
  controls.update();
  composer.render();
});
$('total').textContent = '/ ' + n.toLocaleString();
if (MULTI) $('ltotal').textContent = '/ ' + PHRASES.length;

/* ══════════════════════════════════════════
   SAFSHIKAN — Aerial Agri Solutions
   script.js — Professional Redesign
══════════════════════════════════════════ */

/* ══════════════════════════════════════════
   DRONE SVG BUILDER — Refined DJI-style
══════════════════════════════════════════ */
function makeDroneSVG(id, scale) {
  scale = scale || 1;
  const ns = 'http://www.w3.org/2000/svg';

  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '-120 -60 240 130');
  svg.setAttribute('width',  String(Math.round(260 * scale)));
  svg.setAttribute('height', String(Math.round(110 * scale)));
  svg.style.overflow = 'visible';

  const defs = document.createElementNS(ns, 'defs');

  function grad(gid, x1, y1, x2, y2, stops) {
    const g = document.createElementNS(ns, 'linearGradient');
    g.setAttribute('id', gid + id);
    g.setAttribute('x1', x1); g.setAttribute('y1', y1);
    g.setAttribute('x2', x2); g.setAttribute('y2', y2);
    stops.forEach(function(s) {
      const st = document.createElementNS(ns, 'stop');
      st.setAttribute('offset', s[0]);
      st.setAttribute('stop-color', s[1]);
      if (s[2] !== undefined) st.setAttribute('stop-opacity', s[2]);
      g.appendChild(st);
    });
    defs.appendChild(g);
  }

  grad('bodyG',  '0','0','0','1', [['0%','#3a3d42'],['50%','#2c2f34'],['100%','#1a1c20']]);
  grad('armG',   '0','0','1','0', [['0%','#2e3136'],['50%','#3d4147'],['100%','#2e3136']]);
  grad('propG',  '0','0','1','0', [['0%','rgba(200,215,190,0.08)'],['50%','rgba(200,215,190,0.85)'],['100%','rgba(200,215,190,0.08)']]);
  grad('accentG','0','0','1','0', [['0%','#6a8a60'],['50%','#9caf88'],['100%','#6a8a60']]);
  grad('lensG',  '0','0','0','1', [['0%','#1a2030'],['60%','#0d1020'],['100%','#050810']]);
  grad('gimbalG','0','0','0','1', [['0%','#2a2d32'],['100%','#1a1c20']]);

  svg.appendChild(defs);

  function el(tag, attrs, parent) {
    const e = document.createElementNS(ns, tag);
    Object.keys(attrs).forEach(function(k) { e.setAttribute(k, attrs[k]); });
    if (parent) parent.appendChild(e);
    return e;
  }

  /* Arms */
  var armData = [
    { x1:-24, y1:-8,  x2:-90, y2:-38 },
    { x1: 24, y1:-8,  x2: 90, y2:-38 },
    { x1:-24, y1: 8,  x2:-90, y2: 38 },
    { x1: 24, y1: 8,  x2: 90, y2: 38 },
  ];
  armData.forEach(function(a) {
    el('line', Object.assign({}, a, { stroke: 'url(#armG'+id+')', 'stroke-width':'8', 'stroke-linecap':'round' }), svg);
    el('line', Object.assign({}, a, { stroke: 'rgba(255,255,255,0.05)', 'stroke-width':'1.5', 'stroke-linecap':'round' }), svg);
  });

  /* Motor housings */
  var motors = [[-90,-38],[90,-38],[-90,38],[90,38]];
  motors.forEach(function(m) {
    var cx = m[0], cy = m[1];
    el('ellipse', { cx:cx, cy:cy, rx:'13', ry:'9',  fill:'#222426', stroke:'#484b50', 'stroke-width':'1' }, svg);
    el('ellipse', { cx:cx, cy:cy, rx:'7',  ry:'5',  fill:'#1a1c1e', stroke:'#3a3d42', 'stroke-width':'0.8' }, svg);
    el('ellipse', { cx:cx, cy:cy, rx:'2.5',ry:'1.8',fill:'#0d0f10' }, svg);
  });

  /* Body */
  el('rect', { x:'-36', y:'-16', width:'72', height:'32', rx:'10', fill:'#1e2024', stroke:'#3a3d42', 'stroke-width':'0.7' }, svg);
  el('rect', { x:'-30', y:'-13', width:'60', height:'24', rx:'8',  fill:'url(#bodyG'+id+')', stroke:'rgba(255,255,255,0.04)', 'stroke-width':'0.4' }, svg);
  el('rect', { x:'-28', y:'-12', width:'56', height:'9',  rx:'4',  fill:'rgba(255,255,255,0.04)' }, svg);
  el('rect', { x:'-26', y:'-1', width:'52', height:'3',   rx:'1.5',fill:'url(#accentG'+id+')', opacity:'0.5' }, svg);

  /* Vents */
  [-1,1].forEach(function(s) {
    el('rect', { x:String(s*20), y:'-8',  width:'5', height:'1.8', rx:'0.9', fill:'rgba(0,0,0,0.4)' }, svg);
    el('rect', { x:String(s*20), y:'-4.5',width:'5', height:'1.8', rx:'0.9', fill:'rgba(0,0,0,0.4)' }, svg);
    el('rect', { x:String(s*20), y:'-1',  width:'5', height:'1.8', rx:'0.9', fill:'rgba(0,0,0,0.4)' }, svg);
  });

  /* LEDs */
  el('circle', { cx:'-24', cy:'0', r:'2', fill:'#e85555' }, svg);
  el('circle', { cx:'-24', cy:'0', r:'0.9', fill:'rgba(255,255,255,0.8)' }, svg);
  el('circle', { cx:'24',  cy:'0', r:'2', fill:'#55cc88' }, svg);
  el('circle', { cx:'24',  cy:'0', r:'0.9', fill:'rgba(255,255,255,0.8)' }, svg);

  /* Gimbal */
  el('rect', { x:'-9', y:'12', width:'18', height:'12', rx:'3', fill:'url(#gimbalG'+id+')', stroke:'#3a3d42', 'stroke-width':'0.7' }, svg);

  /* Camera */
  el('ellipse', { cx:'0', cy:'26', rx:'10',  ry:'8.5',fill:'#1c1e22', stroke:'#3a3d42', 'stroke-width':'0.8' }, svg);
  el('ellipse', { cx:'0', cy:'26', rx:'7.5', ry:'6.5',fill:'#141618' }, svg);
  el('ellipse', { cx:'0', cy:'26', rx:'5.5', ry:'4.5',fill:'url(#lensG'+id+')' }, svg);
  el('ellipse', { cx:'0', cy:'26', rx:'5.5', ry:'4.5',fill:'none', stroke:'rgba(255,255,255,0.1)', 'stroke-width':'0.7' }, svg);
  el('ellipse', { cx:'-1.2', cy:'24.5', rx:'1.6', ry:'1.2', fill:'rgba(100,140,230,0.2)', transform:'rotate(-20,0,26)' }, svg);

  /* Landing gear */
  [[-26,16,-32,44],[-16,16,-14,44],[16,16,14,44],[26,16,32,44]].forEach(function(g) {
    el('line', { x1:g[0], y1:g[1], x2:g[2], y2:g[3], stroke:'#3a3d42', 'stroke-width':'2.5', 'stroke-linecap':'round' }, svg);
  });
  el('line', { x1:'-34', y1:'44', x2:'-12', y2:'44', stroke:'#4a4d52', 'stroke-width':'3', 'stroke-linecap':'round' }, svg);
  el('line', { x1:'12',  y1:'44', x2:'34',  y2:'44', stroke:'#4a4d52', 'stroke-width':'3', 'stroke-linecap':'round' }, svg);

  /* Propellers */
  motors.forEach(function(m, i) {
    var cx = m[0], cy = m[1];
    var g    = document.createElementNS(ns, 'g');
    var anim = document.createElementNS(ns, 'animateTransform');
    anim.setAttribute('attributeName', 'transform');
    anim.setAttribute('type',          'rotate');
    anim.setAttribute('from',          '0 ' + cx + ' ' + cy);
    anim.setAttribute('to',            '360 ' + cx + ' ' + cy);
    anim.setAttribute('dur',           String(0.07 + i * 0.005) + 's');
    anim.setAttribute('repeatCount',   'indefinite');
    for (var b = 0; b < 2; b++) {
      var prop = document.createElementNS(ns, 'ellipse');
      prop.setAttribute('cx', String(cx));
      prop.setAttribute('cy', String(cy));
      prop.setAttribute('rx', '26');
      prop.setAttribute('ry', '4');
      prop.setAttribute('fill', 'url(#propG' + id + ')');
      prop.setAttribute('transform', 'rotate(' + (b * 90 + i * 20) + ',' + cx + ',' + cy + ')');
      prop.setAttribute('opacity', '0.82');
      g.appendChild(prop);
    }
    g.appendChild(anim);
    svg.appendChild(g);
  });

  return svg;
}

/* ══════════════════════════════════════════
   SPRAY PARTICLES
══════════════════════════════════════════ */
function makeSpray(count) {
  var wrap = document.createElement('div');
  wrap.className = 'drone-spray';
  for (var i = 0; i < count; i++) {
    var p = document.createElement('span');
    var sz = 2.5 + Math.random() * 4;
    var dx = (Math.random() - 0.5) * 18;
    p.style.cssText =
      'width:' + sz + 'px;' +
      'height:' + sz + 'px;' +
      'left:' + (18 + Math.random() * 80) + 'px;' +
      'top:0;' +
      '--dx:' + dx + 'px;' +
      'animation-delay:' + (Math.random() * 1.2) + 's;' +
      'animation-duration:' + (0.8 + Math.random() * 0.7) + 's;';
    wrap.appendChild(p);
  }
  return wrap;
}

/* ══════════════════════════════════════════
   INTRO — show "SAFSHIKAN" text, then reveal site
══════════════════════════════════════════ */
(function() {
  function dismissIntro() {
    var intro = document.getElementById('intro-screen');
    if (!intro || intro._gone) return;
    intro._gone = true;
    intro.style.opacity = '0';
    intro.style.pointerEvents = 'none';
    intro.style.transition = 'opacity 0.4s ease';
    setTimeout(function() {
      if (intro.parentNode) intro.parentNode.removeChild(intro);
    }, 450);
  }
  // Auto dismiss after 1.0s
  setTimeout(dismissIntro, 1000);
  // Click to skip
  document.addEventListener('DOMContentLoaded', function() {
    var intro = document.getElementById('intro-screen');
    if (intro) intro.addEventListener('click', dismissIntro);
  });
  // Fallback: if still present after 2s, force remove
  setTimeout(function() {
    var intro = document.getElementById('intro-screen');
    if (intro && intro.parentNode) intro.parentNode.removeChild(intro);
  }, 2000);
})();

/* ══════════════════════════════════════════
   BACKGROUND LARGE 3D DRONE
══════════════════════════════════════════ */
(function buildBgDrone() {
  var container = document.getElementById('bg-drone-canvas');
  if (!container) return;
  container.appendChild(makeBgDroneSVG());
})();

/* ══════════════════════════════════════════
   PAGE NAVIGATION
══════════════════════════════════════════ */
function showPage(name, preselect) {
  // Hide all pages
  document.querySelectorAll('.page').forEach(function(p) {
    p.classList.remove('active');
  });
  // Show target
  var target = document.getElementById('page-' + name);
  if (target) {
    target.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  // Update nav active state
  document.querySelectorAll('.nav-item').forEach(function(n) {
    n.classList.remove('active');
  });
  if (name === 'home') {
    document.querySelector('.nav-item') && document.querySelector('.nav-item').classList.add('active');
  }
  // Pre-select service if provided
  if (preselect && name === 'order') {
    setTimeout(function() {
      var tile = document.getElementById('svc-' + preselect);
      if (tile) selectSvc(tile, preselect);
    }, 80);
  }
}

function scrollTo(selector) {
  var el = document.querySelector(selector);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/* ══════════════════════════════════════════
   SERVICE SELECTION
══════════════════════════════════════════ */
function selectSvc(tile, val) {
  document.querySelectorAll('.svc-tile').forEach(function(t) {
    t.classList.remove('sel');
  });
  tile.classList.add('sel');
  document.getElementById('selectedService').value = val;
}

/* ══════════════════════════════════════════
   FORM SUBMISSION
══════════════════════════════════════════ */
function submitOrder() {
  var fields = ['fname', 'phone', 'location', 'acres', 'crop', 'date'];
  var empty = fields.some(function(f) {
    var el = document.getElementById(f);
    return !el || !el.value.trim();
  });
  if (empty) { showAlert('Please complete all required fields.'); return; }

  var acres = parseFloat(document.getElementById('acres').value);
  if (isNaN(acres) || acres < 1) {
    showAlert('Land area must be at least 1 acre.');
    return;
  }

  var phone = document.getElementById('phone').value;
  if (!/^[\+]?[0-9\s\-\(\)]{10,15}$/.test(phone.trim())) {
    showAlert('Please enter a valid phone number.');
    return;
  }

  // Mark step 3 active
  document.querySelectorAll('.oi-step').forEach(function(s, i) {
    s.classList.remove('active');
    if (i < 2) s.classList.add('done');
  });
  var s3 = document.getElementById('step3-indicator');
  if (s3) s3.classList.add('active');

  // Toast
  var toast = document.getElementById('toast');
  toast.classList.add('show');
  launchConfetti();
  setTimeout(function() { toast.classList.remove('show'); }, 5500);

  console.log('Order submitted:', {
    service:  document.getElementById('selectedService').value,
    name:     document.getElementById('fname').value,
    phone:    phone,
    location: document.getElementById('location').value,
    acres:    acres,
    crop:     document.getElementById('crop').value,
    date:     document.getElementById('date').value,
    notes:    document.getElementById('notes').value,
  });
}

/* ══════════════════════════════════════════
   ALERT
══════════════════════════════════════════ */
function showAlert(msg) {
  var a = document.createElement('div');
  a.style.cssText =
    'position:fixed;top:88px;left:50%;' +
    'transform:translateX(-50%) translateY(-70px);' +
    'background:#FFFFFF;color:#3D2020;' +
    'padding:12px 26px;border-radius:100px;' +
    'font-family:"DM Sans",sans-serif;font-size:0.8rem;letter-spacing:0.04em;' +
    'z-index:600;box-shadow:0 8px 32px rgba(0,0,0,0.12);' +
    'border:1px solid rgba(180,60,60,0.18);' +
    'transition:transform 0.3s cubic-bezier(0,0,0.2,1);pointer-events:none;';
  a.textContent = '⚠  ' + msg;
  document.body.appendChild(a);
  setTimeout(function() {
    a.style.transform = 'translateX(-50%) translateY(0)';
  }, 10);
  setTimeout(function() {
    a.style.transform = 'translateX(-50%) translateY(-70px)';
    setTimeout(function() { a.remove(); }, 300);
  }, 3400);
}

/* ══════════════════════════════════════════
   CONFETTI
══════════════════════════════════════════ */
function launchConfetti() {
  var cols = ['#9CAF88','#5C7A52','#3D5A35','#B8922A','#D4AE50','#E0E8D8'];
  for (var i = 0; i < 55; i++) {
    var c = document.createElement('div');
    var sz = 5 + Math.random() * 7;
    c.style.cssText =
      'position:fixed;width:' + sz + 'px;height:' + sz + 'px;' +
      'background:' + cols[Math.floor(Math.random() * cols.length)] + ';' +
      'left:' + (Math.random() * 100) + '%;top:-15px;z-index:400;' +
      'border-radius:' + (Math.random() > 0.5 ? '50%' : '2px') + ';' +
      'pointer-events:none;opacity:0.85;' +
      'animation:cfall ' + (1.2 + Math.random() * 1.8) + 's linear forwards;';
    document.body.appendChild(c);
    setTimeout(function() { c.remove(); }, 3500);
  }
  if (!document.querySelector('#cfall-kf')) {
    var s = document.createElement('style');
    s.id = 'cfall-kf';
    s.textContent = '@keyframes cfall{0%{transform:translateY(0) rotate(0);opacity:0.85}100%{transform:translateY(100vh) rotate(540deg);opacity:0}}';
    document.head.appendChild(s);
  }
}

/* ══════════════════════════════════════════
   LARGE BACKGROUND 3D DRONE — perspective view
══════════════════════════════════════════ */
function makeBgDroneSVG() {
  var ns = 'http://www.w3.org/2000/svg';
  var svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '-280 -180 560 400');
  svg.setAttribute('width', '100%');
  svg.setAttribute('height', 'auto');
  svg.setAttribute('xmlns', ns);
  svg.style.overflow = 'visible';

  var defs = document.createElementNS(ns, 'defs');

  function mkGrad(id, x1,y1,x2,y2, stops) {
    var g = document.createElementNS(ns, 'linearGradient');
    g.setAttribute('id', id);
    g.setAttribute('x1', x1); g.setAttribute('y1', y1);
    g.setAttribute('x2', x2); g.setAttribute('y2', y2);
    stops.forEach(function(s){
      var st = document.createElementNS(ns, 'stop');
      st.setAttribute('offset', s[0]);
      st.setAttribute('stop-color', s[1]);
      if (s[2]!==undefined) st.setAttribute('stop-opacity', s[2]);
      g.appendChild(st);
    });
    defs.appendChild(g);
  }
  function mkRadGrad(id, cx,cy,r, stops) {
    var g = document.createElementNS(ns, 'radialGradient');
    g.setAttribute('id', id);
    g.setAttribute('cx', cx); g.setAttribute('cy', cy);
    g.setAttribute('r', r); g.setAttribute('gradientUnits','userSpaceOnUse');
    stops.forEach(function(s){
      var st = document.createElementNS(ns, 'stop');
      st.setAttribute('offset', s[0]);
      st.setAttribute('stop-color', s[1]);
      if (s[2]!==undefined) st.setAttribute('stop-opacity', s[2]);
      g.appendChild(st);
    });
    defs.appendChild(g);
  }

  /* filter for inner prop blur */
  var filt = document.createElementNS(ns, 'filter');
  filt.setAttribute('id','propBlur');
  var fgb = document.createElementNS(ns, 'feGaussianBlur');
  fgb.setAttribute('stdDeviation','2.5');
  filt.appendChild(fgb);
  defs.appendChild(filt);

  var filt2 = document.createElementNS(ns, 'filter');
  filt2.setAttribute('id','bodyGlow');
  var fgb2 = document.createElementNS(ns, 'feGaussianBlur');
  fgb2.setAttribute('stdDeviation','4');
  filt2.appendChild(fgb2);
  defs.appendChild(filt2);

  mkGrad('bgBodyTop','0','0','0','1',[['0%','#5A6055'],['40%','#3A3E37'],['100%','#1E2118']]);
  mkGrad('bgBodySide','0','0','1','0',[['0%','#2A2E28'],['50%','#3C4038'],['100%','#2A2E28']]);
  mkGrad('bgArmGrad','0','0','1','0',[['0%','#242720'],['50%','#363A30'],['100%','#242720']]);
  mkGrad('bgPropGrad','0','0','1','0',[
    ['0%','rgba(180,220,160,0.03)'],
    ['30%','rgba(180,220,160,0.65)'],
    ['50%','rgba(220,255,200,0.90)'],
    ['70%','rgba(180,220,160,0.65)'],
    ['100%','rgba(180,220,160,0.03)']
  ]);
  mkGrad('bgAccent','0','0','1','0',[['0%','#3A7A2A'],['50%','#7EC86A'],['100%','#3A7A2A']]);
  mkGrad('bgLens','0','0','0','1',[['0%','#101820'],['60%','#080E16'],['100%','#030508']]);
  mkGrad('bgGimbalG','0','0','0','1',[['0%','#323630'],['100%','#1A1E18']]);
  mkGrad('bgGearGrad','0','0','0','1',[['0%','#2A2E28'],['100%','#1A1C18']]);
  mkRadGrad('bgMotorRad',0,0,14,[['0%','#2A2E28'],['60%','#1E2118'],['100%','#0E0F0A']]);

  svg.appendChild(defs);

  function el(tag, attrs, parent) {
    var e = document.createElementNS(ns, tag);
    Object.keys(attrs).forEach(function(k){ e.setAttribute(k, attrs[k]); });
    if(parent) parent.appendChild(e);
    return e;
  }

  /* === SHADOW GROUND === */
  el('ellipse',{cx:'0',cy:'155',rx:'220',ry:'22',fill:'rgba(0,0,0,0.45)',filter:'url(#bodyGlow)'},svg);

  /* === ARMS — perspective skewed === */
  var armPts = [
    {x1:-38,y1:-14,x2:-195,y2:-92},
    {x1: 38,y1:-14,x2: 195,y2:-92},
    {x1:-38,y1: 14,x2:-195,y2: 72},
    {x1: 38,y1: 14,x2: 195,y2: 72},
  ];
  armPts.forEach(function(a) {
    el('line',{x1:a.x1,y1:a.y1,x2:a.x2,y2:a.y2,stroke:'url(#bgArmGrad)','stroke-width':'12','stroke-linecap':'round'},svg);
    el('line',{x1:a.x1,y1:a.y1,x2:a.x2,y2:a.y2,stroke:'rgba(255,255,255,0.04)','stroke-width':'2','stroke-linecap':'round'},svg);
    /* arm highlight ridge */
    el('line',{x1:a.x1,y1:a.y1-3,x2:a.x2,y2:a.y2-3,stroke:'rgba(180,220,160,0.07)','stroke-width':'3','stroke-linecap':'round'},svg);
  });

  /* === MOTOR HOUSINGS === */
  var motors = [[-195,-92],[195,-92],[-195,72],[195,72]];
  motors.forEach(function(m) {
    var cx=m[0], cy=m[1];
    el('ellipse',{cx:cx,cy:cy,rx:'26',ry:'18',fill:'#181B16',stroke:'#404438','stroke-width':'1.5'},svg);
    el('ellipse',{cx:cx,cy:cy,rx:'18',ry:'12',fill:'url(#bgMotorRad)',stroke:'#2E3228','stroke-width':'1'},svg);
    el('ellipse',{cx:cx,cy:cy,rx:'7',ry:'5',fill:'#0A0C08'},svg);
    el('ellipse',{cx:cx,cy:String(cy-2),rx:'5',ry:'3',fill:'rgba(180,220,160,0.08)'},svg);
  });

  /* === MAIN BODY === */
  /* body shadow */
  el('rect',{x:'-72',y:'-8',width:'144',height:'50',rx:'18',fill:'rgba(0,0,0,0.5)',transform:'translate(4,6)'},svg);
  /* body shell bottom */
  el('rect',{x:'-72',y:'-32',width:'144',height:'64',rx:'18',fill:'#1A1E18',stroke:'#3A3E36','stroke-width':'1'},svg);
  /* body main surface */
  el('rect',{x:'-66',y:'-28',width:'132',height:'56',rx:'15',fill:'url(#bgBodyTop)'},svg);
  /* top bevel */
  el('rect',{x:'-62',y:'-26',width:'124',height:'22',rx:'10',fill:'rgba(255,255,255,0.06)'},svg);
  /* accent stripe */
  el('rect',{x:'-58',y:'-4',width:'116',height:'5',rx:'2.5',fill:'url(#bgAccent)',opacity:'0.55'},svg);
  /* panel seam */
  el('line',{x1:'-64',y1:'4',x2:'64',y2:'4',stroke:'rgba(0,0,0,0.4)','stroke-width':'1'},svg);
  /* vent slots */
  [-1,1].forEach(function(s){
    [[-16,-4],[-16,2],[-16,8],[10,-4],[10,2],[10,8]].forEach(function(v){
      el('rect',{x:String(s*v[0]+( s>0? 10:0)),y:String(v[1]),width:'7',height:'2.5',rx:'1.2',fill:'rgba(0,0,0,0.5)'},svg);
    });
  });
  /* LED indicators */
  el('circle',{cx:'-52',cy:'2',r:'3.5',fill:'#E85555'},svg);
  el('circle',{cx:'-52',cy:'2',r:'1.5',fill:'rgba(255,255,255,0.8)'},svg);
  el('circle',{cx:'52', cy:'2',r:'3.5',fill:'#55CC88'},svg);
  el('circle',{cx:'52', cy:'2',r:'1.5',fill:'rgba(255,255,255,0.8)'},svg);
  /* logo center circle */
  el('circle',{cx:'0',cy:'2',r:'8',fill:'rgba(126,200,106,0.12)',stroke:'rgba(126,200,106,0.3)','stroke-width':'1'},svg);
  el('circle',{cx:'0',cy:'2',r:'4',fill:'rgba(126,200,106,0.4)'},svg);

  /* === GIMBAL MOUNT === */
  el('rect',{x:'-18',y:'28',width:'36',height:'22',rx:'6',fill:'url(#bgGimbalG)',stroke:'#3A3E36','stroke-width':'1'},svg);
  el('rect',{x:'-14',y:'31',width:'28',height:'4',rx:'2',fill:'rgba(255,255,255,0.05)'},svg);

  /* === CAMERA === */
  el('ellipse',{cx:'0',cy:'58',rx:'20',ry:'17',fill:'#181B16',stroke:'#3A3E36','stroke-width':'1.2'},svg);
  el('ellipse',{cx:'0',cy:'58',rx:'15',ry:'13',fill:'#101210'},svg);
  el('ellipse',{cx:'0',cy:'58',rx:'11',ry:'9',fill:'url(#bgLens)'},svg);
  el('ellipse',{cx:'0',cy:'58',rx:'11',ry:'9',fill:'none',stroke:'rgba(255,255,255,0.08)','stroke-width':'1'},svg);
  el('ellipse',{cx:'-2.5',cy:'54.5',rx:'3',ry:'2.2',fill:'rgba(100,150,230,0.22)',transform:'rotate(-20,0,58)'},svg);
  /* lens glare */
  el('ellipse',{cx:'-3',cy:'53',rx:'2',ry:'1.2',fill:'rgba(200,230,255,0.18)',transform:'rotate(-30,0,58)'},svg);

  /* === LANDING GEAR === */
  var gearLegs = [[-52,28,-62,110],[-28,28,-30,110],[28,28,30,110],[52,28,62,110]];
  gearLegs.forEach(function(g){
    el('line',{x1:g[0],y1:g[1],x2:g[2],y2:g[3],stroke:'#3A3E36','stroke-width':'4','stroke-linecap':'round'},svg);
    el('line',{x1:g[0],y1:g[1],x2:g[2],y2:g[3],stroke:'rgba(255,255,255,0.04)','stroke-width':'1.5','stroke-linecap':'round'},svg);
  });
  /* skids */
  el('rect',{x:'-66',y:'107',width:'40',height:'6',rx:'3',fill:'#3A3E36'},svg);
  el('rect',{x:'26', y:'107',width:'40',height:'6',rx:'3',fill:'#3A3E36'},svg);
  el('rect',{x:'-66',y:'107',width:'40',height:'2',rx:'1.5',fill:'rgba(255,255,255,0.08)'},svg);
  el('rect',{x:'26', y:'107',width:'40',height:'2',rx:'1.5',fill:'rgba(255,255,255,0.08)'},svg);

  /* === PROPELLERS — animated, blurred at speed === */
  motors.forEach(function(m, i){
    var cx=m[0], cy=m[1];
    var grp = document.createElementNS(ns, 'g');

    /* blur disc (speed illusion) */
    var disc = document.createElementNS(ns, 'ellipse');
    disc.setAttribute('cx', String(cx));
    disc.setAttribute('cy', String(cy));
    disc.setAttribute('rx', '58');
    disc.setAttribute('ry', '40');
    disc.setAttribute('fill', 'rgba(180,220,160,0.06)');
    disc.setAttribute('filter', 'url(#propBlur)');
    grp.appendChild(disc);

    /* 3 prop blades (fast spin) */
    for(var b=0;b<3;b++){
      var propG = document.createElementNS(ns, 'g');
      var prop = document.createElementNS(ns, 'ellipse');
      prop.setAttribute('cx', String(cx));
      prop.setAttribute('cy', String(cy));
      prop.setAttribute('rx', '56');
      prop.setAttribute('ry', '6');
      prop.setAttribute('fill', 'url(#bgPropGrad)');
      prop.setAttribute('transform', 'rotate('+(b*60 + i*30)+','+cx+','+cy+')');
      prop.setAttribute('opacity', '0.78');
      propG.appendChild(prop);

      /* animate each blade */
      var anim = document.createElementNS(ns, 'animateTransform');
      anim.setAttribute('attributeName', 'transform');
      anim.setAttribute('type', 'rotate');
      anim.setAttribute('from', (b*60+i*30)+' '+cx+' '+cy);
      anim.setAttribute('to', (b*60+i*30+360)+' '+cx+' '+cy);
      anim.setAttribute('dur', String(0.055 + i*0.004)+'s');
      anim.setAttribute('repeatCount', 'indefinite');
      propG.appendChild(anim);
      grp.appendChild(propG);
    }
    svg.appendChild(grp);
  });

  return svg;
}

// ===== EDIT ME =====
// নিচের '' এর ভিতরে আপনার পুরো profile link বসান (https:// সহ)
const SOCIALS = {
  facebook: 'https://www.facebook.com/profile.php?id=61592520999885',
  linkedin: 'https://www.linkedin.com/jobs/',
  github: 'https://github.com/code-with-rikto',
};
// Project live হলে link এখানে বসান। খালি থাকলে "add link" দেখাবে
const PROJECT_LINKS = {
  'VELMORA':         { live: '', code: '' },
  'TRAIL & TALE':    { live: '', code: '' },
  'Weather App':     { live: '', code: '' },
  'CODE WITH RIKTO': { live: '', code: '' },
  'Mr. RIKTO':       { live: '', code: '' },
};
const EMAILJS_PUBLIC_KEY = 'pbYw96HoaQUqpDW_m';
const EMAILJS_SERVICE_ID = 'service_m1i1bhp';
const EMAILJS_TEMPLATE_ID = 'template_no21t8j';
const MASCOT_IMAGE = ''; // e.g. 'assets/images/mascot.png' to use your own render

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(pointer: fine)').matches;

// Social links: shown as inactive until a URL is added
$$('.socials').forEach(box => {
  for (const [name, url] of Object.entries(SOCIALS)) {
    const el = document.createElement(url ? 'a' : 'span');
    el.className = 'icon';
    el.title = url ? name : `${name}: add URL in js/script.js`;
    el.setAttribute('aria-label', el.title);
    if (url) Object.assign(el, { href: url, target: '_blank', rel: 'noopener' });
    else { el.style.opacity = .5; el.setAttribute('role', 'img'); }
    el.innerHTML = `<i data-lucide="${name}"></i>`;
    box.append(el);
  }
});
window.lucide?.createIcons();

// Theme
const themeBtn = $('#theme'), root = document.documentElement;
const label = () => themeBtn.setAttribute('aria-label', `Switch to ${root.dataset.theme === 'dark' ? 'light' : 'night'} mode`);
themeBtn.onclick = () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('theme', root.dataset.theme); } catch {}
  label();
};
label();

// Mobile menu
const burger = $('#burger'), nav = $('#nav');
const menu = open => { nav.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); };
burger.onclick = () => menu(!nav.classList.contains('open'));
nav.onclick = e => e.target.closest('a') && menu(false);
addEventListener('keydown', e => e.key === 'Escape' && menu(false));

// Active link while scrolling
const spy = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) $$('a', nav).forEach(a => a.classList.toggle('active', a.hash === '#' + e.target.id));
}), { rootMargin: '-45% 0px -54% 0px' });
$$('main section').forEach(s => spy.observe(s));

// Form validation and EmailJS
const form = $('#form'), status = $('#status'), send = $('button', form);
let sending = false;
form.addEventListener('submit', async e => {
  e.preventDefault();
  if (sending || form.website.value) return;
  const fields = $$('input:not(.trap), textarea', form);
  fields.forEach(f => {
    const v = f.value.trim();
    f.setAttribute('aria-invalid', !(f.type === 'email' ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) : v.length >= (f.name === 'message' ? 10 : 2)));
  });
  const bad = fields.find(f => f.getAttribute('aria-invalid') === 'true');
  if (bad) { bad.focus(); status.textContent = 'Please complete the highlighted field. Messages need at least 10 characters.'; return; }
  if (!window.emailjs || !EMAILJS_PUBLIC_KEY || !EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID) {
    status.textContent = 'Not sent: email is not set up or could not load. Please use the email address instead.'; return;
  }
  sending = send.disabled = true;
  send.textContent = status.textContent = 'Sending…';
  try {
    await emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, form, { publicKey: EMAILJS_PUBLIC_KEY, limitRate: { id: 'contact', throttle: 30000 } });
    form.reset(); status.textContent = 'Message sent. Thank you!';
  } catch { status.textContent = 'Message not sent. Wait 30 seconds and try again, or use email.'; }
  sending = send.disabled = false; send.textContent = 'Send Message';
});

// Project links
$$('.project').forEach(p => {
  const links = PROJECT_LINKS[p.querySelector('h3').textContent.trim()] || {};
  for (const key of ['live', 'code']) if (links[key]) p.dataset[key] = links[key];
});
$$('.project').forEach(p => [['live', 'Live Preview'], ['code', 'GitHub Source Code']].forEach(([key, text]) => {
  const url = p.dataset[key], el = document.createElement(url ? 'a' : 'span');
  el.className = url ? 'btn ghost' : 'btn ghost off';
  el.textContent = url ? text : `${text}: add link`;
  if (url) Object.assign(el, { href: url, target: '_blank', rel: 'noopener' });
  $('.links', p).append(el);
}));

// Animated logo letters
$$('.logo').forEach(l => {
  l.setAttribute('aria-label', 'Mr. RIKTO');
  l.innerHTML = [...'Mr. RIKTO'].map((c, n) => `<span aria-hidden="true" style="--n:${n}">${c}</span>`).join('') + '<i></i>';
});

// Typing
const roles = ['Creative Developer', 'Frontend Developer', 'UI/UX Enthusiast', 'Web Designer', 'Digital Experience Creator', 'Future Full-Stack Developer'];
let role = 0, len = 0, erase = false;
function type() {
  const word = roles[role];
  len += erase ? -1 : 1;
  $('#typed').textContent = word.slice(0, len);
  let wait = erase ? 40 : 80;
  if (len === word.length) { erase = true; wait = 1500; }
  else if (!len) { erase = false; role = (role + 1) % roles.length; wait = 300; }
  setTimeout(type, wait);
}
if (!calm) type();

// Mascot: look, wave, speak
const mascot = $('#mascot'), bubble = $('#bubble'), mute = $('#mute');
if (MASCOT_IMAGE) { const img = new Image(); img.alt = ''; img.onload = () => mascot.replaceChildren(img); img.src = MASCOT_IMAGE; }
const lines = [
  "Hi! I'm Rikto's digital buddy.",
  "Rikto is a creative developer who loves building for the web.",
  "He crafts interfaces with HTML, CSS, JavaScript and React.",
  "Behind the scenes, he works with Python, PHP and Node.js.",
  "For data, he uses MySQL, PostgreSQL and MongoDB.",
  "His projects include VELMORA, Trail and Tale, and a Weather App.",
  "He also has Code With Rikto, a home for his coding work.",
  "His next goal is to become a full-stack developer.",
  "Have an idea? Scroll to Contact and send him a message!",
];
const speech = window.speechSynthesis;
let line = 0, muted = false, timer, talking = false;
function say() {
  if (line >= lines.length) return stop('Tap me to hear it again.');
  const text = lines[line++];
  bubble.textContent = text;
  bubble.classList.remove('pop'); void bubble.offsetWidth; bubble.classList.add('pop');
  mascot.classList.add('waving');
  const next = () => { clearTimeout(timer); if (talking) timer = setTimeout(say, 400); };
  if (muted || !speech || !window.SpeechSynthesisUtterance) { timer = setTimeout(say, 2800); return; }
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'en-US'; u.onend = next;
  const voice = speech.getVoices().find(v => v.lang.startsWith('en'));
  if (voice) u.voice = voice;
  speech.speak(u);
  timer = setTimeout(say, 9000); // fallback if onend never fires
}
function stop(msg) {
  talking = false; clearTimeout(timer); speech?.cancel();
  mascot.classList.remove('waving'); bubble.textContent = msg;
}
mascot.onclick = () => {
  if (talking) return stop('Paused. Tap me to start again.');
  talking = true; line = 0; speech?.cancel(); say();
};
mute.onclick = () => { muted = !muted; speech?.cancel(); if (talking) { clearTimeout(timer); timer = setTimeout(say, 300); } mute.setAttribute('aria-pressed', muted); mute.textContent = muted ? 'Unmute voice' : 'Mute voice'; };
if (!calm) addEventListener('pointermove', e => {
  const r = mascot.getBoundingClientRect();
  const x = Math.max(-1, Math.min(1, (e.clientX - r.x - r.width / 2) / 400)), y = Math.max(-1, Math.min(1, (e.clientY - r.y - r.height / 3) / 400));
  const eyes = $('.pupils'), head = $('.head');
  if (eyes) eyes.style.transform = `translate(${x * 5}px, ${y * 5}px)`;
  if (head) head.style.transform = `translate(${x * 5}px, ${y * 3}px)`;
});

// Particles
const cv = $('#particles'), ctx = cv.getContext('2d');
let dots = [];
const size = () => {
  cv.width = innerWidth; cv.height = innerHeight;
  dots = Array.from({ length: innerWidth < 700 ? 25 : 60 }, () => ({ x: Math.random() * cv.width, y: Math.random() * cv.height, r: Math.random() * 2 + .5, s: Math.random() * .25 + .05 }));
  draw();
};
function draw() {
  ctx.clearRect(0, 0, cv.width, cv.height);
  ctx.fillStyle = root.dataset.theme === 'light' ? 'rgba(0,0,0,.35)' : 'rgba(255,255,255,.5)';
  dots.forEach(d => {
    if (!calm) d.y = d.y < 0 ? cv.height : d.y - d.s;
    ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, 7); ctx.fill();
  });
}
addEventListener('resize', size);
size();
if (!calm) (function loop() { draw(); requestAnimationFrame(loop); })();

// GSAP (page stays fully visible if the CDN fails)
if (window.gsap && window.ScrollTrigger && !calm) {
  gsap.registerPlugin(ScrollTrigger);
  const y = innerWidth < 700 ? 30 : 70;
  gsap.from('.hero > div:first-child > *', { y: 45, opacity: 0, stagger: .12, duration: 1, ease: 'power3.out' });
  gsap.utils.toArray('.bar b').forEach(b => gsap.from(b, { scaleX: 0, duration: 1.4, scrollTrigger: { trigger: b, start: 'top 92%' } }));
  gsap.to('.orbit', { yPercent: 18, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1 } });

  if (fine) {
    $$('.tilt').forEach(c => {
      gsap.set(c, { transformPerspective: 700 });
      const rx = gsap.quickTo(c, 'rotationX', { duration: .4 }), ry = gsap.quickTo(c, 'rotationY', { duration: .4 });
      c.onpointermove = e => { const b = c.getBoundingClientRect(); rx((.5 - (e.clientY - b.top) / b.height) * 9); ry(((e.clientX - b.left) / b.width - .5) * 9); };
      c.onpointerleave = () => { rx(0); ry(0); };
    });
    const orbit = $$('#mascot');
    addEventListener('pointermove', e => gsap.to(orbit, { x: (e.clientX / innerWidth - .5) * 24, y: (e.clientY / innerHeight - .5) * 24, duration: 1 }));
  }
}

// Mouse cursor effect (mouse only)
if (fine && !calm) {
  const dot = document.createElement('div'), ring = document.createElement('div');
  dot.className = 'cur'; dot.innerHTML = '<svg viewBox="0 0 32 46" width="32" height="46" aria-hidden="true" fill="currentColor"><path fill-rule="evenodd" d="M16 0C23 6 24 17 21 30H11C8 17 9 6 16 0ZM16 10a4 4 0 1 0 0 8a4 4 0 1 0 0-8Z"/><path d="M10 19L4 30v6l7-5zM22 19l6 11v6l-7-5z"/><path class="flame" d="M12 32h8l-4 13z"/></svg>'; ring.className = 'cur-ring';
  document.body.append(dot, ring);
  document.documentElement.classList.add('has-cur');
  let x = -100, y = -100, a = x, b = y;
  addEventListener('pointermove', e => {
    x = e.clientX; y = e.clientY;
    ring.classList.toggle('on', !!e.target.closest('a, button, .card'));
  });
  (function follow() {
    a += (x - a) * .18; b += (y - b) * .18;
    dot.style.transform = `translate(${x}px, ${y}px)`;
    ring.style.transform = `translate(${a}px, ${b}px)`;
    requestAnimationFrame(follow);
  })();
}

// Night mode: white smoke behind the mouse
if (fine && !calm) {
  const c = document.createElement('canvas'); c.id = 'smoke'; c.setAttribute('aria-hidden', 'true');
  document.body.append(c);
  const g = c.getContext('2d');
  let puffs = [];
  const fit = () => { c.width = innerWidth; c.height = innerHeight; };
  addEventListener('resize', fit); fit();
  addEventListener('pointermove', e => {
    if (root.dataset.theme !== 'dark') return;
    for (let i = 0; i < 2; i++) puffs.push({ x: e.clientX, y: e.clientY, vx: (Math.random() - .5) * .7, vy: -Math.random() * .8 - .2, r: 5 + Math.random() * 6, life: 1 });
    if (puffs.length > 160) puffs = puffs.slice(-160);
  });
  (function smoke() {
    g.clearRect(0, 0, c.width, c.height);
    puffs = puffs.filter(p => (p.life -= .016) > 0);
    puffs.forEach(p => {
      p.x += p.vx; p.y += p.vy; p.r += .55;
      const f = g.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
      f.addColorStop(0, `rgba(255,255,255,${p.life * .16})`); f.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = f; g.beginPath(); g.arc(p.x, p.y, p.r, 0, 7); g.fill();
    });
    requestAnimationFrame(smoke);
  })();
}


// Big view for projects and the About photo
const view = document.createElement('div');
view.id = 'view'; view.hidden = true;
view.setAttribute('role', 'dialog'); view.setAttribute('aria-modal', 'true');
view.innerHTML = '<div class="view-box"><button id="view-close" aria-label="Close">×</button><div id="view-body"></div></div>';
document.body.append(view);
let opener;
const openView = (from, label, ...nodes) => {
  opener = from;
  view.setAttribute('aria-label', label);
  $('#view-body').replaceChildren(...nodes);
  view.hidden = false; document.body.style.overflow = 'hidden';
  $('#view-close').focus();
};
const closeView = () => {
  if (view.hidden) return;
  view.hidden = true; document.body.style.overflow = ''; opener?.focus();
};
view.onclick = e => { if (e.target === view || e.target.id === 'view-close') closeView(); };
addEventListener('keydown', e => e.key === 'Escape' && closeView());
const clickable = (el, label, open) => {
  el.tabIndex = 0; el.setAttribute('aria-label', label);
  el.addEventListener('click', e => !e.target.closest('a') && open());
  el.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target === el) open(); });
};
$$('.project').forEach(p => {
  const name = $('h3', p).textContent;
  clickable(p, `Open ${name}`, () => openView(p, name, ...['figure', 'h3', 'p', 'small', '.links'].map(q => {
    const n = $(q, p).cloneNode(true);
    n.removeAttribute('style'); $$('[style]', n).forEach(x => x.removeAttribute('style'));
    return n;
  })));
});
const photo = $('.photo');
if (photo) clickable(photo, 'View photo larger', () => {
  const img = new Image(); img.src = $('img', photo).src; img.alt = 'Photo of RIKTO'; img.className = 'big-photo';
  openView(photo, 'Photo of RIKTO', img);
});

// Skills: "Level: 90" থেকে progress bar
$$('#skills .tech small').forEach(s => {
  const n = s.textContent.match(/\d+/);
  if (!n) return;
  s.textContent = `${Math.min(n[0], 100)}%`;
  s.classList.add('lvl');
  s.style.setProperty('--l', s.textContent);
});
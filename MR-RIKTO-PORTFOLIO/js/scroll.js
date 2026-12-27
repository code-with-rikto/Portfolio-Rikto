// Scroll করলে সবকিছু নিচ থেকে ভেসে ওঠে (কোনো library লাগে না)
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !window.IntersectionObserver) return;
  const all = [...document.querySelectorAll('main section h2, main section h3, main section .card, main .lead, #about p.reveal, #about .photo, #about > .btn, #resume > .btn, footer')];
  const items = all.filter(el => !all.some(o => o !== el && o.contains(el)));
  const io = new IntersectionObserver(entries => {
    let n = 0;
    entries.forEach(({ target, isIntersecting }) => {
      if (!isIntersecting) return target.classList.add('sr-hide');
      if (!target.classList.contains('sr-hide')) return;
      target.classList.remove('sr-hide');
      target.animate([{ opacity: 0, translate: '0 60px' }, { opacity: 1, translate: '0 0' }],
        { duration: 800, delay: (n++ % 6) * 90, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' });
    });
  });
  items.forEach(el => { el.classList.add('sr-hide'); io.observe(el); });
})();

// Background-এর বড় "PORTFOLIO": scroll করলে অক্ষরগুলো একে একে মুছে যায়
(() => {
  const word = document.createElement('div');
  word.id = 'bigword'; word.setAttribute('aria-hidden', 'true');
  word.innerHTML = [...'PORTFOLIO'].map(c => `<span>${c}</span>`).join('');
  document.body.prepend(word);
  const letters = [...word.children];
  const update = () => {
    const p = Math.min(1, scrollY / (innerHeight * .7));
    letters.forEach((el, i) => {
      const t = Math.max(0, Math.min(1, p * 1.8 - i * .1));
      el.style.opacity = 1 - t;
      el.style.translate = `0 ${-80 * t}px`;
      el.style.filter = `blur(${10 * t}px)`;
    });
  };
  addEventListener('scroll', update, { passive: true });
  addEventListener('resize', update);
  update();
})();

// About section-এর পেছনে "RIKTO": section উপরে উঠতে থাকলে অক্ষরগুলো মুছে যায়
(() => {
  const about = document.getElementById('about');
  if (!about) return;
  const word = document.createElement('div');
  word.id = 'aboutword'; word.setAttribute('aria-hidden', 'true');
  word.innerHTML = [...'RIKTO'].map(c => `<span>${c}</span>`).join('');
  about.prepend(word);
  const letters = [...word.children];
  const update = () => {
    const p = Math.max(0, Math.min(1, (innerHeight * .15 - about.getBoundingClientRect().top) / (innerHeight * .6)));
    letters.forEach((el, i) => {
      const t = Math.max(0, Math.min(1, p * 1.5 - i * .12));
      el.style.opacity = 1 - t;
      el.style.translate = `0 ${-80 * t}px`;
      el.style.filter = `blur(${10 * t}px)`;
    });
  };
  addEventListener('scroll', update, { passive: true });
  addEventListener('resize', update);
  update();
})();

// My journey-র পেছনে "MY JOURNEY": scroll করলে অক্ষরগুলো একে একে মুছে যায়
(() => {
  const box = document.getElementById('resume');
  if (!box) return;
  const word = document.createElement('div');
  word.id = 'journeyword'; word.setAttribute('aria-hidden', 'true');
  word.innerHTML = [...'MY JOURNEY'].map(c => `<span>${c === ' ' ? '&nbsp;' : c}</span>`).join('');
  box.prepend(word);
  const letters = [...word.children];
  const update = () => {
    const p = Math.max(0, Math.min(1, (innerHeight * .15 - box.getBoundingClientRect().top) / (innerHeight * .6)));
    letters.forEach((el, i) => {
      const t = Math.max(0, Math.min(1, p * 1.9 - i * .09));
      el.style.opacity = 1 - t;
      el.style.translate = `0 ${-80 * t}px`;
      el.style.filter = `blur(${10 * t}px)`;
    });
  };
  addEventListener('scroll', update, { passive: true });
  addEventListener('resize', update);
  update();
})();

// Skills-এর পেছনে "Skills": scroll করলে অক্ষরগুলো একে একে মুছে যায়
(() => {
  const box = document.getElementById('skills');
  if (!box) return;
  const word = document.createElement('div');
  word.id = 'skillsword'; word.setAttribute('aria-hidden', 'true');
  word.innerHTML = [...'Skills'].map(c => `<span>${c}</span>`).join('');
  box.prepend(word);
  const letters = [...word.children];
  const update = () => {
    const p = Math.max(0, Math.min(1, (innerHeight * .15 - box.getBoundingClientRect().top) / (innerHeight * .6)));
    letters.forEach((el, i) => {
      const t = Math.max(0, Math.min(1, p * 1.6 - i * .11));
      el.style.opacity = 1 - t;
      el.style.translate = `0 ${-80 * t}px`;
      el.style.filter = `blur(${10 * t}px)`;
    });
  };
  addEventListener('scroll', update, { passive: true });
  addEventListener('resize', update);
  update();
})();

// Projects-এর পেছনে "Projects": scroll করলে অক্ষরগুলো একে একে মুছে যায়
(() => {
  const box = document.getElementById('projects');
  if (!box) return;
  const word = document.createElement('div');
  word.id = 'projectsword'; word.setAttribute('aria-hidden', 'true');
  word.innerHTML = [...'Projects'].map(c => `<span>${c}</span>`).join('');
  box.prepend(word);
  const letters = [...word.children];
  const update = () => {
    const p = Math.max(0, Math.min(1, (innerHeight * .15 - box.getBoundingClientRect().top) / (innerHeight * .6)));
    letters.forEach((el, i) => {
      const t = Math.max(0, Math.min(1, p * 1.8 - i * .11));
      el.style.opacity = 1 - t;
      el.style.translate = `0 ${-80 * t}px`;
      el.style.filter = `blur(${10 * t}px)`;
    });
  };
  addEventListener('scroll', update, { passive: true });
  addEventListener('resize', update);
  update();
})();

// Services-এর পেছনে "Services": scroll করলে অক্ষরগুলো একে একে মুছে যায়
(() => {
  const box = document.getElementById('services');
  if (!box) return;
  const word = document.createElement('div');
  word.id = 'servicesword'; word.setAttribute('aria-hidden', 'true');
  word.innerHTML = [...'Services'].map(c => `<span>${c}</span>`).join('');
  box.prepend(word);
  const letters = [...word.children];
  const update = () => {
    const p = Math.max(0, Math.min(1, (innerHeight * .15 - box.getBoundingClientRect().top) / (innerHeight * .6)));
    letters.forEach((el, i) => {
      const t = Math.max(0, Math.min(1, p * 1.8 - i * .11));
      el.style.opacity = 1 - t;
      el.style.translate = `0 ${-80 * t}px`;
      el.style.filter = `blur(${10 * t}px)`;
    });
  };
  addEventListener('scroll', update, { passive: true });
  addEventListener('resize', update);
  update();
})();

// Contact-এর পেছনে "Contact": scroll করলে অক্ষরগুলো একে একে মুছে যায়
(() => {
  const box = document.getElementById('contact');
  if (!box) return;
  const word = document.createElement('div');
  word.id = 'contactword'; word.setAttribute('aria-hidden', 'true');
  word.innerHTML = [...'Contact'].map(c => `<span>${c}</span>`).join('');
  box.prepend(word);
  const letters = [...word.children];
  const update = () => {
    const p = Math.max(0, Math.min(1, (innerHeight * .15 - box.getBoundingClientRect().top) / (innerHeight * .6)));
    letters.forEach((el, i) => {
      const t = Math.max(0, Math.min(1, p * 1.7 - i * .11));
      el.style.opacity = 1 - t;
      el.style.translate = `0 ${-80 * t}px`;
      el.style.filter = `blur(${10 * t}px)`;
    });
  };
  addEventListener('scroll', update, { passive: true });
  addEventListener('resize', update);
  update();
})();

// ল্যাপটপের screen: বাংলাদেশ সময়ের ঘড়ি। Double click / double tap করলে ঢাকার live weather
(() => {
  const laptop = document.querySelector('#mascot .laptop');
  if (!laptop) return;
  laptop.querySelector('text')?.remove();
  const line = (y, size) => {
    const t = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    Object.entries({ x: 150, y, 'text-anchor': 'middle', fill: '#fff', 'font-family': 'Consolas, monospace', 'font-size': size, 'font-weight': 700 })
      .forEach(([k, v]) => t.setAttribute(k, v));
    laptop.append(t);
    return t;
  };
  const top = line(283, 9), big = line(307, 19), bottom = line(323, 9);
  const clock = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Dhaka', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true });
  let weather = false, info = null, fetched = 0, loading = false, back, last = 0;

  // open-meteo.com: ফ্রি, কোনো API key লাগে না
  const URL = 'https://api.open-meteo.com/v1/forecast?latitude=23.81&longitude=90.41&current=temperature_2m,relative_humidity_2m,weather_code&timezone=Asia%2FDhaka';
  const sky = c => c === 0 ? 'CLEAR' : c <= 3 ? 'CLOUDY' : c <= 48 ? 'FOG' : c <= 67 ? 'RAIN' : c <= 77 ? 'SNOW' : c <= 82 ? 'SHOWERS' : 'STORM';

  const draw = () => {
    if (!weather) {
      const [time, ampm] = clock.format(new Date()).split(/\s/);
      top.textContent = 'BANGLADESH'; big.textContent = time; bottom.textContent = ampm;
    } else {
      top.textContent = 'DHAKA LIVE';
      big.textContent = info ? `${Math.round(info.temperature_2m)}°C` : '--';
      bottom.textContent = info ? `${sky(info.weather_code)} · ${info.relative_humidity_2m}%` : loading ? 'LOADING…' : 'NO INTERNET';
    }
  };
  const load = async () => {
    if (loading || (info && Date.now() - fetched < 600000)) return;
    loading = true; draw();
    try {
      const res = await fetch(URL);
      if (!res.ok) throw new Error(res.status);
      info = (await res.json()).current; fetched = Date.now();
    } catch { info = null; }
    loading = false; draw();
  };
  const toggle = () => {
    weather = !weather; clearTimeout(back);
    if (weather) { load(); back = setTimeout(() => { weather = false; draw(); }, 8000); }
    draw();
  };
  laptop.style.touchAction = 'manipulation';
  laptop.addEventListener('click', e => {
    e.stopPropagation(); // ল্যাপটপে click করলে বট কথা শুরু করবে না
    if (Date.now() - last < 450) { last = 0; toggle(); } else last = Date.now();
  });
  draw();
  setInterval(draw, 1000);
})();

// Light mood: mouse cursor-এর পেছনে কালো ধোঁয়া
(() => {
  if (!matchMedia('(pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const c = document.createElement('canvas');
  c.id = 'smoke-light'; c.setAttribute('aria-hidden', 'true');
  c.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:98';
  document.body.append(c);
  const g = c.getContext('2d'), light = () => document.documentElement.dataset.theme === 'light';
  let puffs = [];
  const fit = () => { c.width = innerWidth; c.height = innerHeight; };
  addEventListener('resize', fit); fit();
  addEventListener('pointermove', e => {
    if (!light()) return;
    for (let i = 0; i < 2; i++) puffs.push({ x: e.clientX, y: e.clientY, vx: (Math.random() - .5) * .7, vy: -Math.random() * .8 - .2, r: 5 + Math.random() * 6, life: 1 });
    if (puffs.length > 160) puffs = puffs.slice(-160);
  });
  (function smoke() {
    g.clearRect(0, 0, c.width, c.height);
    if (!light()) puffs = [];
    puffs = puffs.filter(p => (p.life -= .016) > 0);
    puffs.forEach(p => {
      p.x += p.vx; p.y += p.vy; p.r += .55;
      const f = g.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
      f.addColorStop(0, `rgba(0,0,0,${p.life * .16})`); f.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = f; g.beginPath(); g.arc(p.x, p.y, p.r, 0, 7); g.fill();
    });
    requestAnimationFrame(smoke);
  })();
})();
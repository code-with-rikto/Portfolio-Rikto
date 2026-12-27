// ===== আপনার WhatsApp number এখানে বসান =====
// দেশের code সহ, শুধু সংখ্যা (+, space, - ছাড়া)। যেমন: 8801XXXXXXXXX
const WHATSAPP_NUMBER = '8801941823329';

(() => {
  const messages = [
    'Hi there! 👋 I’m Buzzy, Rikto’s little helper.',
    'Need a website, a redesign or help with a database?',
    'Tell me a bit about your idea.',
    'Write below and send it to Rikto on WhatsApp!'
  ];
  const css = document.createElement('style');
  css.textContent = `
  #wa-btn{position:fixed;right:1rem;bottom:1rem;z-index:20;width:52px;height:52px;border-radius:50%;border:2px solid var(--ink);background:var(--bg);color:var(--ink);cursor:pointer;animation:wa-float 3s ease-in-out infinite;box-shadow:0 8px 30px rgba(var(--rgb),.3)}
  #wa-btn svg{width:36px;height:40px;display:block;margin:auto}
  #wa-btn .hand{transform-origin:47px 40px;animation:wa-wave 3s infinite}
  #wa-btn .eye{animation:wa-blink 4s infinite;transform-origin:32px 17px}
  @keyframes wa-float{50%{translate:0 -8px}}
  @keyframes wa-wave{0%,60%,100%{rotate:0deg}70%,90%{rotate:-25deg}80%{rotate:5deg}}
  @keyframes wa-blink{0%,93%,100%{scale:1 1}96%{scale:1 .1}}
  #wa-box{position:fixed;right:1rem;bottom:5rem;z-index:20;width:min(280px,calc(100vw - 2rem));max-height:calc(100dvh - 6rem);display:flex;flex-direction:column;background:var(--bg);color:var(--ink);border:1px solid var(--ink);border-radius:1.2rem;overflow:hidden;box-shadow:var(--shadow)}
  #wa-box[hidden]{display:none}
  #wa-head{display:flex;justify-content:space-between;align-items:center;padding:.7rem 1rem;background:var(--ink);color:var(--on);font-weight:700}
  #wa-close{background:none;border:0;color:inherit;font-size:1.4rem;cursor:pointer}
  #wa-list{padding:.8rem;overflow:auto;min-height:0}
  #wa-list p{margin:.4rem 0;padding:.5rem .8rem;border:1px solid var(--line);border-radius:1rem 1rem 1rem .2rem;font-size:.9rem;width:fit-content}
  #wa-form{display:flex;gap:.4rem;padding:.7rem;border-top:1px solid var(--line)}
  #wa-form input{flex:1;min-width:0}#wa-form button{padding:.5rem .9rem}
  @media(max-width:600px){#wa-btn{width:44px;height:44px;right:.7rem;bottom:.7rem}#wa-btn svg{width:30px;height:34px}#wa-box{right:.7rem;bottom:4rem;width:min(260px,calc(100vw - 1.4rem))}}
  #wa-btn{animation:wa-fly 4s ease-in-out infinite}
  #wa-btn .mosq{width:40px;height:40px}
  #wa-btn .wing{transform-origin:31px 29px;animation:wa-flap .12s linear infinite alternate}
  #wa-btn .w2{animation-delay:-.06s}
  @keyframes wa-flap{to{rotate:-22deg}}
  @keyframes wa-fly{0%,100%{translate:0 0;rotate:0deg}25%{translate:-7px -9px;rotate:-8deg}50%{translate:3px -4px;rotate:5deg}75%{translate:-4px -11px;rotate:-3deg}}
  #wa-quick{display:flex;flex-wrap:wrap;gap:.4rem;padding:0 .8rem .6rem}
  #wa-quick button{border:1px solid var(--ink);background:none;color:var(--ink);border-radius:2rem;padding:.25rem .7rem;font:600 .75rem var(--font);cursor:pointer}
  #wa-quick button:hover{background:var(--ink);color:var(--on)}
  #wa-list p.me{margin-left:auto;background:var(--ink);color:var(--on);border-radius:1rem 1rem .2rem 1rem}
  @media(max-width:600px){#wa-btn .mosq{width:34px;height:34px}}`;
  document.head.append(css);

  document.body.insertAdjacentHTML('beforeend', `
  <div id="wa-box" role="dialog" aria-label="WhatsApp chat" hidden>
    <div id="wa-head">🦟 Buzzy · Rikto’s helper<button id="wa-close" aria-label="Close chat">×</button></div>
    <div id="wa-list" aria-live="polite"></div>
    <div id="wa-quick"></div>
    <form id="wa-form"><input aria-label="Your message" placeholder="Type a message"><button class="btn">Send</button></form>
  </div>
  <button id="wa-btn" aria-label="Chat on WhatsApp" aria-expanded="false">
    <svg class="mosq" viewBox="0 0 64 64" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <g class="wing w1"><ellipse cx="25" cy="17" rx="7" ry="15" transform="rotate(-35 25 17)" fill="currentColor" fill-opacity=".18"/></g>
      <g class="wing w2"><ellipse cx="39" cy="16" rx="6" ry="14" transform="rotate(20 39 16)" fill="currentColor" fill-opacity=".18"/></g>
      <ellipse cx="43" cy="39" rx="13" ry="6" transform="rotate(28 43 39)" fill="currentColor"/>
      <path d="M40 34l-4 7M46 38l-3 7M51 41l-2 6" stroke="var(--bg)"/>
      <circle cx="30" cy="31" r="7" fill="currentColor"/><circle cx="20" cy="30" r="6" fill="currentColor"/>
      <circle cx="18" cy="28" r="2" fill="var(--bg)" stroke="none"/>
      <path d="M16 34L3 52"/><path d="M19 24q-3-9-11-10M22 24q0-9-5-14"/>
      <path d="M27 36l-9 9-2 12M32 37l-3 12 3 11M36 37l9 12 9 6"/>
    </svg>
  </button>`);

  const $id = id => document.getElementById(id);
  const box = $id('wa-box'), btn = $id('wa-btn'), list = $id('wa-list'), form = $id('wa-form');
  const add = text => { const p = document.createElement('p'); p.textContent = text; list.append(p); list.scrollTop = list.scrollHeight; };
  let started = false;
  const toggle = open => {
    box.hidden = !open; btn.setAttribute('aria-expanded', open);
    if (open && !started) { started = true; messages.forEach((m, i) => setTimeout(add, 300 + i * 900, m)); }
  };
  // Ready-made questions and answers
  const faq = {
    'Services': 'Frontend, web design, responsive sites, backend, database management and maintenance.',
    'Skills': 'HTML, CSS, JavaScript, React, Python, PHP, Node.js, MySQL, MongoDB, PostgreSQL and more.',
    'Projects': 'VELMORA, Trail & Tale, Weather App, Code With Rikto and Mr. RIKTO.',
    'Hire Rikto': 'Great! Write your idea below and press Send to continue on WhatsApp.'
  };
  Object.entries(faq).forEach(([question, answer]) => {
    const b = document.createElement('button'); b.type = 'button'; b.textContent = question;
    b.onclick = () => {
      add(question); list.lastChild.className = 'me';
      add('typing…'); const wait = list.lastChild;
      setTimeout(() => { wait.textContent = answer; list.scrollTop = list.scrollHeight; }, 700);
    };
    $id('wa-quick').append(b);
  });
  btn.onclick = () => toggle(box.hidden);
  $id('wa-close').onclick = () => toggle(false);
  addEventListener('keydown', e => e.key === 'Escape' && toggle(false));
  form.onsubmit = e => {
    e.preventDefault();
    const number = WHATSAPP_NUMBER.replace(/\D/g, '');
    if (!number) return add('WhatsApp number is not set yet. Please use the contact form.');
    const text = form.querySelector('input').value.trim() || 'Hi Rikto!';
    window.open(`https://wa.me/${number}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  };
})();
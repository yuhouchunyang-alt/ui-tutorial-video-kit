const adapter = window.TutorialAdapter;
document.documentElement.style.setProperty('--accent', config.color);
document.body.innerHTML = '<div id="camera"><div id="ui"></div></div><div id="guide"><span id="guide-number">01</span><div id="guide-copy"><small></small><strong></strong></div></div>';
const root = document.getElementById('ui');
const icon = name => `<i data-lucide="${name}"></i>`;
adapter.mount(root, config, icon);
root.insertAdjacentHTML('beforeend', '<div id="cursor"><svg viewBox="0 0 27 32"><path d="M3 2.5L6 25L11 18.5L18 27L21.5 24L15 16L23 13Z" fill="#20232b" stroke="white" stroke-width="1.7" stroke-linejoin="round"/></svg></div>');
lucide.createIcons();
const timeline = gsap.timeline({ paused: true, defaults: { duration: 0.4, ease: 'power3.inOut' } });
gsap.set('#cursor', { autoAlpha: 0, x: 700, y: 450 });
gsap.set('#guide', { autoAlpha: 0 });
timeline.to('#guide', { autoAlpha: 1, duration: 0.3 }, 0.45);
let clickCount = 0;
const api = {
  tl: timeline,
  point(selector) {
    const box = root.getBoundingClientRect();
    const target = document.querySelector(selector).getBoundingClientRect();
    return {x:(target.left+target.width/2-box.left)/1.2,y:(target.top+target.height/2-box.top)/1.2};
  },
  hideInitially(selector, extra = {}) { gsap.set(selector, { autoAlpha: 0, ...extra }); },
  show(selector, at, duration = 0.25) { timeline.to(selector, { autoAlpha: 1, duration }, at); },
  hide(selector, at, duration = 0.2) { timeline.to(selector, { autoAlpha: 0, duration }, at); },
  camera(scale, x, y, at, duration = 0.65) { timeline.to('#camera', { scale, x, y, duration }, at); },
  move(x, y, at, duration = 0.5) {
    timeline.to('#cursor', { autoAlpha: 1, duration: 0.12 }, at);
    timeline.to('#cursor', { x: x - 3, y: y - 2.5, duration }, at);
  },
  click(x, y, at) {
    const ring = document.createElement('div');
    ring.className = 'click-ring';
    ring.id = `click-${clickCount++}`;
    root.appendChild(ring);
    gsap.set(ring, { autoAlpha: 0, x: x - 21, y: y - 21, scale: 0.25 });
    timeline.set(ring, { autoAlpha: 0.8, scale: 0.25 }, at);
    timeline.to(ring, { autoAlpha: 0, scale: 1.3, duration: 0.4 }, at);
    timeline.to('#cursor', { scale: 0.88, duration: 0.08 }, at);
    timeline.to('#cursor', { scale: 1, duration: 0.13 }, at + 0.08);
  },
};
adapter.compose(api, config);
const start = Number(document.body.dataset.start);
const guideNumber = document.getElementById('guide-number');
const guideSmall = document.querySelector('#guide-copy small');
const guideTitle = document.querySelector('#guide-copy strong');
guideSmall.textContent = `${config.software} · 界面操作演示`;
function draw(time) {
  const t = Math.max(0, Math.min(config.duration, time));
  timeline.time(t, true);
  const phase = Math.min(config.guides.length - 1, config.starts.slice(1).filter(value => t >= value - 0.15).length);
  guideNumber.textContent = String(phase + 1).padStart(2, '0');
  guideTitle.textContent = config.guides[phase];
  adapter.frameState?.(t, config);
}
window.film = {
  width: 1920,
  height: 1080,
  duration: Number(document.body.dataset.duration),
  ready: document.fonts.ready,
  frame(t) { draw(start + t); },
};
draw(start);

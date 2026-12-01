const { stage, capture, accent, shots, showStepCards } = tutorial;
const index = Number(document.body.dataset.shot);
const shot = shots[index];
if (!shot) throw new Error(`No shot configuration for index ${index}`);

const clamp = (n, min, max) => Math.max(min, Math.min(max, n));
const mix = (a, b, t) => a + (b - a) * t;
const smooth = t => t * t * (3 - 2 * t);
const scale = Math.min(stage.width / capture.width, stage.height / capture.height);

document.body.style.setProperty('--accent', accent);
const picture = document.createElement('main');
picture.className = 'capture';
picture.style.width = `${capture.width}px`;
picture.style.height = `${capture.height}px`;
picture.style.left = `${(stage.width - capture.width * scale) / 2}px`;
picture.style.top = `${(stage.height - capture.height * scale) / 2}px`;
picture.style.transform = `scale(${scale})`;

const image = new Image();
image.alt = '';
const ready = new Promise((resolve, reject) => {
  image.addEventListener('load', resolve, { once: true });
  image.addEventListener('error', () => reject(new Error(`Could not load ${shot.screen}`)), { once: true });
});
image.src = shot.screen;
picture.append(image);

function makeLayer(className) {
  const layer = document.createElement('div');
  layer.className = className;
  layer.hidden = true;
  picture.append(layer);
  return layer;
}

const focus = makeLayer('focus');
const pulse = makeLayer('pulse');
const pointer = makeLayer('pointer');
document.body.append(picture);

if (showStepCards && shot.label) {
  const step = document.createElement('div');
  step.className = 'step';
  step.textContent = `${String(index + 1).padStart(2, '0')}  ${shot.label}`;
  document.body.append(step);
}

function drawFocus(t) {
  const mark = shot.focus;
  focus.hidden = !mark || t < mark.from || t >= mark.to;
  if (focus.hidden) return;
  const [x, y, width, height] = mark.rect;
  Object.assign(focus.style, {
    left: `${x}px`, top: `${y}px`, width: `${width}px`, height: `${height}px`,
    opacity: clamp(Math.min(t - mark.from, mark.to - t) / .2, 0, 1),
  });
}

function drawPointer(t) {
  const path = shot.cursor;
  pointer.hidden = !path;
  pulse.hidden = true;
  if (!path) return;

  const progress = smooth(clamp(t / path.arrive, 0, 1));
  const x = mix(path.from[0], path.to[0], progress);
  const y = mix(path.from[1], path.to[1], progress);
  pointer.style.transform = `translate(${x}px, ${y}px)`;

  const elapsed = t - path.clickAt;
  if (elapsed >= 0 && elapsed < .35) {
    const fraction = elapsed / .35;
    pulse.hidden = false;
    pulse.style.transform = `translate(${x - 21}px, ${y - 21}px) scale(${mix(.4, 1.3, fraction)})`;
    pulse.style.opacity = 1 - fraction;
  }
}

window.film = {
  width: stage.width,
  height: stage.height,
  duration: shot.duration,
  ready,
  frame(time) {
    const t = clamp(time, 0, shot.duration);
    drawFocus(t);
    drawPointer(t);
  },
};
window.film.frame(0);

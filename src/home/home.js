/* The first page: India in 3D. It flies from city to city, and a click opens one. Without WebGL there is a picture, and the links still work */
import { keepOffline } from '../ui/offline.js';
import { areVisitsCounted, countVisits } from '../ui/visits.js';
import { FAMOUS } from './famous.js';
import { lightAt } from './light.js';

const KEPT = 'lang', // the same one as in the cities
  LAST = 'home', // which city was in sight, for the way back from it
  asked = new URLSearchParams(location.search),
  old = asked.get('city'),
  still = matchMedia('(prefers-reduced-motion:reduce)').matches,
  $ = (selector) => document.querySelector(selector),
  all = (selector) => [...document.querySelectorAll(selector)];

// ?city=mumbai was the address of a city before 28 December 2026
if (old && $(`[data-city="${CSS.escape(old)}"]`)) {
  asked.delete('city');
  location.replace(`./${old}${asked.size ? `?${asked}` : ''}${location.hash}`);
}

const stored = (store, key, value) => {
  try {
    if (value === undefined) return store.getItem(key);
    store.setItem(key, value);
  } catch {
    // no storage: nothing is remembered
  }
  return null;
};
const button = $('#language'),
  texts = all('[data-hi]').map((element) => ({ element, en: element.textContent, hi: element.dataset.hi }));
const show = (lang) => {
  document.documentElement.lang = lang;
  for (const text of texts) text.element.textContent = text[lang];
  button.textContent = lang == 'hi' ? 'English' : 'हिन्दी';
  button.lang = lang == 'hi' ? 'en' : 'hi';
};
const wish = (asked.get('lang') ?? stored(localStorage, KEPT) ?? navigator.language ?? '').slice(0, 2);
show(wish == 'hi' ? 'hi' : 'en');
button.hidden = false;
button.onclick = () => {
  const lang = document.documentElement.lang == 'hi' ? 'en' : 'hi';
  show(lang);
  stored(localStorage, KEPT, lang);
};

// ?hour=19.5 shows another time of the day
const HOUR = 36e5,
  INDIA = 5.5 * HOUR, // ahead of UTC
  now = () => {
    const hour = asked.get('hour');
    return hour ? Math.floor((Date.now() + INDIA) / 864e5) * 864e5 - INDIA + hour * HOUR : Date.now();
  };
const clock = new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', hour: 'numeric', minute: '2-digit' });
const showClock = () => {
  $('#clock').textContent = `${document.documentElement.lang == 'hi' ? 'भारत' : 'India'} ${clock.format(now())}`;
};
$('#counted').hidden = !areVisitsCounted;
setTimeout(keepOffline, 9000);
setTimeout(countVisits, 1500); // after the first rush, and before most people have chosen a city
showClock();
button.addEventListener('click', showClock);

const pins = all('.pin').map((element) => {
    const [lat, lon] = element.dataset.place.split(',').map(Number);
    return { element, id: element.dataset.city, lat, lon, wide: 0, shown: '' }; // wide: its name, in pixels. shown: where it is
  }),
  STOPS = [null, ...pins.map(({ id }) => id)]; // null is all of India
let stop = 0,
  isLeaving = false;

/** What the page says about the city in sight */
const say = () => {
  const id = STOPS[stop];
  document.body.classList.toggle('near', Boolean(id));
  $('.title').inert = Boolean(id);
  for (const article of all('[data-about]')) {
    const isShown = article.dataset.about == id;
    article.classList.toggle('shown', isShown);
    article.inert = !isShown;
  }
  for (const link of all('.rail a')) {
    const isShown = link.dataset.city == id;
    link.classList.toggle('shown', isShown);
    if (isShown)
      link.parentElement.scrollTo({
        left: link.offsetLeft - (innerWidth - link.offsetWidth) / 2,
        behavior: still ? 'auto' : 'smooth',
      });
  }
  stored(sessionStorage, LAST, id ?? '');
  if (id && !$(`link[href="./${id}"]`))
    document.head.append(Object.assign(document.createElement('link'), { rel: 'prefetch', href: `./${id}` }));
};

const FLIGHT = 1700, // milliseconds
  ARRIVAL = 4200,
  DIVE = 850;
const ease = (t) => (t < 0.5 ? 8 * t ** 4 : 1 - (-2 * t + 2) ** 4 / 2),
  slowing = (t) => 1 - (1 - t) ** 3.4,
  mix = (a, b, t) => a + (b - a) * t,
  clamp = (value, from = 0, to = 1) => Math.min(to, Math.max(from, value));

const FAST = 60, // pictures a second in flight, and while it only sways
  CALM = 30,
  SHARPEST = 1.5, // pixels drawn for one of the page
  LEAST = 0.75,
  LATE = 27, // milliseconds between two pictures of a flight: more is not smooth
  JUDGED = 16; // pictures
/** Draws fewer pixels where the device cannot keep up. set(density): draws with so many from now on */
const makeSharpness = (set) => {
  let share = Math.min(1, (Number(stored(localStorage, 'sharpness')) || 1) * 1.1), // a little more than last time: it may have been busy then
    gaps = [];
  const now = () => Math.max(LEAST, Math.min(devicePixelRatio, SHARPEST) * share);
  return {
    now,
    judge(gap) {
      gaps.push(gap);
      if (gaps.length < JUDGED) return;
      const middle = gaps.sort((a, b) => a - b)[JUDGED >> 1];
      gaps = [];
      if (middle < LATE || now() == LEAST) return;
      share *= 0.8;
      stored(localStorage, 'sharpness', share.toFixed(2)); // the next visit starts with it
      set(now());
    },
  };
};

const start = async () => {
  const { makeScene } = await import('./scene.js'),
    canvas = $('#india'),
    // a phone that just came online, or a graphics chip that was busy: the second try mostly works
    india = await makeScene(canvas, pins).catch(async (error) => {
      console.warn('Trying 3D again:', error.message);
      await new Promise((resolve) => setTimeout(resolve, 700));
      return makeScene(canvas, pins);
    }),
    { camera, places } = india;
  let width, height, isTall, overview;
  const sharpness = makeSharpness((density) => india.resize(width, height, density));

  const place = (view) => {
    const flat = Math.cos(view.pitch) * view.distance;
    camera.position.set(
      view.x + Math.sin(view.yaw) * flat,
      view.y + Math.sin(view.pitch) * view.distance,
      view.z + Math.cos(view.yaw) * flat,
    );
    camera.lookAt(view.x, view.y, view.z);
    camera.updateProjectionMatrix();
    // moves the picture aside, where the words leave room
    camera.projectionMatrix.elements[8] = -view.right;
    camera.projectionMatrix.elements[9] = -view.up;
    camera.updateMatrixWorld();
  };
  const OUTLINE = [[23.7, 68.1], [35.6, 77.8], [37.05, 74.5], [28.2, 97.4], [8.1, 77.5], [10, 72.2]].map(([lat, lon]) => india.toPlace(lat, lon)); // prettier-ignore
  /** All of India, as large as the free part of the window lets it be */
  const wholeOf = () => {
    const free = isTall
      ? { left: 14, right: width - 14, top: Math.max(170, height * 0.24), bottom: height - 128 }
      : { left: width * 0.3, right: width - 40, top: 56, bottom: height - 76 };
    const view = { x: 0.4, y: 0, z: 1, distance: 60, pitch: isTall ? 1.16 : 0.88, yaw: 0, right: 0, up: 0 };
    let from = 20,
      to = 260,
      box;
    for (let i = 0; i < 18; i++) {
      view.distance = (from + to) / 2;
      place(view);
      const points = OUTLINE.map(([x, z]) => india.onScreen(x, z < -10 ? 1 : 0, z, width, height)),
        [xs, ys] = [points.map(({ x }) => x), points.map(({ y }) => y)];
      box = { left: Math.min(...xs), right: Math.max(...xs), top: Math.min(...ys), bottom: Math.max(...ys) };
      if (box.right - box.left > free.right - free.left || box.bottom - box.top > free.bottom - free.top) from = view.distance;
      else to = view.distance;
    }
    view.right = (free.left + free.right - box.left - box.right) / width;
    view.up = -(free.top + free.bottom - box.top - box.bottom) / height;
    return { ...view, size: isTall ? 1.85 : 1.6 };
  };
  const nearTo = (id) => {
    const { x, y, z, high, reach } = places[id] ?? { ...pinPlace(id), high: 1, reach: 1 },
      open = 2 * Math.tan((camera.fov * Math.PI) / 360),
      distance = Math.max(
        high / (isTall ? 0.3 : 0.44) / open,
        (reach * 1.75) / ((isTall ? 0.86 : 0.44) * open * camera.aspect),
        5.4,
      );
    return {
      x,
      y: y + high * 0.46,
      z,
      distance,
      pitch: 0.2,
      yaw: FAMOUS[id]?.yaw ?? -0.28,
      right: isTall ? 0 : 0.36,
      up: isTall ? 0.2 : 0.02,
      size: 1,
    };
  };
  const pinPlace = (id) => {
    const { lat, lon } = pins.find((pin) => pin.id == id),
      [x, z] = india.toPlace(lat, lon);
    return { x, y: 0.1, z };
  };
  const viewOf = (id) => (id ? nearTo(id) : overview);

  let view, // where the camera is
    flight = null, // { from, to, begin, length, how, done }
    arrival = null, // when the page was opened: the sun comes up and the buildings rise
    pointed = null; // the city under the pointer
  const chosen = Object.fromEntries(pins.map(({ id }) => [id, 0])),
    sunk = { ...chosen }, // 1: gone into the ground, because it stands before the city in sight
    aim = { x: 0, y: 0 },
    look = { x: 0, y: 0 };

  const fly = (to, length = FLIGHT, how = ease) =>
    new Promise((done) => {
      if (still) length = 1;
      flight = { from: { ...view }, to, begin: performance.now(), length, how, done };
    });
  const inFlight = ({ from, to, how }, t) => {
    const share = how(t),
      far = Math.hypot(to.x - from.x, to.z - from.z),
      between = Object.fromEntries(Object.keys(to).map((key) => [key, mix(from[key], to[key], share)]));
    // near to near it rises on the way, and from high up it comes down in even steps
    between.distance =
      Math.exp(mix(Math.log(from.distance), Math.log(to.distance), share)) + Math.sin(Math.PI * share) * far * 0.42;
    between.pitch += Math.sin(Math.PI * share) * Math.min(0.32, far * 0.03);
    return between;
  };

  const goTo = (next) => {
    next = clamp(next, 0, STOPS.length - 1);
    if (next == stop || isLeaving) return;
    stop = next;
    say();
    fly(viewOf(STOPS[stop]));
  };
  const open = async (id, href) => {
    if (isLeaving) return;
    isLeaving = true;
    stored(sessionStorage, LAST, STOPS[stop] ?? '');
    const near = nearTo(id);
    document.body.classList.add('leaving');
    await fly(
      { ...near, distance: near.distance * 0.42, pitch: 0.16, right: 0, up: 0 },
      stop ? DIVE : DIVE * 1.5,
      (t) => t ** 2.2,
    );
    location.href = href;
  };

  const resize = () => {
    ({ innerWidth: width, innerHeight: height } = window);
    isTall = width < 760 && height > width * 0.9;
    india.resize(width, height, sharpness.now());
    measureNames();
    overview = wholeOf();
    if (!isLeaving) {
      view = { ...viewOf(STOPS[stop]) };
      flight = null;
    }
  };
  // once, and not with each picture: asking for a width makes the browser lay out the page
  const measureNames = () => {
    for (const pin of pins) pin.wide = pin.element.firstElementChild.offsetWidth;
  };
  resize();
  addEventListener('resize', resize);
  button.addEventListener('click', measureNames);
  document.fonts?.ready.then(measureNames);

  // the hour runs from the other end of the day to now
  const hourOf = (time) => {
    const isNight = lightAt(time).up < 0.05,
      share = arrival == null ? 1 : clamp((performance.now() - arrival) / (ARRIVAL * 0.86));
    return time - (isNight ? 5.2 : 1) * HOUR * (1 - slowing(share)) * (isNight ? 1 : nightAgo(time));
  };
  const nightAgo = (time) => {
    let hours = 0;
    while (hours < 14 && lightAt(time - hours * HOUR).up > -0.16) hours += 0.25;
    return hours;
  };

  let drawn = 0,
    lit = 0;
  const frame = (at) => {
    requestAnimationFrame(frame);
    const isBusy = Boolean(flight) || arrival != null;
    if (at - drawn < 1000 / (isBusy ? FAST : CALM) - 4) return;
    const passed = Math.min(0.1, (at - drawn) / 1000);
    if (isBusy) sharpness.judge(at - drawn);
    drawn = at;
    if (flight) {
      const t = clamp((performance.now() - flight.begin) / flight.length);
      view = inFlight(flight, t);
      if (t == 1) {
        view = { ...flight.to };
        const { done } = flight;
        flight = null;
        done();
      }
    }
    const since = arrival == null ? Infinity : performance.now() - arrival;
    if (arrival != null || at - lit > 20000 || !lit) {
      if (at - lit > 20000) showClock();
      lit = at;
      india.setTime(hourOf(now()));
    }
    if (since > ARRIVAL) arrival = null;
    pins.forEach(({ id }, i) => {
      const isChosen = pointed == id || STOPS[stop] == id,
        t = clamp((since - ARRIVAL * 0.42 - i * 130) / 800),
        grown = t == 1 ? 1 : t <= 0 ? 0 : 1 + 2.4 * (t - 1) ** 3 + 1.4 * (t - 1) ** 2;
      chosen[id] += (isChosen - chosen[id]) * Math.min(1, passed * 9);
      sunk[id] = clamp(sunk[id] + (FAMOUS[STOPS[stop]]?.hides?.includes(id) ? passed : -passed) * 1.3);
      if (places[id])
        india.setModel(id, {
          grown: grown * (1 - ease(sunk[id])),
          size: view.size * (1 + 0.14 * chosen[id] * (stop == 0)),
          chosen: stop ? 0 : chosen[id],
        });
    });
    for (const axis of ['x', 'y']) look[axis] += (aim[axis] - look[axis]) * Math.min(1, passed * 2.6);
    const sway = still ? 0 : 1,
      isNear = clamp((overview.distance - view.distance) / overview.distance);
    place({
      ...view,
      yaw: view.yaw + sway * (look.x * mix(0.09, 0.3, isNear) + Math.sin(at / 9000) * mix(0.025, 0.2, isNear)),
      pitch: clamp(view.pitch + sway * look.y * 0.06, 0.1, 1.4),
    });
    india.setClouds(clamp(1.1 - isNear * 1.9));
    india.setHaze(view.distance * mix(1.45, 1.15, isNear));
    india.draw(at / 1000);
    placePins();
  };

  const placePins = () => {
    for (const pin of pins) {
      const { element, id } = pin,
        { x, y, z, high, wide } = places[id] ?? { ...pinPlace(id), high: 0.4, wide: 0.6 },
        foot = india.onScreen(x, y, z, width, height),
        head = india.onScreen(x, y + high * view.size, z, width, height),
        half = Math.max(16, ((foot.y - head.y) / high) * wide * 0.52);
      const place = `translate(${foot.x.toFixed(1)}px,${foot.y.toFixed(1)}px)`,
        size = `--high:${Math.max(30, foot.y - head.y).toFixed(0)}px;--half:${half.toFixed(0)}px`;
      if (pin.shown == place + size) continue;
      pin.shown = place + size;
      element.style.cssText = `transform:${place};${size}`;
      // at the edge of a small screen the name changes to the other side
      element.classList.toggle('turned', foot.x - half - pin.wide < 14);
    }
  };

  // --- pointer, wheel, touch, keys
  const step = (by) => goTo(stop + by);
  let rested = 0,
    pull = 0,
    down = null;
  addEventListener(
    'wheel',
    (event) => {
      event.preventDefault();
      const moment = performance.now();
      if (moment - rested < 900) return;
      pull += Math.abs(event.deltaY) > Math.abs(event.deltaX) ? event.deltaY : event.deltaX;
      if (Math.abs(pull) < 24) return;
      step(Math.sign(pull));
      pull = 0;
      rested = moment;
    },
    { passive: false },
  );
  addEventListener('pointermove', ({ clientX, clientY, pointerType }) => {
    if (pointerType == 'mouse') Object.assign(aim, { x: -(clientX / width - 0.5), y: clientY / height - 0.5 });
  });
  addEventListener('pointerdown', ({ clientX, clientY, pointerType, target }) => {
    down = target.closest('.rail') ? null : { x: clientX, y: clientY, pointerType };
  });
  addEventListener('pointerup', ({ clientX, clientY }) => {
    if (!down) return;
    const [dx, dy] = [clientX - down.x, clientY - down.y],
      most = Math.abs(dx) > Math.abs(dy) ? dx : dy;
    down = null;
    if (Math.abs(most) > 44) step(-Math.sign(most));
  });
  addEventListener('keydown', ({ key }) => {
    if (key == 'ArrowRight' || key == 'ArrowDown') step(1);
    else if (key == 'ArrowLeft' || key == 'ArrowUp') step(-1);
    else if (key == 'Escape') goTo(0);
  });
  $('#home').onclick = () => goTo(0);

  let waiting;
  for (const link of all('[data-city]')) {
    const { city } = link.dataset,
      isPin = link.classList.contains('pin'),
      at = STOPS.indexOf(city);
    if (at < 0) continue;
    link.addEventListener('pointerenter', ({ pointerType }) => {
      if (pointerType != 'mouse') return;
      if (isPin) pointed = city;
      else {
        clearTimeout(waiting);
        waiting = setTimeout(() => goTo(at), 160);
      }
    });
    link.addEventListener('pointerleave', () => {
      clearTimeout(waiting);
      if (isPin) pointed = null;
    });
    link.addEventListener('focus', () => !isPin && link.matches(':focus-visible') && goTo(at));
    link.addEventListener('click', (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      open(city, link.href);
    });
  }
  // back from a city, the page may come as it was left
  addEventListener('pageshow', ({ persisted }) => {
    if (!persisted) return;
    isLeaving = false;
    document.body.classList.remove('leaving');
    view = { ...viewOf(STOPS[stop]) };
  });

  // --- the beginning
  const last = STOPS.indexOf(stored(sessionStorage, LAST));
  if (last > 0) {
    stop = last;
    view = { ...viewOf(STOPS[stop]) };
  } else if (!still) {
    arrival = performance.now();
    view = {
      ...overview,
      x: -1.5,
      z: 12.5,
      y: 0.4,
      distance: overview.distance * 0.27,
      pitch: 0.13,
      yaw: -0.35,
      right: 0,
      up: 0,
    };
    fly(overview, ARRIVAL, (t) => ease(t) * 0.5 + slowing(t) * 0.5);
  }
  say();
  requestAnimationFrame(frame);
  requestAnimationFrame(() => document.body.classList.add('ready'));
  if (import.meta.env.DEV) Object.assign(window, { india, homeView: () => view, goTo });
};
start().catch((error) => {
  console.warn('No 3D:', error.message);
  document.body.classList.add('flat', 'ready');
});

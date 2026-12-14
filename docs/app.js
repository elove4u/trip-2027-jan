"use strict";
const VIEWS = [["events", "일정", "🗓️"], ["meals", "식당", "🍽️"], ["routes", "교통", "🚗"], ["hotels", "숙소", "🏨"], ["tasks", "준비", "✅"]];
const MEAL_LABELS = { breakfast: "아침", lunch: "점심", dinner: "저녁" };
const todayLocal = new Intl.DateTimeFormat("sv-SE", { timeZone: trip.timeZone }).format(new Date());
let dayIndex = Math.max(0, trip.days.findIndex(d => d.date === todayLocal));
let view = "events";
let mapInstance = null;
let renderToken = 0;

const el = (tag, attrs = {}, ...kids) => {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v == null || v === false) continue;
    if (k === "class") n.className = v; else if (k === "text") n.textContent = v;
    else if (k.startsWith("on")) n.addEventListener(k.slice(2), v); else n.setAttribute(k, v);
  }
  for (const kid of kids.flat()) if (kid != null) n.append(kid.nodeType ? kid : document.createTextNode(kid));
  return n;
};
const place = id => trip.places[id];
const naverLink = (q) => `https://map.naver.com/p/search/${encodeURIComponent(q)}`;
const kakaoRatingLink = (q) => `https://map.kakao.com/link/search/${encodeURIComponent(q)}`;
const placeLink = (p) => naverLink(p.q || p.name);
// Resolve an item's explicit `link` targets ("r:<id>" restaurant / "p:<id>" place) into labeled Naver links.
const linkTargets = (link) => (link || []).map(ref => {
  const [kind, id] = ref.split(":");
  const t = kind === "r" ? trip.restaurants[id] : trip.places[id];
  return { name: t.name.replace(/\s*\(확인 필요\)$/, ""), href: naverLink(t.q) };
});
const naverLinks = (link, suffix = "") => linkTargets(link).map(t => el("a", { href: t.href, target: "_blank", rel: "noopener", text: `네이버 지도: ${t.name}${suffix}` }));
const cityColor = day => trip.cities[day.city].color;

function header() {
  document.title = trip.title;
  document.querySelector("#title").textContent = trip.title;
  document.querySelector("#subtitle").textContent = trip.subtitle;
  document.querySelector("#route").textContent = trip.route;
}

function render(direction) {
  const token = ++renderToken;
  const day = trip.days[dayIndex];
  document.documentElement.style.setProperty("--city", cityColor(day));
  const dates = document.querySelector("#dates");
  const perDay = ["events", "meals", "routes"].includes(view);
  dates.replaceChildren(...trip.days.map((d, i) => el("button", {
    type: "button", "aria-current": String(perDay && i === dayIndex), style: `--city:${cityColor(d)}`,
    onclick: () => { const dir = i > dayIndex ? "l" : "r"; dayIndex = i; if (!perDay) view = "events"; render(dir); }
  }, `${d.label} ${trip.cities[d.city].name}`)));
  dates.children[dayIndex]?.scrollIntoView({ inline: "center", block: "nearest" });
  document.querySelector("#tabs").replaceChildren(...VIEWS.map(([k, label, icon]) => el("button", {
    type: "button", "aria-current": String(k === view), onclick: () => { view = k; render(); window.scrollTo(0, 0); }
  }, el("span", { "aria-hidden": "true", text: icon }), label)));
  if (mapInstance) { mapInstance.remove(); mapInstance = null; }
  const content = document.querySelector("#content");
  content.className = direction ? `slide-${direction}` : "";
  const builders = { events: renderEvents, meals: renderMeals, routes: renderRoutes, hotels: renderHotels, tasks: renderTasks };
  content.replaceChildren(...builders[view](day, token));
  document.querySelector("#sr").textContent = perDay ? `${day.label} ${trip.cities[day.city].name}` : "";
}

function dayHead(day) {
  return el("div", { class: "dayhead" },
    el("div", { class: "city", text: `${day.label} · ${trip.cities[day.city].name}` }),
    el("h2", { text: day.title }), el("p", { text: day.brief }));
}

function photoHero(day) {
  const photos = day.photos || [];
  if (!photos.length) return el("div");
  const [main, ...rest] = photos;
  const img = (ph, cls) => el("figure", { class: cls },
    el("img", { src: trip.photoCredits[ph.img].src, alt: ph.caption, referrerpolicy: "no-referrer", loading: cls === "ph-main" ? "eager" : "lazy", decoding: "async" }),
    el("figcaption", { text: ph.caption }));
  const credit = photos.map(ph => trip.photoCredits[ph.img]).filter(Boolean);
  return el("section", { class: "photos", "aria-label": `${trip.cities[day.city].name} 명소 사진` },
    img(main, "ph-main"),
    rest.length ? el("div", { class: "ph-row" }, rest.map(ph => img(ph, "ph-sub"))) : null,
    el("p", { class: "ph-credit" }, "사진: Wikimedia Commons · ",
      credit.flatMap((c, i) => [i ? " · " : "", el("a", { href: c.page, target: "_blank", rel: "noopener", text: `${c.artist} (${c.license})` })])));
}

function statusBadge(s) { return s ? el("span", { class: `badge s-${s.replace(/\s/g, "")}`, text: s }) : null; }

function renderEvents(day, token) {
  const out = [dayHead(day)];
  out.unshift(photoHero(day));
  for (const ev of day.events) {
    const p = place(ev.place);
    const wx = el("span", { class: "wx", "data-wx": "" });
    out.push(el("article", { class: `card tl${ev.status === "선택" ? " optional" : ""}` },
      el("div", { class: "t", text: ev.time }),
      el("div", {},
        el("h3", {}, ev.title, statusBadge(ev.status), wx),
        el("p", { text: ev.note }),
        ev.link ? el("div", { class: "links" }, naverLinks(ev.link)) : null)));
    if (p) loadWeather(day.date, ev.time, p, token).then(t => { if (t && token === renderToken) { wx.textContent = t.text; wx.setAttribute("aria-label", t.label); } });
  }
  out.push(el("div", { class: "card note-rain" }, el("strong", { text: "☔ 비·강풍 대안 " }), day.rain));
  return out;
}

function mealCard(id, primary) {
  const r = trip.restaurants[id];
  return el("article", { class: `card meal${primary ? " primary" : ""}` },
    el("div", { class: "pic", role: "img", "aria-label": `${r.food} 아이콘`, text: r.icon }),
    el("div", {},
      el("h4", { text: r.name }),
      el("div", { class: "food", text: `${r.area} · ${r.food}` }),
      el("div", { class: "price", text: r.price }),
      el("div", { class: "tags" }, el("span", { class: "kakao", text: "카카오맵 평점 확인 필요" }), r.tags.map(t => el("span", { text: t }))),
      el("p", { text: r.note }),
      el("div", { class: "links" },
        el("a", { href: naverLink(r.q), target: "_blank", rel: "noopener", text: `네이버 지도: ${r.name}` }),
        el("a", { href: kakaoRatingLink(r.q), target: "_blank", rel: "noopener", text: "카카오 평점 확인" }))));
}

function renderMeals(day) {
  const out = [dayHead(day)];
  for (const key of ["breakfast", "lunch", "dinner"]) {
    const ids = day.meals[key];
    const ev = day.events.find(e => e.meal === key);
    out.push(el("h3", { class: "sec", text: `${MEAL_LABELS[key]}${ev ? ` · ${ev.time}` : ""}` }));
    if (!ids.length) {
      const msg = key === "dinner" && day.id === "d4" ? "장인어른 댁에서 저녁." : key === "breakfast" ? (day.breakfastNote || "이동 중 간단히.") : "등록된 후보 없음";
      out.push(el("div", { class: "card", text: msg }));
      continue;
    }
    out.push(el("div", { class: "meals" }, ids.map((id, i) => mealCard(id, i === 0))));
  }
  out.push(el("p", { class: "foot", text: "테두리 카드 = 기본 추천, 나머지는 대안. 기준: 카카오맵 4.0점↑ · 리뷰 100건↑ · 1인 3만원 이하 · 대기 30분 이내. 평점은 '카카오 평점 확인' 링크로 확인하세요." }));
  return out;
}

function renderRoutes(day, token) {
  const out = [dayHead(day)];
  const mapBox = el("div", { class: "map", id: "map" });
  out.push(mapBox);
  out.push(el("div", { class: "card flow" }, day.route.map((id, i) => el("span", {}, el("span", { class: "n", text: String(i + 1) }), place(id).name, i < day.route.length - 1 ? " →" : ""))));
  for (const leg of day.transit) {
    out.push(el("article", { class: "card tl leg" },
      el("div", { class: "t", text: leg.time }),
      el("div", {},
        el("h3", {}, leg.title, el("span", { class: "badge", text: leg.mode })),
        el("p", { text: leg.duration }),
        el("ol", {}, leg.steps.map(s => el("li", { text: s }))),
        el("div", { class: "links" },
          naverLinks(leg.link, " (→ 길찾기)"),
          leg.infoLink ? el("a", { href: leg.infoLink, target: "_blank", rel: "noopener", text: "공식 사이트" }) : null))));
  }
  out.push(el("p", { class: "foot", text: "지도 핀은 대략 위치이며 선은 방문 순서를 뜻합니다. 실제 경로는 네이버 지도에서 도착지를 연 뒤 '길찾기'로 확인하세요." }));
  requestAnimationFrame(() => initMap(day, mapBox, token));
  return out;
}

function initMap(day, box, token) {
  if (token !== renderToken) return;
  const pts = day.route.map(id => place(id));
  const fallback = () => { box.replaceChildren(el("div", { class: "map-fallback", text: `지도를 불러올 수 없어요. 방문 순서: ${pts.map((p, i) => `${i + 1}. ${p.name}`).join(" → ")}` })); };
  if (!window.maplibregl || !navigator.onLine) return fallback();
  try {
    const map = new maplibregl.Map({ container: box, style: "https://tiles.openfreemap.org/styles/liberty", attributionControl: { compact: true }, cooperativeGestures: true });
    mapInstance = map;
    const bounds = new maplibregl.LngLatBounds();
    pts.forEach(p => bounds.extend([p.lng, p.lat]));
    map.fitBounds(bounds, { padding: 40, duration: 0, maxZoom: 13 });
    pts.forEach((p, i) => {
      const pin = el("div", { class: "pin", text: String(i + 1), style: `--city:${cityColor(day)}` });
      new maplibregl.Marker({ element: pin }).setLngLat([p.lng, p.lat])
        .setPopup(new maplibregl.Popup({ offset: 14 }).setDOMContent(el("div", {}, el("strong", { text: p.name }), p.q ? el("br") : null, p.q ? el("a", { href: placeLink(p), target: "_blank", rel: "noopener", text: "네이버 지도" }) : null))).addTo(map);
    });
    map.on("load", () => {
      if (token !== renderToken) return;
      map.addSource("route", { type: "geojson", data: { type: "Feature", geometry: { type: "LineString", coordinates: pts.map(p => [p.lng, p.lat]) } } });
      map.addLayer({ id: "route", type: "line", source: "route", paint: { "line-color": cityColor(day), "line-width": 3, "line-opacity": .8 } });
    });
    map.on("error", e => { if (e?.error?.status) fallback(); });
  } catch (e) { fallback(); }
}

function renderHotels() {
  return [el("div", { class: "dayhead", style: "--city:#10283a" }, el("h2", { text: "숙소" }), el("p", { text: "체크인 순서" })),
    ...trip.hotels.map(h => el("article", { class: "card" },
      el("div", { class: "city", style: "font-size:.8rem;font-weight:800;color:var(--muted)", text: `${h.night} · ${h.city}` }),
      el("h3", { style: "margin:2px 0" }, h.name, " ", statusBadge(h.status)),
      el("p", { style: "margin:4px 0;color:var(--muted);font-size:.9rem", text: h.detail }),
      h.link ? el("div", { class: "links" }, naverLinks(h.link)) : null))];
}

function renderTasks() {
  const key = id => `${trip.id}:task:${id}`;
  const tasks = [...trip.tasks].sort((a, b) => a.due.localeCompare(b.due));
  return [el("div", { class: "dayhead", style: "--city:#10283a" }, el("h2", { text: "준비할 일" }), el("p", { text: "마감일 순 · 체크는 이 기기에 저장됩니다" })),
    ...tasks.map(t => {
      const done = localStorage.getItem(key(t.id)) === "1";
      const card = el("label", { class: `card task${done ? " done" : ""}` });
      const box = el("input", { type: "checkbox", onchange: e => { localStorage.setItem(key(t.id), e.target.checked ? "1" : "0"); card.classList.toggle("done", e.target.checked); } });
      box.checked = done;
      card.append(box, el("div", {}, el("div", { class: "due", text: `${t.due.slice(5).replace("-", "/")}까지` }), el("h4", { text: t.title }), el("p", { text: t.how }),
        t.link ? el("a", { href: t.link, target: "_blank", rel: "noopener", text: "바로가기" }) : null));
      return card;
    })];
}

// Weather: Open-Meteo hourly forecast, only when the date is within the 16-day window.
const WX = { 0: ["☀️", "맑음"], 1: ["🌤️", "대체로 맑음"], 2: ["⛅", "구름 조금"], 3: ["☁️", "흐림"], 45: ["🌫️", "안개"], 48: ["🌫️", "안개"], 51: ["🌦️", "이슬비"], 61: ["🌧️", "비"], 63: ["🌧️", "비"], 65: ["🌧️", "강한 비"], 71: ["🌨️", "눈"], 73: ["🌨️", "눈"], 75: ["❄️", "많은 눈"], 80: ["🌦️", "소나기"], 95: ["⛈️", "뇌우"] };
const wxCache = new Map();
async function loadWeather(date, time, p, token) {
  const days = (new Date(date) - new Date(todayLocal)) / 864e5;
  if (days < 0 || days > 15) return null;
  const k = `${p.lat.toFixed(2)},${p.lng.toFixed(2)},${date}`;
  try {
    if (!wxCache.has(k)) {
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${p.lat}&longitude=${p.lng}&hourly=temperature_2m,weather_code&timezone=Asia%2FSeoul&start_date=${date}&end_date=${date}`;
      wxCache.set(k, fetch(url).then(r => r.ok ? r.json() : null));
    }
    const data = await wxCache.get(k);
    if (!data?.hourly || token !== renderToken) return null;
    const h = Math.min(23, parseInt(time, 10));
    const temp = Math.round(data.hourly.temperature_2m[h]);
    const code = data.hourly.weather_code[h];
    const [icon, label] = WX[code] || WX[Math.floor(code / 10) * 10] || ["", "날씨"];
    return { text: `${icon} ${temp}°C`, label: `${label} ${temp}도` };
  } catch { return null; }
}

// Swipe between days on per-day views (ignores map area and vertical scroll).
let sx = 0, sy = 0, fromMap = false;
document.addEventListener("touchstart", e => { const t = e.touches[0]; sx = t.clientX; sy = t.clientY; fromMap = !!e.target.closest(".map,.maplibregl-popup"); }, { passive: true });
document.addEventListener("touchend", e => {
  if (fromMap || !["events", "meals", "routes"].includes(view)) return;
  const t = e.changedTouches[0]; const dx = t.clientX - sx, dy = t.clientY - sy;
  if (Math.abs(dx) < 80 || Math.abs(dx) < Math.abs(dy) * 1.8) return;
  const next = dayIndex + (dx < 0 ? 1 : -1);
  if (next < 0 || next >= trip.days.length) return;
  dayIndex = next; render(dx < 0 ? "l" : "r");
}, { passive: true });

// PWA install + service worker.
let deferred = null;
window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); deferred = e; document.querySelector("#install").hidden = false; });
document.querySelector("#install").addEventListener("click", async () => { if (!deferred) return; deferred.prompt(); await deferred.userChoice; deferred = null; document.querySelector("#install").hidden = true; });
if (/iphone|ipad/i.test(navigator.userAgent) && !navigator.standalone) document.querySelector("#ios-hint").hidden = false;
if ("serviceWorker" in navigator) window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(() => {}));

header();
render();

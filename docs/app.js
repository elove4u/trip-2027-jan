"use strict";
const $ = (selector) => document.querySelector(selector);
const paths = {
  calendar: "M4 5h16v16H4z M4 10h16 M8 3v4m8-4v4 M8 14h1m3 0h1m3 0h1m-9 3h1m3 0h1",
  food: "M3 3v6q0 3 4 3t4-3V3 M7 3v18 M20 21V3q-5 2-5 11h5",
  map: "M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3z M9 3v15m6-12v15",
  bed: "M3 19V5m0 11h18v3m0-3v-5q0-2-2-2h-7v7 M7.5 8a2.5 2.5 0 1 0 .01 0",
  check: "M8 5H5v16h14V5h-3 M8 3h8v4H8z M8 13l3 3 5-5",
  clock: "M12 2a10 10 0 1 0 .01 0 M12 6v6l4 2",
  pin: "M20 10q0 5-8 12Q4 15 4 10a8 8 0 1 1 16 0 M12 7a3 3 0 1 0 .01 0",
  user: "M9 3a4 4 0 1 0 .01 0 M2 21v-2q0-5 7-5t7 5v2 M16 4q6 3 0 7 M18 14q4 1 4 6",
  car: "M4 11l2-6h12l2 6 M3 11h18v7H3z M5 18v2m14-2v2 M6 14.5h1m10 0h1",
  train: "M6 3h12q2 0 2 3v10q0 2-2 2H6q-2 0-2-2V6q0-3 2-3 M4 11h16 M8 18l-3 3m11-3 3 3 M8 14h.1m8 0h.1",
  home: "M2 11l10-9 10 9 M5 9v12h14V9 M10 21v-7h4v7",
  walk: "M14 2a1.6 1.6 0 1 0 .01 0 M5 12l2-4 5-1 3 5 4 1 M12 7l-2 7 4 3 1 5 M9 16l-2 4-3 1",
  tree: "M12 3L5 12h3l-5 6h18l-5-6h3L12 3zm0 15v4",
  sun: "M2 18h20 M5 21h14 M6 15a6 6 0 0 1 12 0 M12 3v3 M3 7l2 2 M21 7l-2 2",
  arrow: "M9 5l7 7-7 7",
  back: "M15 5l-7 7 7 7",
  more: "M4 12h16m-7-7 7 7-7 7",
  rain: "M2 13a10 10 0 1 1 20 0z M12 13v6a2 2 0 0 1-4 0",
  phone: "M4 3h5l1 5-3 2q1 5 7 7l2-3 5 1v5Q5 23 3 5z",
  print: "M6 8V3h12v5M6 17H3V8h18v9h-3M6 14h12v7H6z M17 11h1",
  zoom: "M3 9V3h6m6 0h6v6m0 6v6h-6M9 21H3v-6",
  star: "M12 2Q11 11 2 12q9 1 10 10 1-9 10-10-9-1-10-10Z",
};
const icon = (name, size = 19) =>
  `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]}"/></svg>`;
const tabs = [
  ["events", "일정", "calendar"],
  ["meals", "식당", "food"],
  ["routes", "이동 지도", "map"],
  ["hotels", "숙소", "bed"],
  ["tasks", "여행 준비", "check"],
];
const mealLabels = { breakfast: "아침", cafe: "카페", lunch: "점심", dinner: "저녁" };
const days = trip.days,
  P = trip.places,
  R = trip.restaurants;
const todayLocal = new Intl.DateTimeFormat("sv-SE", { timeZone: trip.timeZone }).format(new Date());
let dayIndex = Math.max(
    0,
    days.findIndex((d) => d.date === todayLocal),
  ),
  view = "events",
  slide = 0,
  map,
  renderToken = 0;
const selected = (on) => (on ? 'aria-current="true"' : "");
const money = (n) => n.toLocaleString("ko-KR") + "원";
const a = (url, label, cls = "") =>
  `<a class="${cls}" href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`;
const naver = (p) =>
  p.naverUrl ||
  (p.pid
    ? `https://map.naver.com/p/entry/place/${p.pid}?lng=${p.lng}&lat=${p.lat}`
    : "https://map.naver.com/p/search/" + encodeURIComponent(p.q));
const kakao = (p) => "https://map.kakao.com/link/map/" + encodeURIComponent(p.name) + "," + p.lat + "," + p.lng;
const navLink = (p) => a(naver(p), icon("pin", 15) + "네이버 지도");
const tel = (p) => (p.phone ? `<a href="tel:${p.phone}">${icon("phone", 15)}${p.phone}</a>` : "");
const target = (ref) => (ref[0] === "r" ? R[ref.slice(2)] : P[ref.slice(2)]);
const links = (item) => (item.link || []).map((ref) => navLink(target(ref))).join("");
const badge = (text) =>
  text ? `<span class="badge ${text === "확정" ? "ok" : text === "선택" ? "soft" : ""}">${text}</span>` : "";
const go = (v, i = dayIndex) => "#" + days[i].id + "/" + v;
const placePhoto = (id) => "./assets/" + id + ".jpg";
const thumb = (id) => "./assets/menu/" + id + ".jpg";
function dish(id) {
  const r = R[id];
  return `<button class="dish" data-food="${id}" aria-label="${r.name} ${r.food} 사진 확대"><img src="${thumb(id)}" referrerpolicy="no-referrer" alt="${r.name}의 ${r.food}" data-r="${id}"><span>${icon("zoom", 15)}</span></button>`;
}
document.addEventListener(
  "error",
  (e) => {
    const im = e.target;
    if (!im.dataset?.r) return;
    const r = R[im.dataset.r];
    if (!im.dataset.retry) {
      im.dataset.retry = "1";
      im.src = r.photo;
    } else
      im.closest("button,figure").outerHTML = a(
        "https://m.place.naver.com/restaurant/" + r.pid + "/menu/list",
        r.name + " 메뉴 사진 보기",
        "fallback",
      );
  },
  true,
);
function hero() {
  const d = days[dayIndex],
    p = d.photos[slide];
  $("#hero").innerHTML = `<img class="cover" data-scene="${p.img}" src="${placePhoto(p.img)}" alt="${p.caption}" fetchpriority="high">
 <div class="intro"><div class="script">Winter Road Trip <svg viewBox="0 0 38 32" width="34" height="30" aria-hidden="true"><path d="M3 13l3-10m6 15L23 7m-4 18 13-2" stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round"/></svg></div>
 <h1>우리 가족 겨울 바다 여행</h1>
 <p>${icon("calendar")}2027. 1. 25 (월) – 1. 28 (목) <i></i>3박 4일<i></i>${icon("user")}성인 4명<i></i>${icon("car")}자가용</p></div>
 <div class="caption">${icon("pin", 16)}${p.caption}</div>
 <div class="carousel"><button data-dir="-1" aria-label="이전 사진">${icon("back", 18)}</button><span>${slide + 1} / ${d.photos.length}</span><button data-dir="1" aria-label="다음 사진">${icon("arrow", 18)}</button></div>`;
}
function header() {
  $("#tabs").innerHTML = tabs
    .map(([v, l, ic]) => `<a ${selected(v === view)} href="${go(v)}">${icon(ic, 20)}${l}</a>`)
    .join("");
  const perDay = ["events", "meals", "routes"].includes(view);
  $("#dates").hidden = !perDay;
  $("#hero").hidden = !perDay;
  if (!perDay) return;
  hero();
  $("#dates").innerHTML = days
    .map(
      (d, i) => `<a href="${go(view, i)}" ${selected(i === dayIndex)}>
 <b>DAY 0${i + 1}</b><span>${[trip.cities.jeongdongjin.name, "포항 · 부산", "부산 · 남해", "남해 · 목포"][i]}</span><small>${d.label.replace(" ", " (")})</small></a>`,
    )
    .join("");
}
const dishId = (e) => e.link[0].slice(2);
function row(e) {
  const p = P[e.place];
  const photo = e.photo
    ? `<button class="dish sight" data-sight="${e.photo}" aria-label="${p.name} 사진 확대"><img src="${placePhoto(e.photo)}" alt="${p.name}"><span>${icon("zoom", 15)}</span></button>`
    : "";
  return `<article class="row"><time>${e.time}</time><div class="line"><span class="node ${e.kind}">${icon(e.kind, 20)}</span></div>
 <div class="entry">${e.meal ? dish(dishId(e)) : photo}<h3>${e.title}${badge(e.status)}<span class="wx"></span></h3>
 <p>${e.note}</p>${p.naverUrl ? `<address>${icon("pin", 15)}${p.addr}</address>` : ""}<div class="links">
 ${e.span ? `<span>${icon("clock", 15)}${e.span}</span>` : ""}
 ${links(e)}${e.place === "mulgeon" || e.place === "port" ? a(kakao(p), "카카오 위치 핀") : ""}
 ${tel(p)}${e.meal ? `<a href="${go("meals")}/${e.meal}">메뉴 사진 ${icon("arrow", 13)}</a>` : ""}
 ${e.url ? a(e.url, e.urlLabel || "공식 안내 ↗") : ""}</div></div></article>`;
}
const section = (ic, title) => `<h2>${icon(ic, 24)}${title}</h2>`;
const dishes = (d) =>
  Object.values(d.meals)
    .filter((ids) => ids.length)
    .map((ids) => ids[0]);
const sum = (d) => dishes(d).reduce((n, id) => n + R[id].total, 0);
function extras(d) {
  return `<section class="panel extras">${section("star", "더 즐길 만한 곳")}
 ${d.extra.map(([id, duration, description]) => `<article><h3>${P[id].name}</h3><small>${duration}</small><p>${description}</p>${navLink(P[id])}</article>`).join("")}</section>`;
}
function events(d) {
  return `<div class="columns"><div><div class="heading">${section("clock", "시간별 일정")}<a href="${go("routes")}">${icon("map", 17)}이동 지도 ${icon("arrow", 14)}</a></div>
 <p class="daySummary">${d.brief}</p><div class="timeline">${d.events.map(row).join("")}</div>
 <div class="rain"><h3>${icon("rain")}날씨가 궂거나 늦어지면</h3><p>${d.rain}</p></div></div>
 <aside><section class="panel picks"><div class="heading">${section("food", "오늘의 맛집")}<a href="${go("meals")}">모두 보기 ${icon("arrow", 14)}</a></div>
 ${d.events
   .filter((e) => e.meal)
   .map((e) => {
     const id = d.meals[e.meal][0],
       r = R[id];
     return `<div class="pick">${dish(id)}<a href="${go("meals")}/${e.meal}"><small>${mealLabels[e.meal]} · ${e.time}</small><h3>${r.name}</h3><p>${r.food} · ${r.unit}</p></a></div>`;
   })
   .join(
     "",
   )}<div class="total">4인 ${d.meals.cafe ? "식사·음료" : "식사"} 예상액 <strong>${money(sum(d))}</strong></div></section>${extras(d)}</aside></div>`;
}
function restaurant(id, i) {
  const r = R[id];
  return `<article class="panel restaurant">${dish(id)}
 <div><small>${r.area} · ${r.hours}</small><h3>${r.name}${i ? "" : badge("추천")}</h3>
 <div class="price">${r.food} · ${r.unit}<b>4인 ${money(r.total)}</b></div>
 <p>${r.note}</p><address>${icon("pin", 15)}${r.addr}</address>
 <div class="links">${navLink(r)}${tel(r)}${a("https://map.kakao.com/link/search/" + encodeURIComponent(r.q), "카카오 후기 ↗")}${a("https://m.place.naver.com/restaurant/" + r.pid + "/menu/list", "메뉴판 ↗")}</div></div></article>`;
}
function meals(d) {
  return `<div class="heading">${section("food", "식당과 메뉴")}<strong>4인 약 ${money(sum(d))}</strong></div>
 <p class="hint">추천 메뉴 기준 · 별도 공깃밥과 추가 주문 제외 · 사진을 누르면 크게 볼 수 있어요. 가격과 휴무는 방문 전 확인해 주세요.</p>
 ${Object.entries(d.meals)
   .map(([key, ids]) => {
     const e = d.events.find((e) => e.meal === key);
     if (!ids.length)
       return `<p class="plain"><b>${mealLabels[key]}</b> ${key === "breakfast" ? d.breakfastNote : "18:00 목포 장인어른 댁에서 함께 먹어요."}</p>`;
     return `<section id="${key}" class="meal-group"><h3>${mealLabels[key]} <time>${e.time}</time></h3><div class="grid">${ids.map(restaurant).join("")}</div></section>`;
   })
   .join(
     "",
   )}<p class="hint">사진과 영업 정보는 각 매장의 네이버 플레이스 등록 메뉴 기준이에요. 카카오 평점 4.0 이상, 리뷰 100건 이상은 희망 조건으로, 방문 전 후기를 확인해 주세요.</p>`;
}
function routes(d) {
  const points = [...new Set(d.route)];
  return `<div class="heading">${section("map", "이동 지도")}<button class="action" id="overview">전체 경로 보기</button></div>
 <div class="points">${points.map((id, i) => `<button data-pin="${id}"><b>${i + 1}</b>${P[id].name}</button>`).join("")}</div>
 <div id="map"></div><div id="spot" aria-live="polite"></div>
 <p class="hint" id="tiles">번호를 누르면 해당 장소가 확대돼요. 선은 방문 순서이며 이동 시간은 주차와 휴식을 고려한 예상치예요.</p>
 <div class="grid legs">${d.transit.map((l) => `<article class="panel"><small>${l.time} · ${l.mode} · ${l.duration}</small><h3>${l.title}</h3><p>${l.steps.join(" ")}</p>${links(l)}</article>`).join("")}</div>`;
}
function initMap(d) {
  const points = [...new Set(d.route)],
    latlng = (id) => [P[id].lat, P[id].lng];
  const markers = {};
  function focus(id) {
    const p = P[id];
    document
      .querySelectorAll("[data-pin]")
      .forEach((btn) => btn.setAttribute("aria-pressed", String(btn.dataset.pin === id)));
    $("#spot").innerHTML =
      `<div><h3>${p.name}</h3>${p.addr || "대략적인 위치"}</div><div class="links">${p.q ? navLink(p) + a(kakao(p), "카카오 위치 핀") : ""}</div>`;
    if (map) {
      map.setView(latlng(id), 16, { animate: false });
      markers[id].setZIndexOffset(1000).openPopup();
    }
  }
  for (const b of document.querySelectorAll("[data-pin]")) b.onclick = () => focus(b.dataset.pin);
  const fitRoute = (ids) => {
    map.closePopup();
    map.fitBounds(ids.map(latlng), { padding: [34, 34], maxZoom: 15, animate: false });
    $("#spot").textContent = ids === points ? d.road : ids.map((id) => P[id].name).join(" → ");
    document.querySelectorAll("[data-pin]").forEach((b) => b.setAttribute("aria-pressed", "false"));
  };
  if (window.L) {
    map = L.map("map", { scrollWheelZoom: false, attributionControl: false, zoomAnimation: false });
    L.control.attribution({ prefix: false }).addTo(map);
    // Local coastlines keep pins readable when map tiles are unavailable.
    const backdrop = map.createPane("coast");
    backdrop.style.zIndex = "150";
    const palette = {
      land: "#edf0e4",
      base: "#faf5eb",
      landcover: "#c9e2bf",
      water: "#bcdeef",
      waterway: "#abd4ee",
      road: "#f1bd67",
      path: "#d0c8ba",
    };
    map.createPane("detail").style.zIndex = "160";
    const layers = coast.map((group) =>
      L.layerGroup(
        group.map(([key, type, coordinates]) => {
          const line = type.includes("Line");
          return L.geoJSON(
            { type, coordinates },
            {
              pane: key === "land" ? "coast" : "detail",
              interactive: false,
              style: {
                stroke: line || key === "land",
                color: key === "land" ? "#cbdbc9" : palette[key],
                weight: key === "road" ? 4 : 1.2,
                fillColor: palette[key],
                fillOpacity: 1,
              },
            },
          );
        }),
      ),
    );
    layers[0].addTo(map);
    const detail = () => {
      if (map.getZoom() >= 13) layers[1].addTo(map);
      else layers[1].remove();
    };
    map.on("zoomend", detail);
    map.attributionControl.addAttribution(
      a("https://github.com/southkorea/southkorea-maps", "통계청") +
        " · " +
        a("https://openfreemap.org", "OpenFreeMap") +
        " · " +
        a("https://www.openstreetmap.org/copyright", "© OpenStreetMap"),
    );
    if (navigator.onLine) {
      const tiles = L.tileLayer("https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: a("https://carto.com/attributions", "© CARTO"),
      }).addTo(map);
      tiles.on("tileerror", () => {
        if ($("#tiles"))
          $("#tiles").textContent =
            "지도 일부를 불러오지 못했어요. 장소를 선택하고 네이버 지도 또는 카카오 위치 핀을 눌러 주세요.";
      });
    } else $("#tiles").textContent = "오프라인에서는 해안선과 방문 순서, 물건리 일대 지도를 볼 수 있어요.";
    L.polyline(d.route.map(latlng), { color: "#1973c4", weight: 3, dashArray: "6 7" }).addTo(map);
    points.forEach((id, i) => {
      const p = P[id];
      markers[id] = L.marker(latlng(id), {
        title: p.name,
        alt: p.name,
        icon: L.divIcon({
          html: String(i + 1), className: "marker", iconSize: [29, 29],
          // The lounge and hotel share a building. Keep both buttons clickable.
          iconAnchor: id === "skyLounge" ? [-17, 15] : [15, 15],
          popupAnchor: id === "skyLounge" ? [32, 0] : [0, 0],
        }),
      })
        .addTo(map)
        .bindPopup("<b>" + p.name + "</b>" + (p.q ? "<br>" + navLink(p) : ""), { autoPan: false, offset: [0, -8] })
        .on("click", () => focus(id));
    });
    $("#overview").onclick = () => fitRoute(points);
    if (d.mapFocus) focus(d.mapFocus);
    else fitRoute(d.mapArea || points);
    detail();
  } else {
    $("#map").hidden = $("#overview").hidden = true;
    $("#tiles").textContent = "오프라인에서는 아래 이동 순서와 주소를 확인하세요.";
    focus(d.mapFocus || points[0]);
  }
}
function hotels() {
  return `<div class="heading">${section("bed", "숙소와 도착지")}</div><div class="grid hotels">${trip.hotels
    .map(
      (h, i) => `
 <article class="panel"><small>${h.night} · ${h.city}</small><h3>${h.name}${badge(h.status)}</h3><p>${h.detail}</p>
 ${h.link ? "<p>" + P[h.place].addr + "</p>" : ""}<div class="links">${links(h)}<a href="${go("events", i)}">당일 일정 ${icon("arrow", 14)}</a></div></article>`,
    )
    .join("")}</div>`;
}
const key = (id) => trip.id + ":task:" + id;
const memory = new Set();
function tasks() {
  return `<div class="heading">${section("check", "여행 준비")}<strong id="progress"></strong></div>
 <p class="hint" id="save">체크한 항목은 이 기기에 저장돼요. 추천 식사와 카페 비용은 4인 합계 약 ${money(days.reduce((s, d) => s + sum(d), 0))}이에요.</p>
 <div class="tasks">${[...trip.tasks]
   .sort((a, b) => a.due.localeCompare(b.due))
   .map((t) => {
     let done = memory.has(t.id);
     try {
       done = localStorage.getItem(key(t.id)) === "1" || done;
     } catch {}
     return `<label class="panel task"><input type="checkbox" value="${t.id}" ${done ? "checked" : ""}><div><small>${t.due.slice(5).replace("-", "/")}까지</small><h3>${t.title}</h3><p>${t.how}</p>${t.link ? a(t.link, t.link.startsWith("tel:") ? t.link.slice(4) + " 전화하기" : "공식 사이트 ↗") : ""}</div></label>`;
   })
   .join(
     "",
   )}</div><div class="rain"><h3>겨울 바닷길 준비물</h3><p>미끄럼이 적은 운동화, 장갑, 귀마개, 방풍 재킷, 따뜻한 물과 간식, 상비약, 차량용 충전기, 눈길 대비 장비를 챙겨요.</p></div>`;
}
function progress() {
  $("#progress").textContent =
    document.querySelectorAll(".task input:checked").length + " / " + trip.tasks.length + " 완료";
}
document.addEventListener("change", (e) => {
  if (!e.target.matches(".task input")) return;
  const { value, checked } = e.target;
  if (checked) memory.add(value);
  else memory.delete(value);
  try {
    localStorage.setItem(key(value), checked ? "1" : "0");
  } catch {
    $("#save").textContent = "저장 공간이 없어 현재 화면에서만 체크돼요.";
  }
  progress();
});
function render() {
  const [id, v, meal] = location.hash.slice(1).split("/");
  const idx = days.findIndex((d) => d.id === id);
  if (idx >= 0 && idx !== dayIndex) {
    dayIndex = idx;
    slide = 0;
  }
  view = tabs.some((t) => t[0] === v) ? v : "events";
  if (map) {
    map.remove();
    map = null;
  }
  if ($("#modal").open) $("#modal").close();
  const d = days[dayIndex],
    token = ++renderToken;
  header();
  $("#content").innerHTML = { events, meals, routes, hotels, tasks }[view](d);
  $("#sr").textContent = d.label + " " + tabs.find((t) => t[0] === view)[1];
  if (view === "events") {
    document.querySelectorAll(".wx").forEach((w, i) => {
      const e = d.events[i];
      loadWeather(d.date, e.time, P[e.place], token).then((r) => {
        if (r && renderToken === token) {
          w.textContent = r.text;
          w.ariaLabel = r.label;
        }
      });
    });
  }
  if (view === "routes") initMap(d);
  if (view === "tasks") progress();
  if (view === "meals" && Object.hasOwn(mealLabels, meal) && document.getElementById(meal))
    document.getElementById(meal).scrollIntoView();
  else window.scrollTo(0, 0);
}
function modal(html) {
  $("#details").innerHTML = html;
  $("#modal").showModal();
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (e.target === $("#modal") || b?.id === "close") $("#modal").close();
  if (b?.dataset.dir) {
    const count = days[dayIndex].photos.length;
    slide = (slide + Number(b.dataset.dir) + count) % count;
    hero();
    document.querySelector('[data-dir="' + b.dataset.dir + '"]').focus({ preventScroll: true });
  }
  if (b?.dataset.sight) {
    const id = b.dataset.sight;
    const credit = trip.photoCredits[id];
    const caption = days[dayIndex].photos.find((photo) => photo.img === id).caption;
    modal(`<figure><img src="${placePhoto(id)}" alt="${caption}"></figure>
  <div class="info"><h2>${caption}</h2>${a(credit.page, credit.artist + " · " + credit.license + " ↗")}</div>`);
  }
  if (b?.dataset.food) {
    const id = b.dataset.food,
      r = R[id];
    modal(`<figure><img src="${thumb(id)}" alt="${r.food}" referrerpolicy="no-referrer" data-r="${id}"></figure>
  <div class="info"><h2>${r.name}</h2><p>${r.food} · ${r.unit} (4인 ${money(r.total)})</p>
  ${a("https://m.place.naver.com/restaurant/" + r.pid + "/menu/list", "사진 출처 · " + r.name + " 네이버 플레이스 ↗")}</div>`);
  }
  if (e.target.closest("a")?.getAttribute("href") === location.hash) window.scrollTo(0, 0);
});
$("#credits").onclick = () =>
  modal(`<div class="info"><h2>사진 및 자료 출처</h2><p>일정은 2027년 1월을 위한 제안입니다. 가격과 영업시간은 각 매장에, 입장과 운행 여부는 당일 운영처에 확인하세요.</p>
<h3>메뉴 사진과 가격 · 네이버 플레이스</h3><p>사진의 권리는 각 등록자에게 있습니다. 매장 메뉴의 축소본으로, 실제 상차림은 달라질 수 있어요.</p>
${Object.values(R)
  .map((r) => a("https://m.place.naver.com/restaurant/" + r.pid + "/menu/list", r.name + " · " + r.original))
  .join("<br>")}
<h3>여행지 사진 · Wikimedia Commons</h3>${Object.values(trip.photoCredits)
    .map((c) => a(c.page, c.title) + " · " + c.artist + " (" + c.license + ")")
    .join("<br>")}
<p>촬영 계절과 현재 모습은 다를 수 있어요. 사진은 화면에 맞춰 일부만 보입니다.</p>
<h3>여행 정보</h3>${a(naver(P.sculpture), "정동진조각공원")} · ${a(naver(P.skyLounge), "썬크루즈 스카이라운지")} · ${a("https://www.bluelinepark.com/", "해운대 블루라인파크")} · ${a("https://open-meteo.com/", "날씨 Open-Meteo")} · 네이버 지도 · 카카오맵
<p>글꼴 Pretendard, Caveat · 지도 Leaflet, CARTO, ${a("https://github.com/southkorea/southkorea-maps", "통계청 2018 경계")} · 물건리 지도는 ${a("https://openfreemap.org", "OpenFreeMap")}의 ${a("https://www.openstreetmap.org/copyright", "© OpenStreetMap 기여자 데이터(ODbL)")}를 단순화했습니다.</p></div>`);
$("#print").innerHTML = icon("print", 18) + "<span>일정 인쇄</span>";
$("#print").ariaLabel = "4일 일정 인쇄";
$("#print").onclick = () => window.print();
function preparePrint() {
  $("#printout").innerHTML = days
    .map(
      (d, i) => `<section>
 <div class="paperHead"><img src="${placePhoto(d.photos[0].img)}" alt="">
 <div><b>DAY 0${i + 1}　 ·　 2027. 1. ${25 + i} (${d.label.slice(-1)})</b><h2>${d.title}</h2>
 <p>${d.road} · 4인 식비 ${money(sum(d))}</p></div></div>
 ${d.events
   .map(
     (e) => `<article>
 <time>${e.time}</time><div>
 ${e.meal ? `<img src="${thumb(dishId(e))}" alt="">` : ""}
 <b>${e.link ? a(naver(target(e.link[0])), e.title) : e.title}　${e.status}</b><p>${e.note}</p>
 ${e.meal ? d.meals[e.meal].map((id, i) => `<div class="paperFood">${i ? "대안" : "추천"} · ${a(naver(R[id]), R[id].name)} · ${R[id].food} · ${R[id].addr} ${R[id].phone}</div>`).join("") : e.place === "mulgeon" || e.place === "port" ? a(kakao(P[e.place]), "카카오 위치 핀 열기") : ""}
 </div></article>`,
   )
   .join("")}
 <p class="planB">${d.rain}</p>
 ${d.extra
   .slice(0, i === 1 || i === 2 ? 1 : 2)
   .map(([id, span, note]) => `<p class="printExtra">${a(naver(P[id]), P[id].name)} · ${span}　${note}</p>`)
   .join("")}
 <div class="paperFoot">우리 가족 겨울 바다 여행　 ·　 파란 장소명을 누르면 지도가 열려요.　 ·　 사진 출처는 웹 일정표 하단에서 확인하세요.</div>
 </section>`,
    )
    .join("");
}
preparePrint();
let touch;
document.addEventListener(
  "touchstart",
  (e) => {
    touch = e.touches.length === 1 && !e.target.closest("#map,dialog,#hero,.points") ? e.touches[0] : null;
  },
  { passive: true },
);
document.addEventListener(
  "touchend",
  (e) => {
    if (!touch || $("#dates").hidden) return;
    const dx = e.changedTouches[0].clientX - touch.clientX,
      dy = e.changedTouches[0].clientY - touch.clientY;
    touch = null;
    const i = dayIndex + (dx < 0 ? 1 : -1);
    if (Math.abs(dx) > Math.max(80, Math.abs(dy) * 1.8) && days[i]) location.hash = go(view, i);
  },
  { passive: true },
);
// Weather: Open-Meteo hourly forecast, only when the date is within the 16-day window.
const WX = {
  0: ["☀️", "맑음"],
  1: ["🌤️", "대체로 맑음"],
  2: ["⛅", "구름 조금"],
  3: ["☁️", "흐림"],
  45: ["🌫️", "안개"],
  48: ["🌫️", "안개"],
  51: ["🌦️", "이슬비"],
  61: ["🌧️", "비"],
  63: ["🌧️", "비"],
  65: ["🌧️", "강한 비"],
  71: ["🌨️", "눈"],
  73: ["🌨️", "눈"],
  75: ["❄️", "많은 눈"],
  80: ["🌦️", "소나기"],
  95: ["⛈️", "뇌우"],
};
const wxCache = new Map();
async function loadWeather(date, time, p, token) {
  const days = (new Date(date) - new Date(todayLocal)) / 864e5;
  if (days < 0 || days > 15) return null;
  const k = `${p.lat.toFixed(2)},${p.lng.toFixed(2)},${date}`;
  try {
    if (!wxCache.has(k)) {
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${p.lat}&longitude=${p.lng}&hourly=temperature_2m,weather_code&timezone=Asia%2FSeoul&start_date=${date}&end_date=${date}`;
      wxCache.set(
        k,
        fetch(url).then((r) => (r.ok ? r.json() : null)),
      );
    }
    const data = await wxCache.get(k);
    if (!data?.hourly || token !== renderToken) return null;
    const h = Math.min(23, parseInt(time, 10));
    const temp = Math.round(data.hourly.temperature_2m[h]);
    const code = data.hourly.weather_code[h];
    const [icon, label] = WX[code] || WX[Math.floor(code / 10) * 10] || ["", "날씨"];
    return { text: `${icon} ${temp}°C`, label: `${label} ${temp}도` };
  } catch {
    return null;
  }
}

window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  $("#install").hidden = false;
  $("#install").onclick = async () => {
    await e.prompt();
    $("#install").hidden = true;
  };
});
if (/iphone|ipad/i.test(navigator.userAgent) && !navigator.standalone) $("#ios-hint").hidden = false;
if ("serviceWorker" in navigator && location.protocol.startsWith("http"))
  navigator.serviceWorker.register("./sw.js").catch(() => {});
window.addEventListener("hashchange", render);
render();

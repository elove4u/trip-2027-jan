#!/usr/bin/env node
// Verifies that every Naver map link points at the item it is shown on.
// Rules:
//  - Every event, transit leg and hotel declares `link`: an array of "r:<restaurantId>" / "p:<placeId>", or null with `noLinkReason`.
//  - Each target exists and has a Naver query `q`.
//  - One of the target's `keys` appears in the item's title (hotel: name), so the link matches what the card says.
//  - The target's `q` contains one of its `keys` (restaurants: also the restaurant name without branch suffix).
//  - Meal events link to a restaurant listed for that meal on that day.
//  - Every place shown as a map pin with a link has `q` and `keys`.
// Usage: node tools/check-links.js   (exit code 1 on any problem; also prints the full item → link table with --table)
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const src = fs.readFileSync(path.join(__dirname, "..", "docs", "trip-data.js"), "utf8");
const ctx = {};
vm.runInNewContext(`${src}\nthis.trip = trip;`, ctx);
const trip = ctx.trip;
const errors = [];
const rows = [];

function resolve(ref, where) {
  const m = /^([rp]):(\w+)$/.exec(ref);
  if (!m) { errors.push(`${where}: bad link ref "${ref}"`); return null; }
  const t = m[1] === "r" ? trip.restaurants[m[2]] : trip.places[m[2]];
  if (!t) { errors.push(`${where}: link target "${ref}" does not exist`); return null; }
  if (!t.q) errors.push(`${where}: link target "${ref}" has no Naver query (q)`);
  if (!Array.isArray(t.keys) || !t.keys.length) errors.push(`${where}: link target "${ref}" has no keys`);
  return { ref, t };
}

function checkItem(item, label, where, mealIds) {
  if (!("link" in item)) { errors.push(`${where}: missing "link" (use null + noLinkReason when there is no map target)`); return; }
  if (item.link === null) {
    if (!item.noLinkReason) errors.push(`${where}: link is null but noLinkReason is missing`);
    rows.push([where, label, `(링크 없음: ${item.noLinkReason || "?"})`]);
    return;
  }
  if (!Array.isArray(item.link) || !item.link.length) { errors.push(`${where}: link must be a non-empty array or null`); return; }
  for (const ref of item.link) {
    const r = resolve(ref, where);
    if (!r) continue;
    const keys = r.t.keys || [];
    if (!keys.some(k => label.includes(k))) errors.push(`${where}: title "${label}" does not mention link target "${r.t.name}" (keys: ${keys.join(", ")})`);
    if (r.t.q && !keys.some(k => r.t.q.includes(k))) errors.push(`${where}: query "${r.t.q}" of "${r.t.name}" does not contain its keys`);
    rows.push([where, label, `${r.t.name} ← "${r.t.q}"`]);
  }
  if (mealIds) {
    const restaurantRefs = item.link.filter(ref => ref.startsWith("r:")).map(ref => ref.slice(2));
    if (mealIds.length && !restaurantRefs.some(id => mealIds.includes(id))) errors.push(`${where}: meal event should link to one of its meal candidates (${mealIds.join(", ")})`);
  }
}

for (const [id, r] of Object.entries(trip.restaurants)) {
  const base = r.name.split(" ")[0];
  if (!r.pid || !r.photo || !fs.existsSync(path.join(__dirname, "..", "docs", "assets", "menu", id + ".jpg"))) {
    errors.push(`restaurant ${id}: missing place ID or menu photo`);
  }
  if (!r.q || !r.q.replace(/\s/g, "").includes(base.replace(/\s/g, ""))) errors.push(`restaurant ${id}: query "${r.q}" must contain its name "${base}"`);
  if (!Array.isArray(r.keys) || !r.keys.length) errors.push(`restaurant ${id}: missing keys`);
}
for (const [id, p] of Object.entries(trip.places)) {
  if (!Array.isArray(p.keys) || !p.keys.length) errors.push(`place ${id}: missing keys`);
  if (p.q && !(p.keys || []).some(k => p.q.includes(k))) errors.push(`place ${id}: query "${p.q}" does not contain its keys`);
}
for (const day of trip.days) {
  for (const id of day.mapArea || []) {
    if (!day.route.includes(id)) errors.push(day.id + " map area contains an unknown pin: " + id);
  }
  if (day.mapFocus && !day.route.includes(day.mapFocus)) errors.push(day.id + " map focus is not a route pin");
  for (const {img} of day.photos) {
    if (!trip.photoCredits[img] || !fs.existsSync(path.join(__dirname, "..", "docs", "assets", img + ".jpg"))) errors.push("Missing photo " + img);
  }
  for (const [id] of day.extra) resolve("p:" + id, day.id + " optional");
  for (const [meal, ids] of Object.entries(day.meals)) {
    if (!ids.length) continue;
    const event = day.events.find(e => e.meal === meal);
    if (!event || event.link?.[0] !== "r:" + ids[0]) errors.push(day.id + " primary restaurant mismatch for " + meal);
    for (const id of ids) resolve("r:" + id, day.id + " " + meal);
  }
  for (const ev of day.events) checkItem(ev, ev.title, `${day.id} ${ev.time} 일정`, ev.meal ? day.meals[ev.meal] : null);
  for (const leg of day.transit) checkItem(leg, leg.title, `${day.id} ${leg.time} 이동`);
  for (const id of day.route) if (!trip.places[id]) errors.push(`${day.id} route: unknown place "${id}"`);
}
for (const h of trip.hotels) checkItem(h, h.name, `숙소 ${h.id}`);

const pohang = trip.days[1];
const lunch = pohang.events.findIndex(e => e.meal === "lunch");
const homigot = trip.places.homigot;
if (pohang.events[lunch]?.time !== "12:30" || pohang.events[lunch]?.place !== "hwanyeo" ||
    pohang.events[lunch + 1]?.place !== "homigotParking" || pohang.events[lunch + 2]?.place !== "homigot" ||
    pohang.mapFocus !== "homigot" || homigot?.pid !== "15882525" ||
    homigot.lat !== 36.0767572 || homigot.lng !== 129.5700937 || trip.places.homigotParking?.pid !== "15882451")
  errors.push("Check the Pohang lunch, Homigot parking and Hand of Coexistence pin");
// The harbour pin and the nearby Sky Capsule station are distinct places.
const sharedStops = [
  ["d2", "haeridan", "1349630385", "GB3kVwpM"],
  ["d3", "port", "13491720", "G0pyV9Ti"],
  ["d3", "yuja", "1675425423", "GKIzz1uJ"],
  ["d4", "america", "19949288", "F4W56bfs"],
  ["d4", "daraengi", "12351151", "FORtLQa9"],
  ["d4", "seomi", "37933045", "F6QtybU8"],
];
for (const [dayId, id, pid, slug] of sharedStops) {
  const day = trip.days.find(d => d.id === dayId);
  const pin = trip.places[id];
  const events = day.events.filter(e => e.place === id);
  if (pin?.pid !== pid || pin.naverUrl !== "https://naver.me/" + slug ||
      events.length !== 1 || events[0].link?.[0]?.slice(2) !== id || !day.route.includes(id))
    errors.push(dayId + ": check shared place " + id);
}
for (const day of trip.days.slice(1)) {
  if (day.transit.length !== day.route.length - 1) errors.push(day.id + ": incomplete transit list");
  for (const [i, leg] of day.transit.entries()) {
    if (leg.from !== day.route[i] || leg.to !== day.route[i + 1])
      errors.push(day.id + ": route and directions disagree at " + leg.time);
  }
  for (const e of day.events) {
    if (e.photo && !day.photos.some(p => p.img === e.photo))
      errors.push("Missing photo caption for " + e.photo);
  }
}
const forest = trip.places.mulgeon;
if (!trip.days[2].route.includes("mulgeon") || forest.pid !== "32731553" ||
    forest.lat !== 34.7968557 || forest.lng !== 128.0505801) errors.push("Check the Mulgeon forest pin");
if (!trip.days[3].meals.breakfast.length) errors.push("Day four needs a breakfast restaurant");

if (process.argv.includes("--table")) for (const r of rows) console.log(r.join(" | "));
if (errors.length) {
  console.error(`Naver link check FAILED (${errors.length}):`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}
console.log(`Naver link check OK: ${rows.length} links/entries match their items.`);

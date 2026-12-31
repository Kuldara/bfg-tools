/* The builder without a network: the service worker the site's copy carries
   (build.js, UX review 7.12.2026).

   Opens the built page in headless Chrome, registers the worker as the page
   does on the site (the page itself registers on https only, and the check's
   server is http://localhost), stops the server and loads the page again.

     - the page comes back whole from the worker's copy, with its data
     - nothing else does: Play, the send page and the data file fail as they
       would without a worker, so the worker cannot serve a stale relay
       answer or the builder in place of another page
     - the page on the site registers the worker; the one-file package does not

   node apps/registry/check_offline.js     (npm run build first) */
"use strict";
const fs = require("fs"), path = require("path"), zlib = require("zlib");
const { launch } = require("../../tools/lib/chrome.js");
const { serve, DIST } = require("../../tools/serve.js");

const sleep = ms => new Promise(r => setTimeout(r, ms));
let failed = 0;
const ok = (cond, what) => { console.log((cond ? "  ok    " : "  FAIL  ") + what); if (!cond) failed++; };

/* the names of the files in a zip, read from its central directory */
function zipEntries(file) {
  const b = fs.readFileSync(file), out = [];
  let at = b.lastIndexOf(Buffer.from([0x50, 0x4b, 0x05, 0x06]));
  const count = b.readUInt16LE(at + 10); at = b.readUInt32LE(at + 16);
  for (let k = 0; k < count; k++) {
    const method = b.readUInt16LE(at + 10), size = b.readUInt32LE(at + 20);
    const n = b.readUInt16LE(at + 28), x = b.readUInt16LE(at + 30), c = b.readUInt16LE(at + 32), local = b.readUInt32LE(at + 42);
    const name = b.toString("utf8", at + 46, at + 46 + n);
    const ln = b.readUInt16LE(local + 26), lx = b.readUInt16LE(local + 28);
    const raw = b.subarray(local + 30 + ln + lx, local + 30 + ln + lx + size);
    out.push({ name, text: () => (method === 8 ? zlib.inflateRawSync(raw) : raw).toString("utf8") });
    at += 46 + n + x + c;
  }
  return out;
}

(async () => {
  const site = fs.readFileSync(path.join(DIST, "registry", "index.html"), "utf8");
  ok(/navigator\.serviceWorker\.register\("sw\.js"\)/.test(site), "the site's page registers the worker");
  ok(fs.existsSync(path.join(DIST, "registry", "sw.js")), "sw.js is built next to the page");
  const pages = zipEntries(path.join(DIST, "share", "Gothic Fleet Registry.zip")).filter(e => /\.html$/.test(e.name));
  ok(pages.length > 0 && pages.every(e => !/serviceWorker\.register/.test(e.text())), "the one-file package registers none (" + pages.map(e => e.name).join(", ") + ")");

  const server = await serve(0, true);
  const base = "http://localhost:" + server.address().port + "/registry/";
  const chrome = await launch({ prefix: "bfgtools-offline-" });
  try {
    await chrome.send("Page.enable");
    const open = async url => { const loaded = chrome.once("Page.loadEventFired"); await chrome.send("Page.navigate", { url }); await Promise.race([loaded, sleep(15000)]); await sleep(300); };
    await open(base);
    const ships = await chrome.evaluate(`document.querySelectorAll("button.add").length`);
    ok(ships > 20, "the page opens from the server (" + ships + " add buttons)");

    await chrome.evaluate(`(async () => {
      await navigator.serviceWorker.register("sw.js");
      await navigator.serviceWorker.ready;
      for (let k = 0; k < 100 && !navigator.serviceWorker.controller; k++) await new Promise(r => setTimeout(r, 50));
      return !!navigator.serviceWorker.controller;
    })()`).then(v => ok(v, "the worker installs and takes the page"));
    /* one visit with the worker in charge: the copy it keeps is the page it fetched */
    await open(base);

    /* Play's worker is on the same origin and shares its caches. It installs
       after the builder's and must leave the builder's copy alone: it deleted
       every cache but its own until 22.12.2026. */
    await chrome.evaluate(`(async () => {
      const r = await navigator.serviceWorker.register("play/sw.js");
      for (let k = 0; k < 200 && !(r.active && r.active.state === "activated"); k++) await new Promise(f => setTimeout(f, 50));
      return !!r.active;
    })()`).then(v => ok(v, "Play's worker installs beside it"));
    const kept = await chrome.evaluate(`caches.keys()`);
    ok(kept.some(k => /^gfr-/.test(k)) && kept.some(k => /^gfp-/.test(k)), "both keep their copies (" + kept.join(", ") + ")");

    server.closeAllConnections();
    await new Promise(r => server.close(r));

    await open(base);
    const off = await chrome.evaluate(`({ ships: document.querySelectorAll("button.add").length, data: !!document.getElementById("bfgdata") })`);
    ok(off.ships === ships && off.data, "with the server gone the page comes back whole (" + off.ships + " add buttons)");
    await open(base + "index.html");
    ok(await chrome.evaluate(`document.querySelectorAll("button.add").length`) === ships, "and by its file name too");

    const others = await chrome.evaluate(`(async () => {
      const out = {};
      for (const u of ["send/", "send/ABCD", "bfg_data.json", "play/Gothic%20Fleet%20Play.html", "play/"]) {
        try { const r = await fetch(u); out[u] = "answered " + r.status; } catch (e) { out[u] = "failed"; }
      }
      return out;
    })()`);
    for (const u of Object.keys(others)) ok(others[u] === "failed", u + " is not the worker's to answer (" + others[u] + ")");
    await open(base + "play/Gothic%20Fleet%20Play.html");
    ok(await chrome.evaluate(`typeof GFP === "object"`), "Play comes back from its own copy");
  } finally {
    chrome.close();
    try { server.closeAllConnections(); server.close(); } catch (e) { /* closed already */ }
  }
  console.log(failed ? "\n" + failed + " failed" : "\nthe builder works without a network");
  process.exit(failed ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });

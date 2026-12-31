/* The relay's promises (worker.js, docs/adr/0007-play-relay.md), without
   Cloudflare: its objects - a Durable Object's state, WebSocketPair, a 101
   response - are stood in for here, as little of each as the worker uses.

     node --test services/relay/worker.test.js */
"use strict";
const test = require("node:test"), assert = require("node:assert");
const fs = require("fs"), path = require("path");

/* A page's socket and the relay's end of it. */
class Socket {
  constructor() { this.got = []; this.closed = null; this.open = true; }
  accept() {}
  send(m) { if (!this.open) throw new Error("closed"); this.got.push(m); }
  close(code) { this.open = false; this.closed = code; }
  get read() { return this.got.map(m => (m[0] === "{" ? JSON.parse(m) : m)); }
}
class Pair { constructor() { this[0] = new Socket(); this[1] = new Socket(); this[0].relayEnd = this[1]; } }
/* Node's own Response refuses status 101. */
class Reply { constructor(body, init = {}) { this.body = body; this.status = init.status || 200; this.webSocket = init.webSocket; } }

const CONFIG = JSON.parse(fs.readFileSync(path.join(__dirname, "wrangler.json"), "utf8"));
const SITE = "https://bfgtools.kuldare.com";
const real = { Response: globalThis.Response };
let relay;
test.before(async () => {
  globalThis.WebSocketPair = Pair; globalThis.Response = Reply;
  relay = await import("./worker.js");
});
test.after(() => { delete globalThis.WebSocketPair; globalThis.Response = real.Response; });

/* The whole service: the worker in front, its rooms by name behind it. */
function service() {
  const rooms = new Map();
  const env = { ORIGINS: CONFIG.vars.ORIGINS, ROOMS: {
    idFromName: n => n,
    get(n) {
      if (!rooms.has(n)) {
        const list = [], state = { getWebSockets: () => list.slice(), acceptWebSocket: w => list.push(w) };
        rooms.set(n, { list, room: new relay.Room(state) });
      }
      return rooms.get(n).room;
    } } };
  const ask = (url, { origin = SITE, upgrade = true } = {}) => {
    const headers = {};
    if (upgrade) headers.Upgrade = "websocket";
    if (origin !== null) headers.Origin = origin;
    /* a plain object: Node's Request drops the Upgrade header, which a page may not set */
    const Req = globalThis.Request;
    globalThis.Request = class { constructor(u, from) { this.url = u; this.headers = from.headers; } };
    const get = k => Object.entries(headers).filter(h => h[0].toLowerCase() === k.toLowerCase()).map(h => h[1])[0] || null;
    return relay.default.fetch({ url: "https://play-relay.kuldare.com" + url, headers: { get } }, env).finally(() => { globalThis.Request = Req; });
  };
  /* joins and gives the relay's end: what the page would read is in .read */
  const join = async url => { const r = await ask(url); assert.equal(r.status, 101, url); const all = [...rooms.values()].flatMap(x => x.list); return all[all.length - 1]; };
  const roomOf = ws => [...rooms.values()].find(x => x.list.includes(ws)).room;
  return { ask, join, say: (ws, m) => roomOf(ws).webSocketMessage(ws, m),
    /* Cloudflare may still list a socket while it tells of its closing */
    leave: async ws => { const x = [...rooms.values()].find(r => r.list.includes(ws)); await x.room.webSocketClose(ws); x.list.splice(x.list.indexOf(ws), 1); }, rooms };
}

test("only a room's address, a real code, a websocket and a known origin get in", async () => {
  const s = service();
  const status = async (url, o) => (await s.ask(url, o)).status;
  assert.equal(await status("/health", { upgrade: false }), 200);
  assert.equal(await status("/room/KRAK"), 101);
  assert.equal(await status("/room/krak"), 101, "a code in small letters is the same code");
  assert.equal(await status("/room/KRAKE"), 404);
  assert.equal(await status("/elsewhere/KRAK"), 404);
  assert.equal(await status("/room/KIOK"), 400, "a code has no I or O");
  assert.equal(await status("/room/KRAK", { upgrade: false }), 426);
  for (const origin of CONFIG.vars.ORIGINS.split(" ").concat("null", null, "http://localhost:8801", "http://127.0.0.1:8801"))
    assert.equal((await service().ask("/room/KRAK", { origin })).status, 101, String(origin));
  for (const origin of ["https://example.com", "https://bfgtools.kuldare.com.example.com", "http://localhost.example.com"])
    assert.equal(await status("/room/KRAK", { origin }), 403, origin);
});

test("what one page sends, the others in the room get as it is, and only they", async () => {
  const s = service();
  const a = await s.join("/room/KRAK"), b = await s.join("/room/KRAK?join=1"), other = await s.join("/room/WAAG");
  assert.deepEqual(a.read, [{ t: "peers", n: 1 }, { t: "peers", n: 2 }]);
  assert.deepEqual(b.read, [{ t: "peers", n: 2 }]);
  a.got = []; b.got = []; other.got = [];
  await s.say(a, '{"t":"g","n":"<b>"}');
  assert.deepEqual(b.got, ['{"t":"g","n":"<b>"}']);
  assert.deepEqual([a.got, other.got], [[], []]);
});

test("a ping is answered and goes to nobody", async () => {
  const s = service(), a = await s.join("/room/KRAK"), b = await s.join("/room/KRAK");
  a.got = []; b.got = [];
  await s.say(a, "ping");
  assert.deepEqual([a.got, b.got], [["pong"], []]);
});

test("a typed code with nobody in the room: noroom and 4404, and no room is made", async () => {
  const s = service();
  const r = await s.ask("/room/KRAK?join=1");
  assert.equal(r.status, 101);
  assert.deepEqual(r.webSocket.relayEnd.read, [{ t: "noroom" }]);
  assert.equal(r.webSocket.relayEnd.closed, 4404);
  assert.equal(s.rooms.get("KRAK").list.length, 0);
  const a = await s.join("/room/KRAK");
  assert.deepEqual(a.read, [{ t: "peers", n: 1 }]);
});

test("four pages in a room, two in a send, and the two kinds of code never meet", async () => {
  const s = service();
  for (let k = 0; k < 4; k++) await s.join("/room/KRAK");
  assert.equal((await s.ask("/room/KRAK")).status, 409);
  const from = await s.join("/send/KRAK"), to = await s.join("/send/KRAK?join=1");
  assert.equal((await s.ask("/send/KRAK")).status, 409);
  assert.deepEqual(from.read.pop(), { t: "peers", n: 2 });
  assert.equal((await s.ask("/room/KRAK?max=99")).status, 409, "the address cannot raise the limit");
  to.got = [];
  await s.say(from, "part");
  assert.deepEqual(to.got, ["part"]);
});

test("the last one out: the others are told, and the seat is free again", async () => {
  const s = service(), a = await s.join("/send/KRAK"), b = await s.join("/send/KRAK");
  a.got = [];
  await s.leave(b);
  assert.deepEqual(a.read, [{ t: "peers", n: 1 }]);
  assert.equal((await s.ask("/send/KRAK?join=1")).status, 101);
});

test("a message over 64 kB, or one that is not text, goes nowhere", async () => {
  const s = service(), a = await s.join("/room/KRAK"), b = await s.join("/room/KRAK");
  b.got = [];
  await s.say(a, "x".repeat(64 * 1024)); assert.equal(b.got.length, 1);
  await s.say(a, "x".repeat(64 * 1024 + 1)); assert.equal(b.got.length, 1);
  await s.say(a, new ArrayBuffer(4)); assert.equal(b.got.length, 1);
});

test("a page that has gone does not stop the message to the rest", async () => {
  const s = service(), a = await s.join("/room/KRAK"), b = await s.join("/room/KRAK"), c = await s.join("/room/KRAK");
  b.send = () => { throw new Error("gone"); }; c.got = [];
  await s.say(a, "hello");
  assert.deepEqual(c.got, ["hello"]);
});

/* The pages and the relay agree on what a code is. */
test("every code the pages make is one the relay takes", async () => {
  const s = service();
  const letters = f => /LETTERS = "([A-Z]+)"/.exec(fs.readFileSync(path.join(__dirname, "..", "..", f), "utf8"))[1];
  for (const f of ["apps/play/src/peer.js", "packages/ui/send.js"]) {
    const L = letters(f); assert.equal(L.length, 24, f);
    for (let k = 0; k < 24; k += 4) assert.equal((await s.ask("/room/" + L.slice(k, k + 4))).status, 101, f);
  }
});

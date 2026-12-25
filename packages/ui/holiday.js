/* A small seasonal touch on every page: a thin string of lights (or pennants)
   along the top edge, an emblem on the corner of the BFG Tools badge, and one
   line in the badge's menu that says what the day is. It comes and goes by
   the visitor's own calendar; nobody has to switch it on or off.

   Everyone sees every holiday of the calendar below (Finland, the USA, the
   UK), whatever their language: a browser's language does not tell a country,
   and the menu line names it. Days of mourning and remembrance have no
   decoration on purpose. No two holidays may share a day
   (tools/lib/holiday.test.js).

   Plain script, not a module: kit.holiday() puts it into the page as it is,
   right after the badge. It takes no room (nothing moves when it appears),
   catches no taps, does not move and does not print.

   To see another day: ?holiday=2027-07-04 in the address; ?holiday=off for none. */
(function () {
  "use strict";
  var DAY = 86400000;
  /* days are UTC midnights of the visitor's local date, so no clock change
     or time zone can shift one */
  function utc(y, m, d) { return Date.UTC(y, m - 1, d); }

  /* Easter Sunday, Gregorian (the anonymous algorithm) */
  function easter(y) {
    var a = y % 19, b = Math.floor(y / 100), c = y % 100, d = b >> 2, e = b % 4,
      g = Math.floor((8 * b + 13) / 25), h = (19 * a + b - d - g + 15) % 30,
      i = c >> 2, k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7,
      m = Math.floor((a + 11 * h + 19 * l) / 433), n = h + l - 7 * m,
      month = Math.floor((n + 90) / 25);
    return utc(y, month, (n + 33 * month + 19) % 32);
  }
  /* the first given weekday (0 = Sunday) on or after a day */
  function onOrAfter(t, wd) { return t + ((wd - new Date(t).getUTCDay() + 7) % 7) * DAY; }

  var RED = "#D8433B", GREEN = "#2F9A5B", GOLD = "#E0A32E", BLUE = "#3F78D0", PALE = "#AEBBCB", ORANGE = "#E07B26", VIOLET = "#8A63C7";

  /* days(year): first and last day. edge: bulbs or flags, in these colours.
     art: the emblem, 16 x 16. */
  var HOLIDAYS = [
    { id: "new-year", text: "Happy New Year!", days: function (y) { return [utc(y, 12, 31), utc(y + 1, 1, 1)]; },
      edge: "bulbs", colors: [GOLD, PALE],
      art: '<g stroke-width="1.6" stroke-linecap="round"><path d="M8 1.5v3M8 11.5v3M1.5 8h3M11.5 8h3" stroke="' + GOLD + '"/><path d="M3.4 3.4l2 2M10.6 10.6l2 2M12.6 3.4l-2 2M5.4 10.6l-2 2" stroke="' + RED + '"/></g><circle cx="8" cy="8" r="1.5" fill="' + GOLD + '"/>' },
    { id: "st-patrick", text: "Happy St Patrick's Day!", days: function (y) { return [utc(y, 3, 17), utc(y, 3, 17)]; },
      edge: "bulbs", colors: [GREEN, GOLD],
      art: '<path d="M8 8.5q.2 3.5 2 5.5" fill="none" stroke="' + GREEN + '" stroke-width="1.5" stroke-linecap="round"/><g fill="' + GREEN + '"><circle cx="8" cy="4.6" r="3"/><circle cx="4.8" cy="8.8" r="3"/><circle cx="11.2" cy="8.8" r="3"/></g>' },
    { id: "easter", text: "Happy Easter!", days: function (y) { var e = easter(y); return [e - 2 * DAY, e + DAY]; },
      edge: "bulbs", colors: [GOLD, GREEN, VIOLET],
      art: '<path d="M8 1.5c2.8 0 5 4.2 5 7.5a5 5 0 0 1-10 0c0-3.3 2.2-7.5 5-7.5z" fill="' + GOLD + '"/><path d="M3.3 8l1.6-1.5L6.5 8 8 6.5 9.5 8l1.6-1.5L12.7 8" fill="none" stroke="' + VIOLET + '" stroke-width="1.3"/><path d="M4 11.5h8" stroke="' + GREEN + '" stroke-width="1.3"/>' },
    { id: "vappu", text: "Happy Vappu! May Day in Finland", days: function (y) { return [utc(y, 4, 30), utc(y, 5, 1)]; },
      edge: "flags", colors: [GOLD, RED, BLUE, GREEN],
      art: '<path d="M8 10.5q-1.5 2 0 4.5" fill="none" stroke="' + PALE + '" stroke-width="1.2"/><path d="M8 1c2.6 0 4.3 1.9 4.3 4.3C12.3 8 9.8 10.5 8 10.5S3.7 8 3.7 5.3C3.7 2.9 5.4 1 8 1z" fill="' + RED + '"/><path d="M6 5q0-2 1.6-2.4" fill="none" stroke="#fff" stroke-width="1" stroke-linecap="round"/>' },
    /* Midsummer Eve is the Friday of 19-25 June, the day after it Juhannus */
    { id: "midsummer", text: "Happy Midsummer! Juhannus in Finland", days: function (y) { var e = onOrAfter(utc(y, 6, 19), 5); return [e, e + DAY]; },
      edge: "bulbs", colors: [GOLD, GREEN],
      art: '<path d="M8 1v2M8 13v2M1 8h2M13 8h2M3 3l1.5 1.5M11.5 11.5L13 13M13 3l-1.5 1.5M4.5 11.5L3 13" stroke="' + GOLD + '" stroke-width="1.5" stroke-linecap="round"/><circle cx="8" cy="8" r="3.4" fill="' + GOLD + '"/>' },
    { id: "july-4", text: "Happy Fourth of July! Independence Day in the USA", days: function (y) { return [utc(y, 7, 4), utc(y, 7, 4)]; },
      edge: "flags", colors: [RED, PALE, BLUE],
      art: '<path d="M8 1l2.1 4.6 5 .6-3.7 3.4 1 4.9L8 12l-4.4 2.5 1-4.9L.9 6.2l5-.6z" fill="' + BLUE + '"/><circle cx="8" cy="8.2" r="2" fill="' + RED + '"/>' },
    { id: "halloween", text: "Happy Halloween!", days: function (y) { return [utc(y, 10, 29), utc(y, 10, 31)]; },
      edge: "bulbs", colors: [ORANGE, VIOLET],
      art: '<path d="M8 4q0-2 1.5-2.8" fill="none" stroke="' + GREEN + '" stroke-width="1.6" stroke-linecap="round"/><ellipse cx="8" cy="9" rx="6.5" ry="5.3" fill="' + ORANGE + '"/><path d="M4.5 8l1.2-1.8L6.9 8zM9.1 8l1.2-1.8L11.5 8zM4.5 10h7q-1 2.5-3.5 2.5T4.5 10z" fill="#2A1606"/>' },
    { id: "bonfire", text: "Remember, remember! Bonfire Night in the UK", days: function (y) { return [utc(y, 11, 5), utc(y, 11, 5)]; },
      edge: "bulbs", colors: [ORANGE, GOLD, RED],
      art: '<path d="M8.5 1c.5 3 4.5 4.5 4.5 8.8A5 5 0 0 1 8 15a5 5 0 0 1-5-5c0-2.3 1.3-3.5 2-5 .8.7 1.2 1.3 1.4 2.2C7.8 5.5 8.5 3.5 8.5 1z" fill="' + ORANGE + '"/><path d="M8.2 8c.3 1.5 2 2.2 2 4a2.2 2.2 0 0 1-4.4 0c0-1.6 1.9-2.3 2.4-4z" fill="#F6CF5A"/>' },
    /* the fourth Thursday of November */
    { id: "thanksgiving", text: "Happy Thanksgiving to players in the USA!", days: function (y) { var t = onOrAfter(utc(y, 11, 22), 4); return [t, t]; },
      edge: "bulbs", colors: [ORANGE, GOLD],
      art: '<path d="M14 2C7 1.5 2.5 4.5 3 11c6 1.5 11-2 11-9z" fill="' + ORANGE + '"/><path d="M2 14.5L10 6M6 10.2l.2-3.7M7.6 8.6l3.7.2" fill="none" stroke="#7A3A0C" stroke-width="1.2" stroke-linecap="round"/>' },
    /* two candles in the window, blue and white */
    { id: "finland", text: "Happy Independence Day, Finland!", days: function (y) { return [utc(y, 12, 6), utc(y, 12, 6)]; },
      edge: "bulbs", colors: [BLUE, PALE],
      art: '<path d="M3 7h4v8H3z" fill="' + BLUE + '"/><path d="M9 7h4v8H9z" fill="' + PALE + '"/><path d="M5 1q2 2.5 0 4.8Q3 3.5 5 1zM11 1q2 2.5 0 4.8Q9 3.5 11 1z" fill="' + GOLD + '"/>' },
    { id: "christmas", text: "Merry Christmas!", days: function (y) { return [utc(y, 12, 18), utc(y, 12, 30)]; },
      edge: "bulbs", colors: [RED, GOLD, GREEN, GOLD],
      art: '<path d="M7 12.5h2V15H7z" fill="#8A5A33"/><path d="M8 2.5l3.3 4H9.9l3.1 3.3h-1.5L14 13H2l2.5-3.2H3l3.1-3.3H4.7z" fill="' + GREEN + '"/><path d="M8 .3l.8 1.6 1.7.2-1.2 1.2.3 1.7L8 4.2 6.4 5l.3-1.7-1.2-1.2 1.7-.2z" fill="' + GOLD + '"/><circle cx="6.5" cy="8.8" r=".9" fill="' + RED + '"/><circle cx="9.7" cy="11" r=".9" fill="' + RED + '"/>' }
  ];

  /* The holiday of a day (year, month 1-12, day), or null */
  function on(y, m, d) {
    var t = utc(y, m, d);
    for (var i = 0; i < HOLIDAYS.length; i++)
      for (var k = y - 1; k <= y; k++) {          /* New Year began last year */
        var r = HOLIDAYS[i].days(k);
        if (t >= r[0] && t <= r[1]) return HOLIDAYS[i];
      }
    return null;
  }

  if (typeof document === "undefined") { module.exports = { HOLIDAYS: HOLIDAYS, on: on }; return; }   /* the test */

  var STEP = 26;
  function edge(h) {
    var w = STEP * h.colors.length, s = "";
    h.colors.forEach(function (c, i) {
      var x = i * STEP, mid = x + STEP / 2;
      s += '<path d="M' + x + ' .5Q' + mid + ' 5 ' + (x + STEP) + ' .5" fill="none" stroke="#7F8894" stroke-width=".9"/>' +
        (h.edge === "flags" ? '<path d="M' + (mid - 3.5) + ' 2.5h7l-3.5 6z" fill="' + c + '"/>'
          : '<circle cx="' + mid + '" cy="5.3" r="4" fill="' + c + '" opacity=".22"/><ellipse cx="' + mid + '" cy="5.3" rx="1.9" ry="2.5" fill="' + c + '"/>');
    });
    return '<svg width="100%" height="10"><defs><pattern id="bfgt-edge" patternUnits="userSpaceOnUse" width="' + w + '" height="10">' + s +
      '</pattern></defs><rect width="100%" height="10" fill="url(#bfgt-edge)"/></svg>';
  }
  function add(parent, tag, cls, html, first) {
    var e = document.createElement(tag);
    e.className = cls; e.innerHTML = html;
    parent.insertBefore(e, first ? parent.firstChild : null);
    return e;
  }

  var ask = /[?&]holiday=([^&#]*)/.exec(location.search), now = new Date(), day = [now.getFullYear(), now.getMonth() + 1, now.getDate()];
  if (ask) day = /^\d{4}-\d\d?-\d\d?$/.test(ask[1]) ? ask[1].split("-").map(Number) : null;
  var h = day && on(day[0], day[1], day[2]);
  if (!h) return;
  var icon = '<svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">' + h.art + "</svg>";
  add(document.body, "div", "bfgt-edge", edge(h), true).setAttribute("aria-hidden", "true");
  var badge = document.querySelector(".bfgt>summary"), menu = document.querySelector(".bfgt-menu");
  if (badge) add(badge, "span", "bfgt-emblem", icon).setAttribute("aria-hidden", "true");
  if (menu) add(menu, "div", "bfgt-day", icon + "<span></span>", true).lastChild.textContent = h.text;
})();

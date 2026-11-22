// @ts-nocheck
// Ported 1:1 from the Design canvas board. Page state works like the canvas; shared keys live in the Haiba store.
import { useEffect } from "react";
import { useDC } from "../dc";

export function useVals() {
  const { state, setState, props, nav } = useDC({ view: "", seenExit: false });
  useEffect(() => {}, []);

  // Same offer and values as the other paywall arms (PaywallBase), so the test compares layouts, not offers.
  var WORTH = { gifts: 30, p1: 3, p2: 9, travel: 5 };
  var WELCOME = 500; // welcome points: TO CONFIRM, kept equal to the other arms
  var cur = props.currency ?? "BHD";
  var SA = cur === "SAR";
  var fx = SA ? 10 : 1; // values are kept in BHD; Saudi shows them in SAR
  var P1 = SA
    ? { name: "HungerStation Plus", logo: "/haiba/brands/hungerstation.webp" }
    : { name: "talabat pro", logo: "/haiba/brands/talabat.webp" };
  var P2 = SA
    ? { name: "YouTube Premium Lite", logo: "/haiba/brands/youtube.webp" }
    : { name: "ChatGPT Go", logo: "/haiba/brands/chatgpt.webp" };
  var M = function (x) {
    var v = Math.round(x * fx * 100) / 100;
    return cur + " " + (v % 1 ? v.toFixed(2) : String(v));
  };
  var D = function (x) {
    return cur + " " + (x * fx).toFixed(2);
  };
  var whole = function (x) {
    return cur + " " + Math.floor(x * fx) + "+";
  };
  var p = Number(props.price ?? "20") / fx;
  var dep = Number(props.deposit ?? (SA ? "10" : "1"));
  var launch = props.launch ?? "8 Dec";
  var join = (props.mode ?? "Reserve") === "Join";
  var vatRate = SA ? 0.15 : 0.1;
  var totalTxt =
    props.total != null ? cur + " " + Number(props.total).toFixed(2) : D(p * (1 + vatRate));
  var name = props.name ?? "Sara";
  var view =
    state.view ||
    (props.state === "Exit sheet" ? "exit" : props.state === "Reserved" ? "reserved" : "page");
  // Points: 40 a visit, x2 on the 1st and 2nd visit to a shop, x5 on every 5th. 1,000 points = BHD 1.
  var sim = function (V) {
    var favs = V <= 3 ? 1 : V <= 5 ? 2 : V <= 9 ? 3 : 4;
    var seen = {},
      pts = WELCOME,
      cum = WORTH.p1 + WORTH.p2 + WORTH.travel + WELCOME / 1000,
      payback = 0;
    for (var m = 0; m < 12; m++) {
      var monthPts = 0,
        shops = ["new" + m];
      for (var k = 0; k < V - 1; k++) shops.push("fav" + (k % favs));
      shops.forEach(function (sh) {
        var n = (seen[sh] || 0) + 1;
        seen[sh] = n;
        monthPts += n <= 2 ? 80 : n % 5 === 0 ? 200 : 40;
      });
      pts += monthPts;
      cum += WORTH.gifts / 12 + monthPts / 1000;
      if (!payback && cum >= p) payback = m + 1;
    }
    return {
      pts: pts,
      payback: payback,
      worth: WORTH.gifts + WORTH.p1 + WORTH.p2 + WORTH.travel + pts / 1000,
    };
  };
  var W = typeof window !== "undefined" ? window : {};
  var V = state.visits != null ? state.visits : Number(props.visits ?? "4");
  V = Math.max(1, Math.min(12, V));
  var now = sim(V);
  var worthN = state.disp != null ? state.disp : now.worth;
  var onVisits = function (e) {
    var nv = Number(e.target.value);
    if (!nv || nv === V) return;
    var from = worthN,
      to = sim(nv).worth,
      t0 = Date.now();
    var id = (W.__hbCount = (W.__hbCount || 0) + 1);
    setState({ visits: nv, bump: !state.bump });
    var step = function () {
      if (id !== W.__hbCount) return;
      var k = Math.min(1, (Date.now() - t0) / 600);
      setState({ disp: from + (to - from) * (1 - Math.pow(1 - k, 3)) });
      if (k < 1) setTimeout(step, 16);
    };
    step();
  };
  var shopName = props.shop ?? "The Coffee Bean";
  var SHOPGIFT = {
    "The Coffee Bean": "a free drink",
    Wingman: "a free student box",
    "VOX Cinemas": "a free cinema ticket",
  };
  var EXITLOGO = {
    "The Coffee Bean": ["/haiba/brands/coffee-bean.webp", "#FFFFFF"],
    Wingman: ["/haiba/brands/wingman.webp", "#F9F9F9"],
    "VOX Cinemas": ["/haiba/brands/vox.webp", "#FFFFFF"],
  };
  var onReserve = props.onReserve,
    onJoin = props.onJoin;
  return {
    name: name,
    hello: "Hi " + name + ", here is your year.",
    price: M(p),
    priceYear: M(p) + " a year",
    perMonth: D(p / 12),
    rest: M(p - dep / fx),
    worth: whole(worthN),
    free: whole(Math.max(0, worthN - p)).replace("+", "+ extra"),
    bump: state.bump ? "hb-bump-a" : "hb-bump-b",
    visits: String(V),
    onVisits: onVisits,
    times: V === 1 ? "time" : "times",
    rangeBg:
      "linear-gradient(90deg, #C0F402 0%, #C0F402 " +
      Math.round(((V - 1) / 11) * 100) +
      "%, #3A3550 " +
      Math.round(((V - 1) / 11) * 100) +
      "%, #3A3550 100%)",
    p1Name: P1.name,
    p1Logo: P1.logo,
    p2Name: P2.name,
    p2Logo: P2.logo,
    wGifts: M(WORTH.gifts),
    wP1: M(WORTH.p1),
    wP2: M(WORTH.p2),
    wTravel: M(WORTH.travel),
    ptsTitle: now.pts.toLocaleString("en-US") + " points",
    ptsSub:
      "At " +
      V +
      " " +
      (V === 1 ? "visit" : "visits") +
      " a month. Spend them on free food, coffee and more.",
    ptsVal: "+" + D(now.pts / 1000),
    payPct: Math.min(100, Math.round((p / worthN) * 100)) + "%",
    payback:
      now.payback === 1
        ? "Pays for itself in your first month. Everything after is extra."
        : now.payback
          ? "Pays for itself by month " + now.payback + ". Everything after is extra."
          : "Use it more and it pays for itself.",
    stepsTitle: join ? "Join today" : "Reserve now, pay later",
    s1Title: join ? "Haiba starts today" : "Your price is locked",
    s1Amt: join ? totalTxt : cur + " " + dep,
    s2When: join ? "This month" : launch,
    s2Title: join ? "Pick your first gift" : "Haiba opens. Pay the rest.",
    s2Amt: join ? "Free" : M(p - dep / fx),
    s2Sub: join ? P1.name + " and " + P2.name + " too" : "+ VAT",
    refundLine: join
      ? "One payment a year. No auto renewal."
      : "Changed your mind? We give your " + cur + " " + dep + " back.",
    ctaMain: join ? "Join Haiba for " + totalTxt : "Reserve my spot for " + cur + " " + dep,
    ctaShort: join ? "Join for " + totalTxt : "Reserve for " + cur + " " + dep,
    ctaNote: join ? "VAT included. One payment for the year." : "No commitment. Refundable.",
    dep2: cur + " " + dep.toFixed(2),
    launch: launch,
    exitShop: shopName,
    exitHasLogo: !!EXITLOGO[shopName],
    exitNoLogo: !EXITLOGO[shopName],
    exitLogo: EXITLOGO[shopName] ? EXITLOGO[shopName][0] : "",
    exitLogoBg: EXITLOGO[shopName] ? EXITLOGO[shopName][1] : "#FFFFFF",
    exitLogoPad: shopName === "The Coffee Bean" ? "0" : "8px",
    exitA: "Get ",
    exitB: SHOPGIFT[shopName] || "a free gift",
    exitC: SHOPGIFT[shopName] ? " at " + shopName : " every month",
    exitOpen: view === "exit",
    reservedOpen: view === "reserved",
    openExit: function () {
      setState({ view: state.seenExit ? "page" : "exit", seenExit: true });
    },
    closeExit: function () {
      setState({ view: "page" });
    },
    reserve: function () {
      var go = join ? onJoin : onReserve;
      if (go) go();
      else if (!join) setState({ view: "reserved" });
    },
    closeReserved: function () {
      setState({ view: "page" });
    },
  };
}

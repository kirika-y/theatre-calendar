"use strict";

function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? (c > 1 && (G.n = c < 3 ? -1 : u), d(c, u)) : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _callSpread(a, e, l) { return a.apply(e, l); }
function _toConsumableArray(r) { var a = _iterableToArray(r); return a === r ? _arrayLikeToArray(r) : a || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArray(r) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { for (var t, o = [], a = e.call(r); !(t = a.next()).done;) o.push(t.value); return o; } }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
function _slicedToArray(r, e) { return _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == t || t === ("undefined" != typeof Symbol && [][Symbol.iterator]) || t === []["@@iterator"])) return r; if (null != t) { var e, n, i, a, o = [], u = !0, f = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; u = !1; } else for (; !(u = (e = i.call(t)).done) && (o.push(e.value), o.length !== l); u = !0); } catch (r) { f = !0, n = r; } finally { try { if (!u && null != (a = t["return"]) && (a = a.call(t), Object(a) !== a)) return; } finally { if (f) throw n; } } return o; } }
function _createForOfIteratorHelper(r, t) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!e) { if (Array.isArray(r) || (e = _unsupportedIterableToArray(r)) || t && r && "number" == typeof r.length) { e && (r = e); var _n2 = 0, F = function F() {}; return { s: F, n: function n() { return _n2 >= r.length ? { done: !0 } : { done: !1, value: r[_n2++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, i = !1; return { s: function s() { e = e.call(r); }, n: function n() { var r = e.next(); return a = r.done, r; }, e: function e(r) { i = !0, o = r; }, f: function f() { try { if (!a) { var r = e["return"]; if (null != r && (r = r.call(e), Object(r) !== r)) throw TypeError("iterator result is not an object"); } } finally { if (i) throw o; } } }; }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
var _React = React,
  useState = _React.useState,
  useEffect = _React.useEffect,
  useMemo = _React.useMemo,
  useRef = _React.useRef,
  useLayoutEffect = _React.useLayoutEffect;
var STORAGE_KEY = "theatre-calendar-shows-v2";
var GENRES = ["ミュージカル", "演劇", "歌舞伎", "宝塚", "オペラ", "バレエ", "落語・演芸", "コンサート", "その他"];
var SHIKI_NAMES = ["JR東日本四季劇場〔春〕", "JR東日本四季劇場〔秋〕", "電通四季劇場〔海〕", "有明四季劇場", "大阪四季劇場", "MTG名古屋四季劇場", "名古屋四季劇場", "自由劇場"];
var SHIKI_PRESETS = ["ライオンキング", "アナと雪の女王", "美女と野獣", "キャッツ", "オペラ座の怪人", "マンマ・ミーア！", "ウィキッド", "ノートルダムの鐘", "ロボット・イン・ザ・ガーデン", "バケモノの子", "チェーザレ", "ジーザス・クライスト＝スーパースター", "天使にラブ・ソングを…", "夢から醒めた夢", "エビータ", "ソング＆ダンス"];
var EVENT_TYPES = {
  show: {
    label: "観劇",
    color: "#e8c55a",
    bg: "#2a1e08",
    border: "#6a4e20",
    textColor: "#f5e080"
  },
  sale: {
    label: "発売日",
    color: "#5ab4e8",
    bg: "#081a2a",
    border: "#1a5080",
    textColor: "#80d0f5"
  },
  opening: {
    label: "初日",
    color: "#70e870",
    bg: "#0a2a0a",
    border: "#206020",
    textColor: "#90f090"
  },
  closing: {
    label: "千秋楽",
    color: "#e87060",
    bg: "#2a0808",
    border: "#801818",
    textColor: "#f09080"
  }
};
var SHOW_EMOJI = {
  "ライオンキング": "🦁",
  "アナと雪の女王": "❄️",
  "美女と野獣": "🥀",
  "オペラ座の怪人": "🎭",
  "アラジン": "🧞‍♂️",
  "ウィキッド": "🧙",
  "マンマ・ミーア！": "🇬🇷",
  "キャッツ": "🐱",
  "ゴースト＆レディ": "👻",
  "バック・トゥ・ザ・フューチャー": "⚡",
  "カモメに飛ぶことを教えた猫": "🕊️",
  "恋におちたシェイクスピア": "🪶",
  "赤毛のアン": "👒",
  "ふたりのロッテ": "👭",
  "王子と少年": "👑",
  "はじまりの樹の神話～こそあどの森の物語～": "🌳",
  "ジーザス・クライスト＝スーパースター［エルサレム］": "✝️",
  "浅利演出事務所主催公演『思い出を売る男』": "🎷",
  "浅利演出事務所主催公演『ユタと不思議な仲間たち』": "🌾",
  "浅利演出事務所主催公演『ミュージカル李香蘭』": "🇨🇳"
};

// 演目ごとのアイコン（ユーザー設定）。設定がなければ既定のアイコン、それもなければ 🎭
var ICON_KEY = "theatre-calendar-title-icons";
var TITLE_ICONS = {};
try {
  TITLE_ICONS = JSON.parse(localStorage.getItem(ICON_KEY) || "{}") || {};
} catch (e) {}
function saveTitleIcons(map) {
  TITLE_ICONS = map;
  try {
    localStorage.setItem(ICON_KEY, JSON.stringify(map));
  } catch (e) {}
}
function defaultShowEmoji(title) {
  if (SHOW_EMOJI[title]) return SHOW_EMOJI[title];
  var key = Object.keys(SHOW_EMOJI).find(function (k) {
    return title.includes(k) || k.includes(title);
  });
  return key ? SHOW_EMOJI[key] : "🎭";
}
// 長い演目名の表示：「〜…〜」「―…」の副題を分け、語の途中で折り返さないようにする。
// 折り返してよいのは「・」「〜」の前後と空白だけ（それでも入らない長い語は途中で折る）。
function splitTitle(title) {
  var t = String(title || "");
  var m = /^(.{2,}?)\s*([〜～―].+)$/.exec(t);
  return m ? [m[1], m[2]] : [t, ""];
}
var TITLE_WRAP = {
  wordBreak: "keep-all",
  overflowWrap: "anywhere",
  lineBreak: "strict"
};
function TitleBreaks(_ref) {
  var text = _ref.text;
  // 区切り文字の前後で分ける（古いSafariでも動くよう、後読みの正規表現は使わない）
  var parts = [];
  var cur = "";
  var _iterator = _createForOfIteratorHelper(String(text || "")),
    _step;
  try {
    for (_iterator.s(); !(_step = _iterator.n()).done;) {
      var ch = _step.value;
      if (/[〜～―]/.test(ch) && cur) {
        parts.push(cur);
        cur = "";
      }
      cur += ch;
      if (/[・･\s〜～―]/.test(ch)) {
        parts.push(cur);
        cur = "";
      }
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  if (cur) parts.push(cur);
  return /*#__PURE__*/React.createElement(React.Fragment, null, parts.map(function (p, i) {
    return /*#__PURE__*/React.createElement(React.Fragment, {
      key: i
    }, i > 0 && /*#__PURE__*/React.createElement("wbr", null), p);
  }));
}
// 演目名（副題は小さく）。block=true で副題を次の行に。
function TitleText(_ref2) {
  var title = _ref2.title,
    _ref2$subSize = _ref2.subSize,
    subSize = _ref2$subSize === void 0 ? "0.72em" : _ref2$subSize,
    _ref2$block = _ref2.block,
    block = _ref2$block === void 0 ? false : _ref2$block,
    subColor = _ref2.subColor;
  var _splitTitle = splitTitle(title),
    _splitTitle2 = _slicedToArray(_splitTitle, 2),
    main = _splitTitle2[0],
    sub = _splitTitle2[1];
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(TitleBreaks, {
    text: main
  }), sub && /*#__PURE__*/React.createElement("span", {
    style: {
      display: block ? "block" : "inline",
      fontSize: subSize,
      fontWeight: 400,
      letterSpacing: "0.5px",
      marginLeft: block ? 0 : "0.4em",
      marginTop: block ? "1px" : 0,
      color: subColor,
      opacity: subColor ? 1 : 0.85
    }
  }, /*#__PURE__*/React.createElement(TitleBreaks, {
    text: sub
  })));
}
function getShowEmoji(title) {
  return TITLE_ICONS[title] || defaultShowEmoji(title || "");
}
// 題名の先頭に入っている絵文字（例：🤖ロボット・イン・ザ・ガーデン）
var LEADING_EMOJI = /^((?:(?:\uD83C[\uDDE6-\uDDFF]){2}|(?:[\xA9\xAE\u203C\u2049\u2122\u2139\u2194-\u2199\u21A9\u21AA\u231A\u231B\u2328\u23CF\u23E9-\u23F3\u23F8-\u23FA\u24C2\u25AA\u25AB\u25B6\u25C0\u25FB-\u25FE\u2600-\u2604\u260E\u2611\u2614\u2615\u2618\u261D\u2620\u2622\u2623\u2626\u262A\u262E\u262F\u2638-\u263A\u2640\u2642\u2648-\u2653\u265F\u2660\u2663\u2665\u2666\u2668\u267B\u267E\u267F\u2692-\u2697\u2699\u269B\u269C\u26A0\u26A1\u26A7\u26AA\u26AB\u26B0\u26B1\u26BD\u26BE\u26C4\u26C5\u26C8\u26CE\u26CF\u26D1\u26D3\u26D4\u26E9\u26EA\u26F0-\u26F5\u26F7-\u26FA\u26FD\u2702\u2705\u2708-\u270D\u270F\u2712\u2714\u2716\u271D\u2721\u2728\u2733\u2734\u2744\u2747\u274C\u274E\u2753-\u2755\u2757\u2763\u2764\u2795-\u2797\u27A1\u27B0\u27BF\u2934\u2935\u2B05-\u2B07\u2B1B\u2B1C\u2B50\u2B55\u3030\u303D\u3297\u3299]|\uD83C[\uDC04\uDC2C-\uDC2F\uDC94-\uDC9F\uDCAF\uDCB0\uDCC0\uDCCF\uDCD0\uDCF6-\uDCFF\uDD70\uDD71\uDD7E\uDD7F\uDD8E\uDD91-\uDD9A\uDDAF-\uDDE5\uDE01-\uDE0F\uDE1A\uDE2F\uDE32-\uDE3A\uDE3C-\uDE3F\uDE49-\uDE5F\uDE66-\uDF21\uDF24-\uDF93\uDF96\uDF97\uDF99-\uDF9B\uDF9E-\uDFF0\uDFF3-\uDFF5\uDFF7-\uDFFA]|\uD83D[\uDC00-\uDCFD\uDCFF-\uDD3D\uDD49-\uDD4E\uDD50-\uDD67\uDD6F\uDD70\uDD73-\uDD7A\uDD87\uDD8A-\uDD8D\uDD90\uDD95\uDD96\uDDA4\uDDA5\uDDA8\uDDB1\uDDB2\uDDBC\uDDC2-\uDDC4\uDDD1-\uDDD3\uDDDC-\uDDDE\uDDE1\uDDE3\uDDE8\uDDEF\uDDF3\uDDFA-\uDE4F\uDE80-\uDEC5\uDECB-\uDED2\uDED5-\uDEE5\uDEE9\uDEEB-\uDEF0\uDEF3-\uDEFF\uDFDC-\uDFF0]|\uD83E[\uDC0C-\uDC0F\uDC48-\uDC4F\uDC5A-\uDC5F\uDC88-\uDC8F\uDCAE\uDCAF\uDCBC-\uDCBF\uDCC2-\uDCCF\uDCD9-\uDCFF\uDD0C-\uDD3A\uDD3C-\uDD45\uDD47-\uDDFF\uDE58-\uDE5F\uDE6E-\uDEFF]|\uD83F[\uDC00-\uDFFD])(?:\uFE0F|\u200D(?:[\xA9\xAE\u203C\u2049\u2122\u2139\u2194-\u2199\u21A9\u21AA\u231A\u231B\u2328\u23CF\u23E9-\u23F3\u23F8-\u23FA\u24C2\u25AA\u25AB\u25B6\u25C0\u25FB-\u25FE\u2600-\u2604\u260E\u2611\u2614\u2615\u2618\u261D\u2620\u2622\u2623\u2626\u262A\u262E\u262F\u2638-\u263A\u2640\u2642\u2648-\u2653\u265F\u2660\u2663\u2665\u2666\u2668\u267B\u267E\u267F\u2692-\u2697\u2699\u269B\u269C\u26A0\u26A1\u26A7\u26AA\u26AB\u26B0\u26B1\u26BD\u26BE\u26C4\u26C5\u26C8\u26CE\u26CF\u26D1\u26D3\u26D4\u26E9\u26EA\u26F0-\u26F5\u26F7-\u26FA\u26FD\u2702\u2705\u2708-\u270D\u270F\u2712\u2714\u2716\u271D\u2721\u2728\u2733\u2734\u2744\u2747\u274C\u274E\u2753-\u2755\u2757\u2763\u2764\u2795-\u2797\u27A1\u27B0\u27BF\u2934\u2935\u2B05-\u2B07\u2B1B\u2B1C\u2B50\u2B55\u3030\u303D\u3297\u3299]|\uD83C[\uDC04\uDC2C-\uDC2F\uDC94-\uDC9F\uDCAF\uDCB0\uDCC0\uDCCF\uDCD0\uDCF6-\uDCFF\uDD70\uDD71\uDD7E\uDD7F\uDD8E\uDD91-\uDD9A\uDDAF-\uDDE5\uDE01-\uDE0F\uDE1A\uDE2F\uDE32-\uDE3A\uDE3C-\uDE3F\uDE49-\uDE5F\uDE66-\uDF21\uDF24-\uDF93\uDF96\uDF97\uDF99-\uDF9B\uDF9E-\uDFF0\uDFF3-\uDFF5\uDFF7-\uDFFA]|\uD83D[\uDC00-\uDCFD\uDCFF-\uDD3D\uDD49-\uDD4E\uDD50-\uDD67\uDD6F\uDD70\uDD73-\uDD7A\uDD87\uDD8A-\uDD8D\uDD90\uDD95\uDD96\uDDA4\uDDA5\uDDA8\uDDB1\uDDB2\uDDBC\uDDC2-\uDDC4\uDDD1-\uDDD3\uDDDC-\uDDDE\uDDE1\uDDE3\uDDE8\uDDEF\uDDF3\uDDFA-\uDE4F\uDE80-\uDEC5\uDECB-\uDED2\uDED5-\uDEE5\uDEE9\uDEEB-\uDEF0\uDEF3-\uDEFF\uDFDC-\uDFF0]|\uD83E[\uDC0C-\uDC0F\uDC48-\uDC4F\uDC5A-\uDC5F\uDC88-\uDC8F\uDCAE\uDCAF\uDCBC-\uDCBF\uDCC2-\uDCCF\uDCD9-\uDCFF\uDD0C-\uDD3A\uDD3C-\uDD45\uDD47-\uDDFF\uDE58-\uDE5F\uDE6E-\uDEFF]|\uD83F[\uDC00-\uDFFD])|(?:\uD83C[\uDFFB-\uDFFF]))*)+)[\t-\r \xA0\u1680\u2000-\u200A\u2028\u2029\u202F\u205F\u3000\uFEFF]*/;
// 題名の先頭の絵文字を取り除き、その演目のアイコンとして保存する
// 劇場名の別表記を、選択肢と同じ正式な表記にそろえる
var VENUE_ALIASES = {
  "名古屋MTG四季劇場": "MTG名古屋四季劇場"
};

// ── 設定（⚙ の画面で変えるもの）──
// 劇場の一覧・ジャンルの一覧・劇場名の言い換え・演目の色・一覧の表示を保存する。
// 劇場・ジャンル・言い換えは、上の既定値の配列・オブジェクトをその場で書き換えて使う
var SETTINGS_KEY = "theatre-calendar-settings";
var DEFAULT_LISTS = {
  venues: [].concat(SHIKI_NAMES),
  genres: [].concat(GENRES),
  venueAliases: _objectSpread({}, VENUE_ALIASES)
};
var SETTINGS = {};
try {
  SETTINGS = JSON.parse(localStorage.getItem(SETTINGS_KEY) || "{}") || {};
} catch (e) {
  SETTINGS = {};
}
function applySettings() {
  var s = SETTINGS;
  var okList = function okList(v) {
    return Array.isArray(v) && v.length && v.every(function (x) {
      return typeof x === "string";
    });
  };
  _callSpread(SHIKI_NAMES.splice, SHIKI_NAMES, [0, SHIKI_NAMES.length].concat(_toConsumableArray(okList(s.venues) ? s.venues : DEFAULT_LISTS.venues)));
  _callSpread(GENRES.splice, GENRES, [0, GENRES.length].concat(_toConsumableArray(okList(s.genres) ? s.genres : DEFAULT_LISTS.genres)));
  Object.keys(VENUE_ALIASES).forEach(function (k) {
    return delete VENUE_ALIASES[k];
  });
  Object.assign(VENUE_ALIASES, s.venueAliases && _typeof(s.venueAliases) === "object" && !Array.isArray(s.venueAliases) ? s.venueAliases : DEFAULT_LISTS.venueAliases);
}
function saveSettings(next) {
  SETTINGS = next && _typeof(next) === "object" && !Array.isArray(next) ? _objectSpread({}, next) : {};
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(SETTINGS));
  } catch (e) {}
  applySettings();
}
function updateSettings(patch) {
  var next = _objectSpread(_objectSpread({}, SETTINGS), patch);
  Object.keys(next).forEach(function (k) {
    if (next[k] === undefined) delete next[k];
  });
  saveSettings(next);
}
applySettings();

// ── 役者の旧名 ──
// 改名した役者の「旧名 → 今の名前」を設定に持つ（SETTINGS.actorAliases）。
// 記録は当時の名前のまま残し、集計・役者ページ・写真では同じ人として扱う
function actorAliasMap() {
  var m = SETTINGS.actorAliases;
  return m && _typeof(m) === "object" && !Array.isArray(m) ? m : {};
}
// 今の名前（旧名が続けて改名されていても最後までたどる）
function actorKey(name) {
  var m = actorAliasMap();
  var n = name;
  var seen = new Set();
  while (m[n] && !seen.has(n)) {
    seen.add(n);
    n = m[n];
  }
  return n;
}
// その人の旧名の一覧
function actorOldNames(name) {
  return Object.keys(actorAliasMap()).filter(function (o) {
    return o !== name && actorKey(o) === name;
  });
}
// 記録の中で、その人（旧名を含む）として出ている名前
function castNameFor(show, person) {
  return (show.castTags || []).find(function (n) {
    return actorKey(n) === person;
  }) || null;
}
function showHasActor(show, person) {
  return !!castNameFor(show, person);
}
function roleOfActor(show, person) {
  var n = castNameFor(show, person);
  return n ? (show.castRoles || {})[n] : undefined;
}

// 最終バックアップ日（設定とは別に保存：古いバックアップを戻しても日付が巻き戻らないように）
var LAST_BACKUP_KEY = "theatre-calendar-last-backup";
var BACKUP_SNOOZE_KEY = "theatre-calendar-backup-snooze";
var BACKUP_REMIND_DAYS = 30;
function lastBackupDays() {
  var t = Number(localStorage.getItem(LAST_BACKUP_KEY) || 0);
  return t ? Math.floor((Date.now() - t) / 86400000) : null;
}
function markBackedUp() {
  try {
    localStorage.setItem(LAST_BACKUP_KEY, String(Date.now()));
    localStorage.removeItem(BACKUP_SNOOZE_KEY);
  } catch (e) {}
}
function backupReminderDue(nShows) {
  if (!nShows) return false;
  var snooze = Number(localStorage.getItem(BACKUP_SNOOZE_KEY) || 0);
  if (snooze && Date.now() < snooze) return false;
  var d = lastBackupDays();
  return d === null || d >= BACKUP_REMIND_DAYS;
}
function snoozeBackupReminder() {
  try {
    localStorage.setItem(BACKUP_SNOOZE_KEY, String(Date.now() + 7 * 86400000));
  } catch (e) {}
}
// iPhone/iPad の Safari で、ホーム画面に追加せずに開いているか
function isIOSBrowserTab() {
  var ua = navigator.userAgent || "";
  var ios = /iPhone|iPad|iPod/.test(ua) || navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
  return ios && !navigator.standalone && !(window.matchMedia && window.matchMedia("(display-mode: standalone)").matches);
}
function backupAgeText(d) {
  return d === null ? "まだ保存していません" : d === 0 ? "今日" : "".concat(d, "\u65E5\u524D");
}
function normalizeVenues(arr) {
  var changed = false;
  var fix = function fix(v) {
    return VENUE_ALIASES[(v || "").trim()] || v;
  };
  var out = arr.map(function (s) {
    var vs = fix(s.venueShiki),
      vo = fix(s.venueOther);
    if (vs === s.venueShiki && vo === s.venueOther) return s;
    changed = true;
    // 「その他」に正式な四季劇場名が入っていたら四季劇場として扱う
    if (s.venueType === "other" && SHIKI_NAMES.includes(vo)) return _objectSpread(_objectSpread({}, s), {}, {
      venueType: "shiki",
      venueShiki: vo,
      venueOther: ""
    });
    return _objectSpread(_objectSpread({}, s), {}, {
      venueShiki: vs,
      venueOther: vo
    });
  });
  return {
    arr: out,
    changed: changed
  };
}
function moveTitleEmojiToIcons(arr) {
  var changed = false;
  var icons = _objectSpread({}, TITLE_ICONS);
  var out = arr.map(function (s) {
    var m = (s.title || "").match(LEADING_EMOJI);
    if (!m || m[0].length === s.title.length) return s;
    changed = true;
    var title = s.title.slice(m[0].length);
    if (!icons[title]) icons[title] = m[1];
    return _objectSpread(_objectSpread({}, s), {}, {
      title: title
    });
  });
  if (changed) saveTitleIcons(icons);
  return {
    arr: out,
    changed: changed
  };
}
var emptyForm = {
  title: "",
  date: "",
  time: "",
  venueType: "shiki",
  venueShiki: "",
  venueOther: "",
  genre: "ミュージカル",
  seatFloor: "",
  seatRow: "",
  seatBlock: "",
  seatNum: "",
  castTags: [],
  castRoles: {},
  memo: "",
  rating: 0,
  eventType: "show"
};

// 役者の写真：localStorage の "actor-photo-名前" に保存。
// 中身は写真1枚のdata URL（以前の形）か、複数枚のdata URLのJSON配列。
var PHOTO_PREFIX = "actor-photo-";
function parsePhotos(v) {
  if (!v) return [];
  if (v.startsWith("[")) {
    try {
      var a = JSON.parse(v);
      return Array.isArray(a) ? a.filter(function (x) {
        return typeof x === "string" && x;
      }) : [];
    } catch (e) {
      return [];
    }
  }
  return [v];
}
function getActorPhotos(name) {
  try {
    return parsePhotos(localStorage.getItem(PHOTO_PREFIX + name));
  } catch (e) {
    return [];
  }
}
// 保存できたら true。容量オーバーなどで失敗したら false
function setActorPhotos(name, list) {
  try {
    if (!list.length) localStorage.removeItem(PHOTO_PREFIX + name);else localStorage.setItem(PHOTO_PREFIX + name, list.length === 1 ? list[0] : JSON.stringify(list));
    return true;
  } catch (e) {
    return false;
  }
}
// 保存されている全員の写真 {名前:[data URL,…]}
function collectAllPhotos() {
  var out = {};
  try {
    for (var i = 0; i < localStorage.length; i++) {
      var k = localStorage.key(i);
      if (k && k.startsWith(PHOTO_PREFIX)) {
        var l = parsePhotos(localStorage.getItem(k));
        if (l.length) out[k.slice(PHOTO_PREFIX.length)] = l;
      }
    }
  } catch (e) {}
  return out;
}
// 写真をまとめて書き込む。replace=true なら今ある写真を全部消してから。保存できなかった人数を返す
function writeAllPhotos(map, replace) {
  if (replace) {
    try {
      var ks = [];
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (k && k.startsWith(PHOTO_PREFIX)) ks.push(k);
      }
      ks.forEach(function (k) {
        return localStorage.removeItem(k);
      });
    } catch (e) {}
  }
  var failed = 0;
  Object.entries(map || {}).forEach(function (_ref3) {
    var _ref4 = _slicedToArray(_ref3, 2),
      name = _ref4[0],
      l = _ref4[1];
    var list = (Array.isArray(l) ? l : [l]).filter(function (x) {
      return typeof x === "string" && x.startsWith("data:");
    });
    if (list.length && !setActorPhotos(name, list)) failed++;
  });
  return failed;
}
// 写真を長い辺 800px の JPEG に縮めて、容量を節約する
function shrinkImage(dataUrl) {
  return new Promise(function (res) {
    var img = new Image();
    img.onload = function () {
      var max = 800,
        sc = Math.min(1, max / Math.max(img.width, img.height));
      var c = document.createElement("canvas");
      c.width = Math.round(img.width * sc);
      c.height = Math.round(img.height * sc);
      try {
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
        res(c.toDataURL("image/jpeg", 0.85));
      } catch (e) {
        res(dataUrl);
      }
    };
    img.onerror = function () {
      return res(dataUrl);
    };
    img.src = dataUrl;
  });
}
function formatSeat(f) {
  var parts = [f.seatFloor, f.seatBlock && "".concat(f.seatBlock, "\u30D6\u30ED\u30C3\u30AF"), f.seatRow, f.seatNum && "".concat(f.seatNum, "\u756A")];
  return parts.filter(Boolean).join(" ");
}

// ── ActorPhoto ──
// 1人につき写真を何枚でも登録できる。表示するたびにランダムで1枚出す
// 今の名前の写真＋旧名で登録した写真。どの名前で保存されているかも持つ
function personPhotos(name) {
  return [name].concat(_toConsumableArray(actorOldNames(name))).flatMap(function (k) {
    return getActorPhotos(k).map(function (src) {
      return {
        src: src,
        key: k
      };
    });
  });
}
function ActorPhoto(_ref5) {
  var name = _ref5.name;
  var _React$useState = React.useState(function () {
      return personPhotos(name);
    }),
    _React$useState2 = _slicedToArray(_React$useState, 2),
    items = _React$useState2[0],
    setItems = _React$useState2[1];
  var photos = items.map(function (x) {
    return x.src;
  });
  var _React$useState3 = React.useState(function () {
      return Math.floor(Math.random() * Math.max(1, photos.length));
    }),
    _React$useState4 = _slicedToArray(_React$useState3, 2),
    cur = _React$useState4[0],
    setCur = _React$useState4[1];
  var _React$useState5 = React.useState(null),
    _React$useState6 = _slicedToArray(_React$useState5, 2),
    enlarged = _React$useState6[0],
    setEnlarged = _React$useState6[1]; // 拡大表示中の番号
  var _React$useState7 = React.useState(false),
    _React$useState8 = _slicedToArray(_React$useState7, 2),
    busy = _React$useState8[0],
    setBusy = _React$useState8[1];
  var galleryRef = React.useRef(null);
  React.useEffect(function () {
    var l = personPhotos(name);
    setItems(l);
    setCur(Math.floor(Math.random() * Math.max(1, l.length)));
    setEnlarged(null);
  }, [name]);
  var photo = photos[Math.min(cur, photos.length - 1)] || null;
  var readFile = function readFile(file) {
    return new Promise(function (res) {
      var r = new FileReader();
      r.onload = function (ev) {
        return res(ev.target.result);
      };
      r.onerror = function () {
        return res(null);
      };
      r.readAsDataURL(file);
    });
  };
  var handleFile = /*#__PURE__*/function () {
    var _ref6 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(e) {
      var files, added, _iterator2, _step2, f, d, own, l, _t, _t2;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.p = _context.n) {
          case 0:
            files = _toConsumableArray(e.target.files);
            e.target.value = "";
            if (files.length) {
              _context.n = 1;
              break;
            }
            return _context.a(2);
          case 1:
            setBusy(true);
            added = [];
            _iterator2 = _createForOfIteratorHelper(files);
            _context.p = 2;
            _iterator2.s();
          case 3:
            if ((_step2 = _iterator2.n()).done) {
              _context.n = 7;
              break;
            }
            f = _step2.value;
            _context.n = 4;
            return readFile(f);
          case 4:
            d = _context.v;
            if (!d) {
              _context.n = 6;
              break;
            }
            _t = added;
            _context.n = 5;
            return shrinkImage(d);
          case 5:
            _t.push.call(_t, _context.v);
          case 6:
            _context.n = 3;
            break;
          case 7:
            _context.n = 9;
            break;
          case 8:
            _context.p = 8;
            _t2 = _context.v;
            _iterator2.e(_t2);
          case 9:
            _context.p = 9;
            _iterator2.f();
            return _context.f(9);
          case 10:
            setBusy(false);
            // 新しい写真は今の名前で保存する
            own = getActorPhotos(name);
            if (setActorPhotos(name, [].concat(_toConsumableArray(own), added))) {
              l = personPhotos(name);
              setItems(l);
              setCur(l.length - 1);
            } else alert("写真を保存できませんでした（端末の保存容量がいっぱいです）。枚数を減らして試してください。");
          case 11:
            return _context.a(2);
        }
      }, _callee, null, [[2, 8, 9, 10]]);
    }));
    return function handleFile(_x) {
      return _ref6.apply(this, arguments);
    };
  }();
  var removeAt = function removeAt(i) {
    if (!window.confirm("この写真を削除しますか？")) return;
    var it = items[i];
    if (!it) return;
    var rest = getActorPhotos(it.key);
    var at = rest.indexOf(it.src);
    if (at >= 0) rest.splice(at, 1);
    setActorPhotos(it.key, rest);
    var next = personPhotos(name);
    setItems(next);
    setCur(function (c) {
      return Math.max(0, Math.min(c, next.length - 1));
    });
    if (!next.length) setEnlarged(null);else setEnlarged(Math.min(i, next.length - 1));
  };
  React.useEffect(function () {
    if (enlarged == null || !galleryRef.current) return;
    var g = galleryRef.current;
    g.scrollTo({
      left: g.clientWidth * enlarged
    });
  }, [enlarged === null]);
  var onGalleryScroll = function onGalleryScroll(e) {
    var g = e.currentTarget;
    var i = Math.round(g.scrollLeft / Math.max(1, g.clientWidth));
    if (i !== enlarged) setEnlarged(i);
  };
  var go = function go(d) {
    var g = galleryRef.current;
    if (!g) return;
    var i = Math.max(0, Math.min(photos.length - 1, enlarged + d));
    g.scrollTo({
      left: g.clientWidth * i,
      behavior: "smooth"
    });
  };
  var btn = {
    background: "rgba(20,14,4,0.85)",
    border: "1px solid #5a4020",
    color: "#e8c55a",
    cursor: "pointer",
    fontSize: "13px",
    padding: "8px 14px",
    borderRadius: "4px"
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: "6px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    onClick: function onClick() {
      return photo && setEnlarged(Math.min(cur, photos.length - 1));
    },
    style: {
      position: "relative",
      width: "64px",
      height: "64px",
      flexShrink: 0,
      cursor: photo ? "pointer" : "default"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: "64px",
      height: "64px",
      borderRadius: "50%",
      overflow: "hidden",
      border: "2px solid #5a4020",
      background: "#1a1408",
      boxSizing: "border-box",
      display: "flex",
      alignItems: "center",
      justifyContent: "center"
    }
  }, photo ? /*#__PURE__*/React.createElement("img", {
    src: photo,
    alt: "".concat(name, "\u306E\u5199\u771F"),
    style: {
      width: "100%",
      height: "100%",
      objectFit: "cover"
    }
  }) : /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "24px",
      color: "#a08858"
    }
  }, "\uD83C\uDFAD")), photos.length > 1 && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      right: "-4px",
      bottom: "-2px",
      background: "#2a1e08",
      border: "1px solid #5a4020",
      color: "#e8c55a",
      fontSize: "10px",
      borderRadius: "8px",
      padding: "0 5px",
      lineHeight: "16px"
    }
  }, photos.length)), /*#__PURE__*/React.createElement("label", {
    title: "\u5199\u771F\u3092\u8FFD\u52A0",
    style: {
      width: "26px",
      height: "26px",
      background: "#2a1e08",
      border: "1px solid #5a4020",
      color: "#c09840",
      cursor: "pointer",
      fontSize: "13px",
      borderRadius: "50%",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      opacity: busy ? 0.5 : 1
    }
  }, busy ? "…" : "📷", /*#__PURE__*/React.createElement("input", {
    type: "file",
    accept: "image/*",
    multiple: true,
    onChange: handleFile,
    disabled: busy,
    style: {
      display: "none"
    }
  })), enlarged != null && photos.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "fixed",
      inset: 0,
      background: "rgba(0,0,0,0.97)",
      zIndex: 2000,
      display: "flex",
      flexDirection: "column"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "12px 14px",
      color: "#e8c55a",
      fontSize: "13px"
    }
  }, /*#__PURE__*/React.createElement("span", null, name, "\u3000", enlarged + 1, " / ", photos.length), /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      return setEnlarged(null);
    },
    "aria-label": "\u9589\u3058\u308B",
    style: btn
  }, "\u2715")), /*#__PURE__*/React.createElement("div", {
    ref: galleryRef,
    onScroll: onGalleryScroll,
    style: {
      flex: 1,
      display: "flex",
      overflowX: "auto",
      scrollSnapType: "x mandatory",
      overscrollBehavior: "contain"
    }
  }, photos.map(function (p, i) {
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      onClick: function onClick() {
        return setEnlarged(null);
      },
      style: {
        flex: "0 0 100%",
        scrollSnapAlign: "center",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "0 8px",
        boxSizing: "border-box"
      }
    }, /*#__PURE__*/React.createElement("img", {
      src: p,
      alt: "".concat(name, "\u306E\u5199\u771F ").concat(i + 1),
      style: {
        maxWidth: "100%",
        maxHeight: "100%",
        objectFit: "contain",
        borderRadius: "6px"
      }
    }));
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "center",
      gap: "10px",
      padding: "12px 14px 20px"
    }
  }, photos.length > 1 && /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      return go(-1);
    },
    disabled: enlarged === 0,
    "aria-label": "\u524D\u306E\u5199\u771F",
    style: _objectSpread(_objectSpread({}, btn), {}, {
      opacity: enlarged === 0 ? 0.4 : 1
    })
  }, "\u2039"), /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      return removeAt(enlarged);
    },
    style: _objectSpread(_objectSpread({}, btn), {}, {
      color: "#e87060",
      borderColor: "#801818"
    })
  }, "\u3053\u306E\u5199\u771F\u3092\u524A\u9664"), photos.length > 1 && /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      return go(1);
    },
    disabled: enlarged === photos.length - 1,
    "aria-label": "\u6B21\u306E\u5199\u771F",
    style: _objectSpread(_objectSpread({}, btn), {}, {
      opacity: enlarged === photos.length - 1 ? 0.4 : 1
    })
  }, "\u203A"))));
}
function collectActors(shows) {
  var s = new Set();
  shows.forEach(function (show) {
    return (show.castTags || []).forEach(function (n) {
      return n.trim() && s.add(actorKey(n.trim()));
    });
  });
  return _toConsumableArray(s).sort(function (a, b) {
    return a.localeCompare(b, "ja");
  });
}

// ── キャスト表の貼り付け取り込み ──
// 劇団四季の週間キャスト表をコピー（またはスクショのテキスト認識でコピー）した文章から
// 「役名・俳優名・出演日の注記」を読み取る
function normalizeCastText(t) {
  return t.replace(/\r/g, "").replace(/[　\t]/g, " ").replace(/\(/g, "（").replace(/\)/g, "）").replace(/[〜~\-－−]/g, "～").replace(/[,、，]/g, "，").replace(/ *（ */g, "（").replace(/ *）/g, "）").replace(/ +/g, " ");
}
// 括弧の注記（入れ子1段まで）を手前の語にくっつけて語に分ける
function castTokens(line) {
  var out = [];
  var cur = "";
  var depth = 0;
  var _iterator3 = _createForOfIteratorHelper(line),
    _step3;
  try {
    for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
      var ch = _step3.value;
      if (ch === "（") {
        depth++;
        cur += ch;
        continue;
      }
      if (ch === "）") {
        depth = Math.max(0, depth - 1);
        cur += ch;
        continue;
      }
      if (ch === " " && depth === 0) {
        if (cur) out.push(cur);
        cur = "";
        continue;
      }
      cur += ch;
    }
  } catch (err) {
    _iterator3.e(err);
  } finally {
    _iterator3.f();
  }
  if (cur) out.push(cur);
  // 「（…）」だけの語は直前の語の注記にする
  var merged = [];
  out.forEach(function (t) {
    if (t.startsWith("（") && merged.length) merged[merged.length - 1] += t;else merged.push(t);
  });
  return merged.map(function (t) {
    var i = t.indexOf("（");
    return i < 0 ? {
      word: t,
      note: ""
    } : {
      word: t.slice(0, i),
      note: t.slice(i + 1).replace(/）$/, "")
    };
  }).filter(function (x) {
    return x.word || x.note;
  });
}
// 注記（例：2日，4日，5日（夜） / 2日～5日 / 5日（昼））が、その公演日に当てはまるか
function castNoteMatches(note, day, slot) {
  if (!note) return true;
  if (!day) return true;
  var items = note.split("，").map(function (s) {
    return s.trim();
  }).filter(Boolean);
  var parsedAny = false;
  var _iterator4 = _createForOfIteratorHelper(items),
    _step4;
  try {
    for (_iterator4.s(); !(_step4 = _iterator4.n()).done;) {
      var it = _step4.value;
      var m = it.match(/^(\d+)日?(?:～(\d+)日?)?(?:（?(昼|夜|マチネ|ソワレ)）?)?$/);
      if (!m) continue;
      parsedAny = true;
      var a = +m[1],
        b = m[2] ? +m[2] : a;
      var s = m[3] === "マチネ" ? "昼" : m[3] === "ソワレ" ? "夜" : m[3];
      if (day >= a && day <= b && (!s || !slot || s === slot)) return true;
    }
  } catch (err) {
    _iterator4.e(err);
  } finally {
    _iterator4.f();
  }
  return !parsedAny; // 読めない注記は対象として残す
}
// knownRoles：同じ演目の過去の記録にある役名。行の先頭がこれと一致したら役名として読む
// （例：「カトウ　カイサー」を、前の役の2人目「カトウカイサー」と読まないように）
function parseCastText(text) {
  var knownRoles = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : [];
  var known = new Set((knownRoles || []).filter(function (r) {
    return r && !/\d+枠$/.test(r);
  }));
  var entries = [];
  var role = "";
  var ensemble = false;
  var heads = [];
  var lines = normalizeCastText(text).split("\n").map(function (l) {
    return l.trim();
  });
  var _iterator5 = _createForOfIteratorHelper(lines),
    _step5;
  try {
    var _loop = function _loop() {
        var line = _step5.value;
        if (!line) return 0; // continue
        if (/^[─━\-ー＿_=＝・～]{3,}$/.test(line)) {
          role = "";
          ensemble = false;
          return 0; // continue
        }
        if (/キャスト|更新|※/.test(line) && !/【/.test(line)) return 0; // continue
        var h = _toConsumableArray(line.matchAll(/【([^】]+)】/g)).map(function (m) {
          return m[1];
        });
        if (h.length) {
          heads = h;
          role = h[0];
          ensemble = true;
          var rest = line.replace(/【[^】]+】/g, " ").trim();
          if (!rest) return 0; // continue
        }
        var toks = castTokens(line.replace(/【[^】]+】/g, " ").trim());
        if (!toks.length) return 0; // continue
        // 1語だけの行：役名（注記なし）
        // 1語だけの行：役名（アンサンブルの後でも、ここから役の欄に戻る）
        if (toks.length === 1 && !toks[0].note) {
          role = toks[0].word;
          ensemble = false;
          heads = [];
          return 0; // continue
        }
        // 先頭が過去の記録にある役名なら、その役の行（続く語は俳優名）
        var roleTaken = false;
        if (toks.length >= 2 && !toks[0].note && known.has(toks[0].word)) {
          role = toks[0].word;
          ensemble = false;
          heads = [];
          toks = toks.slice(1);
          roleTaken = true;
        }
        // 奇数語なら先頭は役名（例：エルサ 中原 詩乃）
        // 奇数語なら先頭は役名（例：ヤングエルサ 〇〇 〇〇）。区切り線はコピーで消えるので、
        // アンサンブルの後にこの形の行が来たら役の欄に戻る
        if (!roleTaken && toks.length % 2 === 1 && !toks[0].note) {
          role = toks[0].word;
          ensemble = false;
          heads = [];
          toks = toks.slice(1);
        }
        // 2列のアンサンブル表は、行の中の k 人目を k 列目の見出しに割り当てる
        var k = 0;
        var roleFor = function roleFor() {
          return ensemble && heads.length > 1 ? heads[Math.min(k, heads.length - 1)] : role;
        };
        for (var i = 0; i < toks.length; i += 2) {
          var a = toks[i],
            b = toks[i + 1];
          var e = b && !a.note ? {
            role: roleFor(),
            name: "".concat(a.word, " ").concat(b.word),
            note: b.note
          } : {
            role: roleFor(),
            name: a.word,
            note: a.note
          };
          if (!(b && !a.note)) i--;
          if (ensemble) e.ens = true;
          entries.push(e);
          k++;
        }
      },
      _ret;
    for (_iterator5.s(); !(_step5 = _iterator5.n()).done;) {
      _ret = _loop();
      if (_ret === 0) continue;
    }
  } catch (err) {
    _iterator5.e(err);
  } finally {
    _iterator5.f();
  }
  numberEnsembleSlots(entries);
  return entries;
}
// 注記を日付の範囲に分解（読めないときは null）
function castNoteRanges(note) {
  var out = [];
  var _iterator6 = _createForOfIteratorHelper(note.split("，").map(function (s) {
      return s.trim();
    }).filter(Boolean)),
    _step6;
  try {
    for (_iterator6.s(); !(_step6 = _iterator6.n()).done;) {
      var it = _step6.value;
      var m = it.match(/^(\d+)日?(?:～(\d+)日?)?(?:（?(昼|夜|マチネ|ソワレ)）?)?$/);
      if (!m) return null;
      var s = m[3] === "マチネ" ? "昼" : m[3] === "ソワレ" ? "夜" : m[3] || null;
      out.push({
        a: +m[1],
        b: m[2] ? +m[2] : +m[1],
        s: s
      });
    }
  } catch (err) {
    _iterator6.e(err);
  } finally {
    _iterator6.f();
  }
  return out.length ? out : null;
}
function castNotesOverlap(n1, n2) {
  var r1 = castNoteRanges(n1),
    r2 = castNoteRanges(n2);
  if (!r1 || !r2) return true;
  return r1.some(function (x) {
    return r2.some(function (y) {
      return x.a <= y.b && y.a <= x.b && (!x.s || !y.s || x.s === y.s);
    });
  });
}
// アンサンブルを見出しごとに上から「男性1枠」「女性2枠」…と番号付けする。
// 出演日が重ならない人が続くときは、交代で同じ枠に入っているとみなして同じ番号にする
function numberEnsembleSlots(entries) {
  var state = {};
  entries.forEach(function (e) {
    if (!e.ens) return;
    var head = e.role;
    var st = state[head] || (state[head] = {
      n: 0,
      notes: null
    });
    var sameSlot = st.notes && e.note && st.notes.every(function (n) {
      return !castNotesOverlap(n, e.note);
    });
    if (sameSlot) st.notes.push(e.note);else {
      st.n++;
      st.notes = e.note ? [e.note] : null;
    }
    var prefix = head.replace(/アンサンブル$/, "") || head;
    e.role = "".concat(prefix).concat(st.n, "\u67A0");
    e.head = head;
    delete e.ens;
  });
  // 2列表で交互に並んだアンサンブルを、見出しの順（男性→女性）にまとめ直す
  var heads = _toConsumableArray(new Set(entries.filter(function (e) {
    return e.head;
  }).map(function (e) {
    return e.head;
  })));
  for (var s = 0; s < entries.length;) {
    if (!entries[s].head) {
      s++;
      continue;
    }
    var t = s;
    while (t < entries.length && entries[t].head) t++;
    var run = entries.slice(s, t).map(function (e, i) {
      return {
        e: e,
        i: i
      };
    }).sort(function (x, y) {
      return heads.indexOf(x.e.head) - heads.indexOf(y.e.head) || x.i - y.i;
    }).map(function (x) {
      return x.e;
    });
    entries.splice.apply(entries, [s, t - s].concat(_toConsumableArray(run)));
    s = t;
  }
}

// アンサンブルの枠番号を、同じ演目の過去の記録で使っている番号にそろえる。
// 例：過去が 男性2,3,4,5,7,8枠 なら、通し番号の 1〜6枠 を 2,3,4,5,7,8枠 に置き換える
// （役名のある人が兼ねる枠は飛ばして番号が付いているため）。
// 過去の記録ごとに使っている番号の組を調べ、いちばん多く使われている組を採用する
// （同数なら新しい記録の組）。番号がずれた記録が少し混ざっていても引きずられない。
// pastSets: [{date, roles:[役名…]}]。過去の記録がなければ通し番号のまま
function ensembleSlotPlan(pastSets) {
  var tally = {}; // prefix -> key -> {nums,count,date}
  (pastSets || []).forEach(function (_ref7) {
    var date = _ref7.date,
      roles = _ref7.roles;
    var per = {};
    (roles || []).forEach(function (r) {
      var _m$;
      var m = /^(男性|女性)(\d+)枠$/.exec(r);
      if (m) (per[_m$ = m[1]] || (per[_m$] = new Set())).add(Number(m[2]));
    });
    Object.entries(per).forEach(function (_ref8) {
      var _tally$p;
      var _ref9 = _slicedToArray(_ref8, 2),
        p = _ref9[0],
        set = _ref9[1];
      var nums = _toConsumableArray(set).sort(function (a, b) {
          return a - b;
        }),
        key = nums.join(",");
      var t = (_tally$p = tally[p] || (tally[p] = {}))[key] || (_tally$p[key] = {
        nums: nums,
        count: 0,
        date: ""
      });
      t.count++;
      if ((date || "") > t.date) t.date = date || "";
    });
  });
  var plan = {};
  Object.entries(tally).forEach(function (_ref0) {
    var _ref1 = _slicedToArray(_ref0, 2),
      p = _ref1[0],
      ks = _ref1[1];
    plan[p] = Object.values(ks).sort(function (a, b) {
      return b.count - a.count || b.nums.length - a.nums.length || (b.date > a.date ? 1 : -1);
    })[0].nums;
  });
  return plan;
}
function alignEnsembleSlots(entries, plan) {
  return entries.map(function (e) {
    var m = e.head && /^(.+?)(\d+)枠$/.exec(e.role || "");
    var nums = m && (plan || {})[m[1]];
    if (!nums || !nums.length) return e;
    var k = Number(m[2]);
    var n = k <= nums.length ? nums[k - 1] : nums[nums.length - 1] + (k - nums.length);
    return _objectSpread(_objectSpread({}, e), {}, {
      role: "".concat(m[1]).concat(n, "\u67A0")
    });
  });
}

// 役名付きの出演者表記（例：エルサ 中原 詩乃）
function castLabel(show, name) {
  var r = (show.castRoles || {})[name];
  return r ? "".concat(r, " ").concat(name) : name;
}
// 既存の役者名の書き方（スペースの有無）に合わせる
// 役者名は姓と名の間のスペースなしで統一する
function plainActorName(name) {
  return (name || "").replace(/[ 　]/g, "");
}
function matchActorName(name) {
  return plainActorName(name);
}
// 保存済みの記録の役者名をスペースなしにそろえる（同じ人の重複もまとめる）
function normalizeShowsActors(arr) {
  var changed = false;
  var renamed = {};
  var out = arr.map(function (s) {
    var tags = s.castTags || [],
      roles = s.castRoles || {};
    if (!tags.some(function (n) {
      return /[ 　]/.test(n);
    }) && !Object.keys(roles).some(function (n) {
      return /[ 　]/.test(n);
    })) return s;
    changed = true;
    var newTags = [];
    tags.forEach(function (n) {
      var p = plainActorName(n);
      if (p !== n) renamed[n] = p;
      if (p && !newTags.includes(p)) newTags.push(p);
    });
    var newRoles = {};
    Object.entries(roles).forEach(function (_ref10) {
      var _ref11 = _slicedToArray(_ref10, 2),
        n = _ref11[0],
        r = _ref11[1];
      var p = plainActorName(n);
      if (!newRoles[p]) newRoles[p] = r;
    });
    return _objectSpread(_objectSpread({}, s), {}, {
      castTags: newTags,
      castRoles: newRoles
    });
  });
  // 役者の写真も新しい名前に引き継ぐ
  Object.entries(renamed).forEach(function (_ref12) {
    var _ref13 = _slicedToArray(_ref12, 2),
      from = _ref13[0],
      to = _ref13[1];
    try {
      var ph = localStorage.getItem("actor-photo-".concat(from));
      if (ph && !localStorage.getItem("actor-photo-".concat(to))) localStorage.setItem("actor-photo-".concat(to), ph);
      if (ph) localStorage.removeItem("actor-photo-".concat(from));
    } catch (e) {}
  });
  return {
    arr: out,
    changed: changed
  };
}
function showSlot(time) {
  return time ? time < "16:00" ? "昼" : "夜" : null;
}
function CastImport(_ref14) {
  var form = _ref14.form,
    allActors = _ref14.allActors,
    pastSets = _ref14.pastSets,
    onAdd = _ref14.onAdd,
    onClose = _ref14.onClose;
  var _useState = useState(""),
    _useState2 = _slicedToArray(_useState, 2),
    text = _useState2[0],
    setText = _useState2[1];
  var _useState3 = useState({}),
    _useState4 = _slicedToArray(_useState3, 2),
    checked = _useState4[0],
    setChecked = _useState4[1];
  var day = form.date ? Number(form.date.slice(8, 10)) : null;
  var slot = showSlot(form.time);
  var plan = ensembleSlotPlan((pastSets || []).filter(function (x) {
    return x.id !== form.id;
  }));
  var knownRoles = _toConsumableArray(new Set((pastSets || []).flatMap(function (x) {
    return x.roles || [];
  })));
  var entries = text.trim() ? alignEnsembleSlots(parseCastText(text, knownRoles), plan) : [];
  var hasEns = entries.some(function (e) {
    return e.head;
  });
  var keyOf = function keyOf(e, i) {
    return "".concat(i, ":").concat(e.name);
  };
  var isOn = function isOn(e, i) {
    var _checked$keyOf;
    return (_checked$keyOf = checked[keyOf(e, i)]) !== null && _checked$keyOf !== void 0 ? _checked$keyOf : castNoteMatches(e.note, day, slot);
  };
  var picked = entries.filter(isOn);
  var groups = [];
  entries.forEach(function (e, i) {
    var g = groups.find(function (x) {
      return x.role === e.role;
    });
    if (g) g.items.push([e, i]);else groups.push({
      role: e.role,
      items: [[e, i]]
    });
  });
  var btn = {
    background: "none",
    border: "1px solid #3a2e1e",
    color: "#c09840",
    cursor: "pointer",
    fontSize: "12px",
    padding: "4px 10px"
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: "8px",
      border: "1px solid #5a4520",
      background: "#110d05",
      padding: "10px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "11px",
      color: "#c09840",
      lineHeight: 1.7,
      marginBottom: "6px"
    }
  }, "\u9031\u9593\u30AD\u30E3\u30B9\u30C8\u8868\u306E\u6587\u7AE0\u3092\u8CBC\u308A\u4ED8\u3051\u3066\u304F\u3060\u3055\u3044\u3002\u30B9\u30AF\u30B7\u30E7\u306E\u5834\u5408\u306F\u3001\u5199\u771F\u30A2\u30D7\u30EA\u3067\u6587\u5B57\u3092\u9577\u62BC\u3057\u3057\u3066\u9078\u629E\u30FB\u30B3\u30D4\u30FC\u3067\u304D\u307E\u3059\u3002", day ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("br", null), "\u3053\u306E\u516C\u6F14\uFF08", form.date.slice(5).replace("-", "/"), slot ? "\u30FB".concat(slot) : "", "\uFF09\u306E\u51FA\u6F14\u8005\u3092\u81EA\u52D5\u3067\u9078\u3073\u307E\u3059\u3002") : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("br", null), "\u65E5\u4ED8\u3092\u5165\u308C\u308B\u3068\u3001\u305D\u306E\u65E5\u306E\u51FA\u6F14\u8005\u3060\u3051\u3092\u81EA\u52D5\u3067\u9078\u3073\u307E\u3059\u3002"), hasEns && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("br", null), Object.keys(plan).length ? "\u30A2\u30F3\u30B5\u30F3\u30D6\u30EB\u306E\u67A0\u756A\u53F7\u306F\u904E\u53BB\u306E\u8A18\u9332\u306B\u5408\u308F\u305B\u307E\u3059\uFF08".concat(Object.entries(plan).map(function (_ref15) {
    var _ref16 = _slicedToArray(_ref15, 2),
      p = _ref16[0],
      n = _ref16[1];
    return "".concat(p, " ").concat(n.join(","), "\u67A0");
  }).join("／"), "\uFF09\u3002") : "\u300C".concat(form.title || "（演目名なし）", "\u300D\u306E\u904E\u53BB\u306E\u8A18\u9332\u306B\u67A0\u756A\u53F7\u304C\u306A\u3044\u306E\u3067\u3001\u4E0A\u304B\u3089\u901A\u3057\u756A\u53F7\u3092\u4ED8\u3051\u307E\u3059\u3002"))), /*#__PURE__*/React.createElement("textarea", {
    value: text,
    onChange: function onChange(e) {
      setText(e.target.value);
      setChecked({});
    },
    placeholder: "エルサ　〇〇 〇〇\nアナ　〇〇 〇〇（2日～5日）\n…",
    style: {
      width: "100%",
      minHeight: "90px",
      background: "#0d0900",
      border: "1px solid #3a2e1e",
      color: "#d4b87a",
      fontSize: "13px",
      padding: "8px",
      outline: "none",
      resize: "vertical",
      lineHeight: 1.6,
      boxSizing: "border-box"
    }
  }), entries.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: "8px",
      maxHeight: "260px",
      overflowY: "auto",
      overscrollBehavior: "contain",
      borderTop: "1px solid #2a2010"
    }
  }, groups.map(function (g, gi) {
    return /*#__PURE__*/React.createElement("div", {
      key: gi,
      style: {
        display: "flex",
        gap: "8px",
        padding: "5px 0",
        borderBottom: "1px solid #1a1408",
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: "6.5em",
        flexShrink: 0,
        fontSize: "11px",
        color: "#c09840",
        paddingTop: "2px",
        overflowWrap: "anywhere"
      }
    }, g.role || "（役名なし）"), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        minWidth: 0,
        display: "grid",
        gap: "3px"
      }
    }, g.items.map(function (_ref17) {
      var _ref18 = _slicedToArray(_ref17, 2),
        e = _ref18[0],
        i = _ref18[1];
      var on = isOn(e, i);
      return /*#__PURE__*/React.createElement("label", {
        key: i,
        style: {
          display: "flex",
          alignItems: "baseline",
          gap: "6px",
          cursor: "pointer",
          minWidth: 0
        }
      }, /*#__PURE__*/React.createElement("input", {
        type: "checkbox",
        checked: on,
        onChange: function onChange() {
          return setChecked(function (c) {
            return _objectSpread(_objectSpread({}, c), {}, _defineProperty({}, keyOf(e, i), !on));
          });
        }
      }), /*#__PURE__*/React.createElement("span", {
        style: {
          fontSize: "13px",
          color: on ? "#e8c55a" : "#a08858"
        }
      }, plainActorName(e.name)), e.note && /*#__PURE__*/React.createElement("span", {
        style: {
          fontSize: "10px",
          color: on ? "#b89660" : "#9a8060",
          overflowWrap: "anywhere"
        }
      }, "\uFF08", e.note, "\uFF09"));
    })));
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "8px",
      justifyContent: "flex-end",
      marginTop: "8px"
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    style: btn
  }, "\u9589\u3058\u308B"), /*#__PURE__*/React.createElement("button", {
    disabled: picked.length === 0,
    onClick: function onClick() {
      return onAdd(picked.map(function (e) {
        return {
          name: matchActorName(e.name),
          role: e.role
        };
      }));
    },
    style: _objectSpread(_objectSpread({}, btn), {}, {
      border: "none",
      fontWeight: "700",
      background: picked.length ? "linear-gradient(135deg,#8a6520,#c9a84c)" : "#2a2010",
      color: picked.length ? "#1a1008" : "#a08858",
      cursor: picked.length ? "pointer" : "default"
    })
  }, picked.length, "\u4EBA\u3092\u51FA\u6F14\u8005\u306B\u8FFD\u52A0")));
}
function exportToICS(show) {
  var et = EVENT_TYPES[show.eventType || "show"];
  var venue = show.venueType === "shiki" ? show.venueShiki : show.venueOther;
  var seat = formatSeat(show);
  var _show$date$split$map = show.date.split("-").map(Number),
    _show$date$split$map2 = _slicedToArray(_show$date$split$map, 3),
    y = _show$date$split$map2[0],
    m = _show$date$split$map2[1],
    d = _show$date$split$map2[2];
  var pad = function pad(n) {
    return String(n).padStart(2, "0");
  };
  var dtStart, dtEnd;
  if (show.time) {
    var _show$time$split$map = show.time.split(":").map(Number),
      _show$time$split$map2 = _slicedToArray(_show$time$split$map, 2),
      hh = _show$time$split$map2[0],
      mm = _show$time$split$map2[1];
    dtStart = "".concat(y).concat(pad(m)).concat(pad(d), "T").concat(pad(hh)).concat(pad(mm), "00");
    dtEnd = "".concat(y).concat(pad(m)).concat(pad(d), "T").concat(pad(hh + 2)).concat(pad(mm), "00");
  } else {
    dtStart = "".concat(y).concat(pad(m)).concat(pad(d));
    dtEnd = "".concat(y).concat(pad(m)).concat(pad(d));
  }
  var title = encodeURIComponent("\u3010".concat(et.label, "\u3011").concat(show.title));
  var details = encodeURIComponent([venue && "\u4F1A\u5834: ".concat(venue), seat && "\u5EA7\u5E2D: ".concat(seat), (show.castTags || []).length > 0 && "\u51FA\u6F14: ".concat(show.castTags.map(function (n) {
    return castLabel(show, n);
  }).join("、")), show.memo && "\u611F\u60F3: ".concat(show.memo)].filter(Boolean).join("\n"));
  var location = encodeURIComponent(venue || "");
  var url = "https://calendar.google.com/calendar/render?action=TEMPLATE&text=".concat(title, "&dates=").concat(dtStart, "/").concat(dtEnd, "&details=").concat(details, "&location=").concat(location);
  window.open(url, "_blank");
}
function copyShow(show) {
  var et = EVENT_TYPES[show.eventType || "show"];
  var venue = show.venueType === "shiki" ? show.venueShiki : show.venueOther;
  var seat = formatSeat(show);
  var lines = ["\u3010".concat(et.label, "\u3011").concat(show.title), "".concat(show.date).concat(show.time ? " " + show.time : "").concat(venue ? " / " + venue : ""), seat && "\u5EA7\u5E2D: ".concat(seat), (show.castTags || []).length > 0 && "\u51FA\u6F14: ".concat(show.castTags.map(function (n) {
    return castLabel(show, n);
  }).join("、")), show.memo && "\u611F\u60F3: ".concat(show.memo)].filter(Boolean);
  navigator.clipboard.writeText(lines.join("\n")).then(function () {
    var el = document.getElementById("copy-toast");
    if (el) {
      el.style.opacity = "1";
      setTimeout(function () {
        return el.style.opacity = "0";
      }, 1500);
    }
  });
}

// ── StarRating ──
function StarRating(_ref19) {
  var value = _ref19.value,
    onChange = _ref19.onChange,
    _ref19$readonly = _ref19.readonly,
    readonly = _ref19$readonly === void 0 ? false : _ref19$readonly;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "4px"
    }
  }, [1, 2, 3, 4, 5].map(function (s) {
    return /*#__PURE__*/React.createElement("span", {
      key: s,
      onClick: function onClick() {
        return !readonly && onChange(s);
      },
      style: {
        cursor: readonly ? "default" : "pointer",
        fontSize: readonly ? "14px" : "22px",
        color: s <= value ? "#e8c55a" : "#9a8060",
        userSelect: "none"
      }
    }, "\u2605");
  }));
}

// ── CastInput ──
function CastInput(_ref20) {
  var tags = _ref20.tags,
    onChange = _ref20.onChange,
    allActors = _ref20.allActors,
    _ref20$roles = _ref20.roles,
    roles = _ref20$roles === void 0 ? {} : _ref20$roles,
    onRolesChange = _ref20.onRolesChange,
    _ref20$roleSuggestion = _ref20.roleSuggestions,
    roleSuggestions = _ref20$roleSuggestion === void 0 ? [] : _ref20$roleSuggestion;
  var _useState5 = useState(""),
    _useState6 = _slicedToArray(_useState5, 2),
    input = _useState6[0],
    setInput = _useState6[1];
  var _useState7 = useState(false),
    _useState8 = _slicedToArray(_useState7, 2),
    open = _useState8[0],
    setOpen = _useState8[1];
  var _useState9 = useState(null),
    _useState0 = _slicedToArray(_useState9, 2),
    editing = _useState0[0],
    setEditing = _useState0[1]; // 役名を編集中の俳優名
  var _useState1 = useState(""),
    _useState10 = _slicedToArray(_useState1, 2),
    roleInput = _useState10[0],
    setRoleInput = _useState10[1];
  var setRole = function setRole(name, role) {
    if (!onRolesChange) return;
    var next = _objectSpread({}, roles);
    var r = (role || "").trim();
    if (r) next[name] = r;else delete next[name];
    onRolesChange(next);
  };
  var startEdit = function startEdit(name) {
    if (!onRolesChange) return;
    setEditing(name);
    setRoleInput(roles[name] || "");
  };
  var finishEdit = function finishEdit() {
    if (editing) setRole(editing, roleInput);
    setEditing(null);
  };
  var suggestions = input.trim() ? allActors.filter(function (a) {
    return a.includes(input.trim()) && !tags.includes(a);
  }) : allActors.filter(function (a) {
    return !tags.includes(a);
  });
  var addTag = function addTag(raw) {
    var n = raw.trim(),
      r = "";
    var m = n.match(/^(.+?)[：:](.+)$/); // 「役名：名前」の形でも追加できる
    if (m && onRolesChange) {
      r = m[1].trim();
      n = m[2].trim();
    }
    n = plainActorName(n);
    if (n && !tags.includes(n)) onChange([].concat(_toConsumableArray(tags), [n]));
    if (n && r) setRole(n, r);
    setInput("");
    setOpen(false);
  };
  var removeTag = function removeTag(name) {
    return onChange(tags.filter(function (t) {
      return t !== name;
    }));
  };
  var handleKey = function handleKey(e) {
    if ((e.key === "Enter" || e.key === ",") && input.trim()) {
      e.preventDefault();
      addTag(input.replace(/,/g, ""));
    } else if (e.key === "Backspace" && !input && tags.length > 0) removeTag(tags[tags.length - 1]);
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      minHeight: "38px",
      background: "#110d05",
      border: "1px solid #3a2e1e",
      borderRadius: "2px",
      padding: "4px 8px",
      display: "flex",
      flexWrap: "wrap",
      gap: "4px",
      alignItems: "center"
    },
    onClick: function onClick() {
      var _document$getElementB;
      return (_document$getElementB = document.getElementById("cast-input-field")) === null || _document$getElementB === void 0 ? void 0 : _document$getElementB.focus();
    }
  }, tags.map(function (name) {
    return /*#__PURE__*/React.createElement("span", {
      key: name,
      style: {
        display: "flex",
        alignItems: "center",
        gap: "4px",
        fontSize: "12px",
        color: "#e8c55a",
        background: "#2a1e08",
        border: "1px solid #5a4020",
        padding: "1px 8px",
        borderRadius: "10px"
      }
    }, /*#__PURE__*/React.createElement("span", {
      onClick: function onClick(e) {
        e.stopPropagation();
        startEdit(name);
      },
      title: "\u30BF\u30C3\u30D7\u3067\u5F79\u540D\u3092\u8A2D\u5B9A",
      style: {
        cursor: onRolesChange ? "pointer" : "default",
        display: "inline-flex",
        gap: "4px",
        alignItems: "baseline"
      }
    }, roles[name] ? /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: "10px",
        color: "#c09840"
      }
    }, roles[name]) : onRolesChange && /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: "10px",
        color: "#a08858"
      }
    }, "\uFF0B\u5F79"), name), /*#__PURE__*/React.createElement("span", {
      onClick: function onClick(e) {
        e.stopPropagation();
        removeTag(name);
      },
      style: {
        cursor: "pointer",
        color: "#a88a58",
        fontSize: "11px"
      }
    }, "\u2715"));
  }), /*#__PURE__*/React.createElement("input", {
    id: "cast-input-field",
    value: input,
    onChange: function onChange(e) {
      setInput(e.target.value);
      setOpen(true);
    },
    onFocus: function onFocus() {
      return setOpen(true);
    },
    onBlur: function onBlur() {
      return setTimeout(function () {
        return setOpen(false);
      }, 150);
    },
    onKeyDown: handleKey,
    placeholder: tags.length === 0 ? "名前を入力、Enterで追加" : "",
    style: {
      flex: 1,
      minWidth: "80px",
      background: "none",
      border: "none",
      outline: "none",
      color: "#d4b87a",
      fontSize: "13px",
      padding: "2px 0"
    }
  })), open && suggestions.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      top: "100%",
      left: 0,
      right: 0,
      zIndex: 100,
      background: "#1a1408",
      border: "1px solid #5a4020",
      borderTop: "none",
      maxHeight: "160px",
      overflowY: "auto"
    }
  }, suggestions.slice(0, 20).map(function (name) {
    return /*#__PURE__*/React.createElement("div", {
      key: name,
      onMouseDown: function onMouseDown(e) {
        e.preventDefault();
        addTag(name);
      },
      style: {
        padding: "7px 12px",
        fontSize: "13px",
        color: "#c8a850",
        cursor: "pointer",
        borderBottom: "1px solid #2a2010"
      }
    }, name);
  })), editing && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: "6px",
      padding: "8px",
      border: "1px solid #5a4520",
      background: "#1a1408",
      display: "flex",
      gap: "6px",
      alignItems: "center",
      flexWrap: "wrap",
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "12px",
      color: "#e8c55a",
      flexShrink: 0
    }
  }, editing, " \u306E\u5F79\u540D"), /*#__PURE__*/React.createElement("input", {
    autoFocus: true,
    value: roleInput,
    list: "cast-role-options",
    onChange: function onChange(e) {
      return setRoleInput(e.target.value);
    },
    onKeyDown: function onKeyDown(e) {
      if (e.key === "Enter") {
        e.preventDefault();
        finishEdit();
      }
      if (e.key === "Escape") setEditing(null);
    },
    placeholder: "\u4F8B\uFF1A\u30A8\u30EB\u30B5\u3001\u7537\u60271\u67A0",
    style: {
      flex: 1,
      minWidth: "8em",
      background: "#110d05",
      border: "1px solid #3a2e1e",
      color: "#d4b87a",
      fontSize: "13px",
      padding: "5px 8px",
      outline: "none"
    }
  }), /*#__PURE__*/React.createElement("datalist", {
    id: "cast-role-options"
  }, roleSuggestions.map(function (r) {
    return /*#__PURE__*/React.createElement("option", {
      key: r,
      value: r
    });
  })), /*#__PURE__*/React.createElement("button", {
    onClick: finishEdit,
    style: {
      background: "linear-gradient(135deg,#8a6520,#c9a84c)",
      border: "none",
      color: "#1a1008",
      fontSize: "12px",
      fontWeight: "700",
      padding: "5px 12px",
      cursor: "pointer"
    }
  }, "\u6C7A\u5B9A"), roles[editing] && /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      setRole(editing, "");
      setEditing(null);
    },
    style: {
      background: "none",
      border: "1px solid #3a2e1e",
      color: "#c09840",
      fontSize: "12px",
      padding: "5px 8px",
      cursor: "pointer"
    }
  }, "\u5F79\u540D\u3092\u5916\u3059")), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "4px 0 0",
      fontSize: "10px",
      color: "#9a8060",
      letterSpacing: "1px",
      lineHeight: 1.6
    }
  }, "Enter\u30FB\u30AB\u30F3\u30DE\u3067\u8FFD\u52A0 / \u904E\u53BB\u306E\u8A18\u9332\u304B\u3089\u5019\u88DC\u3092\u8868\u793A", onRolesChange && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("br", null), "\u540D\u524D\u3092\u30BF\u30C3\u30D7\u3067\u5F79\u540D\u3092\u8A2D\u5B9A /\u300C\u5F79\u540D\uFF1A\u540D\u524D\u300D\u3067\u3082\u8FFD\u52A0\u3067\u304D\u307E\u3059")));
}

// ── ShowCard ──
function ShowCard(_ref21) {
  var show = _ref21.show,
    onEdit = _ref21.onEdit,
    onDelete = _ref21.onDelete,
    onActorClick = _ref21.onActorClick,
    onDuplicate = _ref21.onDuplicate,
    onTitleClick = _ref21.onTitleClick,
    onShowClick = _ref21.onShowClick,
    _ref21$focusActor = _ref21.focusActor,
    focusActor = _ref21$focusActor === void 0 ? null : _ref21$focusActor,
    _ref21$cardMode = _ref21.cardMode,
    cardMode = _ref21$cardMode === void 0 ? false : _ref21$cardMode,
    _ref21$readonly = _ref21.readonly,
    readonly = _ref21$readonly === void 0 ? false : _ref21$readonly;
  var openDetail = onShowClick ? function () {
    return onShowClick(show);
  } : onTitleClick ? function () {
    return onTitleClick(show.title);
  } : null;
  var isPast = new Date(show.date) < new Date(new Date().toDateString());
  var isToday = new Date(show.date).toDateString() === new Date().toDateString();
  var venue = show.venueType === "shiki" ? show.venueShiki : show.venueOther;
  var seat = formatSeat(show);
  var et = EVENT_TYPES[show.eventType || "show"];
  var isInfo = show.eventType && show.eventType !== "show";
  if (!cardMode) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "10px 10px",
        gap: "8px",
        borderBottom: "1px solid #1e1a10",
        minWidth: 0,
        borderLeft: "3px solid ".concat(et.color),
        background: isToday ? "".concat(et.color, "11") : "transparent"
      }
    }, /*#__PURE__*/React.createElement("div", {
      onClick: function onClick() {
        return openDetail && openDetail();
      },
      style: {
        minWidth: 0,
        flex: 1,
        cursor: openDetail ? "pointer" : "default"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "baseline",
        gap: "8px",
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: "9px",
        padding: "1px 5px",
        flexShrink: 0,
        background: et.bg,
        color: et.color,
        border: "1px solid ".concat(et.border)
      }
    }, et.label), isToday && /*#__PURE__*/React.createElement("span", {
      style: {
        background: et.color,
        color: "#0d0900",
        fontSize: "8px",
        padding: "1px 5px",
        fontWeight: "700",
        flexShrink: 0
      }
    }, "TODAY"), /*#__PURE__*/React.createElement("span", {
      style: _objectSpread({
        fontSize: "14px",
        fontWeight: "700",
        color: isPast ? "#d4b870" : et.textColor,
        minWidth: 0,
        lineHeight: 1.35,
        display: "-webkit-box",
        WebkitLineClamp: 2,
        WebkitBoxOrient: "vertical",
        overflow: "hidden"
      }, TITLE_WRAP)
    }, getShowEmoji(show.title), " ", /*#__PURE__*/React.createElement(TitleText, {
      title: show.title,
      subSize: "11px"
    }))), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: "12px",
        color: "#c0a050",
        marginTop: "2px",
        minWidth: 0,
        whiteSpace: "nowrap",
        overflow: "hidden",
        textOverflow: "ellipsis"
      }
    }, focusActor && roleOfActor(show, focusActor) && /*#__PURE__*/React.createElement("span", {
      style: {
        color: "#e8c55a",
        fontWeight: "700",
        marginRight: "8px"
      }
    }, roleOfActor(show, focusActor)), show.date.replace(/-/g, "/"), show.time ? " ".concat(show.time) : "", venue && /*#__PURE__*/React.createElement("span", {
      style: {
        color: "#b89660"
      }
    }, "　", venue))));
  }
  return /*#__PURE__*/React.createElement("div", {
    onClick: function onClick() {
      return openDetail && openDetail();
    },
    style: {
      background: isInfo ? "#0a0e14" : isPast ? "#191310" : "#1c1608",
      border: "1px solid ".concat(isToday ? et.color : isPast ? "#2a2218" : et.border),
      borderRadius: "4px",
      padding: "12px 14px",
      position: "relative",
      cursor: openDetail ? "pointer" : "default",
      borderLeft: "3px solid ".concat(et.color)
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: "4px"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "9px",
      padding: "1px 6px",
      background: et.bg,
      color: et.color,
      border: "1px solid ".concat(et.border)
    }
  }, et.label, isToday && " · TODAY")), /*#__PURE__*/React.createElement("div", {
    style: {
      opacity: isPast ? 0.85 : 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "flex-start",
      gap: "8px",
      marginBottom: "6px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 0,
      flex: 1
    }
  }, show.genre && !["ミュージカル", "コンサート"].includes(show.genre) && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "9px",
      letterSpacing: "2px",
      color: "#b08838"
    }
  }, show.genre), /*#__PURE__*/React.createElement("h3", {
    style: _objectSpread({
      margin: "2px 0 0",
      fontSize: "15px",
      fontWeight: "700",
      cursor: openDetail ? "pointer" : "default",
      color: isPast ? "#e8c870" : "#f5e080",
      letterSpacing: "0.5px",
      lineHeight: 1.3
    }, TITLE_WRAP)
  }, getShowEmoji(show.title), " ", /*#__PURE__*/React.createElement(TitleText, {
    title: show.title,
    block: true,
    subSize: "12px"
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      alignItems: "center",
      gap: "6px"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "11px",
      color: "#c0a045"
    }
  }, show.date, show.time ? " ".concat(show.time) : ""), venue && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "12px",
      color: "#c8a848",
      fontWeight: "600"
    }
  }, "\xB7 ", venue), seat && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "10px",
      color: "#e8c55a",
      fontFamily: "monospace",
      background: "#140f04",
      padding: "0 5px",
      border: "1px solid #2a2010"
    }
  }, seat), focusActor ? /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "13px",
      color: "#e8c55a",
      fontWeight: "700"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "10px",
      color: "#c09840",
      fontWeight: "400",
      marginRight: "4px"
    }
  }, "\u5F79"), roleOfActor(show, focusActor) || /*#__PURE__*/React.createElement("span", {
    style: {
      color: "#a08858",
      fontWeight: "400"
    }
  }, "\u672A\u767B\u9332")) : (show.castTags || []).map(function (name) {
    return /*#__PURE__*/React.createElement("span", {
      key: name,
      onClick: function onClick(e) {
        e.stopPropagation();
        onActorClick && onActorClick(name);
      },
      style: {
        fontSize: "12px",
        color: "#d0aa50",
        fontStyle: "italic",
        fontWeight: "600",
        cursor: onActorClick ? "pointer" : "default"
      }
    }, name);
  })), show.memo && !cardMode && /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "6px 0 0",
      fontSize: "12px",
      color: "#c8a858",
      borderTop: "1px solid #221c10",
      paddingTop: "6px",
      fontStyle: "italic",
      lineHeight: 1.5
    }
  }, "\"", show.memo, "\"")));
}

// ── Modal ──
function Modal(_ref22) {
  var show = _ref22.show,
    onClose = _ref22.onClose,
    onSave = _ref22.onSave,
    onDelete = _ref22.onDelete,
    allActors = _ref22.allActors,
    allTitles = _ref22.allTitles,
    allRoles = _ref22.allRoles,
    roleSets = _ref22.roleSets,
    _ref22$history = _ref22.history,
    history = _ref22$history === void 0 ? [] : _ref22$history;
  var _useState11 = useState(show ? _objectSpread(_objectSpread({}, show), {}, {
      castTags: show.castTags || [],
      castRoles: show.castRoles || {}
    }) : _objectSpread(_objectSpread({}, emptyForm), {}, {
      venueShiki: SHIKI_NAMES[0] || "",
      genre: GENRES.includes("ミュージカル") ? "ミュージカル" : GENRES[0] || ""
    })),
    _useState12 = _slicedToArray(_useState11, 2),
    form = _useState12[0],
    setForm = _useState12[1];
  var _useState13 = useState(false),
    _useState14 = _slicedToArray(_useState13, 2),
    castImport = _useState14[0],
    setCastImport = _useState14[1];
  var set = function set(k, v) {
    return setForm(function (f) {
      return _objectSpread(_objectSpread({}, f), {}, _defineProperty({}, k, v));
    });
  };
  // 同じ演目の過去の記録（新しい順）
  var sameTitle = useMemo(function () {
    var t = (form.title || "").trim();
    if (!t) return [];
    return history.filter(function (s) {
      return s.title === t && s.id !== form.id && (s.eventType || "show") === "show";
    }).sort(function (a, b) {
      return b.date.localeCompare(a.date) || (b.time || "").localeCompare(a.time || "");
    });
  }, [form.title, history]);
  // よく使う時間：この演目の記録から上位3つ（なければ全体から）
  var timeChips = useMemo(function () {
    var src = sameTitle.length ? sameTitle : history.filter(function (s) {
      return (s.eventType || "show") === "show";
    });
    var c = {};
    src.forEach(function (s) {
      if (s.time) c[s.time] = (c[s.time] || 0) + 1;
    });
    return Object.entries(c).sort(function (a, b) {
      return b[1] - a[1] || a[0].localeCompare(b[0]);
    }).slice(0, 3).map(function (_ref23) {
      var _ref24 = _slicedToArray(_ref23, 1),
        t = _ref24[0];
      return t;
    }).sort();
  }, [sameTitle, history]);
  var _useState15 = useState(null),
    _useState16 = _slicedToArray(_useState15, 2),
    prefilled = _useState16[0],
    setPrefilled = _useState16[1];
  // 新しい記録で演目名が過去の記録と一致したら、劇場とジャンルを前回の記録から入れる
  var setTitle = function setTitle(v) {
    var t = v.trim();
    var last = form.id ? null : history.filter(function (s) {
      return s.title === t && (s.eventType || "show") === "show";
    }).sort(function (a, b) {
      return b.date.localeCompare(a.date);
    })[0];
    setPrefilled(last ? t : null);
    setForm(function (f) {
      return last ? _objectSpread(_objectSpread({}, f), {}, {
        title: v,
        venueType: last.venueType || "shiki",
        venueShiki: last.venueShiki || f.venueShiki,
        venueOther: last.venueOther || "",
        genre: last.genre || f.genre
      }) : _objectSpread(_objectSpread({}, f), {}, {
        title: v
      });
    });
  };
  var inp = {
    width: "100%",
    background: "#110d05",
    border: "1px solid #3a2e1e",
    borderRadius: "2px",
    color: "#d4b87a",
    padding: "8px 10px",
    fontSize: "13px",
    outline: "none",
    boxSizing: "border-box"
  };
  var lbl = {
    display: "block",
    fontSize: "10px",
    letterSpacing: "2px",
    color: "#a88a58",
    marginBottom: "4px",
    textTransform: "uppercase"
  };
  var canSave = form.title && form.date;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: "fixed",
      inset: 0,
      background: "rgba(0,0,0,0.85)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      zIndex: 1000,
      padding: "16px"
    },
    onClick: function onClick(e) {
      return e.target === e.currentTarget && onClose();
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: "linear-gradient(160deg,#1a1408,#221808)",
      border: "1px solid #5a4520",
      borderRadius: "4px",
      padding: "24px",
      width: "100%",
      maxWidth: "520px",
      maxHeight: "92vh",
      overflowY: "auto",
      overscrollBehavior: "contain",
      boxShadow: "0 20px 60px rgba(0,0,0,0.8)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: "18px"
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: 0,
      fontSize: "20px",
      color: "#e8c55a",
      letterSpacing: "2px"
    }
  }, show && show.id ? "公演を編集" : "公演を追加"), /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    style: {
      background: "none",
      border: "none",
      color: "#a08858",
      fontSize: "18px",
      cursor: "pointer"
    }
  }, "\u2715")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gap: "14px"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    style: lbl
  }, "\u7A2E\u5225"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(4,1fr)",
      gap: "6px"
    }
  }, Object.entries(EVENT_TYPES).map(function (_ref25) {
    var _ref26 = _slicedToArray(_ref25, 2),
      k = _ref26[0],
      et = _ref26[1];
    return /*#__PURE__*/React.createElement("button", {
      key: k,
      onClick: function onClick() {
        return set("eventType", k);
      },
      style: {
        padding: "6px 0",
        textAlign: "center",
        fontSize: "12px",
        cursor: "pointer",
        background: form.eventType === k ? et.bg : "none",
        border: "1px solid ".concat(form.eventType === k ? et.color : "#2a2010"),
        color: form.eventType === k ? et.color : "#a08858"
      }
    }, et.label);
  }))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    style: lbl
  }, "\u516C\u6F14\u30BF\u30A4\u30C8\u30EB *"), /*#__PURE__*/React.createElement("input", {
    style: inp,
    value: form.title,
    onChange: function onChange(e) {
      return setTitle(e.target.value);
    },
    placeholder: "\u4F8B: \u30E9\u30A4\u30AA\u30F3\u30AD\u30F3\u30B0",
    list: "title-suggestions"
  }), prefilled && prefilled === (form.title || "").trim() && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "11px",
      color: "#a88a58",
      marginTop: "4px"
    }
  }, "\u5287\u5834\u3068\u30B8\u30E3\u30F3\u30EB\u3092\u524D\u56DE\u306E\u8A18\u9332\u304B\u3089\u5165\u308C\u307E\u3057\u305F"), /*#__PURE__*/React.createElement("datalist", {
    id: "title-suggestions"
  }, _toConsumableArray(new Set([].concat(_toConsumableArray(SHIKI_PRESETS), _toConsumableArray(allTitles || [])))).map(function (p) {
    return /*#__PURE__*/React.createElement("option", {
      key: p,
      value: p
    });
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "minmax(0,1fr) minmax(0,1fr)",
      gap: "12px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("label", {
    style: lbl
  }, "\u65E5\u4ED8 *"), /*#__PURE__*/React.createElement("input", {
    type: "date",
    style: _objectSpread(_objectSpread({}, inp), {}, {
      minWidth: 0,
      maxWidth: "100%",
      WebkitAppearance: "none",
      appearance: "none",
      display: "block",
      minHeight: "36px"
    }),
    value: form.date,
    onChange: function onChange(e) {
      return set("date", e.target.value);
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("label", {
    style: lbl
  }, "\u6642\u9593"), /*#__PURE__*/React.createElement("input", {
    type: "time",
    style: _objectSpread(_objectSpread({}, inp), {}, {
      minWidth: 0,
      maxWidth: "100%",
      WebkitAppearance: "none",
      appearance: "none",
      display: "block",
      minHeight: "36px"
    }),
    value: form.time,
    onChange: function onChange(e) {
      return set("time", e.target.value);
    }
  }))), timeChips.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      gap: "6px",
      alignItems: "center",
      marginTop: "-6px"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "11px",
      color: "#a88a58"
    }
  }, "\u3088\u304F\u4F7F\u3046\u6642\u9593"), timeChips.map(function (t) {
    return /*#__PURE__*/React.createElement("button", {
      key: t,
      onClick: function onClick() {
        return set("time", t);
      },
      style: {
        padding: "5px 12px",
        fontSize: "13px",
        cursor: "pointer",
        borderRadius: "14px",
        background: form.time === t ? "#3a2a10" : "none",
        border: "1px solid ".concat(form.time === t ? "#8a6520" : "#3a2e1e"),
        color: form.time === t ? "#e8c55a" : "#c09840"
      }
    }, t);
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    style: lbl
  }, "\u30B8\u30E3\u30F3\u30EB"), /*#__PURE__*/React.createElement("select", {
    style: inp,
    value: form.genre,
    onChange: function onChange(e) {
      return set("genre", e.target.value);
    }
  }, GENRES.map(function (g) {
    return /*#__PURE__*/React.createElement("option", {
      key: g,
      value: g
    }, g);
  }))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    style: lbl
  }, "\u5287\u5834\u30FB\u4F1A\u5834"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "8px",
      marginBottom: "8px"
    }
  }, [["shiki", "四季劇場"], ["other", "その他"]].map(function (_ref27) {
    var _ref28 = _slicedToArray(_ref27, 2),
      v = _ref28[0],
      l = _ref28[1];
    return /*#__PURE__*/React.createElement("button", {
      key: v,
      onClick: function onClick() {
        return set("venueType", v);
      },
      style: {
        padding: "3px 12px",
        cursor: "pointer",
        background: form.venueType === v ? "#3a2a10" : "none",
        fontSize: "11px",
        letterSpacing: "1px",
        border: "1px solid ".concat(form.venueType === v ? "#8a6520" : "#3a2e1e"),
        color: form.venueType === v ? "#e8c55a" : "#a88a58"
      }
    }, l);
  })), form.venueType === "shiki" ? /*#__PURE__*/React.createElement("select", {
    style: inp,
    value: form.venueShiki,
    onChange: function onChange(e) {
      return set("venueShiki", e.target.value);
    }
  }, form.venueShiki && !SHIKI_NAMES.includes(form.venueShiki) && /*#__PURE__*/React.createElement("option", {
    value: form.venueShiki
  }, form.venueShiki), SHIKI_NAMES.map(function (n) {
    return /*#__PURE__*/React.createElement("option", {
      key: n,
      value: n
    }, n);
  })) : /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("input", {
    style: inp,
    value: form.venueOther,
    onChange: function onChange(e) {
      return set("venueOther", e.target.value);
    },
    placeholder: "\u5287\u5834\u540D\u3092\u5165\u529B",
    list: "past-venues"
  }), /*#__PURE__*/React.createElement("datalist", {
    id: "past-venues"
  }, _toConsumableArray(new Set((allTitles === null || allTitles === void 0 ? void 0 : allTitles.__venues) || [])).map(function (v) {
    return /*#__PURE__*/React.createElement("option", {
      key: v,
      value: v
    });
  })))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    style: lbl
  }, "\u5EA7\u5E2D"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "80px 1fr 1fr 1fr",
      gap: "8px"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    style: _objectSpread(_objectSpread({}, lbl), {}, {
      marginBottom: "2px"
    })
  }, "\u968E"), /*#__PURE__*/React.createElement("select", {
    style: inp,
    value: form.seatFloor,
    onChange: function onChange(e) {
      return set("seatFloor", e.target.value);
    }
  }, /*#__PURE__*/React.createElement("option", {
    value: ""
  }, "-"), /*#__PURE__*/React.createElement("option", null, "1\u968E"), /*#__PURE__*/React.createElement("option", null, "2\u968E"), /*#__PURE__*/React.createElement("option", null, "3\u968E"))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    style: _objectSpread(_objectSpread({}, lbl), {}, {
      marginBottom: "2px"
    })
  }, "\u30D6\u30ED\u30C3\u30AF"), /*#__PURE__*/React.createElement("select", {
    style: inp,
    value: form.seatBlock,
    onChange: function onChange(e) {
      return set("seatBlock", e.target.value);
    }
  }, /*#__PURE__*/React.createElement("option", {
    value: ""
  }, "-"), /*#__PURE__*/React.createElement("option", null, "\u30BB\u30F3\u30BF\u30FC"), /*#__PURE__*/React.createElement("option", null, "\u5DE6\u30B5\u30A4\u30C9"), /*#__PURE__*/React.createElement("option", null, "\u53F3\u30B5\u30A4\u30C9"))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    style: _objectSpread(_objectSpread({}, lbl), {}, {
      marginBottom: "2px"
    })
  }, "\u5217"), /*#__PURE__*/React.createElement("input", {
    style: inp,
    value: form.seatRow,
    onChange: function onChange(e) {
      return set("seatRow", e.target.value);
    },
    placeholder: "K"
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    style: _objectSpread(_objectSpread({}, lbl), {}, {
      marginBottom: "2px"
    })
  }, "\u756A\u53F7"), /*#__PURE__*/React.createElement("input", {
    style: inp,
    value: form.seatNum,
    onChange: function onChange(e) {
      return set("seatNum", e.target.value);
    },
    placeholder: "24"
  })))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "baseline"
    }
  }, /*#__PURE__*/React.createElement("label", {
    style: lbl
  }, "\u51FA\u6F14\u8005"), !castImport && /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      return setCastImport(true);
    },
    style: {
      background: "none",
      border: "none",
      color: "#c9a84c",
      cursor: "pointer",
      fontSize: "12px",
      padding: 0
    }
  }, "\uD83D\uDCCB \u30AD\u30E3\u30B9\u30C8\u8868\u304B\u3089\u53D6\u308A\u8FBC\u307F")), /*#__PURE__*/React.createElement(CastInput, {
    tags: form.castTags || [],
    roles: form.castRoles || {},
    allActors: allActors,
    onRolesChange: function onRolesChange(roles) {
      return setForm(function (f) {
        return _objectSpread(_objectSpread({}, f), {}, {
          castRoles: roles
        });
      });
    },
    roleSuggestions: function () {
      var same = (allRoles || {})[form.title] || [];
      var all = (allRoles || {}).__all || [];
      return _toConsumableArray(new Set([].concat(_toConsumableArray(same), _toConsumableArray(all))));
    }(),
    onChange: function onChange(tags) {
      return setForm(function (f) {
        var roles = {};
        Object.entries(f.castRoles || {}).forEach(function (_ref29) {
          var _ref30 = _slicedToArray(_ref29, 2),
            n = _ref30[0],
            r = _ref30[1];
          if (tags.includes(n)) roles[n] = r;
        });
        return _objectSpread(_objectSpread({}, f), {}, {
          castTags: tags,
          castRoles: roles
        });
      });
    }
  }), castImport && /*#__PURE__*/React.createElement(CastImport, {
    form: form,
    allActors: allActors,
    pastSets: (roleSets || {})[(form.title || "").trim()],
    onClose: function onClose() {
      return setCastImport(false);
    },
    onAdd: function onAdd(list) {
      setForm(function (f) {
        var tags = _toConsumableArray(f.castTags || []);
        var roles = _objectSpread({}, f.castRoles || {});
        list.forEach(function (_ref31) {
          var name = _ref31.name,
            role = _ref31.role;
          if (!tags.includes(name)) tags.push(name);
          if (role) roles[name] = role;
        });
        return _objectSpread(_objectSpread({}, f), {}, {
          castTags: tags,
          castRoles: roles
        });
      });
      setCastImport(false);
    }
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    style: lbl
  }, "\u611F\u60F3\u30E1\u30E2"), /*#__PURE__*/React.createElement("textarea", {
    style: _objectSpread(_objectSpread({}, inp), {}, {
      resize: "vertical",
      minHeight: "80px",
      lineHeight: 1.7
    }),
    value: form.memo,
    onChange: function onChange(e) {
      return set("memo", e.target.value);
    },
    placeholder: "\u611F\u60F3\u3001\u5370\u8C61\u306B\u6B8B\u3063\u305F\u30B7\u30FC\u30F3\u306A\u3069..."
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "10px",
      marginTop: "18px",
      justifyContent: "flex-end",
      flexWrap: "wrap"
    }
  }, show && show.id && onDelete && /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      return onDelete(show.id);
    },
    style: {
      padding: "8px 14px",
      background: "none",
      border: "1px solid #5a2020",
      color: "#e87060",
      cursor: "pointer",
      fontSize: "13px",
      letterSpacing: "1px",
      marginRight: "auto"
    }
  }, "\u524A\u9664"), /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    style: {
      padding: "8px 14px",
      background: "none",
      border: "1px solid #3a2e1e",
      color: "#c09848",
      cursor: "pointer",
      fontSize: "13px",
      letterSpacing: "1px"
    }
  }, "\u30AD\u30E3\u30F3\u30BB\u30EB"), /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      return canSave && onSave(form);
    },
    style: {
      padding: "8px 18px",
      background: canSave ? "linear-gradient(135deg,#8a6520,#c9a84c)" : "#2a2010",
      border: "none",
      color: canSave ? "#1a1008" : "#9a8060",
      cursor: canSave ? "pointer" : "not-allowed",
      fontSize: "13px",
      letterSpacing: "1px",
      fontWeight: "700"
    }
  }, "\u4FDD\u5B58\u3059\u308B"))));
}

// ── App ──
var DAY_MS = 24 * 60 * 60 * 1000;
function parseYMD(s) {
  var _s$split$map = s.split("-").map(Number),
    _s$split$map2 = _slicedToArray(_s$split$map, 3),
    y = _s$split$map2[0],
    m = _s$split$map2[1],
    d = _s$split$map2[2];
  return new Date(y, m - 1, d);
}
function daysUntil(dateStr, today) {
  return Math.round((parseYMD(dateStr) - today) / DAY_MS);
}
function fmtYMD(s) {
  return s ? s.replace(/-/g, "/") : "未定";
}
function showVenue(s) {
  return s.venueType === "shiki" ? s.venueShiki : s.venueOther;
}

// 初日・千秋楽・発売日の登録を「演目＋劇場」ごとにまとめる
function buildRuns(shows, today) {
  var groups = {};
  shows.filter(function (s) {
    return s.eventType && s.eventType !== "show" && s.title && s.date;
  }).forEach(function (s) {
    var venue = showVenue(s) || "";
    var key = "".concat(s.title, "\0").concat(venue);
    groups[key] || (groups[key] = {
      title: s.title,
      venue: venue,
      venueType: s.venueType,
      venueShiki: s.venueShiki,
      venueOther: s.venueOther,
      openings: [],
      closings: [],
      sales: []
    });
    if (s.eventType === "opening") groups[key].openings.push(s);
    if (s.eventType === "closing") groups[key].closings.push(s);
    if (s.eventType === "sale") groups[key].sales.push(s);
  });
  var byDate = function byDate(a, b) {
    return a.date.localeCompare(b.date);
  };
  return Object.values(groups).map(function (g) {
    g.openings.sort(byDate);
    g.closings.sort(byDate);
    g.sales.sort(byDate);
    var opening = g.openings[0] || null;
    var closing = g.closings[g.closings.length - 1] || null;
    var nextSale = g.sales.find(function (s) {
      return daysUntil(s.date, today) >= 0;
    }) || null;
    var myShows = shows.filter(function (s) {
      return (s.eventType || "show") === "show" && s.title === g.title;
    });
    var seen = myShows.filter(function (s) {
      return parseYMD(s.date) < today;
    }).length;
    var nextShow = myShows.filter(function (s) {
      return parseYMD(s.date) >= today;
    }).sort(byDate)[0] || null;
    var status;
    if (opening && daysUntil(opening.date, today) > 0) status = "upcoming";else if (closing && daysUntil(closing.date, today) < 0) status = "ended";else if (opening || closing) status = "running";else status = "saleOnly";
    var progress = null;
    if (status === "running" && opening && closing) {
      var total = daysUntil(closing.date, parseYMD(opening.date));
      var done = daysUntil(ymdOf(today), parseYMD(opening.date));
      progress = total > 0 ? Math.min(1, Math.max(0, done / total)) : 1;
    }
    return _objectSpread(_objectSpread({}, g), {}, {
      opening: opening,
      closing: closing,
      nextSale: nextSale,
      seen: seen,
      nextShow: nextShow,
      status: status,
      progress: progress
    });
  });
}
function ymdOf(d) {
  return "".concat(d.getFullYear(), "-").concat(String(d.getMonth() + 1).padStart(2, "0"), "-").concat(String(d.getDate()).padStart(2, "0"));
}
var RUN_STATUS = {
  running: {
    label: "上演中",
    color: "#70e870",
    border: "#206020"
  },
  upcoming: {
    label: "上演予定",
    color: "#5ab4e8",
    border: "#1a5080"
  },
  saleOnly: {
    label: "発売予定",
    color: "#5ab4e8",
    border: "#1a5080"
  },
  ended: {
    label: "終了",
    color: "#a89a80",
    border: "#3a2e1e"
  }
};
function RunCard(_ref32) {
  var run = _ref32.run,
    today = _ref32.today,
    onEdit = _ref32.onEdit,
    onAdd = _ref32.onAdd,
    onTitleClick = _ref32.onTitleClick;
  var st = RUN_STATUS[run.status];
  var ended = run.status === "ended";
  var chip = function chip(s, et, text) {
    return /*#__PURE__*/React.createElement("button", {
      key: s.id,
      onClick: function onClick() {
        return onEdit(s);
      },
      title: "\u30AF\u30EA\u30C3\u30AF\u3067\u7DE8\u96C6",
      style: {
        background: "none",
        cursor: "pointer",
        border: "1px solid ".concat(EVENT_TYPES[et].border),
        color: EVENT_TYPES[et].textColor,
        padding: "2px 8px",
        fontSize: "12px",
        letterSpacing: "0.5px"
      }
    }, text);
  };
  var headline = null;
  if (run.status === "upcoming") {
    var n = daysUntil(run.opening.date, today);
    headline = "\u521D\u65E5\u307E\u3067 \u3042\u3068".concat(n, "\u65E5");
  } else if (run.status === "running") {
    if (run.closing) {
      var _n = daysUntil(run.closing.date, today);
      headline = _n === 0 ? "本日 千秋楽" : "\u5343\u79CB\u697D\u307E\u3067 \u3042\u3068".concat(_n, "\u65E5");
    } else headline = run.opening && daysUntil(run.opening.date, today) === 0 ? "本日 初日" : "ロングラン";
  }
  var saleDays = run.nextSale ? daysUntil(run.nextSale.date, today) : null;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "12px 10px",
      borderBottom: "1px solid #2a2010",
      opacity: ended ? 0.8 : 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: "8px",
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "20px"
    }
  }, getShowEmoji(run.title)), /*#__PURE__*/React.createElement("span", {
    onClick: function onClick() {
      return onTitleClick && onTitleClick(run.title);
    },
    style: _objectSpread({
      fontSize: "16px",
      fontWeight: "700",
      color: "#f0dc90",
      letterSpacing: "1px",
      cursor: "pointer",
      minWidth: 0
    }, TITLE_WRAP)
  }, /*#__PURE__*/React.createElement(TitleText, {
    title: run.title,
    subSize: "12px"
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "11px",
      color: st.color,
      border: "1px solid ".concat(st.border),
      padding: "1px 8px",
      letterSpacing: "1px"
    }
  }, st.label)), headline && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "17px",
      color: "#f5e080",
      fontWeight: "700",
      letterSpacing: "1px",
      margin: "4px 0 0 30px"
    }
  }, headline), run.venue && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "12px",
      color: "#b89660",
      margin: "4px 0 0 30px"
    }
  }, run.venue), (run.opening || run.closing) && /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "6px",
      flexWrap: "wrap",
      alignItems: "center",
      margin: "8px 0 0 30px"
    }
  }, run.opening && chip(run.opening, "opening", "\u521D\u65E5 ".concat(fmtYMD(run.opening.date))), run.opening && run.closing && /*#__PURE__*/React.createElement("span", {
    style: {
      color: "#a08858"
    }
  }, "\u2500"), run.closing && chip(run.closing, "closing", "\u5343\u79CB\u697D ".concat(fmtYMD(run.closing.date)))), run.progress !== null && /*#__PURE__*/React.createElement("div", {
    style: {
      height: "4px",
      background: "#2a2010",
      margin: "8px 0 0 30px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      height: "100%",
      width: "".concat(Math.round(run.progress * 100), "%"),
      background: "linear-gradient(90deg,#8a6520,#c9a84c)"
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "12px",
      flexWrap: "wrap",
      alignItems: "center",
      margin: "8px 0 0 30px",
      fontSize: "12px",
      color: "#b08838"
    }
  }, run.nextSale ? /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      gap: "6px",
      alignItems: "center"
    }
  }, chip(run.nextSale, "sale", "\u6B21\u306E\u767A\u58F2\u65E5 ".concat(fmtYMD(run.nextSale.date)).concat(run.nextSale.time ? " " + run.nextSale.time : "")), /*#__PURE__*/React.createElement("span", {
    style: {
      color: saleDays <= 3 ? "#f09080" : "#80d0f5",
      fontWeight: "700"
    }
  }, saleDays === 0 ? "本日発売" : "\u3042\u3068".concat(saleDays, "\u65E5"))) : null, /*#__PURE__*/React.createElement("span", null, "\u89B3\u5287 ", run.seen, "\u56DE"), run.nextShow && /*#__PURE__*/React.createElement("span", null, "\u6B21\u306E\u89B3\u5287 ", fmtYMD(run.nextShow.date)), !ended && /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      return onAdd(run);
    },
    style: {
      marginLeft: "auto",
      background: "none",
      cursor: "pointer",
      border: "1px solid #3a2e1e",
      color: "#c09840",
      padding: "2px 8px",
      fontSize: "12px"
    }
  }, "\uFF0B \u65E5\u7A0B")));
}
function RunsView(_ref33) {
  var shows = _ref33.shows,
    today = _ref33.today,
    onEdit = _ref33.onEdit,
    onAdd = _ref33.onAdd,
    onTitleClick = _ref33.onTitleClick;
  var _useState17 = useState(false),
    _useState18 = _slicedToArray(_useState17, 2),
    showEnded = _useState18[0],
    setShowEnded = _useState18[1];
  var runs = buildRuns(shows, today);
  var far = "9999-12-31";
  var active = runs.filter(function (r) {
    return r.status !== "ended";
  }).sort(function (a, b) {
    var _a$closing, _b$closing, _a$nextSale, _b$nextSale;
    var rank = {
      running: 0,
      upcoming: 1,
      saleOnly: 2
    };
    if (rank[a.status] !== rank[b.status]) return rank[a.status] - rank[b.status];
    if (a.status === "running") return (((_a$closing = a.closing) === null || _a$closing === void 0 ? void 0 : _a$closing.date) || far).localeCompare(((_b$closing = b.closing) === null || _b$closing === void 0 ? void 0 : _b$closing.date) || far);
    if (a.status === "upcoming") return a.opening.date.localeCompare(b.opening.date);
    return (((_a$nextSale = a.nextSale) === null || _a$nextSale === void 0 ? void 0 : _a$nextSale.date) || far).localeCompare(((_b$nextSale = b.nextSale) === null || _b$nextSale === void 0 ? void 0 : _b$nextSale.date) || far);
  });
  var ended = runs.filter(function (r) {
    return r.status === "ended";
  }).sort(function (a, b) {
    return b.closing.date.localeCompare(a.closing.date);
  });
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: "12px",
      color: "#c09840",
      letterSpacing: "1px",
      lineHeight: 1.7,
      marginBottom: "12px"
    }
  }, "\u300C\uFF0B \u8FFD\u52A0\u300D\u3067\u7A2E\u5225\u3092", /*#__PURE__*/React.createElement("span", {
    style: {
      color: "#90f090"
    }
  }, "\u521D\u65E5"), "\u30FB", /*#__PURE__*/React.createElement("span", {
    style: {
      color: "#f09080"
    }
  }, "\u5343\u79CB\u697D"), "\u30FB", /*#__PURE__*/React.createElement("span", {
    style: {
      color: "#80d0f5"
    }
  }, "\u767A\u58F2\u65E5"), "\u306B\u3057\u3066\u767B\u9332\u3059\u308B\u3068\u3001\u6F14\u76EE\u3068\u5287\u5834\u3054\u3068\u306B\u3053\u3053\u306B\u307E\u3068\u307E\u308A\u307E\u3059\u3002"), active.length === 0 ? /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "center",
      padding: "40px 20px",
      color: "#9a8060",
      fontSize: "14px",
      letterSpacing: "2px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "32px",
      marginBottom: "12px"
    }
  }, "\uD83D\uDDD3\uFE0F"), "\u4E0A\u6F14\u4E2D\u30FB\u4E0A\u6F14\u4E88\u5B9A\u306E\u6F14\u76EE\u306F\u3042\u308A\u307E\u305B\u3093") : active.map(function (r) {
    return /*#__PURE__*/React.createElement(RunCard, {
      key: r.title + r.venue,
      run: r,
      today: today,
      onEdit: onEdit,
      onAdd: onAdd,
      onTitleClick: onTitleClick
    });
  }), ended.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: "16px"
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      return setShowEnded(function (v) {
        return !v;
      });
    },
    style: {
      background: "none",
      border: "none",
      color: "#c09840",
      cursor: "pointer",
      fontSize: "13px",
      letterSpacing: "1px"
    }
  }, showEnded ? "▾" : "▸", " \u7D42\u4E86\u3057\u305F\u6F14\u76EE\uFF08", ended.length, "\uFF09"), showEnded && ended.map(function (r) {
    return /*#__PURE__*/React.createElement(RunCard, {
      key: r.title + r.venue,
      run: r,
      today: today,
      onEdit: onEdit,
      onAdd: onAdd,
      onTitleClick: onTitleClick
    });
  })));
}
function PastRow(_ref34) {
  var s = _ref34.s,
    num = _ref34.num,
    onClick = _ref34.onClick;
  var venue = showVenue(s);
  var seat = formatSeat(s);
  return /*#__PURE__*/React.createElement("div", {
    onClick: onClick ? function () {
      return onClick(s);
    } : undefined,
    role: onClick ? "button" : undefined,
    style: {
      padding: "6px 10px 6px 12px",
      borderBottom: "1px solid #1a1408",
      minWidth: 0,
      cursor: onClick ? "pointer" : "default"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "baseline",
      gap: "8px",
      minWidth: 0
    }
  }, num != null && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "11px",
      color: "#a88a58",
      flexShrink: 0,
      minWidth: "2.2em",
      textAlign: "right"
    }
  }, num), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "14px",
      color: "#c8a850",
      fontWeight: "700",
      letterSpacing: "1px"
    }
  }, s.date.replace(/-/g, "/")), s.time && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "12px",
      color: "#b89660"
    }
  }, s.time), onClick && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "12px",
      color: "#c09840",
      flexShrink: 0,
      marginLeft: "auto"
    }
  }, "\u203A")), (venue || seat) && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "11px",
      color: "#b89660",
      margin: num != null ? "2px 0 0 calc(2.2em + 8px)" : "2px 0 0",
      lineHeight: 1.5,
      overflowWrap: "anywhere"
    }
  }, [venue, seat].filter(Boolean).join("　")));
}

// 1回分の観劇の詳細（表示専用）
// 演目ごとの色味（詳細カード用）。演目名に含まれる言葉で選ぶ。どれにも当たらなければ金色
var TITLE_THEMES = [[/アナと雪/, {
  id: "ice",
  paletteName: "氷の青",
  accent: "#8fd0f4",
  title: "#e6f4ff",
  name: "#d4ecfb",
  text: "#c4dced",
  label: "#7fb4d4",
  dim: "#7e9db2",
  bg1: "#0f1a26",
  bg2: "#0a121b",
  border: "#2e4a62",
  line: "#24384a",
  rule: "#18283a",
  glow: "rgba(143,208,244,0.14)"
}], [/ライオン/, {
  id: "savanna",
  paletteName: "サバンナ",
  accent: "#f0a848",
  title: "#fbe2b4",
  name: "#f4d6a0",
  text: "#e6c890",
  label: "#d49a4c",
  dim: "#a8845a",
  bg1: "#22140a",
  bg2: "#170d06",
  border: "#6a4220",
  line: "#4a2e16",
  rule: "#2e1c0c",
  glow: "rgba(240,168,72,0.15)"
}], [/美女と野獣/, {
  id: "rose",
  paletteName: "バラ",
  accent: "#e88a9a",
  title: "#fbe0c8",
  name: "#f2d6b0",
  text: "#e6c8a8",
  label: "#d4909a",
  dim: "#a8848a",
  bg1: "#200e14",
  bg2: "#16090d",
  border: "#6a2e3a",
  line: "#4a2430",
  rule: "#2e161e",
  glow: "rgba(232,138,154,0.14)"
}], [/アラジン/, {
  id: "turquoise",
  paletteName: "ターコイズ",
  accent: "#5fd4cc",
  title: "#fbe6a8",
  name: "#f0dca0",
  text: "#d8d0a8",
  label: "#58b8b2",
  dim: "#7a9e9c",
  bg1: "#0c1a20",
  bg2: "#081216",
  border: "#24545a",
  line: "#1e3e44",
  rule: "#14282c",
  glow: "rgba(95,212,204,0.14)"
}], [/ゴースト/, {
  id: "lavender",
  paletteName: "淡い紫",
  accent: "#a8b4ec",
  title: "#ecebfa",
  name: "#dcdcf4",
  text: "#cacbe4",
  label: "#9aa2d4",
  dim: "#8a8eaa",
  bg1: "#13132a",
  bg2: "#0c0c1c",
  border: "#3a3e6a",
  line: "#2c2e50",
  rule: "#1c1e36",
  glow: "rgba(168,180,236,0.14)"
}], [/オペラ座/, {
  id: "crimson",
  paletteName: "深紅",
  accent: "#e05060",
  title: "#f6e2c0",
  name: "#eed6ac",
  text: "#dcc6a0",
  label: "#c86a70",
  dim: "#a08070",
  bg1: "#1c0a0c",
  bg2: "#120607",
  border: "#5e1e24",
  line: "#44181c",
  rule: "#2a0f12",
  glow: "rgba(224,80,96,0.14)"
}], [/ウィキッド/, {
  id: "green",
  paletteName: "緑",
  accent: "#8ad468",
  title: "#e8f6d8",
  name: "#d8ecc4",
  text: "#c8dcb4",
  label: "#7cb862",
  dim: "#8a9e7c",
  bg1: "#0f1a0c",
  bg2: "#0a1208",
  border: "#2e5424",
  line: "#22401c",
  rule: "#162a12",
  glow: "rgba(138,212,104,0.14)"
}], [/マンマ/, {
  id: "med",
  paletteName: "地中海の青",
  accent: "#58b4f0",
  title: "#fff2c8",
  name: "#f6e6b4",
  text: "#e4d8b0",
  label: "#6aaedc",
  dim: "#8a9cae",
  bg1: "#0c1824",
  bg2: "#08101a",
  border: "#24486a",
  line: "#1c3650",
  rule: "#122436",
  glow: "rgba(88,180,240,0.14)"
}], [/バック・トゥ/, {
  id: "flame",
  paletteName: "炎",
  accent: "#ff9a40",
  title: "#fff0d8",
  name: "#fde0b8",
  text: "#ecd0a8",
  label: "#e8904a",
  dim: "#ae8a68",
  bg1: "#1c1008",
  bg2: "#120a05",
  border: "#6a3a18",
  line: "#4a2a12",
  rule: "#2e1a0a",
  glow: "rgba(255,154,64,0.15)"
}], [/シェイクスピア/, {
  id: "dusty",
  paletteName: "くすんだバラ",
  accent: "#d88aa0",
  title: "#f6e4d0",
  name: "#eed8bc",
  text: "#dccab0",
  label: "#c48a98",
  dim: "#a48890",
  bg1: "#1c0e14",
  bg2: "#13090d",
  border: "#5a2a3a",
  line: "#42202c",
  rule: "#2a141c",
  glow: "rgba(216,138,160,0.13)"
}], [/カモメ/, {
  id: "sea",
  paletteName: "海の青",
  accent: "#7cc4e0",
  title: "#eef6fa",
  name: "#dcecf4",
  text: "#c8dce6",
  label: "#78b0c8",
  dim: "#88a0ac",
  bg1: "#0e1820",
  bg2: "#091117",
  border: "#2c4a5a",
  line: "#223a46",
  rule: "#16262e",
  glow: "rgba(124,196,224,0.14)"
}], [/はじまりの樹|こそあど/, {
  id: "forest",
  paletteName: "森の緑",
  accent: "#a8cc70",
  title: "#f0f0d4",
  name: "#e4e6c0",
  text: "#d2d6ae",
  label: "#98b468",
  dim: "#94a07c",
  bg1: "#12180c",
  bg2: "#0c1108",
  border: "#3c5226",
  line: "#2c3e1c",
  rule: "#1c2812",
  glow: "rgba(168,204,112,0.14)"
}]];
var DEFAULT_THEME = {
  id: "gold",
  paletteName: "金",
  accent: "#e8c55a",
  title: "#f4e2a0",
  name: "#f0dc90",
  text: "#e8d090",
  label: "#c09840",
  dim: "#a08858",
  bg1: "#1c150a",
  bg2: "#161008",
  border: "#5a4520",
  line: "#3a2e1e",
  rule: "#241a0c",
  glow: "rgba(232,197,90,0.08)"
};
// 演目に結びつかない、設定で選ぶための色（基本の色）
var EXTRA_PALETTES = [{
  id: "red",
  paletteName: "赤",
  accent: "#eb4d47",
  title: "#f1e5e4",
  name: "#e5d2d2",
  text: "#d5c3c3",
  label: "#c97673",
  dim: "#ad8685",
  bg1: "#1e0c0b",
  bg2: "#140808",
  border: "#5d2927",
  line: "#42201f",
  rule: "#281615",
  glow: "rgba(235,77,71,0.10)"
}, {
  id: "blue",
  paletteName: "青",
  accent: "#638dee",
  title: "#e4e8f1",
  name: "#d2d7e5",
  text: "#c3c8d5",
  label: "#738dc9",
  dim: "#8591ad",
  bg1: "#0b111e",
  bg2: "#080c14",
  border: "#27385d",
  line: "#1f2942",
  rule: "#151b28",
  glow: "rgba(99,141,238,0.10)"
}, {
  id: "navy",
  paletteName: "紺",
  accent: "#909ed5",
  title: "#e6e8ef",
  name: "#d4d7e3",
  text: "#c5c8d3",
  label: "#8690b6",
  dim: "#8c91a6",
  bg1: "#0d132b",
  bg2: "#090d1e",
  border: "#243060",
  line: "#1d2544",
  rule: "#141829",
  glow: "rgba(144,158,213,0.10)"
}, {
  id: "yellow",
  paletteName: "黄",
  accent: "#f4d434",
  title: "#f1efe4",
  name: "#e5e2d2",
  text: "#d5d2c3",
  label: "#cebe6e",
  dim: "#afa883",
  bg1: "#1d1a0c",
  bg2: "#141208",
  border: "#5a522a",
  line: "#403b21",
  rule: "#272416",
  glow: "rgba(244,212,52,0.10)"
}, {
  id: "lime",
  paletteName: "黄緑",
  accent: "#a0da4e",
  title: "#ecf1e4",
  name: "#dde5d2",
  text: "#ced5c3",
  label: "#a4c17b",
  dim: "#9caa88",
  bg1: "#161d0c",
  bg2: "#0f1408",
  border: "#465a2a",
  line: "#334021",
  rule: "#202716",
  glow: "rgba(160,218,78,0.10)"
}, {
  id: "purple",
  paletteName: "紫",
  accent: "#bb81e4",
  title: "#ece4f1",
  name: "#ddd2e5",
  text: "#cec3d5",
  label: "#a47bc1",
  dim: "#9c88aa",
  bg1: "#160c1d",
  bg2: "#0f0814",
  border: "#462a5a",
  line: "#332140",
  rule: "#201627",
  glow: "rgba(187,129,228,0.10)"
}, {
  id: "pink",
  paletteName: "ピンク",
  accent: "#f47bb8",
  title: "#f1e4eb",
  name: "#e5d2db",
  text: "#d5c3cc",
  label: "#cb719e",
  dim: "#ae8499",
  bg1: "#1d0c14",
  bg2: "#14080e",
  border: "#5a2a42",
  line: "#402130",
  rule: "#27161f",
  glow: "rgba(244,123,184,0.10)"
}, {
  id: "orange",
  paletteName: "オレンジ",
  accent: "#fa8d2e",
  title: "#f1eae4",
  name: "#e5dbd2",
  text: "#d5cbc3",
  label: "#d19b6b",
  dim: "#b09782",
  bg1: "#1e140b",
  bg2: "#140e08",
  border: "#5d4127",
  line: "#422f1f",
  rule: "#281e15",
  glow: "rgba(250,141,46,0.10)"
}, {
  id: "brown",
  paletteName: "茶",
  accent: "#c48c64",
  title: "#efeae6",
  name: "#e3dad4",
  text: "#d3cbc5",
  label: "#b69a86",
  dim: "#a6978c",
  bg1: "#1c130d",
  bg2: "#130d09",
  border: "#573f2d",
  line: "#3e2e23",
  rule: "#261d17",
  glow: "rgba(196,140,100,0.10)"
}, {
  id: "gray",
  paletteName: "グレー",
  accent: "#b2b8bd",
  title: "#eaebeb",
  name: "#dadbdd",
  text: "#cbcccd",
  label: "#9a9ea2",
  dim: "#93999f",
  bg1: "#131416",
  bg2: "#0d0e0f",
  border: "#3f4246",
  line: "#2e3033",
  rule: "#1d1f20",
  glow: "rgba(178,184,189,0.10)"
}, {
  id: "black",
  paletteName: "黒",
  accent: "#f2f2f2",
  title: "#ffffff",
  name: "#ececec",
  text: "#d8d8d8",
  label: "#a8a8a8",
  dim: "#9a9a9a",
  bg1: "#121212",
  bg2: "#080808",
  border: "#3a3a3a",
  line: "#2a2a2a",
  rule: "#1c1c1c",
  glow: "rgba(242,242,242,0.10)"
}];
// 選べる色の組（設定画面の色の選択肢）
var THEME_PALETTES = [DEFAULT_THEME].concat(_toConsumableArray(TITLE_THEMES.map(function (_ref35) {
  var _ref36 = _slicedToArray(_ref35, 2),
    t = _ref36[1];
  return t;
})), EXTRA_PALETTES);
// 演目名から決まる既定の色（設定で選んでいないとき）
function defaultTitleTheme(title) {
  var hit = TITLE_THEMES.find(function (_ref37) {
    var _ref38 = _slicedToArray(_ref37, 1),
      re = _ref38[0];
    return re.test(title || "");
  });
  return hit ? hit[1] : DEFAULT_THEME;
}
function titleTheme(title) {
  var id = (SETTINGS.titleColors || {})[title];
  return id && THEME_PALETTES.find(function (t) {
    return t.id === id;
  }) || defaultTitleTheme(title);
}

// 1行に収まらない短い文字（役名など）は、文字を小さくして全部見せる。
// 最小サイズでも収まらないときだけ2行にする。
function FitLine(_ref39) {
  var text = _ref39.text,
    _ref39$size = _ref39.size,
    size = _ref39$size === void 0 ? 10 : _ref39$size,
    _ref39$min = _ref39.min,
    min = _ref39$min === void 0 ? 7 : _ref39$min,
    style = _ref39.style;
  var ref = useRef(null);
  var _useState19 = useState(size),
    _useState20 = _slicedToArray(_useState19, 2),
    fs = _useState20[0],
    setFs = _useState20[1];
  var _useState21 = useState(false),
    _useState22 = _slicedToArray(_useState21, 2),
    wrap = _useState22[0],
    setWrap = _useState22[1];
  useLayoutEffect(function () {
    var el = ref.current;
    if (!el) return;
    el.style.fontSize = size + "px";
    el.style.whiteSpace = "nowrap";
    var w = el.clientWidth,
      sw = el.scrollWidth;
    if (!w || sw <= w) {
      setFs(size);
      setWrap(false);
      return;
    }
    var next = Math.max(min, Math.floor(size * w / sw * 10) / 10);
    el.style.fontSize = next + "px";
    setFs(next);
    setWrap(el.scrollWidth > el.clientWidth);
  }, [text, size, min]);
  return /*#__PURE__*/React.createElement("div", {
    ref: ref,
    style: _objectSpread(_objectSpread({}, style), {}, {
      fontSize: fs + "px",
      whiteSpace: wrap ? "normal" : "nowrap",
      overflow: "hidden",
      overflowWrap: "anywhere"
    })
  }, text);
}
function ShowDetail(_ref40) {
  var show = _ref40.show,
    onClose = _ref40.onClose,
    onEdit = _ref40.onEdit,
    onDuplicate = _ref40.onDuplicate;
  var _useState23 = useState(false),
    _useState24 = _slicedToArray(_useState23, 2),
    menu = _useState24[0],
    setMenu = _useState24[1];
  var venue = showVenue(show);
  var th = titleTheme(show.title);
  var roles = show.castRoles || {};
  var cast = show.castTags || [];
  var wd = function () {
    var d = new Date(show.date + "T00:00:00");
    return isNaN(d) ? "" : "日月火水木金土"[d.getDay()];
  }();
  // 出演者を「役」「アンサンブル（男性・女性）」「役名なし」に分ける
  var principals = [],
    ens = {},
    others = [];
  cast.forEach(function (n) {
    var _m$2;
    var r = roles[n];
    var m = r && /^(男性|女性)(\d+)枠$/.exec(r);
    if (m) (ens[_m$2 = m[1]] || (ens[_m$2] = [])).push({
      n: n,
      num: Number(m[2])
    });else if (r) principals.push({
      n: n,
      r: r
    });else others.push(n);
  });
  Object.values(ens).forEach(function (l) {
    return l.sort(function (a, b) {
      return a.num - b.num;
    });
  });
  var seat = formatSeat(show);
  var gold = th.name,
    dim = th.dim,
    line = th.line;
  var section = function section(label, children) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: "10px"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: "10px",
        marginBottom: "4px"
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: "11px",
        letterSpacing: "3px",
        color: th.label
      }
    }, label), /*#__PURE__*/React.createElement("span", {
      style: {
        flex: 1,
        height: "1px",
        background: line
      }
    })), children);
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: "fixed",
      inset: 0,
      background: "rgba(0,0,0,0.85)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      zIndex: 1100,
      padding: "10px"
    },
    onClick: function onClick(e) {
      return e.target === e.currentTarget && onClose();
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: "linear-gradient(170deg,".concat(th.bg1, " 0%,").concat(th.bg2, " 100%)"),
      border: "1px solid ".concat(th.border),
      borderRadius: "10px",
      width: "100%",
      maxWidth: "480px",
      maxHeight: "calc(100dvh - 20px)",
      overflowY: "auto",
      overscrollBehavior: "contain",
      boxShadow: "0 24px 70px rgba(0,0,0,0.85)",
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      padding: "12px 16px 9px",
      background: "linear-gradient(180deg,".concat(th.glow, ",transparent)")
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      top: "10px",
      right: "10px",
      display: "flex",
      gap: "8px"
    }
  }, onEdit && /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      return setMenu(function (m) {
        return !m;
      });
    },
    "aria-label": "\u305D\u306E\u4ED6\u306E\u64CD\u4F5C",
    "aria-expanded": menu,
    title: "\u305D\u306E\u4ED6\u306E\u64CD\u4F5C",
    style: {
      width: "32px",
      height: "32px",
      borderRadius: "50%",
      background: menu ? "rgba(255,255,255,0.12)" : "rgba(0,0,0,0.3)",
      border: "1px solid ".concat(line),
      color: th.label,
      fontSize: "15px",
      cursor: "pointer",
      lineHeight: 1
    }
  }, "\u2026"), onEdit && /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      return onEdit(show);
    },
    "aria-label": "\u7DE8\u96C6",
    title: "\u7DE8\u96C6",
    style: {
      width: "32px",
      height: "32px",
      borderRadius: "50%",
      background: "rgba(0,0,0,0.3)",
      border: "1px solid ".concat(line),
      color: th.label,
      fontSize: "15px",
      cursor: "pointer"
    }
  }, "\u270E"), /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    "aria-label": "\u9589\u3058\u308B",
    style: {
      width: "32px",
      height: "32px",
      borderRadius: "50%",
      background: "rgba(0,0,0,0.3)",
      border: "1px solid ".concat(line),
      color: th.label,
      fontSize: "14px",
      cursor: "pointer"
    }
  }, "\u2715")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "11px",
      letterSpacing: "3px",
      color: th.accent,
      paddingRight: onEdit ? "120px" : "44px",
      minHeight: "32px",
      display: "flex",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("span", null, show.date.replace(/-/g, "."), wd && " (".concat(wd, ")"), show.time && /*#__PURE__*/React.createElement("span", {
    style: {
      marginLeft: "10px"
    }
  }, show.time))), /*#__PURE__*/React.createElement("h2", {
    style: _objectSpread({
      margin: "2px 0 0",
      fontSize: splitTitle(show.title)[0].length > 13 ? "16px" : "18px",
      color: th.title,
      letterSpacing: "1px",
      lineHeight: 1.35
    }, TITLE_WRAP)
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      marginRight: "8px"
    }
  }, getShowEmoji(show.title)), /*#__PURE__*/React.createElement(TitleText, {
    title: show.title,
    block: true,
    subSize: "13px",
    subColor: th.label
  })), (venue || seat) && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: "3px",
      display: "flex",
      flexWrap: "wrap",
      alignItems: "baseline",
      columnGap: "12px",
      rowGap: "1px",
      fontSize: "13px",
      lineHeight: 1.5,
      minWidth: 0
    }
  }, venue && /*#__PURE__*/React.createElement("span", {
    style: {
      color: th.label
    }
  }, venue), seat && /*#__PURE__*/React.createElement("span", {
    style: {
      color: gold,
      overflowWrap: "anywhere"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "10px",
      letterSpacing: "2px",
      color: dim,
      marginRight: "6px"
    }
  }, "SEAT"), seat)), menu && /*#__PURE__*/React.createElement("div", {
    role: "menu",
    style: {
      margin: "10px 0 2px",
      background: "rgba(0,0,0,0.25)",
      border: "1px solid ".concat(th.border),
      borderRadius: "8px",
      overflow: "hidden"
    }
  }, [["＋ 同じ演目で新しく追加", function () {
    return onDuplicate && onDuplicate(show);
  }], ["📅 カレンダーアプリに追加", function () {
    return exportToICS(show);
  }], ["📋 内容をコピー", function () {
    return copyShow(show);
  }]].map(function (_ref41, i) {
    var _ref42 = _slicedToArray(_ref41, 2),
      l = _ref42[0],
      fn = _ref42[1];
    return /*#__PURE__*/React.createElement("button", {
      key: l,
      role: "menuitem",
      onClick: function onClick() {
        setMenu(false);
        fn();
      },
      style: {
        display: "block",
        width: "100%",
        textAlign: "left",
        padding: "12px 14px",
        background: "none",
        border: "none",
        borderTop: i ? "1px solid ".concat(line) : "none",
        color: th.text,
        fontSize: "14px",
        cursor: "pointer"
      }
    }, l);
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      height: "0",
      borderTop: "1px dashed ".concat(line),
      margin: "0 14px"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "0 16px 14px"
    }
  }, cast.length > 0 && section("CAST", /*#__PURE__*/React.createElement(React.Fragment, null, principals.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(3,minmax(0,1fr))",
      columnGap: "10px"
    }
  }, principals.map(function (_ref43) {
    var n = _ref43.n,
      r = _ref43.r;
    return /*#__PURE__*/React.createElement("div", {
      key: n,
      style: {
        padding: "3px 0",
        borderBottom: "1px solid ".concat(th.rule),
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement(FitLine, {
      text: r,
      style: {
        color: dim,
        lineHeight: 1.25
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: "14px",
        color: th.name,
        lineHeight: 1.35,
        overflowWrap: "anywhere"
      }
    }, n));
  })), Object.entries(ens).map(function (_ref44) {
    var _ref45 = _slicedToArray(_ref44, 2),
      g = _ref45[0],
      l = _ref45[1];
    return /*#__PURE__*/React.createElement("div", {
      key: g,
      style: {
        marginTop: "7px"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: "10px",
        color: th.label,
        letterSpacing: "2px",
        marginBottom: "1px"
      }
    }, g, "\u30A2\u30F3\u30B5\u30F3\u30D6\u30EB"), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "grid",
        gridTemplateColumns: "repeat(4,minmax(0,1fr))",
        gap: "0 6px"
      }
    }, l.map(function (_ref46) {
      var n = _ref46.n,
        num = _ref46.num;
      return /*#__PURE__*/React.createElement("div", {
        key: n,
        style: {
          display: "flex",
          alignItems: "baseline",
          gap: "3px",
          minWidth: 0
        }
      }, /*#__PURE__*/React.createElement("span", {
        style: {
          fontSize: "10px",
          color: th.accent,
          flexShrink: 0
        }
      }, num), /*#__PURE__*/React.createElement("span", {
        style: {
          fontSize: "13px",
          color: th.text,
          overflowWrap: "anywhere",
          lineHeight: 1.5
        }
      }, n));
    })));
  }), others.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: principals.length || Object.keys(ens).length ? "7px" : 0,
      display: "flex",
      flexWrap: "wrap",
      gap: "1px 12px"
    }
  }, others.map(function (n) {
    return /*#__PURE__*/React.createElement("span", {
      key: n,
      style: {
        fontSize: "13px",
        color: th.text,
        lineHeight: 1.5
      }
    }, n);
  })))), section("MEMO", show.memo ? /*#__PURE__*/React.createElement("div", {
    style: {
      whiteSpace: "pre-wrap",
      fontSize: "14px",
      lineHeight: 1.7,
      color: th.text,
      borderLeft: "2px solid ".concat(th.accent),
      padding: "2px 0 2px 12px",
      overflowWrap: "anywhere"
    }
  }, show.memo) : /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "13px",
      color: dim
    }
  }, "\u611F\u60F3\u306F\u307E\u3060\u3042\u308A\u307E\u305B\u3093\u3002\u7DE8\u96C6\u753B\u9762\u304B\u3089\u66F8\u3051\u307E\u3059\u3002")))));
}

// 演目詳細（表示専用）
var ICON_PICKS = ["🎭", "🦁", "❄️", "🌹", "🐱", "👻", "🧞‍♂️", "🧙", "🎩", "🕊️", "🌳", "🤖", "👑", "🔔", "⚡", "🪶", "👒", "👭", "✝️", "🎷", "🌾", "⭐", "🎪", "🌙"];
function TitleIconEditor(_ref47) {
  var title = _ref47.title,
    onDone = _ref47.onDone;
  var _useState25 = useState(TITLE_ICONS[title] || ""),
    _useState26 = _slicedToArray(_useState25, 2),
    val = _useState26[0],
    setVal = _useState26[1];
  var save = function save(v) {
    var next = _objectSpread({}, TITLE_ICONS);
    var t = (v || "").trim();
    if (t) next[title] = _toConsumableArray(t).slice(0, 3).join("");else delete next[title];
    saveTitleIcons(next);
    onDone();
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: "10px",
      padding: "10px",
      border: "1px solid #5a4520",
      background: "#110d05"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "11px",
      color: "#c09840",
      marginBottom: "6px",
      letterSpacing: "1px"
    }
  }, "\u30A2\u30A4\u30B3\u30F3\u3092\u9078\u3076\u304B\u3001\u7D75\u6587\u5B57\u3092\u5165\u529B"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      gap: "4px",
      marginBottom: "8px"
    }
  }, ICON_PICKS.map(function (e) {
    return /*#__PURE__*/React.createElement("button", {
      key: e,
      onClick: function onClick() {
        return save(e);
      },
      style: {
        fontSize: "20px",
        width: "38px",
        height: "38px",
        cursor: "pointer",
        background: getShowEmoji(title) === e ? "#3a2a10" : "none",
        border: "1px solid ".concat(getShowEmoji(title) === e ? "#8a6520" : "#2a2010")
      }
    }, e);
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "6px",
      alignItems: "center",
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement("input", {
    value: val,
    onChange: function onChange(e) {
      return setVal(e.target.value);
    },
    placeholder: "\u7D75\u6587\u5B57",
    "aria-label": "\u30A2\u30A4\u30B3\u30F3\u306E\u7D75\u6587\u5B57",
    onKeyDown: function onKeyDown(e) {
      if (e.key === "Enter") {
        e.preventDefault();
        save(val);
      }
    },
    style: {
      width: "5em",
      background: "#0d0900",
      border: "1px solid #3a2e1e",
      color: "#d4b87a",
      fontSize: "16px",
      padding: "4px 8px",
      outline: "none"
    }
  }), /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      return save(val);
    },
    style: {
      background: "linear-gradient(135deg,#8a6520,#c9a84c)",
      border: "none",
      color: "#1a1008",
      fontSize: "12px",
      fontWeight: "700",
      padding: "6px 12px",
      cursor: "pointer"
    }
  }, "\u6C7A\u5B9A"), TITLE_ICONS[title] && /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      return save("");
    },
    style: {
      background: "none",
      border: "1px solid #3a2e1e",
      color: "#c09840",
      fontSize: "12px",
      padding: "6px 10px",
      cursor: "pointer"
    }
  }, "\u65E2\u5B9A\u306B\u623B\u3059\uFF08", defaultShowEmoji(title), "\uFF09"), /*#__PURE__*/React.createElement("button", {
    onClick: onDone,
    style: {
      background: "none",
      border: "none",
      color: "#c09840",
      fontSize: "12px",
      cursor: "pointer",
      marginLeft: "auto"
    }
  }, "\u9589\u3058\u308B")));
}
function TitleDetail(_ref48) {
  var title = _ref48.title,
    shows = _ref48.shows,
    today = _ref48.today,
    onClose = _ref48.onClose,
    onShowClick = _ref48.onShowClick,
    onIconChange = _ref48.onIconChange;
  var _useState27 = useState(false),
    _useState28 = _slicedToArray(_useState27, 2),
    editIcon = _useState28[0],
    setEditIcon = _useState28[1];
  var isShow = function isShow(s) {
    return (s.eventType || "show") === "show" && s.title === title;
  };
  var byDate = function byDate(a, b) {
    return a.date.localeCompare(b.date) || (a.time || "").localeCompare(b.time || "");
  };
  var past = shows.filter(function (s) {
    return isShow(s) && parseYMD(s.date) < today;
  }).sort(byDate).reverse();
  var upcoming = shows.filter(function (s) {
    return isShow(s) && parseYMD(s.date) >= today;
  }).sort(byDate);
  var runs = buildRuns(shows, today).filter(function (r) {
    return r.title === title;
  });
  var sec = {
    fontSize: "11px",
    letterSpacing: "2px",
    color: "#c09840",
    margin: "18px 0 6px",
    paddingBottom: "4px",
    borderBottom: "1px solid #2a2010"
  };
  var stat = function stat(label, value) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        minWidth: 0,
        textAlign: "center",
        padding: "6px 4px",
        background: "#110d05",
        border: "1px solid #2a2010"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: "10px",
        color: "#c09840",
        letterSpacing: "1px"
      }
    }, label), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: "15px",
        color: "#e8c55a",
        fontWeight: "700",
        whiteSpace: "nowrap"
      }
    }, value));
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: "fixed",
      inset: 0,
      background: "rgba(0,0,0,0.85)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      zIndex: 1000,
      padding: "16px"
    },
    onClick: function onClick(e) {
      return e.target === e.currentTarget && onClose();
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: "linear-gradient(160deg,#1a1408,#221808)",
      border: "1px solid #5a4520",
      borderRadius: "4px",
      padding: "20px 16px",
      width: "100%",
      maxWidth: "520px",
      maxHeight: "88vh",
      overflowY: "auto",
      overscrollBehavior: "contain",
      boxShadow: "0 20px 60px rgba(0,0,0,0.8)",
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "flex-start",
      gap: "10px"
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      return setEditIcon(function (v) {
        return !v;
      });
    },
    title: "\u30BF\u30C3\u30D7\u3067\u30A2\u30A4\u30B3\u30F3\u3092\u5909\u66F4",
    "aria-label": "\u30A2\u30A4\u30B3\u30F3\u3092\u5909\u66F4",
    style: {
      fontSize: "24px",
      lineHeight: 1.2,
      background: "none",
      border: "1px dashed #5a4520",
      cursor: "pointer",
      padding: "0 4px",
      flexShrink: 0
    }
  }, getShowEmoji(title)), /*#__PURE__*/React.createElement("h2", {
    style: _objectSpread({
      margin: 0,
      flex: 1,
      minWidth: 0,
      fontSize: "19px",
      color: "#f0dc90",
      letterSpacing: "1px",
      lineHeight: 1.3
    }, TITLE_WRAP)
  }, /*#__PURE__*/React.createElement(TitleText, {
    title: title,
    block: true,
    subSize: "13px"
  })), /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    style: {
      background: "none",
      border: "none",
      color: "#c09840",
      fontSize: "18px",
      cursor: "pointer",
      flexShrink: 0
    }
  }, "\u2715")), editIcon && /*#__PURE__*/React.createElement(TitleIconEditor, {
    title: title,
    onDone: function onDone() {
      setEditIcon(false);
      onIconChange && onIconChange();
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "6px",
      marginTop: "14px"
    }
  }, stat("観劇", "".concat(past.length, "\u56DE")), stat("最終観劇", past.length ? past[0].date.slice(0, 7).replace("-", "/") : "―"), stat("初観劇", past.length ? past[past.length - 1].date.slice(0, 7).replace("-", "/") : "―")), runs.length > 0 && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: sec
  }, "\u4E0A\u6F14\u60C5\u5831"), runs.map(function (r) {
    var _r$opening, _r$closing;
    var st = RUN_STATUS[r.status];
    return /*#__PURE__*/React.createElement("div", {
      key: r.venue,
      style: {
        fontSize: "12px",
        color: "#b08838",
        padding: "4px 0",
        lineHeight: 1.7
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        color: st.color,
        border: "1px solid ".concat(st.border),
        padding: "0 6px",
        fontSize: "11px",
        marginRight: "6px"
      }
    }, st.label), r.venue, /*#__PURE__*/React.createElement("br", null), "\u521D\u65E5 ", fmtYMD((_r$opening = r.opening) === null || _r$opening === void 0 ? void 0 : _r$opening.date), " \u2500 \u5343\u79CB\u697D ", fmtYMD((_r$closing = r.closing) === null || _r$closing === void 0 ? void 0 : _r$closing.date), r.nextSale && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("span", {
      style: {
        color: "#80d0f5"
      }
    }, "\u6B21\u306E\u767A\u58F2\u65E5 ", fmtYMD(r.nextSale.date), r.nextSale.time ? " " + r.nextSale.time : "")));
  })), upcoming.length > 0 && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: sec
  }, "\u3053\u308C\u304B\u3089\u306E\u89B3\u5287\uFF08", upcoming.length, "\uFF09"), upcoming.map(function (s) {
    return /*#__PURE__*/React.createElement(PastRow, {
      key: s.id,
      s: s,
      onClick: onShowClick
    });
  })), /*#__PURE__*/React.createElement("div", {
    style: sec
  }, "\u89B3\u5287\u6E08\u307F\uFF08", past.length, "\uFF09"), past.length === 0 ? /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "12px",
      color: "#a08858",
      padding: "8px 0"
    }
  }, "\u307E\u3060\u8A18\u9332\u304C\u3042\u308A\u307E\u305B\u3093") : past.map(function (s, i) {
    return /*#__PURE__*/React.createElement(PastRow, {
      key: s.id,
      s: s,
      num: past.length - i,
      onClick: onShowClick
    });
  })));
}

// 役名×役名：2つの役を演じた俳優の組み合わせごとに、観た回数を数える
function roleSortKey(r) {
  var m = r.match(/^(.*?)(\d+)枠$/); // アンサンブル（男性N枠・女性N枠）は役の後ろに番号順で並べる
  return m ? [1, m[1], Number(m[2])] : [0, "", 0];
}
function RolePairStats(_ref49) {
  var shows = _ref49.shows,
    today = _ref49.today,
    onShowClick = _ref49.onShowClick;
  var MAX_ROLES = 4;
  var past = shows.filter(function (s) {
    return (s.eventType || "show") === "show" && parseYMD(s.date) < today;
  });
  var withRoles = past.filter(function (s) {
    return Object.keys(s.castRoles || {}).length > 0;
  });
  var titles = _toConsumableArray(new Set(withRoles.map(function (s) {
    return s.title;
  }))).sort(function (a, b) {
    return withRoles.filter(function (s) {
      return s.title === b;
    }).length - withRoles.filter(function (s) {
      return s.title === a;
    }).length;
  });
  var _useState29 = useState(titles[0] || ""),
    _useState30 = _slicedToArray(_useState29, 2),
    title = _useState30[0],
    setTitle = _useState30[1];
  var _useState31 = useState(["", ""]),
    _useState32 = _slicedToArray(_useState31, 2),
    picked = _useState32[0],
    setPicked = _useState32[1]; // 選んだ役（2〜4つ）
  var _useState33 = useState(null),
    _useState34 = _slicedToArray(_useState33, 2),
    open = _useState34[0],
    setOpen = _useState34[1];
  var t = titles.includes(title) ? title : titles[0] || "";
  var ts = withRoles.filter(function (s) {
    return s.title === t;
  }).sort(function (a, b) {
    return b.date.localeCompare(a.date) || (b.time || "").localeCompare(a.time || "");
  });
  // 役の並び：直近の公演での登録順を基本に、アンサンブルは番号順で後ろへ
  var order = [];
  ts.forEach(function (s) {
    return (s.castTags || []).forEach(function (n) {
      var r = (s.castRoles || {})[n];
      if (r && !order.includes(r)) order.push(r);
    });
  });
  ts.forEach(function (s) {
    return Object.values(s.castRoles || {}).forEach(function (r) {
      if (!order.includes(r)) order.push(r);
    });
  });
  var roles = order.map(function (r, i) {
    return {
      r: r,
      i: i,
      k: roleSortKey(r)
    };
  }).sort(function (x, y) {
    return x.k[0] - y.k[0] || (x.k[0] ? x.k[1].localeCompare(y.k[1]) || x.k[2] - y.k[2] : x.i - y.i);
  }).map(function (x) {
    return x.r;
  });
  // 未選択・重複・その演目にない役は、まだ使われていない役で埋める
  var sel = [];
  picked.forEach(function (r) {
    var v = roles.includes(r) && !sel.includes(r) ? r : roles.find(function (x) {
      return !sel.includes(x) && !picked.slice(sel.length + 1).includes(x);
    });
    if (v) sel.push(v);
  });
  var n = sel.length;
  var actorsOf = function actorsOf(s, role) {
    return Object.entries(s.castRoles || {}).filter(function (_ref50) {
      var _ref51 = _slicedToArray(_ref50, 2),
        r = _ref51[1];
      return r === role;
    }).map(function (_ref52) {
      var _ref53 = _slicedToArray(_ref52, 1),
        nm = _ref53[0];
      return actorKey(nm);
    });
  };
  var combos = {};
  var missing = 0;
  ts.forEach(function (s) {
    var lists = sel.map(function (r) {
      return actorsOf(s, r);
    });
    if (lists.some(function (l) {
      return !l.length;
    })) {
      missing++;
      return;
    }
    // 同じ役に複数人いる場合は、すべての組み合わせを数える
    lists.reduce(function (acc, l) {
      return acc.flatMap(function (c) {
        return l.map(function (x) {
          return [].concat(_toConsumableArray(c), [x]);
        });
      });
    }, [[]]).forEach(function (c) {
      var k = c.join("\0");
      (combos[k] || (combos[k] = {
        names: c,
        list: []
      })).list.push(s);
    });
  });
  var rows = Object.values(combos).sort(function (p, q) {
    return q.list.length - p.list.length || p.names.join().localeCompare(q.names.join());
  });
  var counted = ts.length - missing;
  var setRole = function setRole(i, r) {
    setPicked(function (p) {
      var next = [].concat(sel);
      next[i] = r;
      return next;
    });
    setOpen(null);
  };
  var addRole = function addRole() {
    setPicked([].concat(sel, [""]));
    setOpen(null);
  };
  var removeRole = function removeRole(i) {
    setPicked(sel.filter(function (_, j) {
      return j !== i;
    }));
    setOpen(null);
  };
  var selStyle = {
    width: "100%",
    minWidth: 0,
    background: "#110d05",
    border: "1px solid #3a2e1e",
    color: "#d4b87a",
    fontSize: "16px",
    padding: "6px 8px",
    outline: "none",
    borderRadius: "2px"
  };
  var lbl = {
    display: "block",
    fontSize: "10px",
    letterSpacing: "2px",
    color: "#c09840",
    marginBottom: "4px"
  };
  var cols = "repeat(".concat(n, ", minmax(0,1fr)) 3.2em");
  var nameSize = n >= 4 ? "12px" : n === 3 ? "13px" : "14px";
  if (!titles.length) return /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "center",
      padding: "40px 20px",
      color: "#a08858",
      fontSize: "13px",
      lineHeight: 1.8
    }
  }, "\u5F79\u540D\u306E\u4ED8\u3044\u305F\u89B3\u5287\u8A18\u9332\u304C\u307E\u3060\u3042\u308A\u307E\u305B\u3093\u3002", /*#__PURE__*/React.createElement("br", null), "\u51FA\u6F14\u8005\u306B\u5F79\u540D\u3092\u767B\u9332\u3059\u308B\u3068\u3001\u3053\u3053\u3067\u7D44\u307F\u5408\u308F\u305B\u3054\u3068\u306E\u56DE\u6570\u304C\u898B\u3089\u308C\u307E\u3059\u3002");
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gap: "10px",
      marginBottom: "14px"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    style: lbl
  }, "\u6F14\u76EE"), /*#__PURE__*/React.createElement("select", {
    style: selStyle,
    value: t,
    onChange: function onChange(e) {
      setTitle(e.target.value);
      setPicked(["", ""]);
      setOpen(null);
    }
  }, titles.map(function (x) {
    return /*#__PURE__*/React.createElement("option", {
      key: x,
      value: x
    }, getShowEmoji(x), " ", x);
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "minmax(0,1fr) minmax(0,1fr)",
      gap: "8px 10px"
    }
  }, sel.map(function (r, i) {
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      style: {
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "baseline"
      }
    }, /*#__PURE__*/React.createElement("label", {
      style: lbl
    }, "\u5F79", i + 1), n > 2 && /*#__PURE__*/React.createElement("button", {
      onClick: function onClick() {
        return removeRole(i);
      },
      "aria-label": "\u5F79".concat(i + 1, "\u3092\u5916\u3059"),
      style: {
        background: "none",
        border: "none",
        color: "#a08858",
        cursor: "pointer",
        fontSize: "12px",
        padding: "0 2px"
      }
    }, "\u2715")), /*#__PURE__*/React.createElement("select", {
      style: selStyle,
      value: r,
      onChange: function onChange(e) {
        return setRole(i, e.target.value);
      }
    }, roles.filter(function (x) {
      return x === r || !sel.includes(x);
    }).map(function (x) {
      return /*#__PURE__*/React.createElement("option", {
        key: x,
        value: x
      }, x);
    })));
  })), n < MAX_ROLES && n < roles.length && /*#__PURE__*/React.createElement("button", {
    onClick: addRole,
    style: {
      justifySelf: "start",
      background: "none",
      border: "1px solid #3a2e1e",
      color: "#c09840",
      cursor: "pointer",
      fontSize: "12px",
      padding: "5px 12px"
    }
  }, "\uFF0B \u5F79\u3092\u8FFD\u52A0\uFF08\u6700\u5927", MAX_ROLES, "\u3064\uFF09")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "11px",
      color: "#c09840",
      letterSpacing: "1px",
      marginBottom: "6px",
      lineHeight: 1.6
    }
  }, sel.join(" × "), "\uFF1A", rows.length, "\u7D44\u30FB", counted, "\u56DE", missing > 0 && /*#__PURE__*/React.createElement("span", {
    style: {
      color: "#a08858"
    }
  }, "\uFF08\u3069\u308C\u304B\u306E\u5F79\u304C\u672A\u767B\u9332\u306E ", missing, "\u56DE \u306F\u9664\u304F\uFF09")), rows.length === 0 ? /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "12px",
      color: "#a08858",
      padding: "16px 0"
    }
  }, "\u9078\u3093\u3060\u5F79\u304C\u305D\u308D\u3063\u3066\u767B\u9332\u3055\u308C\u305F\u516C\u6F14\u306F\u3042\u308A\u307E\u305B\u3093") : /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gap: "4px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: cols,
      gap: "6px",
      fontSize: "10px",
      color: "#c09840",
      letterSpacing: "1px",
      padding: "0 10px"
    }
  }, sel.map(function (r) {
    return /*#__PURE__*/React.createElement("span", {
      key: r,
      style: {
        overflow: "hidden",
        textOverflow: "ellipsis",
        whiteSpace: "nowrap"
      }
    }, r);
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      textAlign: "right"
    }
  }, "\u56DE\u6570")), rows.map(function (p) {
    var k = p.names.join("\0");
    var isOpen = open === k;
    return /*#__PURE__*/React.createElement("div", {
      key: k,
      style: {
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      onClick: function onClick() {
        return setOpen(isOpen ? null : k);
      },
      role: "button",
      "aria-expanded": isOpen,
      style: {
        display: "grid",
        gridTemplateColumns: cols,
        gap: "6px",
        alignItems: "baseline",
        padding: "8px 10px",
        cursor: "pointer",
        background: isOpen ? "#221808" : "#161008",
        border: "1px solid ".concat(isOpen ? "#5a4520" : "#2a2010"),
        borderLeft: "3px solid #8a6520"
      }
    }, p.names.map(function (nm, i) {
      return /*#__PURE__*/React.createElement("span", {
        key: i,
        style: {
          fontSize: nameSize,
          color: "#f0d870",
          fontWeight: "700",
          overflowWrap: "anywhere",
          lineHeight: 1.35
        }
      }, nm);
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: "16px",
        color: "#e8c55a",
        fontWeight: "700",
        textAlign: "right"
      }
    }, p.list.length, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: "10px",
        color: "#c09840",
        marginLeft: "1px"
      }
    }, "\u56DE"))), isOpen && /*#__PURE__*/React.createElement("div", {
      style: {
        border: "1px solid #5a4520",
        borderTop: "none",
        background: "#110d05",
        padding: "2px 0 6px"
      }
    }, p.list.map(function (s, i) {
      return /*#__PURE__*/React.createElement(PastRow, {
        key: s.id,
        s: s,
        num: p.list.length - i,
        onClick: onShowClick
      });
    })));
  })));
}

// ── 設定画面 ──
function storageUsageKB() {
  var n = 0;
  try {
    for (var i = 0; i < localStorage.length; i++) {
      var k = localStorage.key(i) || "";
      n += k.length + (localStorage.getItem(k) || "").length;
    }
  } catch (e) {}
  return Math.round(n * 2 / 1024); // 1文字2バイトとして
}
var SET_GOLD = "#e8c55a",
  SET_DIM = "#a08858",
  SET_LINE = "#3a2e1e";
var SET_BTN = {
  background: "none",
  border: "1px solid ".concat(SET_LINE),
  color: "#c09840",
  cursor: "pointer",
  fontSize: "13px",
  padding: "6px 12px",
  borderRadius: "4px"
};
var SetSection = function SetSection(_ref54) {
  var title = _ref54.title,
    note = _ref54.note,
    children = _ref54.children;
  return /*#__PURE__*/React.createElement("section", {
    style: {
      marginTop: "22px"
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: "0 0 4px",
      fontSize: "14px",
      letterSpacing: "3px",
      color: SET_GOLD,
      display: "flex",
      alignItems: "center",
      gap: "10px"
    }
  }, title, /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      height: "1px",
      background: SET_LINE
    }
  })), note && /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "0 0 10px",
      fontSize: "12px",
      color: SET_DIM,
      lineHeight: 1.6
    }
  }, note), children);
};
var SetSub = function SetSub(_ref55) {
  var label = _ref55.label,
    onReset = _ref55.onReset,
    resetShown = _ref55.resetShown,
    children = _ref55.children;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: "14px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      marginBottom: "6px"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "13px",
      color: "#c8a860"
    }
  }, label), resetShown && /*#__PURE__*/React.createElement("button", {
    onClick: onReset,
    style: _objectSpread(_objectSpread({}, SET_BTN), {}, {
      fontSize: "11px",
      padding: "3px 8px"
    })
  }, "\u521D\u671F\u5024\u306B\u623B\u3059")), children);
};
var SetChip = function SetChip(_ref56) {
  var children = _ref56.children,
    onRemove = _ref56.onRemove,
    label = _ref56.label;
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: "4px",
      border: "1px solid #5a4520",
      color: "#e8d090",
      fontSize: "13px",
      padding: "3px 4px 3px 10px",
      borderRadius: "14px",
      maxWidth: "100%"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      overflowWrap: "anywhere"
    }
  }, children), /*#__PURE__*/React.createElement("button", {
    onClick: onRemove,
    "aria-label": "".concat(label, "\u3092\u5916\u3059"),
    style: {
      background: "none",
      border: "none",
      color: "#c09840",
      cursor: "pointer",
      fontSize: "12px",
      padding: "2px 6px"
    }
  }, "\u2715"));
};
function SettingsScreen(_ref57) {
  var shows = _ref57.shows,
    displayMode = _ref57.displayMode,
    onDisplayMode = _ref57.onDisplayMode,
    onClose = _ref57.onClose,
    onChanged = _ref57.onChanged,
    onVenueAliasesChanged = _ref57.onVenueAliasesChanged,
    onBackup = _ref57.onBackup,
    onRestore = _ref57.onRestore,
    onPaste = _ref57.onPaste;
  var _useState35 = useState(0),
    _useState36 = _slicedToArray(_useState35, 2),
    bump = _useState36[1];
  var refresh = function refresh() {
    bump(function (v) {
      return v + 1;
    });
    onChanged && onChanged();
  };
  var _useState37 = useState(null),
    _useState38 = _slicedToArray(_useState37, 2),
    openTitle = _useState38[0],
    setOpenTitle = _useState38[1];
  var _useState39 = useState(false),
    _useState40 = _slicedToArray(_useState39, 2),
    allTitles = _useState40[0],
    setAllTitles = _useState40[1];
  var _useState41 = useState(""),
    _useState42 = _slicedToArray(_useState41, 2),
    iconText = _useState42[0],
    setIconText = _useState42[1];
  var _useState43 = useState(""),
    _useState44 = _slicedToArray(_useState43, 2),
    newVenue = _useState44[0],
    setNewVenue = _useState44[1];
  var _useState45 = useState(""),
    _useState46 = _slicedToArray(_useState45, 2),
    newGenre = _useState46[0],
    setNewGenre = _useState46[1];
  var _useState47 = useState(""),
    _useState48 = _slicedToArray(_useState47, 2),
    aliasFrom = _useState48[0],
    setAliasFrom = _useState48[1];
  var _useState49 = useState(""),
    _useState50 = _slicedToArray(_useState49, 2),
    aliasTo = _useState50[0],
    setAliasTo = _useState50[1];
  var _useState51 = useState(""),
    _useState52 = _slicedToArray(_useState51, 2),
    oldName = _useState52[0],
    setOldName = _useState52[1];
  var _useState53 = useState(""),
    _useState54 = _slicedToArray(_useState53, 2),
    newName = _useState54[0],
    setNewName = _useState54[1];
  var gold = "#e8c55a",
    dim = "#a08858",
    line = "#3a2e1e";
  // 演目は記録の多い順
  var titles = function () {
    var c = {};
    shows.forEach(function (s) {
      if (s.title) c[s.title] = (c[s.title] || 0) + 1;
    });
    return Object.entries(c).sort(function (a, b) {
      return b[1] - a[1] || a[0].localeCompare(b[0], "ja");
    }).map(function (_ref58) {
      var _ref59 = _slicedToArray(_ref58, 2),
        t = _ref59[0],
        n = _ref59[1];
      return {
        t: t,
        n: n
      };
    });
  }();
  var setIcon = function setIcon(title, v) {
    var next = _objectSpread({}, TITLE_ICONS);
    var t = (v || "").trim();
    if (t) next[title] = t;else delete next[title];
    saveTitleIcons(next);
    refresh();
  };
  var setColor = function setColor(title, id) {
    var tc = _objectSpread({}, SETTINGS.titleColors || {});
    if (id) tc[title] = id;else delete tc[title];
    updateSettings({
      titleColors: Object.keys(tc).length ? tc : undefined
    });
    refresh();
  };
  var setList = function setList(key, list) {
    updateSettings(_defineProperty({}, key, list));
    refresh();
  };
  var resetList = function resetList(key) {
    updateSettings(_defineProperty({}, key, undefined));
    refresh();
    if (key === "venueAliases") onVenueAliasesChanged && onVenueAliasesChanged();
  };
  var isDefault = function isDefault(key) {
    return SETTINGS[key] === undefined;
  };
  var btn = {
    background: "none",
    border: "1px solid ".concat(line),
    color: "#c09840",
    cursor: "pointer",
    fontSize: "13px",
    padding: "6px 12px",
    borderRadius: "4px"
  };
  var input = {
    flex: 1,
    minWidth: 0,
    background: "#0d0900",
    border: "1px solid ".concat(line),
    color: "#e8d090",
    fontSize: "16px",
    padding: "6px 8px",
    borderRadius: "4px"
  };
  var addTo = function addTo(key, list, v, clear) {
    var t = (v || "").trim();
    if (!t || list.includes(t)) {
      clear("");
      return;
    }
    setList(key, [].concat(_toConsumableArray(list), [t]));
    clear("");
  };
  var removeFrom = function removeFrom(key, list, v, what) {
    if (list.length <= 1) {
      alert("".concat(what, "\u306F1\u3064\u4EE5\u4E0A\u5FC5\u8981\u3067\u3059\u3002"));
      return;
    }
    setList(key, list.filter(function (x) {
      return x !== v;
    }));
  };
  var aliases = Object.entries(VENUE_ALIASES);
  var usage = storageUsageKB();
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: "fixed",
      inset: 0,
      background: "rgba(0,0,0,0.88)",
      zIndex: 950,
      display: "flex",
      justifyContent: "center",
      padding: "10px"
    },
    onClick: function onClick(e) {
      return e.target === e.currentTarget && onClose();
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: "linear-gradient(170deg,#1c150a,#141008)",
      border: "1px solid #5a4520",
      borderRadius: "10px",
      width: "100%",
      maxWidth: "560px",
      maxHeight: "calc(100dvh - 20px)",
      overflowY: "auto",
      overscrollBehavior: "contain",
      padding: "16px 16px 24px",
      boxShadow: "0 24px 70px rgba(0,0,0,0.85)",
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between"
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: 0,
      fontSize: "19px",
      color: "#f4e2a0",
      letterSpacing: "3px"
    }
  }, "\u2699 \u8A2D\u5B9A"), /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    "aria-label": "\u9589\u3058\u308B",
    style: {
      width: "32px",
      height: "32px",
      borderRadius: "50%",
      background: "rgba(0,0,0,0.3)",
      border: "1px solid ".concat(line),
      color: "#c09840",
      fontSize: "14px",
      cursor: "pointer"
    }
  }, "\u2715")), /*#__PURE__*/React.createElement(SetSection, {
    title: "\u6F14\u76EE",
    note: "\u6F14\u76EE\u3054\u3068\u306E\u30A2\u30A4\u30B3\u30F3\u3068\u3001\u8A73\u7D30\u30AB\u30FC\u30C9\u306E\u8272\u3092\u9078\u3079\u307E\u3059\u3002\u884C\u3092\u30BF\u30C3\u30D7\u3059\u308B\u3068\u5909\u66F4\u3067\u304D\u307E\u3059\u3002"
  }, titles.length === 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "13px",
      color: dim
    }
  }, "\u307E\u3060\u8A18\u9332\u304C\u3042\u308A\u307E\u305B\u3093\u3002"), (allTitles ? titles : titles.slice(0, 8)).map(function (_ref60) {
    var t = _ref60.t,
      n = _ref60.n;
    var th = titleTheme(t);
    var open = openTitle === t;
    var colorId = (SETTINGS.titleColors || {})[t];
    return /*#__PURE__*/React.createElement("div", {
      key: t,
      style: {
        borderBottom: "1px solid #241a0c"
      }
    }, /*#__PURE__*/React.createElement("button", {
      onClick: function onClick() {
        setOpenTitle(open ? null : t);
        setIconText("");
      },
      "aria-expanded": open,
      style: {
        width: "100%",
        display: "flex",
        alignItems: "center",
        gap: "10px",
        background: "none",
        border: "none",
        cursor: "pointer",
        padding: "9px 2px",
        textAlign: "left",
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: "20px",
        width: "1.4em",
        textAlign: "center",
        flexShrink: 0
      }
    }, getShowEmoji(t)), /*#__PURE__*/React.createElement("span", {
      style: {
        flex: 1,
        minWidth: 0,
        fontSize: "14px",
        color: "#f0dc90",
        overflow: "hidden",
        textOverflow: "ellipsis",
        whiteSpace: "nowrap"
      }
    }, t), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: "11px",
        color: dim,
        flexShrink: 0
      }
    }, n, "\u4EF6"), /*#__PURE__*/React.createElement("span", {
      title: th.paletteName,
      style: {
        width: "18px",
        height: "18px",
        borderRadius: "50%",
        flexShrink: 0,
        background: "linear-gradient(135deg,".concat(th.accent, " 50%,").concat(th.bg1, " 50%)"),
        border: "1px solid ".concat(th.border)
      }
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        color: dim,
        fontSize: "12px",
        flexShrink: 0
      }
    }, open ? "▴" : "▾")), open && /*#__PURE__*/React.createElement("div", {
      style: {
        padding: "4px 2px 14px"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: "12px",
        color: "#c8a860",
        margin: "4px 0 6px"
      }
    }, "\u30A2\u30A4\u30B3\u30F3"), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        flexWrap: "wrap",
        gap: "4px"
      }
    }, ICON_PICKS.map(function (ic) {
      return /*#__PURE__*/React.createElement("button", {
        key: ic,
        onClick: function onClick() {
          return setIcon(t, ic);
        },
        "aria-label": "\u30A2\u30A4\u30B3\u30F3 ".concat(ic),
        style: {
          width: "38px",
          height: "38px",
          fontSize: "19px",
          background: getShowEmoji(t) === ic ? "#3a2a10" : "#110d05",
          border: "1px solid ".concat(getShowEmoji(t) === ic ? "#c9a84c" : line),
          borderRadius: "6px",
          cursor: "pointer"
        }
      }, ic);
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: "6px",
        marginTop: "8px"
      }
    }, /*#__PURE__*/React.createElement("input", {
      value: iconText,
      onChange: function onChange(e) {
        return setIconText(e.target.value);
      },
      placeholder: "\u307B\u304B\u306E\u7D75\u6587\u5B57\u3092\u5165\u529B",
      style: input
    }), /*#__PURE__*/React.createElement("button", {
      onClick: function onClick() {
        if (iconText.trim()) {
          setIcon(t, iconText);
          setIconText("");
        }
      },
      style: btn
    }, "\u4F7F\u3046"), TITLE_ICONS[t] && /*#__PURE__*/React.createElement("button", {
      onClick: function onClick() {
        return setIcon(t, "");
      },
      style: btn
    }, "\u65E2\u5B9A")), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: "12px",
        color: "#c8a860",
        margin: "14px 0 6px"
      }
    }, "\u30AB\u30FC\u30C9\u306E\u8272"), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        flexWrap: "wrap",
        gap: "6px"
      }
    }, /*#__PURE__*/React.createElement("button", {
      onClick: function onClick() {
        return setColor(t, null);
      },
      "aria-pressed": !colorId,
      style: _objectSpread(_objectSpread({}, btn), {}, {
        fontSize: "12px",
        padding: "5px 10px",
        borderColor: !colorId ? "#c9a84c" : line,
        color: !colorId ? gold : "#c09840"
      })
    }, "\u81EA\u52D5\uFF08", defaultTitleTheme(t).paletteName, "\uFF09"), THEME_PALETTES.map(function (p) {
      return /*#__PURE__*/React.createElement("button", {
        key: p.id,
        onClick: function onClick() {
          return setColor(t, p.id);
        },
        "aria-pressed": colorId === p.id,
        title: p.paletteName,
        style: {
          display: "inline-flex",
          alignItems: "center",
          gap: "6px",
          padding: "5px 10px 5px 6px",
          cursor: "pointer",
          fontSize: "12px",
          background: "linear-gradient(170deg,".concat(p.bg1, ",").concat(p.bg2, ")"),
          color: p.name,
          borderRadius: "14px",
          border: "1px solid ".concat(colorId === p.id ? p.accent : p.border),
          boxShadow: colorId === p.id ? "0 0 0 1px ".concat(p.accent) : "none"
        }
      }, /*#__PURE__*/React.createElement("span", {
        style: {
          width: "12px",
          height: "12px",
          borderRadius: "50%",
          background: p.accent
        }
      }), p.paletteName);
    }))));
  }), titles.length > 8 && /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      return setAllTitles(function (v) {
        return !v;
      });
    },
    style: _objectSpread(_objectSpread({}, SET_BTN), {}, {
      marginTop: "10px",
      width: "100%"
    })
  }, allTitles ? "記録の多い8演目だけ表示" : "\u3059\u3079\u3066\u306E\u6F14\u76EE\u3092\u8868\u793A\uFF08".concat(titles.length, "\uFF09"))), /*#__PURE__*/React.createElement(SetSection, {
    title: "\u8868\u793A"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: "10px"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "13px",
      color: "#c8a860"
    }
  }, "\u4E00\u89A7\u306E\u8868\u793A"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      border: "1px solid ".concat(line),
      borderRadius: "6px",
      overflow: "hidden"
    }
  }, [["list", "☰ リスト"], ["card", "⊞ カード"]].map(function (_ref61) {
    var _ref62 = _slicedToArray(_ref61, 2),
      m = _ref62[0],
      l = _ref62[1];
    return /*#__PURE__*/React.createElement("button", {
      key: m,
      onClick: function onClick() {
        return onDisplayMode(m);
      },
      "aria-pressed": displayMode === m,
      style: {
        padding: "7px 14px",
        fontSize: "13px",
        cursor: "pointer",
        border: "none",
        background: displayMode === m ? "#3a2a10" : "none",
        color: displayMode === m ? gold : "#c09840"
      }
    }, l);
  }))), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "6px 0 0",
      fontSize: "12px",
      color: dim
    }
  }, "\u4E00\u89A7\u306E\u53F3\u4E0A\u3067\u5207\u308A\u66FF\u3048\u305F\u3068\u304D\u3082\u3001\u3053\u3053\u306B\u899A\u3048\u3066\u304A\u304D\u307E\u3059\u3002")), /*#__PURE__*/React.createElement(SetSection, {
    title: "\u5165\u529B\u306E\u9078\u629E\u80A2",
    note: "\u516C\u6F14\u3092\u767B\u9332\u30FB\u7DE8\u96C6\u3059\u308B\u3068\u304D\u306E\u9078\u629E\u80A2\u3067\u3059\u3002"
  }, /*#__PURE__*/React.createElement(SetSub, {
    label: "\u5287\u5834\u306E\u4E00\u89A7\uFF08\u56DB\u5B63\u5287\u5834\uFF09",
    resetShown: !isDefault("venues"),
    onReset: function onReset() {
      return resetList("venues");
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      gap: "6px"
    }
  }, SHIKI_NAMES.map(function (v) {
    return /*#__PURE__*/React.createElement(SetChip, {
      key: v,
      label: v,
      onRemove: function onRemove() {
        return removeFrom("venues", [].concat(SHIKI_NAMES), v, "劇場");
      }
    }, v);
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "6px",
      marginTop: "8px"
    }
  }, /*#__PURE__*/React.createElement("input", {
    value: newVenue,
    onChange: function onChange(e) {
      return setNewVenue(e.target.value);
    },
    placeholder: "\u5287\u5834\u540D\u3092\u8FFD\u52A0",
    style: input,
    onKeyDown: function onKeyDown(e) {
      if (e.key === "Enter") addTo("venues", [].concat(SHIKI_NAMES), newVenue, setNewVenue);
    }
  }), /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      return addTo("venues", [].concat(SHIKI_NAMES), newVenue, setNewVenue);
    },
    style: btn
  }, "\u8FFD\u52A0"))), /*#__PURE__*/React.createElement(SetSub, {
    label: "\u5287\u5834\u540D\u306E\u8A00\u3044\u63DB\u3048",
    resetShown: !isDefault("venueAliases"),
    onReset: function onReset() {
      return resetList("venueAliases");
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "0 0 6px",
      fontSize: "12px",
      color: dim,
      lineHeight: 1.6
    }
  }, "\u5DE6\u306E\u66F8\u304D\u65B9\u3067\u767B\u9332\u3055\u308C\u305F\u5287\u5834\u540D\u3092\u3001\u53F3\u306E\u66F8\u304D\u65B9\u306B\u305D\u308D\u3048\u307E\u3059\u3002\u4ECA\u3042\u308B\u8A18\u9332\u306B\u3082\u3059\u3050\u53CD\u6620\u3057\u307E\u3059\u3002"), aliases.length === 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "12px",
      color: dim
    }
  }, "\u8A00\u3044\u63DB\u3048\u306F\u3042\u308A\u307E\u305B\u3093\u3002"), aliases.map(function (_ref63) {
    var _ref64 = _slicedToArray(_ref63, 2),
      a = _ref64[0],
      b = _ref64[1];
    return /*#__PURE__*/React.createElement("div", {
      key: a,
      style: {
        display: "flex",
        alignItems: "center",
        gap: "6px",
        fontSize: "13px",
        color: "#e8d090",
        padding: "4px 0",
        borderBottom: "1px solid #241a0c"
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        flex: 1,
        minWidth: 0,
        overflowWrap: "anywhere"
      }
    }, a), /*#__PURE__*/React.createElement("span", {
      style: {
        color: dim
      }
    }, "\u2192"), /*#__PURE__*/React.createElement("span", {
      style: {
        flex: 1,
        minWidth: 0,
        overflowWrap: "anywhere"
      }
    }, b), /*#__PURE__*/React.createElement("button", {
      onClick: function onClick() {
        var m = _objectSpread({}, VENUE_ALIASES);
        delete m[a];
        setList("venueAliases", m);
      },
      "aria-label": "".concat(a, "\u306E\u8A00\u3044\u63DB\u3048\u3092\u5916\u3059"),
      style: {
        background: "none",
        border: "none",
        color: "#c09840",
        cursor: "pointer",
        fontSize: "12px",
        padding: "2px 6px"
      }
    }, "\u2715"));
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "minmax(0,1fr) auto minmax(0,1fr)",
      gap: "6px",
      alignItems: "center",
      marginTop: "8px"
    }
  }, /*#__PURE__*/React.createElement("input", {
    value: aliasFrom,
    onChange: function onChange(e) {
      return setAliasFrom(e.target.value);
    },
    placeholder: "\u5225\u306E\u66F8\u304D\u65B9",
    style: input
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      color: dim
    }
  }, "\u2192"), /*#__PURE__*/React.createElement("input", {
    value: aliasTo,
    onChange: function onChange(e) {
      return setAliasTo(e.target.value);
    },
    placeholder: "\u305D\u308D\u3048\u308B\u540D\u524D",
    style: input
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "flex-end",
      marginTop: "6px"
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      var a = aliasFrom.trim(),
        b = aliasTo.trim();
      if (!a || !b || a === b) return;
      setList("venueAliases", _objectSpread(_objectSpread({}, VENUE_ALIASES), {}, _defineProperty({}, a, b)));
      setAliasFrom("");
      setAliasTo("");
      onVenueAliasesChanged && onVenueAliasesChanged();
    },
    style: btn
  }, "\u8FFD\u52A0"))), /*#__PURE__*/React.createElement(SetSub, {
    label: "\u30B8\u30E3\u30F3\u30EB\u306E\u4E00\u89A7",
    resetShown: !isDefault("genres"),
    onReset: function onReset() {
      return resetList("genres");
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      gap: "6px"
    }
  }, GENRES.map(function (g) {
    return /*#__PURE__*/React.createElement(SetChip, {
      key: g,
      label: g,
      onRemove: function onRemove() {
        return removeFrom("genres", [].concat(GENRES), g, "ジャンル");
      }
    }, g);
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "6px",
      marginTop: "8px"
    }
  }, /*#__PURE__*/React.createElement("input", {
    value: newGenre,
    onChange: function onChange(e) {
      return setNewGenre(e.target.value);
    },
    placeholder: "\u30B8\u30E3\u30F3\u30EB\u3092\u8FFD\u52A0",
    style: input,
    onKeyDown: function onKeyDown(e) {
      if (e.key === "Enter") addTo("genres", [].concat(GENRES), newGenre, setNewGenre);
    }
  }), /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      return addTo("genres", [].concat(GENRES), newGenre, setNewGenre);
    },
    style: btn
  }, "\u8FFD\u52A0"))), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "10px 0 0",
      fontSize: "12px",
      color: dim,
      lineHeight: 1.6
    }
  }, "\u4E00\u89A7\u304B\u3089\u5916\u3057\u3066\u3082\u3001\u4ECA\u3042\u308B\u8A18\u9332\u306E\u5287\u5834\u540D\u30FB\u30B8\u30E3\u30F3\u30EB\u306F\u5909\u308F\u308A\u307E\u305B\u3093\u3002")), /*#__PURE__*/React.createElement(SetSection, {
    title: "\u5F79\u8005\u306E\u65E7\u540D",
    note: "\u6539\u540D\u3057\u305F\u5F79\u8005\u306E\u65E7\u540D\u3092\u767B\u9332\u3059\u308B\u3068\u3001\u8A18\u9332\u306F\u5F53\u6642\u306E\u540D\u524D\u306E\u307E\u307E\u3001\u89B3\u305F\u56DE\u6570\u30FB\u5F79\u8005\u30DA\u30FC\u30B8\u30FB\u5F79\u306E\u7D44\u5408\u305B\u30FB\u5199\u771F\u3067\u306F\u540C\u3058\u4EBA\u3068\u3057\u3066\u6271\u3044\u307E\u3059\u3002"
  }, function () {
    var m = actorAliasMap();
    var rows = Object.entries(m).sort(function (a, b) {
      return a[1].localeCompare(b[1], "ja");
    });
    var rawNames = _toConsumableArray(new Set(shows.flatMap(function (s) {
      return s.castTags || [];
    }))).sort(function (a, b) {
      return a.localeCompare(b, "ja");
    });
    var count = function count(n) {
      return shows.filter(function (s) {
        return (s.castTags || []).includes(n);
      }).length;
    };
    var add = function add() {
      var o = plainActorName(oldName.trim()),
        n = plainActorName(newName.trim());
      if (!o || !n || o === n) return;
      if (actorKey(n) === o) {
        alert("\u300C".concat(n, "\u300D\u306F\u3059\u3067\u306B\u300C").concat(o, "\u300D\u306E\u65E7\u540D\u3068\u3057\u3066\u767B\u9332\u3055\u308C\u3066\u3044\u307E\u3059\u3002"));
        return;
      }
      updateSettings({
        actorAliases: _objectSpread(_objectSpread({}, m), {}, _defineProperty({}, o, n))
      });
      setOldName("");
      setNewName("");
      refresh();
    };
    return /*#__PURE__*/React.createElement(React.Fragment, null, rows.length === 0 && /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: "12px",
        color: dim
      }
    }, "\u767B\u9332\u3055\u308C\u305F\u65E7\u540D\u306F\u3042\u308A\u307E\u305B\u3093\u3002"), rows.map(function (_ref65) {
      var _ref66 = _slicedToArray(_ref65, 2),
        o = _ref66[0],
        n = _ref66[1];
      return /*#__PURE__*/React.createElement("div", {
        key: o,
        style: {
          display: "flex",
          alignItems: "center",
          gap: "6px",
          fontSize: "13px",
          color: "#e8d090",
          padding: "4px 0",
          borderBottom: "1px solid #241a0c"
        }
      }, /*#__PURE__*/React.createElement("span", {
        style: {
          flex: 1,
          minWidth: 0,
          overflowWrap: "anywhere"
        }
      }, o, /*#__PURE__*/React.createElement("span", {
        style: {
          color: dim,
          fontSize: "11px"
        }
      }, "\uFF08", count(o), "\u4EF6\uFF09")), /*#__PURE__*/React.createElement("span", {
        style: {
          color: dim
        }
      }, "\u2192"), /*#__PURE__*/React.createElement("span", {
        style: {
          flex: 1,
          minWidth: 0,
          overflowWrap: "anywhere"
        }
      }, n), /*#__PURE__*/React.createElement("button", {
        onClick: function onClick() {
          var x = _objectSpread({}, m);
          delete x[o];
          updateSettings({
            actorAliases: Object.keys(x).length ? x : undefined
          });
          refresh();
        },
        "aria-label": "".concat(o, "\u306E\u65E7\u540D\u306E\u767B\u9332\u3092\u5916\u3059"),
        style: {
          background: "none",
          border: "none",
          color: "#c09840",
          cursor: "pointer",
          fontSize: "12px",
          padding: "2px 6px"
        }
      }, "\u2715"));
    }), /*#__PURE__*/React.createElement("datalist", {
      id: "actor-raw-names"
    }, rawNames.map(function (n) {
      return /*#__PURE__*/React.createElement("option", {
        key: n,
        value: n
      });
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "grid",
        gridTemplateColumns: "minmax(0,1fr) auto minmax(0,1fr)",
        gap: "6px",
        alignItems: "center",
        marginTop: "8px"
      }
    }, /*#__PURE__*/React.createElement("input", {
      value: oldName,
      onChange: function onChange(e) {
        return setOldName(e.target.value);
      },
      placeholder: "\u65E7\u540D\uFF08\u4F8B\uFF1A\u8A18\u9332\u306B\u3042\u308B\u540D\u524D\uFF09",
      list: "actor-raw-names",
      "aria-label": "\u65E7\u540D",
      style: input
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        color: dim
      }
    }, "\u2192"), /*#__PURE__*/React.createElement("input", {
      value: newName,
      onChange: function onChange(e) {
        return setNewName(e.target.value);
      },
      placeholder: "\u4ECA\u306E\u540D\u524D",
      list: "actor-raw-names",
      "aria-label": "\u4ECA\u306E\u540D\u524D",
      style: input
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        justifyContent: "flex-end",
        marginTop: "6px"
      }
    }, /*#__PURE__*/React.createElement("button", {
      onClick: add,
      style: btn
    }, "\u8FFD\u52A0")));
  }()), /*#__PURE__*/React.createElement(SetSection, {
    title: "\u30C7\u30FC\u30BF",
    note: "\u8A18\u9332\u30FB\u5F79\u8005\u306E\u5199\u771F\u30FB\u6F14\u76EE\u306E\u30A2\u30A4\u30B3\u30F3\u3068\u8272\u30FB\u3053\u306E\u8A2D\u5B9A\u3092\u3001\u307E\u3068\u3081\u3066\u30D5\u30A1\u30A4\u30EB\u306B\u4FDD\u5B58\u30FB\u5FA9\u5143\u3067\u304D\u307E\u3059\u3002"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gap: "8px"
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: onBackup,
    style: _objectSpread(_objectSpread({}, btn), {}, {
      textAlign: "left",
      padding: "10px 12px"
    })
  }, "\uD83D\uDCBE \u30D0\u30C3\u30AF\u30A2\u30C3\u30D7\u3092\u4FDD\u5B58"), /*#__PURE__*/React.createElement("label", {
    style: _objectSpread(_objectSpread({}, btn), {}, {
      textAlign: "left",
      padding: "10px 12px",
      display: "block"
    })
  }, "\uD83D\uDCC2 \u30D5\u30A1\u30A4\u30EB\u304B\u3089\u5FA9\u5143\uFF08\u4ECA\u306E\u30C7\u30FC\u30BF\u306F\u4E0A\u66F8\u304D\u3055\u308C\u307E\u3059\uFF09", /*#__PURE__*/React.createElement("input", {
    type: "file",
    accept: ".json",
    onChange: onRestore,
    style: {
      display: "none"
    }
  })), /*#__PURE__*/React.createElement("button", {
    onClick: onPaste,
    "aria-label": "\u8CBC\u308A\u4ED8\u3051\u3067\u8AAD\u307F\u8FBC\u307F",
    style: _objectSpread(_objectSpread({}, btn), {}, {
      textAlign: "left",
      padding: "10px 12px"
    })
  }, "\uD83D\uDCCB \u8CBC\u308A\u4ED8\u3051\u3067\u8AAD\u307F\u8FBC\u307F")), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "10px 0 0",
      fontSize: "13px",
      color: lastBackupDays() === null || lastBackupDays() >= BACKUP_REMIND_DAYS ? "#e8a050" : "#c09840"
    }
  }, "\u6700\u7D42\u30D0\u30C3\u30AF\u30A2\u30C3\u30D7\uFF1A", backupAgeText(lastBackupDays())), isIOSBrowserTab() && /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "6px 0 0",
      fontSize: "12px",
      color: dim,
      lineHeight: 1.6
    }
  }, "Safari \u3067\u958B\u3044\u3066\u3044\u308B\u5834\u5408\u3001\u3057\u3070\u3089\u304F\u958B\u304B\u306A\u3044\u3068\u30B5\u30A4\u30C8\u306E\u30C7\u30FC\u30BF\u304C\u6D88\u3055\u308C\u308B\u3053\u3068\u304C\u3042\u308A\u307E\u3059\u3002\u5171\u6709\u30DC\u30BF\u30F3\u304B\u3089\u300C\u30DB\u30FC\u30E0\u753B\u9762\u306B\u8FFD\u52A0\u300D\u3057\u3066\u4F7F\u3046\u3068\u5B89\u5FC3\u3067\u3059\u3002"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "10px 0 0",
      fontSize: "12px",
      color: dim
    }
  }, "\u3053\u306E\u7AEF\u672B\u3067\u4F7F\u3063\u3066\u3044\u308B\u5BB9\u91CF\uFF1A\u7D04", usage >= 1024 ? "".concat((usage / 1024).toFixed(1), "MB") : "".concat(usage, "KB"), "\uFF08\u30D6\u30E9\u30A6\u30B6\u306E\u4E0A\u9650\u306F\u304A\u3088\u305D5MB\uFF09"))));
}
function App() {
  var _useState55 = useState([]),
    _useState56 = _slicedToArray(_useState55, 2),
    shows = _useState56[0],
    setShows = _useState56[1];
  var _useState57 = useState("upcoming"),
    _useState58 = _slicedToArray(_useState57, 2),
    view = _useState58[0],
    setView = _useState58[1];
  var _useState59 = useState(null),
    _useState60 = _slicedToArray(_useState59, 2),
    modal = _useState60[0],
    setModal = _useState60[1];
  var _useState61 = useState("全て"),
    _useState62 = _slicedToArray(_useState61, 2),
    filter = _useState62[0],
    setFilter = _useState62[1];
  var _useState63 = useState(new Date()),
    _useState64 = _slicedToArray(_useState63, 2),
    calMonth = _useState64[0],
    setCalMonth = _useState64[1];
  var _useState65 = useState(""),
    _useState66 = _slicedToArray(_useState65, 2),
    pastQuery = _useState66[0],
    setPastQuery = _useState66[1];
  var _useState67 = useState(null),
    _useState68 = _slicedToArray(_useState67, 2),
    calDay = _useState68[0],
    setCalDay = _useState68[1];
  var _useState69 = useState(null),
    _useState70 = _slicedToArray(_useState69, 2),
    selectedActor = _useState70[0],
    setSelectedActor = _useState70[1];
  var _useState71 = useState(SETTINGS.displayMode === "card" ? "card" : "list"),
    _useState72 = _slicedToArray(_useState71, 2),
    displayMode = _useState72[0],
    setDisplayModeState = _useState72[1];
  // 一覧の表示（リスト／カード）は設定に覚えておく
  var setDisplayMode = function setDisplayMode(m) {
    setDisplayModeState(m);
    updateSettings({
      displayMode: m
    });
  };
  var _useState73 = useState(false),
    _useState74 = _slicedToArray(_useState73, 2),
    settingsOpen = _useState74[0],
    setSettingsOpen = _useState74[1];
  var _useState75 = useState(0),
    _useState76 = _slicedToArray(_useState75, 2),
    backupTick = _useState76[0],
    setBackupTick = _useState76[1];
  var _useState77 = useState(0),
    _useState78 = _slicedToArray(_useState77, 2),
    setSettingsVersion = _useState78[1];
  var _useState79 = useState(false),
    _useState80 = _slicedToArray(_useState79, 2),
    pasteOpen = _useState80[0],
    setPasteOpen = _useState80[1];
  var _useState81 = useState(0),
    _useState82 = _slicedToArray(_useState81, 2),
    photoVersion = _useState82[0],
    setPhotoVersion = _useState82[1];
  var _useState83 = useState(""),
    _useState84 = _slicedToArray(_useState83, 2),
    pasteText = _useState84[0],
    setPasteText = _useState84[1];
  var _useState85 = useState("title"),
    _useState86 = _slicedToArray(_useState85, 2),
    statsTab = _useState86[0],
    setStatsTab = _useState86[1];
  var _useState87 = useState(""),
    _useState88 = _slicedToArray(_useState87, 2),
    actorSearch = _useState88[0],
    setActorSearch = _useState88[1];
  var _useState89 = useState(null),
    _useState90 = _slicedToArray(_useState89, 2),
    openTitle = _useState90[0],
    setOpenTitle = _useState90[1];
  var _useState91 = useState(null),
    _useState92 = _slicedToArray(_useState91, 2),
    detailTitle = _useState92[0],
    setDetailTitle = _useState92[1];
  var _useState93 = useState(null),
    _useState94 = _slicedToArray(_useState93, 2),
    detailShow = _useState94[0],
    setDetailShow = _useState94[1];
  var _useState95 = useState(0),
    _useState96 = _slicedToArray(_useState95, 2),
    setIconVersion = _useState96[1];

  // 画面の上に重ねる画面（登録・詳細など）を開いている間は、後ろのページをスクロールさせない
  var overlayOpen = !!(modal || detailTitle || detailShow || pasteOpen || settingsOpen);
  useEffect(function () {
    if (!overlayOpen) return;
    var y = window.scrollY;
    var b = document.body.style;
    var prev = {
      position: b.position,
      top: b.top,
      left: b.left,
      right: b.right,
      width: b.width
    };
    Object.assign(b, {
      position: "fixed",
      top: "-".concat(y, "px"),
      left: "0",
      right: "0",
      width: "100%"
    });
    return function () {
      Object.assign(b, prev);
      window.scrollTo(0, y);
    };
  }, [overlayOpen]);
  useEffect(function () {
    try {
      var s = localStorage.getItem(STORAGE_KEY);
      if (s) {
        var a = normalizeShowsActors(JSON.parse(s));
        var b = moveTitleEmojiToIcons(a.arr);
        var c = normalizeVenues(b.arr);
        setShows(c.arr);
        if (a.changed || b.changed || c.changed) localStorage.setItem(STORAGE_KEY, JSON.stringify(c.arr));
      }
    } catch (e) {}
  }, []);
  var backup = function backup() {
    // 記録・役者の写真・演目アイコンをまとめて1つのJSONに
    var json = JSON.stringify({
      app: "観劇帖",
      version: 2,
      shows: shows,
      photos: collectAllPhotos(),
      titleIcons: TITLE_ICONS,
      settings: SETTINGS
    }, null, 2);
    var blob = new Blob([json], {
      type: "application/json"
    });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    var date = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = "\u89B3\u5287\u5E16_backup_".concat(date, ".json");
    a.click();
    URL.revokeObjectURL(url);
    markBackedUp();
    setBackupTick(function (t) {
      return t + 1;
    });
  };
  var restore = function restore(e) {
    var file = e.target.files[0];
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function (ev) {
      try {
        var raw = JSON.parse(ev.target.result);
        // 古いバックアップは記録の配列だけ。新しいものは {shows, photos, titleIcons}
        var data = Array.isArray(raw) ? raw : raw && Array.isArray(raw.shows) ? raw.shows : null;
        if (!data) throw new Error();
        var photos = !Array.isArray(raw) && raw.photos && _typeof(raw.photos) === "object" ? raw.photos : null;
        var nPhoto = photos ? Object.keys(photos).length : 0;
        var msg = "".concat(data.length, "\u4EF6\u306E\u8A18\u9332").concat(nPhoto ? "\u3068".concat(nPhoto, "\u4EBA\u5206\u306E\u5199\u771F") : "", "\u3092\u5FA9\u5143\u3057\u307E\u3059\u3002\u73FE\u5728\u306E\u30C7\u30FC\u30BF\u306F\u4E0A\u66F8\u304D\u3055\u308C\u307E\u3059\u3002") + (photos ? "" : "\n（このバックアップには写真が入っていないので、今ある写真はそのまま残ります）") + "\nよろしいですか？";
        if (window.confirm(msg)) {
          var failed = 0;
          if (photos) failed = writeAllPhotos(photos, true);
          if (!Array.isArray(raw) && raw.titleIcons && _typeof(raw.titleIcons) === "object") {
            saveTitleIcons(_objectSpread({}, raw.titleIcons));
            setIconVersion(function (v) {
              return v + 1;
            });
          }
          if (!Array.isArray(raw) && raw.settings && _typeof(raw.settings) === "object" && !Array.isArray(raw.settings)) {
            saveSettings(raw.settings);
            setDisplayModeState(SETTINGS.displayMode === "card" ? "card" : "list");
            setSettingsVersion(function (v) {
              return v + 1;
            });
          }
          persist(normalizeVenues(moveTitleEmojiToIcons(normalizeShowsActors(data).arr).arr).arr);
          setPhotoVersion(function (v) {
            return v + 1;
          });
          alert(failed ? "\u5FA9\u5143\u3057\u307E\u3057\u305F\u3002\u305F\u3060\u3057".concat(failed, "\u4EBA\u5206\u306E\u5199\u771F\u306F\u3001\u7AEF\u672B\u306E\u4FDD\u5B58\u5BB9\u91CF\u304C\u3044\u3063\u3071\u3044\u3067\u623B\u305B\u307E\u305B\u3093\u3067\u3057\u305F\u3002") : "復元しました！");
        }
      } catch (_unused) {
        alert("ファイルの形式が正しくありません。");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  // 貼り付けた記録を読み込む：同じidは項目を上書き、新しいidは追加。消すことはしない
  var pastePlan = function () {
    var t = pasteText.trim();
    if (!t) return null;
    var data;
    try {
      data = JSON.parse(t);
    } catch (_unused2) {
      return {
        error: "形式が正しくありません。コピーした文章をそのまま貼り付けてください。"
      };
    }
    if (data && !Array.isArray(data) && Array.isArray(data.shows)) data = data.shows;
    if (!Array.isArray(data)) data = [data];
    var ids = new Set(shows.map(function (s) {
      return s.id;
    }));
    var upd = [],
      add = [];
    var bad = 0;
    data.forEach(function (x) {
      if (!x || _typeof(x) !== "object") {
        bad++;
        return;
      }
      if (x.id != null && ids.has(x.id)) upd.push(x);else if (x.title && x.date) add.push(x);else bad++;
    });
    if (!upd.length && !add.length) return {
      error: "読み込める記録がありません。"
    };
    return {
      upd: upd,
      add: add,
      bad: bad
    };
  }();
  var applyPaste = function applyPaste() {
    if (!pastePlan || pastePlan.error) return;
    var byId = new Map(pastePlan.upd.map(function (x) {
      return [x.id, x];
    }));
    var next = shows.map(function (s) {
      return byId.has(s.id) ? _objectSpread(_objectSpread({}, s), byId.get(s.id)) : s;
    });
    next = [].concat(_toConsumableArray(next), _toConsumableArray(pastePlan.add.map(function (x, i) {
      return _objectSpread(_objectSpread({
        castTags: [],
        memo: "",
        eventType: "show"
      }, x), {}, {
        id: x.id != null && !next.some(function (s) {
          return s.id === x.id;
        }) ? x.id : Date.now() + i
      });
    })));
    persist(normalizeVenues(moveTitleEmojiToIcons(normalizeShowsActors(next).arr).arr).arr);
    setPasteOpen(false);
    setPasteText("");
  };
  var persist = function persist(arr) {
    setShows(arr);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(arr));
    } catch (e) {}
  };
  var handleSave = function handleSave(form) {
    if (modal === "new" || !form.id) persist([].concat(_toConsumableArray(shows), [_objectSpread(_objectSpread({}, form), {}, {
      id: Date.now()
    })]));else persist(shows.map(function (s) {
      return s.id === form.id ? form : s;
    }));
    setModal(null);
  };
  var handleDelete = function handleDelete(id) {
    if (window.confirm("この公演を削除しますか？")) persist(shows.filter(function (s) {
      return s.id !== id;
    }));
  };
  var handleDuplicate = function handleDuplicate(show) {
    setModal(_objectSpread(_objectSpread({}, show), {}, {
      id: null,
      date: "",
      time: "",
      seatFloor: "",
      seatRow: "",
      seatBlock: "",
      seatNum: "",
      rating: 0,
      memo: ""
    }));
  };
  var selectActor = function selectActor(name) {
    setSelectedActor(actorKey(name));
    setView("actor");
    setActorSearch("");
  };
  var today = new Date(new Date().toDateString());
  var upcoming = shows.filter(function (s) {
    return new Date(s.date) >= today;
  }).sort(function (a, b) {
    return new Date(a.date) - new Date(b.date);
  });
  var past = shows.filter(function (s) {
    return new Date(s.date) < today && (s.eventType || "show") === "show";
  }).sort(function (a, b) {
    return new Date(b.date) - new Date(a.date);
  });
  var genres = ["全て"].concat(_toConsumableArray(GENRES.filter(function (g) {
    return shows.some(function (s) {
      return s.genre === g;
    });
  })));
  var filtered = function filtered(list) {
    return filter === "全て" ? list : list.filter(function (s) {
      return s.genre === filter;
    });
  };
  var yr = calMonth.getFullYear(),
    mo = calMonth.getMonth();
  var firstDay = new Date(yr, mo, 1).getDay(),
    dim = new Date(yr, mo + 1, 0).getDate();
  var calDays = Array.from({
    length: firstDay + dim
  }, function (_, i) {
    return i >= firstDay ? i - firstDay + 1 : null;
  });
  var inMonth = shows.filter(function (s) {
    var d = new Date(s.date);
    return d.getFullYear() === yr && d.getMonth() === mo;
  });
  var actorData = selectedActor ? function () {
    var all = shows.filter(function (s) {
      return showHasActor(s, selectedActor);
    });
    var pastS = all.filter(function (s) {
      return new Date(s.date) < today;
    });
    var upS = all.filter(function (s) {
      return new Date(s.date) >= today;
    });
    return {
      all: all.sort(function (a, b) {
        return new Date(b.date) - new Date(a.date);
      }),
      pastS: pastS,
      upS: upS
    };
  }() : null;
  var tabStyle = function tabStyle(active) {
    return {
      padding: "5px 0",
      textAlign: "center",
      cursor: "pointer",
      background: active ? "linear-gradient(135deg,#8a6520,#c9a84c)" : "none",
      border: active ? "none" : "1px solid #2a2010",
      color: active ? "#1a1008" : "#b08838",
      fontSize: "13px",
      letterSpacing: "1px"
    };
  };
  var empty = function empty(msg, icon) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        textAlign: "center",
        padding: "60px 20px",
        color: "#9a8060",
        fontSize: "14px",
        letterSpacing: "2px"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: "32px",
        marginBottom: "12px"
      }
    }, icon), msg);
  };

  // 鑑賞済は1回分の詳細カード、予定は演目詳細を開く
  var showList = function showList(list) {
    return /*#__PURE__*/React.createElement("div", {
      style: displayMode === "card" ? {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill,minmax(240px,1fr))",
        gap: "10px"
      } : {
        display: "grid",
        gridTemplateColumns: "minmax(0,1fr)",
        gap: "0"
      }
    }, list.map(function (s) {
      return /*#__PURE__*/React.createElement(ShowCard, {
        key: s.id,
        show: s,
        onEdit: setModal,
        onDelete: handleDelete,
        onTitleClick: setDetailTitle,
        onShowClick: setDetailShow,
        onActorClick: selectActor,
        onDuplicate: handleDuplicate,
        cardMode: displayMode === "card"
      });
    }));
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      minHeight: "100vh",
      background: "radial-gradient(ellipse at top,#1a1005 0%,#0d0900 60%)"
    }
  }, /*#__PURE__*/React.createElement("header", {
    id: "app-header",
    style: {
      padding: "6px 12px 0",
      paddingTop: "20px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: "800px",
      margin: "0 auto"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      marginBottom: "8px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "baseline",
      gap: "7px"
    }
  }, /*#__PURE__*/React.createElement("h1", {
    style: {
      margin: 0,
      fontSize: "18px",
      letterSpacing: "2px",
      fontWeight: "700",
      fontStyle: "italic",
      color: "#e8c55a"
    }
  }, "\u89B3\u5287\u5E16"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "9px",
      letterSpacing: "2px",
      color: "#b8903a"
    }
  }, "JOURNAL")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "6px",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      return setModal("new");
    },
    style: {
      padding: "4px 10px",
      background: "linear-gradient(135deg,#8a6520,#c9a84c)",
      border: "none",
      color: "#1a1008",
      cursor: "pointer",
      fontSize: "12px",
      letterSpacing: "0.5px",
      fontWeight: "700"
    }
  }, "\uFF0B \u8FFD\u52A0"), /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      return setSettingsOpen(true);
    },
    title: "\u8A2D\u5B9A",
    "aria-label": "\u8A2D\u5B9A",
    style: {
      padding: "4px 9px",
      background: "none",
      border: "1px solid #3a2e1e",
      color: "#c09840",
      cursor: "pointer",
      fontSize: "14px"
    }
  }, "\u2699"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(6,1fr)",
      gap: "4px",
      paddingBottom: "10px"
    }
  }, [["upcoming", "予定"], ["past", "鑑賞済"], ["runs", "演目"], ["calendar", "暦"], ["actor", "役者"], ["stats", "統計"]].map(function (_ref67) {
    var _ref68 = _slicedToArray(_ref67, 2),
      k = _ref68[0],
      l = _ref68[1];
    return /*#__PURE__*/React.createElement("button", {
      key: k,
      onClick: function onClick() {
        setView(k);
        if (k !== "actor") setSelectedActor(null);
      },
      style: tabStyle(view === k)
    }, l);
  })))), /*#__PURE__*/React.createElement("main", {
    id: "main-content",
    style: {
      maxWidth: "800px",
      margin: "0 auto",
      padding: "16px"
    }
  }, view !== "calendar" && view !== "actor" && view !== "stats" && view !== "runs" && /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      flexWrap: "wrap",
      gap: "8px",
      marginBottom: "14px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "6px",
      flexWrap: "wrap"
    }
  }, genres.length > 1 && genres.map(function (g) {
    return /*#__PURE__*/React.createElement("button", {
      key: g,
      onClick: function onClick() {
        return setFilter(g);
      },
      style: {
        padding: "3px 12px",
        background: filter === g ? "#3a2a10" : "none",
        border: "1px solid ".concat(filter === g ? "#8a6520" : "#2a2010"),
        color: filter === g ? "#e8c55a" : "#b08838",
        cursor: "pointer",
        fontSize: "12px",
        letterSpacing: "1px"
      }
    }, g);
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "4px"
    }
  }, [["list", "☰"], ["card", "⊞"]].map(function (_ref69) {
    var _ref70 = _slicedToArray(_ref69, 2),
      m = _ref70[0],
      icon = _ref70[1];
    return /*#__PURE__*/React.createElement("button", {
      key: m,
      onClick: function onClick() {
        return setDisplayMode(m);
      },
      style: {
        padding: "3px 10px",
        background: displayMode === m ? "#3a2a10" : "none",
        border: "1px solid ".concat(displayMode === m ? "#8a6520" : "#2a2010"),
        color: displayMode === m ? "#e8c55a" : "#c09840",
        cursor: "pointer",
        fontSize: "13px"
      }
    }, icon);
  }))), view === "upcoming" && backupTick >= 0 && backupReminderDue(shows.length) && function () {
    var d = lastBackupDays();
    return /*#__PURE__*/React.createElement("div", {
      role: "status",
      style: {
        display: "flex",
        alignItems: "center",
        gap: "8px",
        flexWrap: "wrap",
        margin: "0 0 10px",
        padding: "10px 12px",
        border: "1px solid #5a4520",
        borderRadius: "6px",
        background: "#1c1608",
        fontSize: "13px",
        color: "#d4b87a"
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        flex: "1 1 180px",
        lineHeight: 1.5
      }
    }, d === null ? "まだバックアップがありません。" : "\u6700\u5F8C\u306E\u30D0\u30C3\u30AF\u30A2\u30C3\u30D7\u304B\u3089".concat(d, "\u65E5\u305F\u3061\u307E\u3057\u305F\u3002"), isIOSBrowserTab() && /*#__PURE__*/React.createElement("span", {
      style: {
        display: "block",
        fontSize: "11px",
        color: "#a88a58"
      }
    }, "Safari \u306F\u3057\u3070\u3089\u304F\u958B\u304B\u306A\u3044\u30B5\u30A4\u30C8\u306E\u30C7\u30FC\u30BF\u3092\u6D88\u3059\u3053\u3068\u304C\u3042\u308A\u307E\u3059\u3002\u30DB\u30FC\u30E0\u753B\u9762\u306B\u8FFD\u52A0\u3059\u308B\u3068\u5B89\u5FC3\u3067\u3059\u3002")), /*#__PURE__*/React.createElement("span", {
      style: {
        display: "flex",
        gap: "8px"
      }
    }, /*#__PURE__*/React.createElement("button", {
      onClick: backup,
      style: {
        padding: "6px 12px",
        fontSize: "13px",
        cursor: "pointer",
        borderRadius: "4px",
        background: "linear-gradient(135deg,#8a6520,#c9a84c)",
        border: "none",
        color: "#1a1008",
        fontWeight: "700"
      }
    }, "\uD83D\uDCBE \u4ECA\u3059\u3050\u4FDD\u5B58"), /*#__PURE__*/React.createElement("button", {
      onClick: function onClick() {
        snoozeBackupReminder();
        setBackupTick(function (t) {
          return t + 1;
        });
      },
      style: {
        padding: "6px 10px",
        fontSize: "12px",
        cursor: "pointer",
        background: "none",
        border: "1px solid #3a2e1e",
        color: "#a88a58",
        borderRadius: "4px"
      }
    }, "\u3042\u3068\u3067")));
  }(), view === "upcoming" && (filtered(upcoming).length === 0 ? empty("予定している公演はありません", "🎭") : showList(filtered(upcoming))), view === "past" && function () {
    var all = filtered(past);
    if (all.length === 0) return empty("鑑賞済みの記録はありません", "📖");
    var q = pastQuery.trim().toLowerCase().replace(/[\s　]+/g, "");
    var hit = function hit(s) {
      return !q || [s.title, showVenue(s), s.memo].concat(_toConsumableArray(s.castTags || []), _toConsumableArray((s.castTags || []).map(actorKey)), _toConsumableArray(Object.values(s.castRoles || {}))).some(function (v) {
        return v && String(v).toLowerCase().replace(/[\s　]+/g, "").includes(q);
      });
    };
    var list = all.filter(hit);
    var years = [];
    list.forEach(function (s) {
      var y = s.date.slice(0, 4);
      var last = years[years.length - 1];
      if (last && last.y === y) last.items.push(s);else years.push({
        y: y,
        items: [s]
      });
    });
    return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        position: "relative",
        marginBottom: "10px"
      }
    }, /*#__PURE__*/React.createElement("input", {
      type: "search",
      value: pastQuery,
      onChange: function onChange(e) {
        return setPastQuery(e.target.value);
      },
      "aria-label": "\u9451\u8CDE\u6E08\u3092\u691C\u7D22",
      placeholder: "\u6F14\u76EE\u30FB\u5287\u5834\u30FB\u5F79\u8005\u30FB\u5F79\u540D\u3067\u63A2\u3059",
      style: {
        width: "100%",
        boxSizing: "border-box",
        background: "#110d05",
        border: "1px solid #3a2e1e",
        borderRadius: "4px",
        color: "#d4b87a",
        padding: "9px 12px",
        fontSize: "16px",
        outline: "none"
      }
    })), q && /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: "12px",
        color: "#b08838",
        margin: "0 0 8px"
      }
    }, list.length, "\u4EF6 \u898B\u3064\u304B\u308A\u307E\u3057\u305F"), list.length === 0 ? empty("見つかりませんでした", "🔍") : years.map(function (_ref71) {
      var y = _ref71.y,
        items = _ref71.items;
      return /*#__PURE__*/React.createElement("div", {
        key: y,
        style: {
          marginBottom: "14px"
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          display: "flex",
          alignItems: "baseline",
          gap: "10px",
          margin: "4px 0 6px",
          padding: "6px 2px",
          borderBottom: "1px solid #3a2e1e"
        }
      }, /*#__PURE__*/React.createElement("span", {
        style: {
          fontSize: "16px",
          fontWeight: "700",
          color: "#e8c55a",
          letterSpacing: "2px"
        }
      }, y, "\u5E74"), /*#__PURE__*/React.createElement("span", {
        style: {
          fontSize: "12px",
          color: "#b08838"
        }
      }, items.length, "\u56DE")), showList(items));
    }));
  }(), view === "runs" && /*#__PURE__*/React.createElement(RunsView, {
    shows: shows,
    today: today,
    onEdit: setModal,
    onTitleClick: setDetailTitle,
    onAdd: function onAdd(r) {
      return setModal(_objectSpread(_objectSpread({}, emptyForm), {}, {
        id: null,
        title: r.title,
        eventType: "sale",
        venueType: r.venueType || "shiki",
        venueShiki: r.venueShiki || SHIKI_NAMES[0],
        venueOther: r.venueOther || ""
      }));
    }
  }), view === "actor" && /*#__PURE__*/React.createElement("div", null, !selectedActor ? /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: "12px"
    }
  }, /*#__PURE__*/React.createElement("input", {
    value: actorSearch || "",
    onChange: function onChange(e) {
      return setActorSearch(e.target.value);
    },
    placeholder: "\u5F79\u8005\u540D\u3092\u691C\u7D22...",
    style: {
      width: "100%",
      background: "#110d05",
      border: "1px solid #3a2e1e",
      borderRadius: "2px",
      color: "#d4b87a",
      padding: "8px 12px",
      fontSize: "14px",
      outline: "none",
      boxSizing: "border-box"
    }
  })), collectActors(shows).length === 0 ? empty("公演に役者を登録するとここに表示されます", "🎭") : /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "4px"
    }
  }, collectActors(shows).map(function (name) {
    return {
      name: name,
      cnt: shows.filter(function (s) {
        return showHasActor(s, name);
      }).length
    };
  }).sort(function (a, b) {
    return b.cnt - a.cnt;
  }).filter(function (_ref72) {
    var name = _ref72.name;
    return !actorSearch || name.includes(actorSearch);
  }).map(function (_ref73) {
    var name = _ref73.name,
      cnt = _ref73.cnt;
    return /*#__PURE__*/React.createElement("button", {
      key: name,
      onClick: function onClick() {
        return setSelectedActor(name);
      },
      style: {
        padding: "7px 10px",
        background: "#1e1608",
        border: "1px solid #3a2e1e",
        color: "#e8c55a",
        cursor: "pointer",
        fontSize: "14px",
        textAlign: "left",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "6px",
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        overflow: "hidden",
        textOverflow: "ellipsis",
        whiteSpace: "nowrap",
        flex: 1
      }
    }, name), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: "10px",
        color: "#c09848",
        background: "#110d05",
        padding: "1px 6px",
        borderRadius: "8px",
        fontFamily: "monospace",
        flexShrink: 0
      }
    }, cnt));
  }))) : /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      return setSelectedActor(null);
    },
    style: {
      background: "none",
      border: "1px solid #3a2e1e",
      color: "#c4a84a",
      cursor: "pointer",
      padding: "5px 14px",
      fontSize: "13px",
      letterSpacing: "1px",
      marginBottom: "20px"
    }
  }, "\u2039 \u5F79\u8005\u4E00\u89A7"), /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: "20px",
      paddingBottom: "16px",
      borderBottom: "1px solid #3a2810"
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "0 0 2px",
      fontSize: "10px",
      letterSpacing: "4px",
      color: "#c09840"
    }
  }, "ACTOR"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: "12px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: "14px"
    }
  }, /*#__PURE__*/React.createElement(ActorPhoto, {
    key: photoVersion,
    name: selectedActor
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: 0,
      fontSize: "26px",
      fontWeight: "700",
      fontStyle: "italic",
      color: "#e8d5a0",
      letterSpacing: "2px"
    }
  }, selectedActor), actorData && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "13px",
      color: "#b08838",
      letterSpacing: "1px",
      marginTop: "4px"
    }
  }, /*#__PURE__*/React.createElement("span", null, "\u9451\u8CDE\u6E08 ", actorData.pastS.length, "\u672C"), actorData.upS.length > 0 && /*#__PURE__*/React.createElement("span", {
    style: {
      color: "#c8a848",
      marginLeft: "10px"
    }
  }, "\u4E88\u5B9A ", actorData.upS.length, "\u672C")), actorData && actorData.pastS.length > 0 && function () {
    // 鑑賞済みの演目ごとの回数（多い順）。例：❄️10 👻5
    var by = {};
    actorData.pastS.forEach(function (s) {
      by[s.title] = (by[s.title] || 0) + 1;
    });
    return /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        flexWrap: "wrap",
        gap: "2px 10px",
        marginTop: "3px",
        fontSize: "12px",
        color: "#c8a860"
      }
    }, Object.entries(by).sort(function (a, b) {
      return b[1] - a[1];
    }).map(function (_ref74) {
      var _ref75 = _slicedToArray(_ref74, 2),
        t = _ref75[0],
        n = _ref75[1];
      return /*#__PURE__*/React.createElement("span", {
        key: t,
        title: t,
        "aria-label": "".concat(t, " ").concat(n, "\u56DE"),
        style: {
          whiteSpace: "nowrap"
        }
      }, /*#__PURE__*/React.createElement("span", {
        style: {
          fontSize: "13px",
          marginRight: "2px"
        }
      }, getShowEmoji(t)), n);
    }));
  }())), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "4px",
      flexShrink: 0
    }
  }, [["list", "☰"], ["card", "⊞"]].map(function (_ref76) {
    var _ref77 = _slicedToArray(_ref76, 2),
      m = _ref77[0],
      icon = _ref77[1];
    return /*#__PURE__*/React.createElement("button", {
      key: m,
      onClick: function onClick() {
        return setDisplayMode(m);
      },
      style: {
        padding: "3px 10px",
        background: displayMode === m ? "#3a2a10" : "none",
        border: "1px solid ".concat(displayMode === m ? "#8a6520" : "#2a2010"),
        color: displayMode === m ? "#e8c55a" : "#c09840",
        cursor: "pointer",
        fontSize: "13px"
      }
    }, icon);
  })))), /*#__PURE__*/React.createElement("div", {
    style: displayMode === "card" ? {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill,minmax(240px,1fr))",
      gap: "10px"
    } : {
      display: "grid",
      gap: "0"
    }
  }, ((actorData === null || actorData === void 0 ? void 0 : actorData.all) || []).map(function (s) {
    return /*#__PURE__*/React.createElement(ShowCard, {
      key: s.id,
      show: s,
      onEdit: setModal,
      onDelete: handleDelete,
      onShowClick: setDetailShow,
      focusActor: selectedActor,
      onActorClick: selectActor,
      onDuplicate: handleDuplicate,
      cardMode: displayMode === "card",
      readonly: true
    });
  })))), view === "calendar" && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: "14px"
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      return setCalMonth(new Date(yr, mo - 1));
    },
    style: {
      background: "none",
      border: "1px solid #3a2e1e",
      color: "#c4a84a",
      cursor: "pointer",
      padding: "4px 12px",
      fontSize: "16px"
    }
  }, "\u2039"), /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: 0,
      fontSize: "18px",
      letterSpacing: "3px",
      color: "#e8c55a"
    }
  }, yr, "\u5E74 ", mo + 1, "\u6708"), /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      return setCalMonth(new Date(yr, mo + 1));
    },
    style: {
      background: "none",
      border: "1px solid #3a2e1e",
      color: "#c4a84a",
      cursor: "pointer",
      padding: "4px 12px",
      fontSize: "16px"
    }
  }, "\u203A")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(7,1fr)",
      gap: "2px",
      marginBottom: "2px"
    }
  }, ["日", "月", "火", "水", "木", "金", "土"].map(function (d, i) {
    return /*#__PURE__*/React.createElement("div", {
      key: d,
      style: {
        textAlign: "center",
        fontSize: "10px",
        color: i === 0 ? "#e07070" : i === 6 ? "#6a9ad8" : "#c0a060",
        padding: "6px 0",
        fontWeight: "600"
      }
    }, d);
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(7,1fr)",
      gap: "2px"
    }
  }, calDays.map(function (day, i) {
    if (!day) return /*#__PURE__*/React.createElement("div", {
      key: "e-".concat(i)
    });
    var ds = "".concat(yr, "-").concat(String(mo + 1).padStart(2, "0"), "-").concat(String(day).padStart(2, "0"));
    var ds2 = inMonth.filter(function (s) {
      return s.date === ds;
    });
    var now = new Date();
    var todayStr = "".concat(now.getFullYear(), "-").concat(String(now.getMonth() + 1).padStart(2, "0"), "-").concat(String(now.getDate()).padStart(2, "0"));
    var isT = ds === todayStr;
    var dow = (firstDay + day - 1) % 7;
    var isSel = calDay === ds;
    var tapDay = function tapDay() {
      if (ds2.length === 0) {
        setCalDay(null);
        setModal(_objectSpread(_objectSpread({}, emptyForm), {}, {
          venueShiki: SHIKI_NAMES[0] || "",
          genre: GENRES.includes("ミュージカル") ? "ミュージカル" : GENRES[0] || "",
          date: ds
        }));
        return;
      }
      if (ds2.length === 1) {
        setCalDay(null);
        var s = ds2[0];
        (s.eventType || "show") === "show" ? setDetailShow(s) : setModal(s);
        return;
      }
      setCalDay(isSel ? null : ds);
    };
    return /*#__PURE__*/React.createElement("div", {
      key: day,
      onClick: tapDay,
      role: "button",
      "aria-label": "".concat(mo + 1, "\u6708").concat(day, "\u65E5").concat(ds2.length ? "\uFF08".concat(ds2.length, "\u4EF6\uFF09") : "（予定なし・追加）"),
      style: {
        background: isSel ? "rgba(201,168,76,0.18)" : isT ? "rgba(201,168,76,0.1)" : "rgba(255,255,255,0.02)",
        border: isSel || isT ? "1px solid #c9a84c" : "1px solid #1e1808",
        minHeight: "60px",
        padding: "4px",
        cursor: "pointer",
        minWidth: 0,
        overflow: "hidden"
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: "13px",
        fontWeight: "700",
        color: isT ? "#e8c55a" : dow === 0 ? "#e07070" : dow === 6 ? "#6a9ad8" : "#c8a84a"
      }
    }, day), /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: "2px",
        display: "flex",
        flexDirection: "column",
        gap: "1px"
      }
    }, ds2.map(function (s) {
      var et = EVENT_TYPES[s.eventType || "show"];
      return /*#__PURE__*/React.createElement("div", {
        key: s.id,
        title: "[".concat(et.label, "] ").concat(s.title),
        style: {
          fontSize: "14px",
          background: et.bg,
          color: et.color,
          padding: "0 2px",
          cursor: "pointer",
          borderLeft: "2px solid ".concat(et.color),
          textAlign: "center",
          lineHeight: "1.4",
          overflow: "hidden"
        }
      }, getShowEmoji(s.title));
    })));
  })), calDay && function () {
    var items = inMonth.filter(function (s) {
      return s.date === calDay;
    }).sort(function (a, b) {
      return (a.time || "").localeCompare(b.time || "");
    });
    if (!items.length) return null;
    var d = new Date(calDay + "T00:00:00");
    return /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: "12px"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: "10px",
        marginBottom: "6px"
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: "14px",
        fontWeight: "700",
        color: "#e8c55a",
        letterSpacing: "1px"
      }
    }, d.getMonth() + 1, "\u6708", d.getDate(), "\u65E5\uFF08", "日月火水木金土"[d.getDay()], "\uFF09"), /*#__PURE__*/React.createElement("button", {
      onClick: function onClick() {
        return setModal(_objectSpread(_objectSpread({}, emptyForm), {}, {
          venueShiki: SHIKI_NAMES[0] || "",
          genre: GENRES.includes("ミュージカル") ? "ミュージカル" : GENRES[0] || "",
          date: calDay
        }));
      },
      style: {
        marginLeft: "auto",
        background: "none",
        border: "1px solid #3a2e1e",
        color: "#c09840",
        cursor: "pointer",
        padding: "4px 10px",
        fontSize: "12px"
      }
    }, "\uFF0B \u3053\u306E\u65E5\u306B\u8FFD\u52A0")), items.map(function (s) {
      return /*#__PURE__*/React.createElement(ShowCard, {
        key: s.id,
        show: s,
        onEdit: setModal,
        onDelete: handleDelete,
        onShowClick: function onShowClick(x) {
          return (x.eventType || "show") === "show" ? setDetailShow(x) : setModal(x);
        },
        onActorClick: selectActor,
        onDuplicate: handleDuplicate
      });
    }));
  }(), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: "11px",
      color: "#a08858",
      marginTop: "10px"
    }
  }, "\u65E5\u4ED8\u3092\u30BF\u30C3\u30D7\u3059\u308B\u3068\u3001\u305D\u306E\u65E5\u306E\u516C\u6F14\u3092\u958B\u304D\u307E\u3059\u3002\u4E88\u5B9A\u306E\u306A\u3044\u65E5\u306F\u3001\u305D\u306E\u65E5\u4ED8\u3067\u8FFD\u52A0\u3067\u304D\u307E\u3059\u3002")), view === "stats" && function () {
    var pastOnly = shows.filter(function (s) {
      return new Date(s.date) < today && (s.eventType || "show") === "show";
    });
    var titleMap = {};
    pastOnly.forEach(function (s) {
      if (!titleMap[s.title]) titleMap[s.title] = {
        count: 0,
        ratings: []
      };
      titleMap[s.title].count++;
      if (s.rating > 0) titleMap[s.title].ratings.push(s.rating);
    });
    var titleStats = Object.entries(titleMap).sort(function (a, b) {
      return b[1].count - a[1].count;
    });
    var yearMap = {};
    pastOnly.forEach(function (s) {
      var y = s.date.slice(0, 4);
      if (!yearMap[y]) yearMap[y] = [];
      yearMap[y].push(s);
    });
    var years = Object.keys(yearMap).sort(function (a, b) {
      return b - a;
    });
    return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "grid",
        gridTemplateColumns: "1fr 1fr 1fr",
        gap: "4px",
        marginBottom: "16px"
      }
    }, [["title", "演目別"], ["year", "年別"], ["pair", "役の組合せ"]].map(function (_ref78) {
      var _ref79 = _slicedToArray(_ref78, 2),
        k = _ref79[0],
        l = _ref79[1];
      return /*#__PURE__*/React.createElement("button", {
        key: k,
        onClick: function onClick() {
          return setStatsTab(k);
        },
        style: tabStyle(statsTab === k)
      }, l);
    })), statsTab === "title" && /*#__PURE__*/React.createElement("div", {
      style: {
        display: "grid",
        gap: "4px"
      }
    }, titleStats.map(function (_ref80) {
      var _ref81 = _slicedToArray(_ref80, 2),
        title = _ref81[0],
        stat = _ref81[1];
      var isOpen = openTitle === title;
      var list = isOpen ? pastOnly.filter(function (s) {
        return s.title === title;
      }).sort(function (a, b) {
        return b.date.localeCompare(a.date) || (b.time || "").localeCompare(a.time || "");
      }) : [];
      return /*#__PURE__*/React.createElement("div", {
        key: title,
        style: {
          minWidth: 0
        }
      }, /*#__PURE__*/React.createElement("div", {
        onClick: function onClick() {
          return setOpenTitle(isOpen ? null : title);
        },
        role: "button",
        "aria-expanded": isOpen,
        style: {
          display: "flex",
          alignItems: "center",
          gap: "8px",
          padding: "7px 10px",
          cursor: "pointer",
          background: isOpen ? "#221808" : "#161008",
          border: "1px solid ".concat(isOpen ? "#5a4520" : "#2a2010"),
          minWidth: 0,
          borderLeft: "3px solid ".concat(stat.count >= 10 ? "#e8c55a" : stat.count >= 5 ? "#c0a045" : "#6a5020")
        }
      }, /*#__PURE__*/React.createElement("span", {
        style: {
          fontSize: "11px",
          color: "#c09840",
          flexShrink: 0,
          width: "10px"
        }
      }, isOpen ? "▾" : "▸"), /*#__PURE__*/React.createElement("span", {
        style: {
          fontSize: "14px",
          color: "#f0d870",
          fontWeight: "700",
          flex: 1,
          overflow: "hidden",
          textOverflow: "ellipsis",
          whiteSpace: "nowrap"
        }
      }, getShowEmoji(title), " ", title), /*#__PURE__*/React.createElement("span", {
        style: {
          fontSize: "16px",
          color: "#e8c55a",
          fontWeight: "700",
          flexShrink: 0,
          minWidth: "3em",
          textAlign: "right"
        }
      }, stat.count, /*#__PURE__*/React.createElement("span", {
        style: {
          fontSize: "10px",
          color: "#c09840",
          marginLeft: "1px"
        }
      }, "\u56DE"))), isOpen && /*#__PURE__*/React.createElement("div", {
        style: {
          border: "1px solid #5a4520",
          borderTop: "none",
          background: "#110d05",
          padding: "2px 0 6px"
        }
      }, list.map(function (s, i) {
        return /*#__PURE__*/React.createElement(PastRow, {
          key: s.id,
          s: s,
          num: list.length - i,
          onClick: setDetailShow
        });
      })));
    })), statsTab === "pair" && /*#__PURE__*/React.createElement(RolePairStats, {
      shows: shows,
      today: today,
      onShowClick: setDetailShow
    }), statsTab === "year" && /*#__PURE__*/React.createElement("div", {
      style: {
        display: "grid",
        gap: "20px"
      }
    }, years.map(function (year) {
      var ys = yearMap[year].sort(function (a, b) {
        return new Date(b.date) - new Date(a.date);
      });
      return /*#__PURE__*/React.createElement("div", {
        key: year
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          display: "flex",
          alignItems: "baseline",
          gap: "10px",
          marginBottom: "8px",
          paddingBottom: "6px",
          borderBottom: "1px solid #2a2010"
        }
      }, /*#__PURE__*/React.createElement("span", {
        style: {
          fontSize: "20px",
          color: "#e8c55a",
          fontWeight: "700",
          letterSpacing: "2px"
        }
      }, year), /*#__PURE__*/React.createElement("span", {
        style: {
          fontSize: "12px",
          color: "#c09840"
        }
      }, ys.length, "\u672C")), /*#__PURE__*/React.createElement("div", {
        style: {
          display: "grid",
          gap: "0"
        }
      }, ys.map(function (s) {
        var venue = s.venueType === "shiki" ? s.venueShiki : s.venueOther;
        return /*#__PURE__*/React.createElement("div", {
          key: s.id,
          onClick: function onClick() {
            return setDetailTitle(s.title);
          },
          style: {
            display: "flex",
            alignItems: "baseline",
            gap: "8px",
            padding: "5px 8px",
            borderBottom: "1px solid #1a1408",
            minWidth: 0,
            cursor: "pointer"
          }
        }, /*#__PURE__*/React.createElement("span", {
          style: {
            fontSize: "14px",
            color: "#c8a850",
            flexShrink: 0,
            fontWeight: "700",
            letterSpacing: "1px"
          }
        }, s.date.slice(5).replace("-", "–")), /*#__PURE__*/React.createElement("span", {
          style: {
            fontSize: "14px",
            color: "#f0dc90",
            fontWeight: "700",
            flex: 1,
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis"
          }
        }, getShowEmoji(s.title), " ", s.title), venue && /*#__PURE__*/React.createElement("span", {
          style: {
            fontSize: "11px",
            color: "#b89660",
            flexShrink: 1,
            minWidth: 0,
            maxWidth: "40%",
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis"
          }
        }, venue));
      })));
    })));
  }()), /*#__PURE__*/React.createElement("div", {
    id: "copy-toast",
    style: {
      position: "fixed",
      bottom: "30px",
      left: "50%",
      transform: "translateX(-50%)",
      background: "#2a3a20",
      color: "#70e870",
      padding: "8px 20px",
      borderRadius: "20px",
      fontSize: "13px",
      opacity: "0",
      transition: "opacity 0.3s",
      pointerEvents: "none",
      zIndex: 2000,
      border: "1px solid #206020"
    }
  }, "\u30B3\u30D4\u30FC\u3057\u307E\u3057\u305F"), pasteOpen && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "fixed",
      inset: 0,
      background: "rgba(0,0,0,0.85)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      zIndex: 1000,
      padding: "16px"
    },
    onClick: function onClick(e) {
      return e.target === e.currentTarget && setPasteOpen(false);
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: "linear-gradient(160deg,#1a1408,#221808)",
      border: "1px solid #5a4520",
      borderRadius: "4px",
      padding: "20px",
      width: "100%",
      maxWidth: "480px",
      boxShadow: "0 20px 60px rgba(0,0,0,0.8)"
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: "0 0 8px",
      fontSize: "17px",
      color: "#e8c55a",
      letterSpacing: "2px"
    }
  }, "\u8CBC\u308A\u4ED8\u3051\u3067\u8AAD\u307F\u8FBC\u307F"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: "12px",
      color: "#c09840",
      lineHeight: 1.7,
      margin: "0 0 10px"
    }
  }, "\u30B3\u30D4\u30FC\u3057\u305F\u8A18\u9332\u306E\u6587\u7AE0\u3092\u8CBC\u308A\u4ED8\u3051\u307E\u3059\u3002\u540C\u3058\u516C\u6F14\u306F\u66F8\u3044\u3066\u3042\u308B\u9805\u76EE\u3060\u3051\u4E0A\u66F8\u304D\u3057\u3001\u65B0\u3057\u3044\u516C\u6F14\u306F\u8FFD\u52A0\u3057\u307E\u3059\u3002\u307B\u304B\u306E\u8A18\u9332\u306F\u6D88\u3048\u307E\u305B\u3093\u3002"), /*#__PURE__*/React.createElement("textarea", {
    value: pasteText,
    onChange: function onChange(e) {
      return setPasteText(e.target.value);
    },
    placeholder: "\u3053\u3053\u306B\u8CBC\u308A\u4ED8\u3051",
    style: {
      width: "100%",
      boxSizing: "border-box",
      height: "160px",
      background: "#110d05",
      border: "1px solid #5a4520",
      color: "#e8d8b0",
      fontSize: "16px",
      padding: "8px",
      fontFamily: "monospace",
      resize: "vertical"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "12px",
      minHeight: "1.6em",
      margin: "8px 0 12px",
      color: pastePlan !== null && pastePlan !== void 0 && pastePlan.error ? "#e07070" : "#c8a850"
    }
  }, pastePlan && (pastePlan.error || "\u66F4\u65B0 ".concat(pastePlan.upd.length, "\u4EF6\u30FB\u8FFD\u52A0 ").concat(pastePlan.add.length, "\u4EF6").concat(pastePlan.bad ? "\uFF08\u8AAD\u307F\u8FBC\u3081\u306A\u3044 ".concat(pastePlan.bad, "\u4EF6\u306F\u7121\u8996\uFF09") : "")), pastePlan && !pastePlan.error && pastePlan.upd.slice(0, 3).map(function (x) {
    var s = shows.find(function (y) {
      return y.id === x.id;
    });
    return /*#__PURE__*/React.createElement("div", {
      key: x.id,
      style: {
        color: "#b89660"
      }
    }, "\u30FB", s.date.replace(/-/g, "/"), " ", s.title);
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "10px",
      justifyContent: "flex-end"
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      return setPasteOpen(false);
    },
    style: {
      padding: "8px 18px",
      background: "none",
      border: "1px solid #3a2e1e",
      color: "#c09840",
      cursor: "pointer",
      fontSize: "13px"
    }
  }, "\u30AD\u30E3\u30F3\u30BB\u30EB"), /*#__PURE__*/React.createElement("button", {
    onClick: applyPaste,
    disabled: !pastePlan || !!pastePlan.error,
    style: {
      padding: "8px 22px",
      background: "linear-gradient(135deg,#8a6520,#c9a84c)",
      border: "none",
      color: "#1a1008",
      cursor: "pointer",
      fontSize: "13px",
      fontWeight: "700",
      opacity: !pastePlan || pastePlan.error ? 0.4 : 1
    }
  }, "\u8AAD\u307F\u8FBC\u3080")))), settingsOpen && /*#__PURE__*/React.createElement(SettingsScreen, {
    shows: shows,
    displayMode: displayMode,
    onDisplayMode: setDisplayMode,
    onClose: function onClose() {
      return setSettingsOpen(false);
    },
    onChanged: function onChanged() {
      setSettingsVersion(function (v) {
        return v + 1;
      });
      setIconVersion(function (v) {
        return v + 1;
      });
    },
    onVenueAliasesChanged: function onVenueAliasesChanged() {
      var r = normalizeVenues(shows);
      if (r.changed) persist(r.arr);
    },
    onBackup: backup,
    onRestore: function onRestore(e) {
      restore(e);
    },
    onPaste: function onPaste() {
      setSettingsOpen(false);
      setPasteOpen(true);
    }
  }), detailTitle && /*#__PURE__*/React.createElement(TitleDetail, {
    title: detailTitle,
    shows: shows,
    today: today,
    onClose: function onClose() {
      return setDetailTitle(null);
    },
    onShowClick: setDetailShow,
    onIconChange: function onIconChange() {
      return setIconVersion(function (v) {
        return v + 1;
      });
    }
  }), detailShow && /*#__PURE__*/React.createElement(ShowDetail, {
    show: detailShow,
    onClose: function onClose() {
      return setDetailShow(null);
    },
    onDuplicate: function onDuplicate(s) {
      setDetailShow(null);
      handleDuplicate(s);
    },
    onEdit: function onEdit(s) {
      setDetailShow(null);
      setModal(shows.find(function (x) {
        return x.id === s.id;
      }) || s);
    }
  }), modal && /*#__PURE__*/React.createElement(Modal, {
    show: modal === "new" ? null : modal,
    onClose: function onClose() {
      return setModal(null);
    },
    onSave: handleSave,
    onDelete: function onDelete(id) {
      if (window.confirm("この予定を削除しますか？")) {
        persist(shows.filter(function (s) {
          return s.id !== id;
        }));
        setModal(null);
      }
    },
    allActors: collectActors(shows),
    history: shows,
    roleSets: function () {
      var by = {};
      shows.forEach(function (s) {
        var _trim;
        var r = Object.values(s.castRoles || {});
        if (r.length) (by[_trim = (s.title || "").trim()] || (by[_trim] = [])).push({
          id: s.id,
          date: s.date,
          roles: r
        });
      });
      return by;
    }(),
    allRoles: function () {
      var by = {
        __all: new Set()
      };
      shows.forEach(function (s) {
        return Object.values(s.castRoles || {}).forEach(function (r) {
          var _s$title;
          (by[_s$title = s.title] || (by[_s$title] = new Set())).add(r);
          by.__all.add(r);
        });
      });
      return Object.fromEntries(Object.entries(by).map(function (_ref82) {
        var _ref83 = _slicedToArray(_ref82, 2),
          k = _ref83[0],
          v = _ref83[1];
        return [k, _toConsumableArray(v)];
      }));
    }(),
    allTitles: Object.assign(_toConsumableArray(new Set(shows.map(function (s) {
      return s.title;
    }).filter(Boolean))).sort(), {
      __venues: _toConsumableArray(new Set(shows.filter(function (s) {
        return s.venueType === "other";
      }).map(function (s) {
        return s.venueOther;
      }).filter(Boolean))).sort()
    })
  }));
}
ReactDOM.createRoot(document.getElementById("root")).render(/*#__PURE__*/React.createElement(App, null));
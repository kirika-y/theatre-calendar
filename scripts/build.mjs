// アプリのコード（src/app.jsx）を前もって変換して app.js を作り、
// index.html の読み込み先を新しい版に書き換える。
// 使い方：npm install（初回だけ） → npm run build
import { transformFileSync } from "@babel/core";
import { readFileSync, writeFileSync, copyFileSync } from "node:fs";
import { createHash } from "node:crypto";

// 以前ブラウザ（@babel/standalone の text/babel）で変換していたときと同じ設定：
// JSX の変換と、古い iPhone でも動く書き方への変換（preset-env、既定の対象）
const { code } = transformFileSync("src/app.jsx", {
  presets: ["@babel/preset-react", "@babel/preset-env"],
  babelrc: false, configFile: false, compact: false, comments: true,
});
writeFileSync("app.js", code);

// React は外部サイトではなくリポジトリに置く
copyFileSync("node_modules/react/umd/react.production.min.js", "vendor/react.production.min.js");
copyFileSync("node_modules/react-dom/umd/react-dom.production.min.js", "vendor/react-dom.production.min.js");

// 古い app.js がブラウザに残らないよう、中身から作った印を付けて読み込む
const v = createHash("sha256").update(code).digest("hex").slice(0, 10);
const html = readFileSync("index.html", "utf8");
const next = html.replace(/<script src="app\.js(\?v=[0-9a-f]*)?"><\/script>/, `<script src="app.js?v=${v}"></script>`);
if (next === html && !html.includes(`app.js?v=${v}`)) throw new Error("index.html に app.js の読み込みが見つかりません");
writeFileSync("index.html", next);
console.log(`app.js を作りました（${Math.round(code.length / 1024)}KB, v=${v}）`);

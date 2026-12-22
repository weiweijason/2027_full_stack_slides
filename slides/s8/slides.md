---
theme: default
title: Vue 3 前端框架開發
info: |
  2027 冬季營 S8
  第八堂課：Vue 3、Node.js、npm、Vite、元件、Props、Emit、Vue Router
transition: slide-left
mdc: true
fonts:
  sans: Noto Sans TC
  mono: JetBrains Mono
layout: cover
class: cover-slide
---

<div class="deco-circle" style="width:340px;height:340px;top:-120px;right:-80px;"></div>
<div class="deco-circle" style="width:200px;height:200px;bottom:-60px;left:8%;border-color:rgba(255,255,255,0.18);"></div>

<div style="position:relative;z-index:2;">
  <div class="cover-badge">🏕️ 2027 冬季營 · 第八堂課 · 前端開發</div>
  <h1>Vue 3<br>前端框架開發</h1>
  <div class="cover-sub">資料變了，畫面自己跟著變</div>
  <div class="cover-meta">
    <div class="m-chip">⚡ Vite</div>
    <div class="m-chip">🟢 ref · v-model</div>
    <div class="m-chip">🧩 元件 · Props · Emit</div>
    <div class="m-chip">🧭 Vue Router</div>
  </div>
</div>

<!--
【1 分鐘】
第三階段：前端開發。S4 到 S6 做好了後端 API，今天開始做使用者看得到的畫面。
今天先用假資料，下一堂再把前端接上 FastAPI。
-->

---

<div class="page-title"><div class="pt-icon">🗺️</div><div><h2>今日課程地圖</h2><div class="pt-sub">第一節：Vue 3 基礎　第二節：元件與互動</div></div></div>
<div class="title-underline"></div>

<table class="cmp dense xs" style="margin-top:4px;">
  <thead><tr><th>單元</th><th>內容</th><th>🤖 AI 協作</th><th style="width:56px;">分鐘</th></tr></thead>
  <tbody>
    <tr><td><b>1　Vue 是什麼</b></td><td>和 HTML、JavaScript 的關係</td><td></td><td>12</td></tr>
    <tr><td><b>2　Node.js、npm、Vite</b></td><td>前端開發的工具箱</td><td>AI 常給停止維護的指令</td><td>15</td></tr>
    <tr><td><b>3　建立 Vue 專案</b></td><td>npm create vue、資料夾結構</td><td></td><td>20</td></tr>
    <tr><td><b>4　Template、Script、Style</b></td><td>.vue 檔的三個區塊</td><td></td><td>20</td></tr>
    <tr><td><b>5　ref、reactive</b></td><td>響應式資料、computed</td><td>Vue 2 和 Vue 3 寫法混用</td><td>15</td></tr>
    <tr class="rest"><td>休息</td><td></td><td></td><td>10</td></tr>
    <tr><td><b>6　v-if、v-for、v-model</b></td><td>條件、清單、雙向綁定</td><td></td><td>20</td></tr>
    <tr><td><b>7　事件與表單</b></td><td>@click、@submit、表單驗證</td><td></td><td>20</td></tr>
    <tr><td><b>8　Component 元件化</b></td><td>把畫面拆成積木</td><td>請 AI 規劃元件，再自己檢查</td><td>20</td></tr>
    <tr><td><b>9　Props、Emit</b></td><td>父傳子、子通知父</td><td>AI 直接改 props</td><td>15</td></tr>
    <tr><td><b>10　Vue Router、作業</b></td><td>多頁面切換、課後作業</td><td></td><td>10</td></tr>
  </tbody>
</table>

<!--
【2 分鐘】
今天的實作：活動管理網站的前端，有活動列表、詳細資訊、新增、編輯四個頁面和導覽列。
-->

---

<div class="page-title"><div class="pt-icon">🎯</div><div><h2>今天要做出的網站</h2><div class="pt-sub">活動管理網站的前端：先用假資料，下一堂再接上 FastAPI</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
  <img src="/images/s8/app-list.png" class="shot" alt="活動列表頁">
  <img src="/images/s8/app-form.png" class="shot" alt="新增活動頁">
</div>

<div class="tip-box" style="margin-top:12px;"><div class="tip-icon">📋</div><div>導覽列 · 活動列表（可搜尋、刪除）· 活動詳細資訊 · 新增活動表單 · 編輯活動</div></div>

<!--
【0 分鐘】
（包含在第 1 單元的時間內）兩張圖是今天完成的程式實際執行的畫面。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">01</div>
  <h2>Vue 是什麼</h2>
  <div class="sec-sub">與 HTML、JavaScript 的關係</div>
</div>

<!--
【0 分鐘】
直接進入下一頁。
-->

---

<div class="page-title"><div class="pt-icon">😩</div><div><h2>S2 的 JavaScript 有點累</h2><div class="pt-sub">資料改了，<b>畫面要自己一個一個去改</b></div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">原生 JavaScript</div></div>

```html
<p id="count">0</p>
<button id="btn">+1</button>

<script>
  let count = 0
  const p = document.querySelector('#count')
  document.querySelector('#btn')
    .addEventListener('click', () => {
      count++
      p.textContent = count   // 自己改畫面
    })
</script>
```

</div>
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">Vue</div></div>

```vue
<script setup>
import { ref } from 'vue'
const count = ref(0)
</script>

<template>
  <p>{{ count }}</p>
  <button @click="count++">+1</button>
</template>
```

</div>
</div>

<div class="tip-box" style="margin-top:12px;"><div class="tip-icon">✨</div><div>Vue 的核心想法：<b>你只管資料，畫面自動跟著變</b>。這叫「響應式」（Reactive）。</div></div>

<!--
【4 分鐘】
一個數字還好，想像活動列表有 100 場活動、可以搜尋、刪除、新增：每一個變化都要自己找到對應的 DOM 去改，很容易漏掉。
Vue 幫你記住「哪個資料用在畫面的哪裡」，資料一變，就自動更新那些地方。
-->

---

<div class="page-title"><div class="pt-icon">🧱</div><div><h2>Vue 和 HTML、CSS、JavaScript 的關係</h2><div class="pt-sub">Vue 不是新語言，是用 JavaScript 寫成的「框架」</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-3 gap-4" style="margin-top:10px;">
  <div class="card"><div class="card-icon tint-amber">📄</div><h3>HTML → Template</h3><p>畫面還是用 HTML 寫，只是多了 <code v-pre>{{ }}</code>、<code>v-if</code>、<code>@click</code> 這些 Vue 的語法。</p></div>
  <div class="card"><div class="card-icon tint-cyan">🎨</div><h3>CSS → Style</h3><p>一模一樣的 CSS，還可以設定成「只影響這個元件」。</p></div>
  <div class="card"><div class="card-icon tint-indigo">⚙️</div><h3>JavaScript → Script</h3><p>一樣是 JavaScript，再加上 Vue 提供的工具，例如 <code>ref</code>。</p></div>
</div>

<div class="fun-fact" style="margin-top:14px;"><div class="ff-icon">📚</div><div>框架 vs 程式庫：程式庫是<b>你呼叫它</b>；框架是<b>它呼叫你</b>，你照它的規則把程式寫在指定的地方。像 FastAPI：你寫函式，FastAPI 決定什麼時候呼叫。</div></div>

<!--
【4 分鐘】
S2 學的 HTML、CSS、JS 全部用得上，Vue 只是在上面加一層。這也是 Vue 被認為比較容易入門的原因。
-->

---

<div class="page-title"><div class="pt-icon">🏁</div><div><h2>常見的前端框架</h2><div class="pt-sub">S1 提過的 SPA（單頁應用），大多用這些框架做</div></div></div>
<div class="title-underline"></div>

<table class="cmp" style="margin-top:8px;">
  <thead><tr><th>框架</th><th>開發者</th><th>特色</th></tr></thead>
  <tbody>
    <tr><td><b>Vue</b></td><td>尤雨溪（Evan You）與社群</td><td>容易上手、文件清楚，有完整中文文件（今天使用）</td></tr>
    <tr><td><b>React</b></td><td>Meta</td><td>使用人數最多，用 JSX 把 HTML 寫在 JS 裡</td></tr>
    <tr><td><b>Angular</b></td><td>Google</td><td>功能齊全，大型企業專案常見</td></tr>
    <tr><td><b>Svelte</b></td><td>社群</td><td>編譯時就處理好，產出的程式很小</td></tr>
  </tbody>
</table>

<div class="tip-box" style="margin-top:14px;"><div class="tip-icon">🔁</div><div>核心觀念（元件、響應式資料、單向資料流）各框架都差不多，學會一個，換另一個很快。</div></div>

<!--
【4 分鐘】
不用爭哪個框架最好。今天的重點是學會「用元件和資料思考畫面」，這個能力換框架也帶得走。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">02</div>
  <h2>Node.js、npm 與 Vite</h2>
  <div class="sec-sub">前端開發的工具箱</div>
</div>

<!--
【0 分鐘】
直接進入下一頁。
-->

---

<div class="page-title"><div class="pt-icon">🟩</div><div><h2>Node.js：讓 JavaScript 離開瀏覽器</h2><div class="pt-sub">S1 介紹過，今天正式用它</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-4" style="margin-top:10px;">
  <div class="card"><div class="card-icon tint-amber">🌐</div><h3>以前：JS 只能在瀏覽器裡跑</h3><p>S2 的 <code>script.js</code> 要打開網頁才會執行。</p></div>
  <div class="card"><div class="card-icon tint-green">💻</div><h3>Node.js：在電腦上直接跑 JS</h3><p>就像 <code>python main.py</code>，可以 <code>node main.js</code>。<br>前端的開發工具（Vite、npm）都是用 JS 寫的，所以要先裝 Node.js。</p></div>
</div>

<div class="tip-box" style="margin-top:14px;"><div class="tip-icon">⚠️</div><div>今天做的網站最後還是在<b>瀏覽器</b>裡跑。Node.js 只是開發時用的工具，使用者不需要安裝。</div></div>

<!--
【4 分鐘】
常見誤會：以為用了 Node.js，網站就是在 Node.js 上執行。其實 Vite 把 .vue 檔轉成瀏覽器看得懂的 HTML、CSS、JS，最後交給瀏覽器。
-->

---

<div class="page-title"><div class="pt-icon">📦</div><div><h2>npm：JavaScript 的 pip</h2><div class="pt-sub">安裝 Node.js 時一起裝好</div></div></div>
<div class="title-underline"></div>

<table class="cmp" style="margin-top:8px;">
  <thead><tr><th>Python（S3、S4）</th><th>Node.js（今天）</th><th>用途</th></tr></thead>
  <tbody>
    <tr><td><code>pip install fastapi</code></td><td><code>npm install vue</code></td><td>安裝套件</td></tr>
    <tr><td><code>requirements.txt</code></td><td><code>package.json</code></td><td>記錄用了哪些套件</td></tr>
    <tr><td><code>.venv/</code></td><td><code>node_modules/</code></td><td>套件實際放的地方（不要上傳 Git）</td></tr>
    <tr><td><code>pip install -r requirements.txt</code></td><td><code>npm install</code></td><td>照清單把套件裝回來</td></tr>
    <tr><td><code>uvicorn main:app --reload</code></td><td><code>npm run dev</code></td><td>啟動開發伺服器</td></tr>
  </tbody>
</table>

<div class="tip-box" style="margin-top:14px;"><div class="tip-icon">💡</div><div>每個專案都有<b>自己的</b> <code>node_modules</code>，和 venv 一樣，專案之間不會互相影響。</div></div>

<!--
【5 分鐘】
用學生已經熟悉的 Python 工具對照，降低陌生感。
node_modules 通常很大（幾十 MB 起跳），一定要放進 .gitignore；Vue 的專案範本已經幫你寫好了。
-->

---

<div class="page-title"><div class="pt-icon">🪆</div><div><h2>npm：無限俄羅斯套娃</h2><div class="pt-sub">能拆成套件的，就一定有人做成套件</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:6px;align-items:start;">
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">終端機（實際查詢結果）</div></div>
<pre class="out"><span class="dim">$</span> npm view is-even dependencies
{ 'is-odd': '^0.1.2' }
<span class="dim">$</span> npm view is-odd dependencies
{ 'is-number': '^6.0.0' }</pre>
</div>
<table class="cmp mini">
  <thead><tr><th>套件</th><th>做什麼</th></tr></thead>
  <tbody>
    <tr><td><code>is-even</code>、<code>is-odd</code></td><td>判斷偶數、奇數</td></tr>
    <tr><td><code>left-pad</code></td><td>在字串左邊補空白，整個套件 11 行</td></tr>
    <tr><td><code>chalk</code>、<code>colors</code></td><td>讓終端機的文字有顏色</td></tr>
    <tr><td><code>vue</code>、<code>axios</code></td><td>真的很大、很值得裝的套件</td></tr>
  </tbody>
</table>
</div>

<div class="grid gap-5" style="margin-top:12px;align-items:center;grid-template-columns:1.2fr 1fr;">
<div class="flow" style="gap:8px;">
  <div class="step"><span class="s-icon">🪆</span><div class="s-label">is-even</div><div class="s-desc">判斷偶數</div></div>
  <div class="arrow">→</div>
  <div class="step"><span class="s-icon">🪆</span><div class="s-label">is-odd</div><div class="s-desc">判斷奇數</div></div>
  <div class="arrow">→</div>
  <div class="step"><span class="s-icon">🪆</span><div class="s-label">is-number</div><div class="s-desc">是不是數字</div></div>
</div>
<div class="fun-fact"><div class="ff-icon">😂</div><div>「判斷偶數」的套件，裝了「判斷奇數」的套件，它又裝了「判斷是不是數字」的套件。用 C 寫只要 <code>n % 2 == 0</code>。</div></div>
</div>

<!--
【4 分鐘】
左邊兩行是用 npm view 實際查到的相依關係。is-even 的程式其實就是「不是奇數」，所以它直接裝 is-odd。
npm 社群的習慣是「小而專一」：一個套件只做一件事。好處是重複利用，壞處是套娃越疊越深。
left-pad 現在已經標示為不建議使用，因為 JavaScript 內建了 padStart。
-->

---

<div class="page-title"><div class="pt-icon">🏋️</div><div><h2>專案的程式碼，真的是我寫的嗎？</h2><div class="pt-sub">實測今天的 event-web 專案</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1.1fr 1fr;">
<div>
<table class="cmp">
  <thead><tr><th>資料夾</th><th>大小</th></tr></thead>
  <tbody>
    <tr><td><code>src/</code>（我們寫的）</td><td><b>39 KB</b></td></tr>
    <tr><td><code>node_modules/</code>（npm 裝的）</td><td><b style="color:#dc2626;">87 MB</b>，約 2,200 倍</td></tr>
  </tbody>
</table>
<table class="cmp" style="margin-top:12px;">
  <tbody>
    <tr><td><code>package.json</code> 寫了幾個套件</td><td><b>5 個</b></td></tr>
    <tr><td>實際裝進來幾個套件</td><td><b style="color:#dc2626;">153 個</b></td></tr>
  </tbody>
</table>
<div class="tip-box" style="margin-top:12px;"><div class="tip-icon">📏</div><div>你正在看的這份簡報網站：<code>node_modules</code> <b>504 MB</b>、678 個套件。大型專案超過 1 GB 也很常見，所以它一定要寫進 <code>.gitignore</code>。</div></div>
</div>
<div>
  <div class="card" style="padding:14px 18px;"><h3>工程師之間的玩笑</h3>
  <ul class="check-list" style="margin-top:6px;">
    <li><span class="ck">1</span><span>專案真正的入口是 <code>package.json</code></span></li>
    <li><span class="ck">2</span><span>真正的程式碼不在 <code>src/</code>，在 <code>node_modules/</code></span></li>
    <li><span class="ck">3</span><span>宇宙中最重的東西：黑洞、中子星、<code>node_modules</code></span></li>
    <li><span class="ck">4</span><span>前端工程師的一天：<code>npm install</code>、等待、再 <code>npm install</code></span></li>
  </ul></div>
</div>
</div>

<!--
【4 分鐘】
數字是在 S8 參考專案和這份簡報的專案實際量的：du 量資料夾大小，npm ls --all 數實際安裝的套件。
我們只寫了 vue、vue-router、vite、plugin-vue、vue-devtools 五個，其他一百多個都是「套件的套件」。
可以請學生在自己的專案執行 npm ls --all，看看清單有多長。
-->

---

<div class="page-title"><div class="pt-icon">☠️</div><div><h2>一個套件壞掉，大家一起壞</h2><div class="pt-sub">npm 是社群共享的倉庫：任何人都能上傳，你也常常不知道自己裝了什麼</div></div></div>
<div class="title-underline"></div>

<table class="cmp dense xs" style="margin-top:6px;">
  <thead><tr><th>年份</th><th>套件</th><th>發生什麼事</th></tr></thead>
  <tbody>
    <tr><td>2016</td><td><code>left-pad</code></td><td>作者和公司吵架，下架自己所有套件。只有 11 行的 left-pad 不見了，React、Babel 等數千個專案<b>安裝失敗</b>。npm 破例把它救回來，之後改了下架規則</td></tr>
    <tr><td>2018</td><td><code>event-stream</code></td><td>攻擊者用社交工程<b>接手維護</b>，偷偷加入惡意依賴 flatmap-stream，目標是偷 Copay 比特幣錢包</td></tr>
    <tr><td>2021</td><td><code>ua-parser-js</code></td><td>每週下載 600～800 萬次。作者的 npm 帳號被盜，發布三個惡意版本，會裝<b>挖礦程式</b>，Windows 上還會偷密碼</td></tr>
    <tr><td>2022</td><td><code>colors</code>、<code>faker</code></td><td>作者<b>自己</b>故意弄壞：colors 進入無窮迴圈，不停印出 LIBERTY 和亂碼，用到它的程式全部卡住</td></tr>
    <tr><td>2025</td><td><code>chalk</code>、<code>debug</code> 等</td><td>維護者被冒充 npm 的<b>釣魚信</b>騙走帳號，十幾個熱門套件被植入偷加密貨幣的程式，每週總下載量約 20 億次</td></tr>
    <tr><td>2025</td><td>Shai-Hulud 蠕蟲</td><td>偷到 npm Token 後，<b>自動感染</b>受害者的其他套件，一傳十、十傳百。美國 CISA 發布警告，受害套件超過 500 個</td></tr>
  </tbody>
</table>

<div class="tip-box" style="margin-top:10px;"><div class="tip-icon">🔗</div><div>這叫<b>供應鏈攻擊</b>：不攻擊你，而是攻擊你相信的套件。你的 153 個套件裡，任何一個出事，你的網站就跟著出事。</div></div>

<!--
【6 分鐘】
以上事件都查證過新聞或官方公告，數字以報導為準（例如 2025 年 chalk 事件，各家報導的套件數是 18 到 20 幾個）。
2025 年那次：攻擊者寄出假冒 npm 官方的信，騙到維護者的帳號和兩步驟驗證碼，幾分鐘內就發布了惡意版本；社群幾個小時內就發現並移除。
Shai-Hulud 受害的套件包括資安公司 CrowdStrike 的套件，說明連資安公司也會中招。
和 S7 連結：釣魚、帳號被盜、2FA，都是 S7 講過的資安觀念。
-->

---

<div class="page-title"><div class="pt-icon">🩺</div><div><h2>定期健檢：npm audit</h2><div class="pt-sub">檢查已安裝的套件，有沒有已知的漏洞</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:6px;align-items:start;">
<div class="code-window sm xs">
<div class="cw-bar"><div class="cw-title">實測：故意裝一個舊版的 axios</div></div>
<pre class="out" style="font-size:12px;"><span class="dim">$</span> npm install axios@1.6.0
<span class="dim">$</span> npm audit
# npm audit report
&nbsp;
axios  1.0.0 - 1.19.0
Severity: <span class="err">high</span>
Server-Side Request Forgery in axios - https://…
<span class="dim">……共 31 則漏洞公告</span>
fix available via `npm audit fix`
&nbsp;
<span class="err">1 high severity vulnerability</span>
<span class="dim">$</span> npm audit fix
<span class="dim">$</span> npm audit
<span class="ok">found 0 vulnerabilities</span></pre>
</div>
<div>
  <ul class="check-list">
    <li><span class="ck">1</span><span><b>定期</b> <code>npm audit</code>，再用 <code>npm audit fix</code> 升級。小心 <code>--force</code>：可能升到<b>不相容</b>的大版本</span></li>
    <li><span class="ck">2</span><span><code>package-lock.json</code> 要上傳 Git；部署用 <code>npm ci</code> 照它安裝（S10）</span></li>
    <li><span class="ck">3</span><span>安裝前看下載量、維護者、更新時間，還有<b>名字有沒有拼錯</b>（axois）</span></li>
    <li><span class="ck">4</span><span>能自己寫的不要多裝；GitHub Dependabot 會自動提醒更新</span></li>
  </ul>
</div>
</div>

<!--
【5 分鐘】
左邊是在練習專案實際執行的結果（節錄）：axios 1.6.0 有 31 則已知漏洞公告，npm audit fix 把它升級到 1.22.0 之後就沒有了。
今天的 event-web 專案執行 npm audit 的結果是 found 0 vulnerabilities，可以請學生自己跑一次。
名字拼錯的假套件叫 typosquatting（打字錯誤搶註），專門等人打錯字。AI 也可能編出不存在的套件名稱，S3 講過這種風險。
-->

---

<div class="page-title"><div class="pt-icon">⚡</div><div><h2>Vite：又快又方便的開發伺服器</h2><div class="pt-sub">法文「快」的意思，唸作 /vit/，也是尤雨溪開發的</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-4" style="margin-top:10px;">
  <div class="card"><div class="card-icon tint-indigo">🔥</div><h3>開發時：<code>npm run dev</code></h3><p>存檔後畫面<b>立刻</b>更新，不用重新整理。<br>就像 uvicorn 的 <code>--reload</code>，但更快。</p></div>
  <div class="card"><div class="card-icon tint-green">📦</div><h3>上線前：<code>npm run build</code></h3><p>把 .vue 檔轉換、壓縮成一般的 HTML、CSS、JS，放進 <code>dist/</code>。<br>這個資料夾就能放到 GitHub Pages。</p></div>
</div>

<div class="fun-fact" style="margin-top:14px;"><div class="ff-icon">🎞️</div><div>你現在看的這份簡報，就是用 Vue ＋ Vite 做的（Slidev），而且每次推上 GitHub 都會自動執行 build。</div></div>

<!--
【3 分鐘】
build 的概念和 S2 的 GitHub Pages 串起來：dist 就是一堆靜態檔案。
-->

---

<div class="page-title"><div class="pt-icon">🔧</div><div><h2>安裝與檢查版本</h2><div class="pt-sub">到 nodejs.org 下載 <b>LTS</b>（長期支援）版</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1fr 1.2fr;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">終端機</div></div>
<pre class="out"><span class="dim">$</span> node -v
v24.x.x
<span class="dim">$</span> npm -v
11.x.x</pre>
</div>
<div>
  <ul class="check-list">
    <li><span class="ck">1</span><span>Vue 官方範本要求 Node.js <b>22（22.18 以上）或 24（24.12 以上）</b>，太舊會出錯</span></li>
    <li><span class="ck">2</span><span>裝好之後<b>重新打開</b> VS Code，終端機才找得到 <code>node</code></span></li>
  </ul>
  <div class="tip-box" style="margin-top:10px;"><div class="tip-icon">🤖</div><div>AI 常給 <code>npm install -g @vue/cli</code>、<code>vue create</code>。這是 <b>Vue CLI</b>，已經進入維護模式。請對照 Vue 官方文件，現在用 <code>npm create vue@latest</code>。</div></div>
</div>
</div>

<!--
【3 分鐘】
這是 S4 練習過的「AI 給的指令要對照官方文件」。AI 的訓練資料裡舊教學很多，常常給過時的做法。
版本號只是示意，以 nodejs.org 上的 LTS 版為準。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">03</div>
  <h2>建立 Vue 專案</h2>
  <div class="sec-sub">npm create vue · 資料夾結構</div>
</div>

<!--
【0 分鐘】
直接進入下一頁。
-->

---

<div class="page-title"><div class="pt-icon">🚀</div><div><h2>一行指令建立專案</h2><div class="pt-sub">它會問你幾個問題，今天只要勾 Router</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1.2fr 1fr;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">終端機</div></div>
<pre class="out"><span class="dim">$</span> npm create vue@latest
<span class="dim">專案名稱：</span><span class="ok">event-web</span>
<span class="dim">要加入哪些功能：</span>
  <span class="ok">[x] Router（單頁應用的頁面切換）</span>
  [ ] TypeScript
  [ ] Pinia
  [ ] ……其他先不要勾
&nbsp;
<span class="dim">$</span> cd event-web
<span class="dim">$</span> npm install
<span class="dim">$</span> npm run dev</pre>
</div>
<div>
  <ul class="check-list">
    <li><span class="ck">1</span><span><code>npm create vue@latest</code>：下載最新的專案範本</span></li>
    <li><span class="ck">2</span><span><code>npm install</code>：照 <code>package.json</code> 安裝套件</span></li>
    <li><span class="ck">3</span><span><code>npm run dev</code>：啟動 Vite</span></li>
  </ul>
  <div class="tip-box" style="margin-top:10px;"><div class="tip-icon">🗂️</div><div>問題的文字和順序可能因版本略有不同，看到 Router 打勾就好。</div></div>
</div>
</div>

<!--
【5 分鐘】
現場帶大家一起做。網路慢的時候 npm install 可能要等一兩分鐘。
TypeScript、Pinia（狀態管理）、測試工具都很有用，但今天先不加，避免一次學太多。
-->

---

<div class="page-title"><div class="pt-icon">🌐</div><div><h2>打開網站</h2><div class="pt-sub">看到 Vue 的歡迎畫面，就代表成功了</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1.2fr 1fr;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">npm run dev 的輸出（節錄）</div></div>
<pre class="out">  VITE v8.x.x  ready in 687 ms
&nbsp;
  ➜  Local:   <span class="ok">http://localhost:5173/</span>
  ➜  Network: use --host to expose</pre>
</div>
<ul class="check-list">
  <li><span class="ck">1</span><span>按住 Ctrl 點網址，或自己打開瀏覽器</span></li>
  <li><span class="ck">2</span><span>改一下 <code>src/App.vue</code> 的文字並存檔，畫面<b>馬上</b>變了</span></li>
  <li><span class="ck">3</span><span>結束：在終端機按 <code>Ctrl + C</code></span></li>
</ul>
</div>

<div class="tip-box" style="margin-top:14px;"><div class="tip-icon">🔢</div><div>5173 是 Vite 預設的 Port（S7 學過的房號）。FastAPI 在 8000，兩個可以同時開，下一堂課就會這樣做。</div></div>

<!--
【4 分鐘】
請學生確認每個人都看到歡迎畫面再往下。常見問題：Node.js 版本太舊、沒有先 cd 進專案資料夾就 npm install。
-->

---

<div class="page-title"><div class="pt-icon">📁</div><div><h2>資料夾結構</h2><div class="pt-sub">大部分時間都在 <code>src/</code> 裡工作</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1.25fr 1fr;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">event-web/（節錄）</div></div>

```text
event-web/
├── node_modules/   套件（不要上傳 Git）
├── public/         直接複製的檔案（網站小圖示）
├── src/
│   ├── assets/     CSS、圖片
│   ├── components/ 可以重複使用的元件
│   ├── router/     網址對應哪一頁
│   ├── views/      一個頁面一個元件
│   ├── App.vue     最外層的元件
│   └── main.js     程式進入點
├── index.html      唯一的一個 HTML
├── package.json    專案資訊、套件清單
└── vite.config.js  Vite 設定
```

</div>
<div>
  <ul class="check-list">
    <li><span class="ck">1</span><span><b>views</b> 和 <b>components</b> 都是 .vue 元件，差別在用途：一個是「整頁」，一個是「零件」</span></li>
    <li><span class="ck">2</span><span>範本附的 HelloWorld 等範例元件，今天會刪掉換成自己的</span></li>
    <li><span class="ck">3</span><span>對照 S6 的 FastAPI 專案：一樣是<b>每個檔案負責一件事</b></span></li>
  </ul>
</div>
</div>

<!--
【6 分鐘】
帶學生在 VS Code 裡打開每個資料夾看一下。建議安裝 VS Code 的 Vue 官方擴充套件（Vue - Official），.vue 檔才會有顏色和提示。
-->

---

<div class="page-title"><div class="pt-icon">🔗</div><div><h2>網站是怎麼啟動的</h2><div class="pt-sub">index.html → main.js → App.vue</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-3" style="margin-top:8px;align-items:start;grid-template-columns:1fr 1.15fr 0.9fr;">
<div class="code-window sm xs">
<div class="cw-bar"><div class="cw-title">① index.html</div></div>

```html
<body>
  <div id="app"></div>
  <script type="module"
    src="/src/main.js"></script>
</body>
```

</div>
<div class="code-window sm xs">
<div class="cw-bar"><div class="cw-title">② src/main.js</div></div>

```js
import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

const app = createApp(App)
app.use(router)
app.mount('#app')
```

</div>
<div class="code-window sm xs">
<div class="cw-bar"><div class="cw-title">③ src/App.vue</div></div>

```vue
<template>
  <NavBar />
  <main>
    <RouterView />
  </main>
</template>
```

</div>
</div>

<div class="tip-box" style="margin-top:12px;"><div class="tip-icon">🎯</div><div>整個網站只有一個 HTML，裡面只有一個空的 <code>&lt;div id="app"&gt;</code>。Vue 把 App.vue 畫進去，換頁時只換 <code>&lt;RouterView /&gt;</code> 的內容。這就是 SPA。</div></div>

<!--
【5 分鐘】
對照 S1 的 CSR（用戶端渲染）：伺服器只給一個幾乎空白的 HTML，畫面全由 JavaScript 產生。
mount 的意思是「掛上去」：把 Vue 的畫面掛到 id 是 app 的那個 div。
-->

---

<div class="page-title"><div class="pt-icon">🔤</div><div><h2>main.js 還是 main.ts？</h2><div class="pt-sub">網路教學、AI 給的程式常常是 TypeScript，先分清楚</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1.3fr 1fr;">
<table class="cmp mini">
  <thead><tr><th>建立專案時 TypeScript</th><th>不勾（我們的課程）</th><th>勾選</th></tr></thead>
  <tbody>
    <tr><td>程式進入點</td><td><code>src/main.js</code></td><td><code>src/main.ts</code></td></tr>
    <tr><td>Router</td><td><code>src/router/index.js</code></td><td><code>src/router/index.ts</code></td></tr>
    <tr><td>Vite 設定</td><td><code>vite.config.js</code></td><td><code>vite.config.ts</code></td></tr>
    <tr><td>多出來的檔案</td><td><code>jsconfig.json</code></td><td><code>tsconfig.json</code> 等 3 個、<code>env.d.ts</code></td></tr>
    <tr><td>.vue 檔的 script</td><td><code>&lt;script setup&gt;</code></td><td><code>&lt;script setup lang="ts"&gt;</code></td></tr>
  </tbody>
</table>
<div>
  <div class="tip-box"><div class="tip-icon">🔬</div><div>實測：兩種專案的 <code>main.js</code> 和 <code>main.ts</code> 內容<b>一模一樣</b>，只差在副檔名。我們的課程全部用 <b>JavaScript</b>。</div></div>
  <div class="tip-box" style="margin-top:10px;"><div class="tip-icon">🕵️</div><div>看到 <code>: number</code>、<code>interface</code>、<code>lang="ts"</code>，就是 TypeScript。<b>不要</b>直接貼進 .js 檔，會出現語法錯誤。</div></div>
</div>
</div>

<!--
【4 分鐘】
左邊的表格是用 npm create vue 分別建立「不勾 TypeScript」和「勾 TypeScript」兩個專案，實際比對檔案得到的。
學生最常見的混淆：照著網路教學做，教學的專案有勾 TypeScript，所以檔名是 main.ts；自己的專案沒勾，找不到 main.ts。兩者功能一樣，照自己專案的檔名改就好。
問 AI 的時候，記得說「我的專案用 JavaScript，不用 TypeScript」，AI 才不會給 TS 的寫法。
-->

---

<div class="page-title"><div class="pt-icon">🛡️</div><div><h2>TypeScript：加上型別的 JavaScript</h2><div class="pt-sub">就像 C/C++ 宣告變數要寫 int：錯誤在執行前就被抓出來</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-4" style="margin-top:6px;align-items:start;">
<div class="code-window sm xs">
<div class="cw-bar"><div class="cw-title">JavaScript（demo.js）</div></div>

```js
function findEvent(id) {
  return events.find((e) => e.id === id)
}

const routeId = '1' // route.params.id 是字串
console.log(findEvent(routeId))
```

<pre class="out" style="margin:0;padding:8px 16px;border-top:1px solid #334155;font-size:12px;"><span class="dim">執行後：</span><span class="err">undefined</span>
<span class="dim">找不到資料，但也不報錯，要自己慢慢找原因</span></pre>
</div>
<div class="code-window sm xs">
<div class="cw-bar"><div class="cw-title">TypeScript（demo.ts）</div></div>

```ts
function findEvent(id: number): Activity | undefined {
  return events.find((e) => e.id === id)
}

const routeId = '1' // route.params.id 是字串
console.log(findEvent(routeId))
```

<pre class="out" style="margin:0;padding:8px 16px;border-top:1px solid #334155;font-size:12px;"><span class="dim">還沒執行，檢查就失敗：</span>
<span class="err">error TS2345: Argument of type 'string' is not
assignable to parameter of type 'number'.</span></pre>
</div>
</div>

<div class="grid grid-cols-3 gap-3" style="margin-top:10px;">
  <div class="card" style="padding:10px 14px;"><h3>🌐 瀏覽器看不懂 TS</h3><p>Vite 會先把型別拿掉、轉成 JS，再交給瀏覽器</p></div>
  <div class="card" style="padding:10px 14px;"><h3>🧠 像 C/C++</h3><p><code>int age = "17";</code> 編譯就失敗；TS 也在執行前檢查</p></div>
  <div class="card" style="padding:10px 14px;"><h3>🏢 業界很常用</h3><p>專案越大越有用。先學好 JS，之後學 TS 很快</p></div>
</div>

<!--
【5 分鐘】
兩段程式都實際跑過：JavaScript 版本印出 undefined；TypeScript 版本用 tsc 檢查，得到右邊的錯誤訊息（Activity 是另外用 interface 定義的活動型別，投影片上省略）。
這個 bug 就是第 10 單元會提醒的：route.params.id 是字串，要用 Number 轉成數字。JavaScript 要等到執行時才發現，TypeScript 寫完就畫紅線。
用 C/C++ 類比：C 是靜態型別，宣告時就決定型別；JavaScript 是動態型別，執行時才知道；TypeScript 是幫 JavaScript 加上「宣告」。
-->

---

layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">04</div>
  <h2>Template、Script、Style</h2>
  <div class="sec-sub">.vue 檔的三個區塊</div>
</div>

<!--
【0 分鐘】
直接進入下一頁。
-->

---

<div class="page-title"><div class="pt-icon">🍱</div><div><h2>單一檔案元件（.vue）</h2><div class="pt-sub">一個元件的 HTML、JS、CSS 放在同一個檔案，像便當的三格</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1.4fr 1fr;">
<div class="code-window sm xs">
<div class="cw-bar"><div class="cw-title">src/components/NavBar.vue</div></div>

```vue
<script setup>
// 資料和邏輯（這個元件不需要）
</script>

<template>
  <nav class="navbar">
    <span class="brand">🎪 校園活動</span>
    <RouterLink to="/">活動列表</RouterLink>
    <RouterLink to="/events/new">新增活動</RouterLink>
  </nav>
</template>

<style scoped>
.navbar { display: flex; gap: 20px;
          background: #4f46e5; }
.brand { color: #fff; margin-right: auto; }
</style>
```

</div>
<div>
<table class="cmp mini">
  <thead><tr><th>區塊</th><th>放什麼</th><th>S2 對照</th></tr></thead>
  <tbody>
    <tr><td><code>&lt;script setup&gt;</code></td><td>資料、函式</td><td>script.js</td></tr>
    <tr><td><code>&lt;template&gt;</code></td><td>畫面</td><td>index.html</td></tr>
    <tr><td><code>&lt;style scoped&gt;</code></td><td>樣式</td><td>style.css</td></tr>
  </tbody>
</table>
<div class="tip-box" style="margin-top:10px;"><div class="tip-icon">🧭</div><div>S2 是「依語言」分檔案，Vue 是「依功能」分檔案：導覽列的東西全在 NavBar.vue。</div></div>
</div>
</div>

<!--
【6 分鐘】
三個區塊的順序可以調換，Vue 官方範例習慣 script 放最前面。
setup 的意思是用 Composition API 的簡潔寫法，今天所有元件都用 script setup。
-->

---

<div class="page-title"><div class="pt-icon">🧩</div><div><h2>Template 語法：把資料放進畫面</h2><div class="pt-sub">兩個最常用的：雙大括號和冒號</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1.2fr 1fr;">
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">範例</div></div>

```vue
<script setup>
const name = 'Python 入門工作坊'
const fee = 300
const link = '/events/1'
</script>

<template>
  <h3>{{ name }}</h3>
  <p>費用：{{ fee === 0 ? '免費' : fee + ' 元' }}</p>
  <a :href="link">看詳細</a>
</template>
```

</div>
<table class="cmp mini">
  <thead><tr><th>語法</th><th>用途</th></tr></thead>
  <tbody>
    <tr><td><code v-pre>{{ 運算式 }}</code></td><td>把值顯示成<b>文字</b></td></tr>
    <tr><td><code>:href="link"</code></td><td>把值放進 HTML <b>屬性</b>（<code>v-bind</code> 的簡寫）</td></tr>
    <tr><td><code>@click="..."</code></td><td>監聽<b>事件</b>（<code>v-on</code> 的簡寫，第 7 單元）</td></tr>
  </tbody>
</table>
</div>

<div class="tip-box" style="margin-top:12px;"><div class="tip-icon">⚠️</div><div>常見錯誤：<code>href="link"</code> 少了冒號，網址就真的變成文字「link」。<b>有冒號，引號裡才是 JavaScript。</b></div></div>

<!--
【5 分鐘】
雙大括號裡可以放任何「會算出一個值」的 JavaScript 運算式，例如三元運算子，但不能放 if 敘述。
三元運算子 C 和 C++ 也有，學生應該很熟。
-->

---

<div class="page-title"><div class="pt-icon">🎨</div><div><h2>Style scoped：樣式不會互相干擾</h2><div class="pt-sub">S2 常遇到的問題：改了一個 class，別的地方也跟著變</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-4" style="margin-top:10px;">
  <div class="card"><div class="card-icon tint-indigo">🔒</div><h3><code>&lt;style scoped&gt;</code></h3><p>只影響<b>這個元件</b>。NavBar 的 <code>.brand</code> 不會影響其他元件裡同名的 class。</p></div>
  <div class="card"><div class="card-icon tint-amber">🌍</div><h3>全域樣式</h3><p>整個網站共用的（字體、按鈕顏色）放在 <code>src/assets/main.css</code>，在 main.js 引入。</p></div>
</div>

<div class="fun-fact" style="margin-top:14px;"><div class="ff-icon">🔍</div><div>F12 打開看，會發現元素多了 <code>data-v-xxxx</code> 這種屬性。Vue 就是靠它讓樣式只套用在自己的元件上。</div></div>

<!--
【4 分鐘】
可以現場在瀏覽器的 F12 Elements 裡看給學生看 data-v 屬性。
-->

---

<div class="page-title"><div class="pt-icon">✍️</div><div><h2>練習：做出導覽列</h2><div class="pt-sub">把範本清乾淨，換成自己的第一個元件</div></div></div>
<div class="title-underline"></div>

<ul class="check-list" style="margin-top:10px;">
  <li><span class="ck">1</span><span>刪掉 <code>src/components/</code> 裡範本附的元件，以及 <code>src/views/AboutView.vue</code></span></li>
  <li><span class="ck">2</span><span>新增 <code>src/components/NavBar.vue</code>，照前一頁的程式打一遍</span></li>
  <li><span class="ck">3</span><span>把 <code>App.vue</code> 改成只有 <code>&lt;NavBar /&gt;</code> 和 <code>&lt;RouterView /&gt;</code>，並在 script 裡 <code>import NavBar</code></span></li>
  <li><span class="ck">4</span><span>router 裡指向 AboutView 的那一段也要刪掉，否則會出現找不到檔案的錯誤</span></li>
</ul>

<div class="tip-box" style="margin-top:14px;"><div class="tip-icon">🐞</div><div>畫面變白？按 F12 看 Console 的紅字，通常會直接告訴你哪個檔案、哪一行有問題。</div></div>

<!--
【5 分鐘】
這一步最容易出錯的是刪了元件卻還有地方 import 它。讓學生練習看錯誤訊息找問題，不要一看到紅字就問 AI。
HomeView.vue 先留著，第 6 單元會改寫成活動列表。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">05</div>
  <h2>ref、reactive</h2>
  <div class="sec-sub">響應式資料 · computed</div>
</div>

<!--
【0 分鐘】
直接進入下一頁。
-->

---

<div class="page-title"><div class="pt-icon">🟢</div><div><h2>ref：會通知畫面的變數</h2><div class="pt-sub">直接按下面的按鈕和輸入框試試看，這個示範就是 Vue 做的</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1.2fr 1fr;">
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">右邊示範的程式碼</div></div>

```vue
<script setup>
import { computed, ref } from 'vue'

const count = ref(0)
const name = ref('小明')
const double = computed(() => count.value * 2)
</script>

<template>
  <button @click="count++">按我 +1</button>
  <span>count = {{ count }}</span>
  <span>double = {{ double }}</span>
  <input v-model="name">
  <span>哈囉，{{ name }}！</span>
</template>
```

</div>
<div>
  <div class="demo-frame"><span class="demo-tag">可以操作</span><CounterDemo /></div>
  <div class="tip-box" style="margin-top:14px;"><div class="tip-icon">⚠️</div><div>在 <b>script</b> 裡要寫 <code>count.value</code>；在 <b>template</b> 裡直接寫 <code>count</code>，Vue 幫你加上 <code>.value</code>。</div></div>
</div>
</div>

<!--
【5 分鐘】
ref 像一個盒子，值放在 .value 裡。Vue 透過這個盒子知道「誰讀了它、誰改了它」，改的時候就通知畫面更新。
忘了 .value 是最常見的錯誤之一：count++ 在 script 裡不會有效果，要寫 count.value++。
-->

---

<div class="page-title"><div class="pt-icon">📦</div><div><h2>reactive：一整個物件</h2><div class="pt-sub">表單這種「很多欄位」的資料，用 reactive 比較方便</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1.2fr 1fr;">
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">範例</div></div>

```js
import { reactive, ref } from 'vue'

const error = ref('')               // 單一個值
const form = reactive({             // 一個物件
  name: '',
  date: '',
  capacity: 10,
  fee: 0,
})

error.value = '請輸入活動名稱'      // ref 要 .value
form.name = '資料分析講座'           // reactive 不用
```

</div>
<table class="cmp mini">
  <thead><tr><th></th><th>ref</th><th>reactive</th></tr></thead>
  <tbody>
    <tr><td>放什麼</td><td>任何值</td><td>物件、陣列</td></tr>
    <tr><td>script 裡</td><td>要 <code>.value</code></td><td>直接用</td></tr>
    <tr><td>整個換掉</td><td>✅ 可以</td><td>❌ 會失去響應式</td></tr>
  </tbody>
</table>
</div>

<div class="tip-box" style="margin-top:12px;"><div class="tip-icon">🎯</div><div>不確定用哪個？<b>先用 ref</b>。Vue 官方文件也建議以 ref 為主。</div></div>

<!--
【4 分鐘】
reactive 的陷阱：form = { ... } 整個換掉、或把屬性解構出來 const { name } = form，就和畫面斷了聯繫。ref 沒有這個問題，所以初學建議先用 ref。
今天的表單元件會用 reactive，因為欄位多、而且不會整個換掉。
-->

---

<div class="page-title"><div class="pt-icon">🧮</div><div><h2>computed：自動算出來的值</h2><div class="pt-sub">依賴的資料一變，它就重新計算</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1.2fr 1fr;">
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">src/views/HomeView.vue（節錄）</div></div>

```js
const keyword = ref('')

const filtered = computed(() =>
  events.filter((e) => e.name.includes(keyword.value))
)
```

</div>
<ul class="check-list">
  <li><span class="ck">1</span><span>搜尋框改了 <code>keyword</code>，<code>filtered</code> 自動重算</span></li>
  <li><span class="ck">2</span><span>不用自己在每個地方呼叫「重新篩選」</span></li>
  <li><span class="ck">3</span><span>像 Excel 的公式：<code>=A1*2</code>，A1 一改就跟著變</span></li>
</ul>
</div>

<!--
【3 分鐘】
filtered 在第 6 單元的活動列表會用到。
-->

---

<div class="page-title"><div class="pt-icon">🤖</div><div><h2>AI 挑戰：Vue 2 還是 Vue 3？</h2><div class="pt-sub">網路上的舊教學很多，AI 常常混著給</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">AI 可能給你的寫法</div></div>

```js
// Vue 2 才有的寫法，Vue 3 不能用
new Vue({ el: '#app', ... })

// Options API：Vue 3 還能用，但和今天不同
export default {
  data() { return { count: 0 } },
  methods: { add() { this.count++ } },
}
```

</div>
<div>
  <ul class="check-list">
    <li><span class="ck">1</span><span>看到 <code>new Vue</code>、<code>Vue.component</code>：<b>Vue 2</b>，不能用</span></li>
    <li><span class="ck">2</span><span>看到 <code>data()</code>、<code>this.</code>：Options API，能用但和課堂寫法不同</span></li>
    <li><span class="ck">3</span><span>問 AI 時講清楚：「Vue 3，<code>&lt;script setup&gt;</code>」</span></li>
  </ul>
</div>
</div>

<!--
【3 分鐘】
Options API 不是錯的，很多公司的舊專案還在用。問題是兩種風格混在同一個元件裡會很難懂。
這和 S3、S6 一樣：叫 AI 寫之前先講清楚版本和寫法。
-->

---
layout: center
class: break-slide
---

<div class="break-icon">☕</div>
<h1>休息 10 分鐘</h1>
<p>接下來：清單、表單和元件</p>

<!--
【10 分鐘】
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">06</div>
  <h2>v-if、v-for、v-model</h2>
  <div class="sec-sub">條件 · 清單 · 雙向綁定</div>
</div>

<!--
【0 分鐘】
直接進入下一頁。
-->

---

<div class="page-title"><div class="pt-icon">🔀</div><div><h2>v-if：有條件地顯示</h2><div class="pt-sub">C 的 if / else，寫在 HTML 標籤上</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1.2fr 1fr;">
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">src/components/EventCard.vue（節錄）</div></div>

```vue
<p v-if="event.fee === 0" class="free">免費</p>
<p v-else>💰 {{ event.fee }} 元</p>
```

</div>
<table class="cmp mini">
  <thead><tr><th>語法</th><th>說明</th></tr></thead>
  <tbody>
    <tr><td><code>v-if</code></td><td>條件成立才<b>產生</b>這個元素</td></tr>
    <tr><td><code>v-else-if</code></td><td>其他條件</td></tr>
    <tr><td><code>v-else</code></td><td>都不成立時</td></tr>
    <tr><td><code>v-show</code></td><td>元素一直都在，只切換<b>顯示或隱藏</b>（CSS display）</td></tr>
  </tbody>
</table>
</div>

<div class="tip-box" style="margin-top:12px;"><div class="tip-icon">📌</div><div><code>v-else</code> 一定要緊接在 <code>v-if</code> 的元素後面，中間不能隔著別的元素。</div></div>

<!--
【5 分鐘】
v-if 和 v-show 的選擇：很常切換的（例如展開、收合）用 v-show，比較省事；條件很少改變、或一開始不需要的用 v-if。
-->

---

<div class="page-title"><div class="pt-icon">🔁</div><div><h2>v-for：把陣列變成清單</h2><div class="pt-sub">C++ 的 range-based for，寫在 HTML 標籤上</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1.25fr 1fr;">
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">src/views/HomeView.vue（節錄）</div></div>

```vue
<p v-if="filtered.length === 0">找不到符合的活動</p>
<div v-else class="list">
  <EventCard
    v-for="event in filtered"
    :key="event.id"
    :event="event"
    @delete="onDelete"
  />
</div>
```

</div>
<div>
  <ul class="check-list">
    <li><span class="ck">1</span><span><code>v-for="event in filtered"</code>：陣列有幾筆，就產生幾個</span></li>
    <li><span class="ck">2</span><span><code>:key</code>：每一筆的<b>唯一識別</b>，通常用 id（就像 S6 的主鍵）</span></li>
    <li><span class="ck">3</span><span>新增、刪除陣列的資料，畫面自動多一個、少一個</span></li>
  </ul>
</div>
</div>

<div class="tip-box" style="margin-top:12px;"><div class="tip-icon">⚠️</div><div>不要用陣列的索引當 key。刪掉中間一筆，後面每一筆的索引都會變，Vue 會搞混誰是誰。</div></div>

<!--
【6 分鐘】
C++ 對照：for (auto& event : filtered) { 產生一張卡片 }。
EventCard 和 :event、@delete 是第 8、9 單元的內容，這裡先看 v-for 和 key 就好。
-->

---

<div class="page-title"><div class="pt-icon">🔄</div><div><h2>v-model：輸入框和資料雙向同步</h2><div class="pt-sub">打字會改資料；程式改資料，輸入框也會變</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1.2fr 1fr;">
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">搜尋框（HomeView.vue）與表單（EventForm.vue）</div></div>

```vue
<input v-model="keyword" placeholder="搜尋活動名稱">
<p>共 {{ filtered.length }} 場活動</p>

<input v-model="form.name">
<input v-model="form.date" type="date">
<input v-model.number="form.capacity" type="number">
```

</div>
<table class="cmp mini">
  <thead><tr><th>寫法</th><th>作用</th></tr></thead>
  <tbody>
    <tr><td><code>v-model</code></td><td>雙向綁定</td></tr>
    <tr><td><code>.number</code></td><td>轉成數字（不然會是字串）</td></tr>
    <tr><td><code>.trim</code></td><td>去掉前後空白</td></tr>
  </tbody>
</table>
</div>

<div class="tip-box" style="margin-top:12px;"><div class="tip-icon">🐞</div><div>忘了 <code>.number</code>：輸入 10 會得到字串 <code>"10"</code>，送給 S4 的 FastAPI 時 Pydantic 雖然會轉，但前端自己做加法就會變成 <code>"10" + 1 = "101"</code>。</div></div>

<!--
【5 分鐘】
v-model 就是「:value 加上 @input」的簡寫，把兩個方向一次做完。
-->

---

<div class="page-title"><div class="pt-icon">🎮</div><div><h2>三個一起用：待辦清單</h2><div class="pt-sub">輸入後按 Enter 或「新增」，再試試全部刪光</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1.25fr 1fr;">
<div>
<div class="code-window sm xs">
<div class="cw-bar"><div class="cw-title">template 的內容</div></div>

```vue
<input v-model="newText" @keyup.enter="add">
<button @click="add">新增</button>
<p v-if="items.length === 0">目前沒有待辦事項 🎉</p>
<ul v-else>
  <li v-for="item in items" :key="item.id">
    {{ item.text }}
    <button @click="remove(item.id)">✕</button>
  </li>
</ul>
```

</div>
<div class="code-window sm xs" style="margin-top:10px;">
<div class="cw-bar"><div class="cw-title">script（節錄）：items、newText 都是 ref</div></div>

```js
function add() {
  if (newText.value.trim() === '') return
  items.value.push({ id: nextId++, text: newText.value })
  newText.value = ''
}
```

</div>
</div>
<div class="demo-frame"><span class="demo-tag">可以操作</span><ListDemo /></div>
</div>

<!--
【4 分鐘】
讓學生數一數：這段程式用到了 ref、v-model、v-if、v-else、v-for、:key、@click、@keyup.enter。
和原生 JS 比較：完全沒有 querySelector、沒有 innerHTML。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">07</div>
  <h2>事件處理與表單</h2>
  <div class="sec-sub">@click · @submit · 表單驗證</div>
</div>

<!--
【0 分鐘】
直接進入下一頁。
-->

---

<div class="page-title"><div class="pt-icon">👆</div><div><h2>事件：@ 後面接要監聽什麼</h2><div class="pt-sub">S2 的 addEventListener，換成寫在標籤上</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1.2fr 1fr;">
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">三種寫法</div></div>

```vue
<!-- 1. 直接寫一行 -->
<button @click="count++">+1</button>

<!-- 2. 呼叫函式 -->
<button @click="add">新增</button>

<!-- 3. 呼叫函式並傳參數 -->
<button @click="remove(item.id)">刪除</button>
```

</div>
<table class="cmp mini">
  <thead><tr><th>常用事件</th><th>什麼時候</th></tr></thead>
  <tbody>
    <tr><td><code>@click</code></td><td>點擊</td></tr>
    <tr><td><code>@input</code></td><td>輸入框內容改變</td></tr>
    <tr><td><code>@submit</code></td><td>表單送出</td></tr>
    <tr><td><code>@keyup.enter</code></td><td>按下 Enter 放開</td></tr>
  </tbody>
</table>
</div>

<!--
【4 分鐘】
S2 對照：document.querySelector('#btn').addEventListener('click', add) 變成 @click="add"，而且不用先找元素。
-->

---

<div class="page-title"><div class="pt-icon">🛑</div><div><h2>.prevent：別讓表單重新整理頁面</h2><div class="pt-sub">HTML 表單送出時，瀏覽器預設會換頁</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">❌ 沒有 .prevent</div></div>

```vue
<form @submit="onSubmit">
```

</div>
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">✅ 加上 .prevent</div></div>

```vue
<form @submit.prevent="onSubmit">
```

</div>
</div>

<div class="grid grid-cols-2 gap-4" style="margin-top:14px;">
  <div class="tip-box"><div class="tip-icon">💥</div><div>沒有 .prevent：按下送出，頁面<b>重新載入</b>，剛輸入的資料、錯誤訊息全部不見。</div></div>
  <div class="tip-box"><div class="tip-icon">✅</div><div><code>.prevent</code> 就是 <code>event.preventDefault()</code>：取消瀏覽器的預設動作，讓 Vue 自己處理。</div></div>
</div>

<!--
【4 分鐘】
用 form 包起來的好處：在輸入框按 Enter 也會送出，不用另外監聽 Enter。
修飾符（modifier）還有 .stop、.once 等，用到再查。
-->

---

<div class="page-title"><div class="pt-icon">📝</div><div><h2>活動表單：EventForm.vue</h2><div class="pt-sub">新增和編輯共用同一個表單元件</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1.2fr 1fr;">
<div class="code-window sm xs">
<div class="cw-bar"><div class="cw-title">src/components/EventForm.vue：template</div></div>

```vue
<form @submit.prevent="onSubmit">
  <label>活動名稱 <input v-model="form.name"></label>
  <label>日期 <input v-model="form.date" type="date"></label>
  <label>人數上限
    <input v-model.number="form.capacity" type="number">
  </label>
  <label>費用
    <input v-model.number="form.fee" type="number">
  </label>
  <p v-if="error" class="error">{{ error }}</p>
  <button type="submit">{{ submitText }}</button>
</form>
```

</div>
<ul class="check-list">
  <li><span class="ck">1</span><span>每個輸入框用 <code>v-model</code> 綁到 <code>form</code> 的一個欄位</span></li>
  <li><span class="ck">2</span><span>數字欄位加 <code>.number</code></span></li>
  <li><span class="ck">3</span><span>有錯誤才顯示紅字（<code>v-if</code>）</span></li>
  <li><span class="ck">4</span><span>按鈕文字由使用它的頁面決定：「新增」或「儲存」</span></li>
</ul>
</div>

<!--
【4 分鐘】
新增和編輯共用同一個表單元件。帶學生一起打，下一頁是 script 的部分。重點：
1. reactive 存整份表單，每個 input 用 v-model 綁一個欄位。
2. 用 form 包起來，在輸入框按 Enter 也會送出。
-->

---

<div class="page-title"><div class="pt-icon">📝</div><div><h2>活動表單：檢查後才送出</h2><div class="pt-sub">EventForm.vue 的 script（Props、Emit 第 9 單元講）</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-4" style="margin-top:6px;align-items:start;">
<div class="code-window sm xs">
<div class="cw-bar"><div class="cw-title">資料</div></div>

```js
import { reactive, ref } from 'vue'

const props = defineProps({
  initial: {
    type: Object,
    default: () => ({ name: '', date: '',
                      capacity: 10, fee: 0 }),
  },
  submitText: { type: String, default: '送出' },
})
const emit = defineEmits(['submit'])

// 複製一份，不直接改到原本的資料
const form = reactive({ ...props.initial })
const error = ref('')
```

</div>
<div class="code-window sm xs">
<div class="cw-bar"><div class="cw-title">送出</div></div>

```js
function onSubmit() {
  if (form.name.trim() === '') {
    error.value = '請輸入活動名稱'
    return
  }
  if (form.capacity < 1) {
    error.value = '人數至少 1 人'
    return
  }
  error.value = ''
  emit('submit', { ...form })
}
```

</div>
</div>

<div class="tip-box" style="margin-top:10px;"><div class="tip-icon">🧪</div><div>實際執行過：名稱空白顯示「請輸入活動名稱」，人數填 0 顯示「人數至少 1 人」，都通過才交給頁面。</div></div>

<!--
【3 分鐘】
送出時先檢查，有錯就顯示錯誤訊息並 return，就像 S4 的 FastAPI 回傳 422。檢查通過才 emit，把資料交給使用這個表單的頁面。
為什麼要複製一份 initial：編輯頁傳進來的是真正的活動資料，如果直接綁 v-model，使用者還沒按儲存，列表上的資料就已經被改掉了。
-->

---

<div class="page-title"><div class="pt-icon">🛡️</div><div><h2>前端檢查，後端也要檢查</h2><div class="pt-sub">表單驗證要做兩次，目的不同</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-4" style="margin-top:10px;">
  <div class="card"><div class="card-icon tint-green">😊</div><h3>前端驗證（今天）</h3><p>為了<b>使用者體驗</b>：馬上告訴他哪裡填錯，不用等伺服器回應。</p></div>
  <div class="card"><div class="card-icon tint-rose">🔐</div><h3>後端驗證（S4 的 Pydantic）</h3><p>為了<b>安全</b>：前端的程式在使用者電腦上，可以被關掉、被修改，也可以直接用 Swagger 或 curl 送請求。</p></div>
</div>

<div class="tip-box" style="margin-top:14px;"><div class="tip-icon">🎯</div><div>記住：<b>前端的檢查都可以被繞過</b>。就像 S5 的 Cookie 可以在 F12 被改掉一樣。</div></div>

<!--
【5 分鐘】
可以讓學生回想 S5 的練習：把 Cookie 的值改成 100。前端的一切都在使用者手上。
所以 AI 幫你寫了漂亮的前端驗證時，要追問：「後端有沒有同樣的檢查？」
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">08</div>
  <h2>Component 元件化</h2>
  <div class="sec-sub">把畫面拆成積木</div>
</div>

<!--
【0 分鐘】
直接進入下一頁。
-->

---

<div class="page-title"><div class="pt-icon">🧱</div><div><h2>為什麼要拆成元件</h2><div class="pt-sub">就像 C++ 把重複的程式寫成函式</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-3 gap-4" style="margin-top:10px;">
  <div class="card"><div class="card-icon tint-indigo">♻️</div><h3>重複使用</h3><p>活動卡片寫一次，列表裡用 100 次。表單寫一次，新增和編輯都用。</p></div>
  <div class="card"><div class="card-icon tint-cyan">🔍</div><h3>好讀、好找</h3><p>導覽列有問題？打開 NavBar.vue 就對了，不用在 500 行的檔案裡找。</p></div>
  <div class="card"><div class="card-icon tint-green">👥</div><h3>好分工</h3><p>一個人做表單，一個人做列表，各改各的檔案，Git 比較不會衝突。</p></div>
</div>

<div class="fun-fact" style="margin-top:14px;"><div class="ff-icon">🧸</div><div>元件就像樂高：先做出小積木（按鈕、卡片），再組成大積木（列表、表單），最後組成一整頁。</div></div>

<!--
【5 分鐘】
對照專案一：modules 資料夾把功能拆成不同檔案。元件化是同一個概念用在畫面上。
-->

---

<div class="page-title"><div class="pt-icon">✂️</div><div><h2>把今天的網站拆開</h2><div class="pt-sub">views 是整頁，components 是零件</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1.1fr 1fr;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">元件的組成</div></div>

```text
App.vue
├── NavBar.vue              導覽列（每頁都有）
└── RouterView              依網址換成下面其中一頁
    ├── HomeView.vue        活動列表
    │   └── EventCard.vue × N
    ├── EventDetailView.vue 活動詳細
    ├── EventCreateView.vue 新增活動
    │   └── EventForm.vue
    └── EventEditView.vue   編輯活動
        └── EventForm.vue
```

</div>
<div>
  <ul class="check-list">
    <li><span class="ck">1</span><span><b>EventCard</b> 在列表裡重複出現</span></li>
    <li><span class="ck">2</span><span><b>EventForm</b> 被新增、編輯兩頁共用</span></li>
    <li><span class="ck">3</span><span>看到「長得一樣、會重複」的區塊，就是拆元件的時機</span></li>
  </ul>
  <div class="tip-box" style="margin-top:10px;"><div class="tip-icon">🤖</div><div><b>練習：</b>把網站截圖給 AI，請它規劃元件。再自己檢查：有沒有拆得太細？有沒有該共用卻沒共用的？</div></div>
</div>
</div>

<!--
【5 分鐘】
AI 規劃元件常見的問題：拆得太細（每個按鈕一個元件）、或新增和編輯做成兩個幾乎一樣的表單。這兩種都可以拿來練習 challenge AI。
-->

---

<div class="page-title"><div class="pt-icon">🔌</div><div><h2>使用元件：import 之後當成標籤</h2><div class="pt-sub">script setup 裡 import 進來，template 就能直接用</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1.2fr 1fr;">
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">src/App.vue</div></div>

```vue
<script setup>
import NavBar from './components/NavBar.vue'
</script>

<template>
  <NavBar />
  <main class="container">
    <RouterView />
  </main>
</template>
```

</div>
<ul class="check-list">
  <li><span class="ck">1</span><span>元件名稱用<b>大寫開頭</b>（PascalCase），和 HTML 標籤區分</span></li>
  <li><span class="ck">2</span><span>檔名和元件名稱一致：<code>NavBar.vue</code> → <code>&lt;NavBar /&gt;</code></span></li>
  <li><span class="ck">3</span><span><code>RouterLink</code>、<code>RouterView</code> 是 Vue Router 提供的，不用自己 import</span></li>
</ul>
</div>

<!--
【4 分鐘】
C++ 對照：#include 之後才能呼叫函式。這裡是 import 之後才能用標籤。
-->

---

<div class="page-title"><div class="pt-icon">🗃️</div><div><h2>假資料放在哪裡？</h2><div class="pt-sub">多個頁面都要用同一份活動資料：抽成一個共用的檔案</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-4" style="margin-top:6px;align-items:start;">
<div class="code-window sm xs">
<div class="cw-bar"><div class="cw-title">src/data/events.js（上半）</div></div>

```js
import { reactive } from 'vue'

// 假資料：之後會換成向 FastAPI 要資料
export const events = reactive([
  { id: 1, name: 'Python 入門工作坊',
    date: '2027-01-20', capacity: 30, fee: 300 },
  { id: 2, name: 'AI 應用講座',
    date: '2027-01-21', capacity: 50, fee: 0 },
  { id: 3, name: '校園黑客松',
    date: '2027-01-23', capacity: 20, fee: 600 },
])
let nextId = 4
```

</div>
<div class="code-window sm xs">
<div class="cw-bar"><div class="cw-title">src/data/events.js（下半）</div></div>

```js
export function findEvent(id) {
  return events.find((e) => e.id === id)
}
export function addEvent(data) {
  const event = { id: nextId++, ...data }
  events.push(event)
  return event
}
export function updateEvent(id, data) {
  Object.assign(findEvent(id), data)
}
export function removeEvent(id) {
  const index = events.findIndex((e) => e.id === id)
  if (index !== -1) events.splice(index, 1)
}
```

</div>
</div>

<div class="tip-box" style="margin-top:8px;"><div class="tip-icon">🔁</div><div>四個函式對應 CRUD，下一堂換成 <code>fetch</code>。假資料在記憶體，<b>重新整理就恢復原狀</b>。</div></div>

<!--
【6 分鐘】
這裡刻意讓結構和 S4 的 main.py 很像：events 清單、next_id、find_event。學生會發現前後端的邏輯其實是同一套。
reactive 包起來的陣列，任何頁面修改它，所有用到它的畫面都會更新。專案變大時，會改用 Pinia 這類狀態管理工具，今天先不用。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">09</div>
  <h2>Props、Emit</h2>
  <div class="sec-sub">父傳子 · 子通知父</div>
</div>

<!--
【0 分鐘】
直接進入下一頁。
-->

---

<div class="page-title"><div class="pt-icon">⬇️</div><div><h2>Props：父元件傳資料給子元件</h2><div class="pt-sub">像呼叫函式時傳參數</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">子：EventCard.vue</div></div>

```vue
<script setup>
defineProps({
  event: { type: Object, required: true },
})
</script>

<template>
  <div class="card">
    <h3>{{ event.name }}</h3>
    <p>📅 {{ event.date }}</p>
  </div>
</template>
```

</div>
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">父：HomeView.vue</div></div>

```vue
<EventCard
  v-for="event in filtered"
  :key="event.id"
  :event="event"
/>
```

</div>
</div>

<div class="tip-box" style="margin-top:12px;"><div class="tip-icon">🔤</div><div>C++ 對照：<code>void card(const Event&amp; event)</code>。<code>defineProps</code> 宣告「我需要什麼參數」，父元件用 <code>:event="..."</code> 傳進來。</div></div>

<!--
【5 分鐘】
注意 :event 的冒號：有冒號傳的是變數 event，沒有冒號傳的是字串 "event"。
type 和 required 像 Pydantic 的型別檢查，傳錯型別時 Vue 會在 Console 警告。
-->

---

<div class="page-title"><div class="pt-icon">⬆️</div><div><h2>Emit：子元件通知父元件</h2><div class="pt-sub">「有人按了刪除！」至於要不要刪、怎麼刪，由父元件決定</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">子：EventCard.vue</div></div>

```vue
<script setup>
defineProps({ event: Object })
const emit = defineEmits(['delete'])
</script>

<template>
  <button @click="emit('delete', event.id)">
    刪除
  </button>
</template>
```

</div>
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">父：HomeView.vue</div></div>

```vue
<script setup>
function onDelete(id) {
  if (confirm('確定要刪除嗎？')) removeEvent(id)
}
</script>

<template>
  <EventCard :event="event" @delete="onDelete" />
</template>
```

</div>
</div>

<div class="tip-box" style="margin-top:12px;"><div class="tip-icon">📣</div><div><code>emit('delete', id)</code> 發出一個叫 delete 的事件；父元件用 <code>@delete</code> 接住，就像接 <code>@click</code> 一樣。</div></div>

<!--
【5 分鐘】
EventForm 也是一樣：表單只負責收集和檢查資料，emit('submit', 資料)；新增頁拿到後呼叫 addEvent，編輯頁拿到後呼叫 updateEvent。同一個元件，用在兩個地方。
-->

---

<div class="page-title"><div class="pt-icon">🎮</div><div><h2>單向資料流：資料往下，事件往上</h2><div class="pt-sub">按「讚」試試看：子元件不改資料，只通知父元件</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1fr 1.1fr;">
<div>
  <div class="flow" style="flex-direction:column;align-items:stretch;gap:6px;">
    <div class="step"><span class="s-icon">👨‍👧</span><div class="s-label">父元件：擁有資料</div></div>
    <div class="arrow" style="text-align:center;">⬇ Props（資料）　⬆ Emit（事件）</div>
    <div class="step"><span class="s-icon">🧒</span><div class="s-label">子元件：顯示資料、回報事件</div></div>
  </div>
  <div class="tip-box" style="margin-top:12px;"><div class="tip-icon">🚫</div><div>props 是<b>唯讀</b>的。子元件直接改 props，Vue 會在 Console 警告，資料也會亂掉。</div></div>
</div>
<div class="demo-frame"><span class="demo-tag">可以操作</span><PropsDemo /></div>
</div>

<!--
【3 分鐘】
右邊的示範：卡片是子元件，只收到 name 和 likes 兩個 props；按讚時 emit('like')，由父元件把 likes 加 1，父元件的總數也跟著變。
為什麼要這樣：資料只有一個主人，出問題時只要找父元件，不用猜是哪個子元件偷偷改了資料。
-->

---

<div class="page-title"><div class="pt-icon">🤖</div><div><h2>AI 挑戰：子元件可以直接改 props 嗎？</h2><div class="pt-sub">AI 為了讓程式「能動」，有時會這樣寫</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">❌ 在子元件直接改 props</div></div>

```js
const props = defineProps({ event: Object })

function like() {
  props.event.likes++   // 改到父元件的資料
}
```

</div>
<div class="chat">
  <div class="me"><div class="who">你</div>這樣寫畫面也會更新，為什麼不行？請用「單向資料流」的角度解釋，並改成用 emit 的寫法。</div>
</div>
</div>

<div class="tip-box" style="margin-top:12px;"><div class="tip-icon">🔍</div><div>改物件<b>裡面</b>的屬性，Vue 不一定會警告，但資料被誰改的就追不到了。看到子元件裡有 <code>props.xxx = </code> 或 <code>props.xxx++</code>，就要停下來想。</div></div>

<!--
【2 分鐘】
props.event = 新物件 會被 Vue 擋下並警告；但 props.event.likes++ 改的是物件裡面，Vue 不會擋，只是違反單向資料流。這正是 AI 容易寫出、又不容易被發現的問題。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">10</div>
  <h2>Vue Router</h2>
  <div class="sec-sub">多頁面切換 · 課後作業</div>
</div>

<!--
【0 分鐘】
直接進入下一頁。
-->

---

<div class="page-title"><div class="pt-icon">🧭</div><div><h2>Router：網址對應哪個頁面</h2><div class="pt-sub">和 S4 的 FastAPI 路由很像，只是換成前端</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1.35fr 1fr;">
<div class="code-window sm xs">
<div class="cw-bar"><div class="cw-title">src/router/index.js</div></div>

```js
import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import EventDetailView from '../views/EventDetailView.vue'
import EventCreateView from '../views/EventCreateView.vue'
import EventEditView from '../views/EventEditView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', component: HomeView },
    { path: '/events/new', component: EventCreateView },
    { path: '/events/:id', component: EventDetailView },
    { path: '/events/:id/edit', component: EventEditView },
  ],
})

export default router
```

</div>
<div>
<table class="cmp mini">
  <thead><tr><th>S4 FastAPI</th><th>Vue Router</th></tr></thead>
  <tbody>
    <tr><td><code>/events/{event_id}</code></td><td><code>/events/:id</code></td></tr>
    <tr><td>回傳 JSON</td><td>顯示一個頁面元件</td></tr>
    <tr><td>在伺服器執行</td><td>在瀏覽器執行，<b>不重新載入</b></td></tr>
  </tbody>
</table>
<div class="tip-box" style="margin-top:10px;"><div class="tip-icon">💡</div><div><code>:id</code> 是網址裡的變數，就像 S4 的 Path Parameter。</div></div>
</div>
</div>

<!--
【3 分鐘】
路由是前端的「網址 → 頁面」對照表。和 FastAPI 的寫法對照，學生會很快理解。
-->

---

<div class="page-title"><div class="pt-icon">🔗</div><div><h2>換頁的三種方式</h2><div class="pt-sub">都不會重新載入整個網頁；useRoute、useRouter 都從 <code>vue-router</code> import</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-3" style="margin-top:8px;align-items:start;grid-template-columns:0.95fr 1.1fr 1.1fr;">
<div class="code-window sm xs">
<div class="cw-bar"><div class="cw-title">① 連結：RouterLink</div></div>

```vue
<RouterLink
  :to="`/events/${event.id}`">
  {{ event.name }}
</RouterLink>
```

</div>
<div class="code-window sm xs">
<div class="cw-bar"><div class="cw-title">② 讀網址參數：useRoute</div></div>

```js
const route = useRoute()
const event = computed(() =>
  findEvent(Number(route.params.id)))
```

</div>
<div class="code-window sm xs">
<div class="cw-bar"><div class="cw-title">③ 程式換頁：useRouter</div></div>

```js
const router = useRouter()
function onSubmit(data) {
  const event = addEvent(data)
  router.push(`/events/${event.id}`)
}
```

</div>
</div>

<div class="tip-box" style="margin-top:12px;"><div class="tip-icon">⚠️</div><div><code>route.params.id</code> 是<b>字串</b> <code>"1"</code>，要用 <code>Number()</code> 轉成數字才找得到 id 是 1 的活動（<code>"1" === 1</code> 是 false）。</div></div>

<!--
【4 分鐘】
為什麼用 RouterLink 不用 a 標籤：a 標籤會重新載入整個網頁，資料（包括假資料）全部重來；RouterLink 只換 RouterView 的內容。
Number 轉換是很常見的 bug，可以讓學生故意拿掉看看會發生什麼事：詳細頁會顯示「找不到這個活動」。
-->

---

<div class="page-title"><div class="pt-icon">⬜</div><div><h2>網址打錯了，畫面一片空白？</h2><div class="pt-sub">不要讓使用者看到程式的瑕疵</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:6px;align-items:start;">
<div>
  <div style="font-weight:700;margin-bottom:6px;">❌ 沒處理：打開 <code>/evnets/1</code></div>
  <img src="/images/s8/blank.png" class="shot" alt="網址打錯時，導覽列下方一片空白">
</div>
<div>
  <div style="font-weight:700;margin-bottom:6px;">✅ 有處理：同一個網址</div>
  <img src="/images/s8/notfound.png" class="shot" alt="網址打錯時，顯示 404 找不到這個頁面和回到首頁按鈕">
</div>
</div>

<div class="tip-box" style="margin-top:12px;"><div class="tip-icon">🙈</div><div>Vue Router 對不到網址時，<code>&lt;RouterView /&gt;</code> 什麼都不顯示，只在 Console 留一行警告 <code>No match found for location "/evnets/1"</code>。使用者看不到 Console，只會覺得<b>網站壞了</b>。</div></div>

<!--
【3 分鐘】
兩張圖是在今天的 event-web 實際截的：左邊是原本的專案，右邊是加上 404 頁面之後。
白畫面是前端最糟的錯誤畫面：使用者不知道發生什麼事，也不知道下一步要做什麼。好的錯誤畫面要說明發生了什麼，並給一條出路（回到首頁）。
-->

---

<div class="page-title"><div class="pt-icon">🧭</div><div><h2>統一的 404 頁面</h2><div class="pt-sub">一條「接住所有網址」的路由，放在最後</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-4" style="margin-top:6px;align-items:start;grid-template-columns:1fr 1fr;">
<div class="code-window sm xs">
<div class="cw-bar"><div class="cw-title">src/router/index.js（節錄）</div></div>

```js
import NotFoundView from '../views/NotFoundView.vue'

routes: [
  { path: '/', component: HomeView },
  { path: '/events/:id', component: EventDetailView },
  // ……其他頁面（略）
  // 放在最後：上面都對不到，才會來這裡
  { path: '/:pathMatch(.*)*', name: 'NotFound',
    component: NotFoundView },
],
```

</div>
<div class="code-window sm xs">
<div class="cw-bar"><div class="cw-title">src/views/NotFoundView.vue（節錄）</div></div>

```vue
<script setup>
import { useRoute } from 'vue-router'
const route = useRoute()
</script>
<template>
  <div class="not-found">
    <div class="code">404</div>
    <h2>找不到這個頁面</h2>
    <p>網址 <code>{{ route.fullPath }}</code>
      可能打錯了，或頁面已經移除。</p>
    <RouterLink to="/">回到首頁</RouterLink>
  </div>
</template>
```

</div>
</div>

<div class="tip-box" style="margin-top:10px;"><div class="tip-icon">💡</div><div><code>/:pathMatch(.*)*</code> 的意思是「任何路徑」。實測：<code>/evnets/1</code>、<code>/a/b/c</code> 都會顯示 404 頁面，<code>/events/1</code> 還是正常的詳細頁。</div></div>

<!--
【4 分鐘】
這兩段程式都實際加進 event-web 測試過。catch-all 一定要放在最後的習慣要養成（雖然 Vue Router 會依照路徑的明確程度排序，放最後讀起來最清楚）。
NotFoundView 的樣式（大大的 404、按鈕）在投影片上省略，學生可以自由設計，例如放一張可愛的圖。
上線之後，伺服器也要設定把找不到的網址交給 Vue（S10 Nginx 的 try_files），這個 404 頁面才會出現。
-->

---

<div class="page-title"><div class="pt-icon">🗣️</div><div><h2>錯誤訊息：給使用者看的，不是給工程師看的</h2><div class="pt-sub">後端回的 JSON、程式的錯誤，不要直接印在畫面上</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:6px;align-items:start;grid-template-columns:1fr 1.15fr;">
<div>
  <div style="font-weight:700;margin-bottom:6px;">❌ 使用者看到的畫面</div>
  <div class="code-window sm xs">
  <div class="cw-bar"><div class="cw-title">直接把錯誤印出來</div></div>
<pre class="out" style="font-size:12px;"><span class="err">{"detail":"Not Found"}</span>
<span class="err">{"detail":"Not authenticated"}</span>
<span class="err">{404: "not found"}</span>
<span class="err">Error: Request failed with status code 401</span>
<span class="err">TypeError: Cannot read properties of
  undefined (reading 'name')</span></pre>
  </div>
  <div class="tip-box" style="margin-top:10px;"><div class="tip-icon">😨</div><div>使用者看不懂，還會覺得網站不安全；錯誤訊息也可能洩漏系統資訊給攻擊者。</div></div>
</div>
<div>
  <div style="font-weight:700;margin-bottom:6px;">✅ 翻譯成使用者看得懂的話</div>
  <table class="cmp mini">
    <thead><tr><th>狀況</th><th>畫面上顯示</th></tr></thead>
    <tbody>
      <tr><td>401</td><td>請先登入</td></tr>
      <tr><td>403</td><td>你沒有權限做這件事</td></tr>
      <tr><td>404</td><td>找不到這個活動</td></tr>
      <tr><td>422</td><td>資料格式不正確，請檢查欄位</td></tr>
      <tr><td>500</td><td>系統忙碌中，請稍後再試</td></tr>
      <tr><td>連不上</td><td>連不上伺服器，請檢查網路</td></tr>
    </tbody>
  </table>
  <div class="tip-box" style="margin-top:10px;"><div class="tip-icon">🔧</div><div>技術細節用 <code>console.error</code> 留給工程師看。S9 會寫一個 <code>errorMessage()</code> 統一翻譯。</div></div>
</div>
</div>

<!--
【4 分鐘】
左邊這些都是真實會出現的錯誤字串：FastAPI 預設的 detail、Axios 的錯誤訊息、JavaScript 讀取 undefined 的錯誤。
原則：使用者要知道「發生什麼事」和「下一步可以做什麼」；工程師要知道「哪裡出錯」。兩者分開。
上線後的網站，工程師通常把技術細節送到監控服務（例如 Sentry），而不是印在畫面上。
和 S7 連結：詳細的錯誤訊息（資料表名稱、程式路徑）會幫攻擊者了解你的系統。
-->

---

<div class="page-title"><div class="pt-icon">🥅</div><div><h2>程式出錯了：app.config.errorHandler</h2><div class="pt-sub">任何元件出錯，都有人接住</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-4" style="margin-top:6px;align-items:start;grid-template-columns:1.15fr 1fr;">
<div>
<div class="code-window sm xs">
<div class="cw-bar"><div class="cw-title">src/main.js（加在 mount 之前）</div></div>

```js
import { appError } from './appError.js'

// 任何元件出錯都會來這裡
app.config.errorHandler = (err, instance, info) => {
  console.error('[畫面錯誤]', info, err) // 給工程師看
  appError.value = true                 // 畫面顯示友善訊息
}
```

</div>
<div class="code-window sm xs" style="margin-top:8px;">
<div class="cw-bar"><div class="cw-title">src/App.vue 的 template</div></div>

```vue
<main class="container">
  <ErrorMessage v-if="appError" />
  <RouterView v-else />
</main>
```

</div>
</div>
<div>
  <div class="code-window sm xs">
  <div class="cw-bar"><div class="cw-title">實測：某個頁面讀了 undefined.name</div></div>
<pre class="out" style="font-size:12px;"><span class="dim">沒有 errorHandler：</span>
畫面：<span class="err">（一片空白）</span>
Console：[Vue warn]: Unhandled error
  during execution of setup function
&nbsp;
<span class="dim">有 errorHandler：</span>
畫面：<span class="ok">😵 頁面出了點問題</span>
      <span class="ok">請重新整理，或稍後再試一次。</span>
Console：[畫面錯誤] setup function
  TypeError: Cannot read properties…</pre>
  </div>
  <div class="tip-box" style="margin-top:10px;"><div class="tip-icon">📌</div><div><code>appError</code> 是一個共用的 <code>ref(false)</code>，放在 <code>src/appError.js</code>，main.js 和 App.vue 都 import 它。</div></div>
</div>
</div>

<!--
【4 分鐘】
右邊是實際測試的結果：故意做一個在 setup 裡讀取 undefined.name 的頁面。沒有 errorHandler 時畫面整個空白；加上之後，畫面顯示友善訊息，技術細節留在 Console。
ErrorMessage 元件裡的「回到首頁」用一般的 a 標籤，讓整個網頁重新載入，錯誤狀態也一起清掉。
只想接住某一區塊的錯誤，可以在父元件用 onErrorCaptured，這裡先知道有這個東西就好。
-->

---


<div class="page-title"><div class="pt-icon">📝</div><div><h2>課後作業：個人專題前端初版</h2><div class="pt-sub">用今天的方法，做出自己專題的畫面</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-4" style="margin-top:8px;">
<ul class="check-list">
  <li><span class="ck">1</span><span>用 <code>npm create vue@latest</code> 建立專案（勾 Router）</span></li>
  <li><span class="ck">2</span><span><b>至少兩個頁面</b>，有導覽列可以切換</span></li>
  <li><span class="ck">3</span><span>一個<b>表單</b>：v-model、送出前檢查、顯示錯誤訊息</span></li>
  <li><span class="ck">4</span><span>一個<b>清單</b>：v-for 顯示假資料，能新增或刪除</span></li>
</ul>
<div>
  <ul class="check-list">
    <li><span class="ck">5</span><span>至少拆出<b>一個</b>用 Props 和 Emit 的元件</span></li>
  </ul>
  <div class="tip-box" style="margin-top:10px;"><div class="tip-icon">⭐</div><div><b>加分：</b>同一個表單元件，同時用在新增和編輯兩個頁面。</div></div>
  <div class="tip-box" style="margin-top:10px;"><div class="tip-icon">🤖</div><div>用了 AI 的地方要註明，並能解釋每個元件的 Props 和 Emit。</div></div>
</div>
</div>

<!--
【2 分鐘】
個人專題還沒有題目的同學，可以直接延伸今天的活動管理網站，例如加上報名頁面。
繳交方式與期限：待補。
-->

---

<div class="page-title"><div class="pt-icon">✅</div><div><h2>驗收標準</h2><div class="pt-sub">今天結束時，你應該能做到這些</div></div></div>
<div class="title-underline"></div>

<ul class="check-list" style="margin-top:10px;">
  <li><span class="ck">1</span><span>能用 <code>npm create vue@latest</code> 建立 Vue 3 專案並啟動</span></li>
  <li><span class="ck">2</span><span>能說明 Component 的用途，並用 Props、Emit 傳遞資料</span></li>
  <li><span class="ck">3</span><span>能使用 <code>ref</code>、<code>v-if</code>、<code>v-for</code>、<code>v-model</code></span></li>
  <li><span class="ck">4</span><span>能製作有驗證、有錯誤訊息的基本表單</span></li>
  <li><span class="ck">5</span><span>能用 Vue Router 完成至少兩個頁面的切換</span></li>
</ul>

<!--
【1 分鐘】
下一堂：把今天的前端接上 FastAPI，假資料換成真的 API，屆時 S5 的 CORS 設定要把 5173 加進去。
-->

---
layout: center
class: end-slide
---

<div style="position:relative;z-index:2;">
  <div style="font-size:72px;line-height:1.2;margin-bottom:12px;">🧩</div>
  <h1 style="font-size:48px;line-height:1.3;">管好資料，<br>畫面自己會跟上</h1>
  <p style="margin-top:20px;">響應式資料 · 元件化 · 資料往下、事件往上</p>
</div>

<!--
【0 分鐘】
開放提問。
-->

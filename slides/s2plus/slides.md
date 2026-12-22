---
theme: default
title: 補充課程：從靜態 HTML 到 Bootstrap 5
info: |
  2027 冬季營 S2+
  補充課程：從靜態 HTML 到 Bootstrap 5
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
  <div class="cover-badge">🏕️ 2027 冬季營 · 補充課程 S2+</div>
  <h1>從靜態 HTML<br>到 Bootstrap 5</h1>
  <div class="cover-sub">不用從零寫 CSS，也能做出好看又支援手機的網站</div>
  <div class="cover-meta">
    <div class="m-chip">🧱 CSS 框架</div>
    <div class="m-chip">📐 Grid 排版</div>
    <div class="m-chip">🧩 元件</div>
    <div class="m-chip">🌙 深色模式</div>
  </div>
</div>

<!--
【1 分鐘】
這是一小時的補充課程，接在 S2 之後。請學員打開 S2 做好的個人網站資料夾，今天要把它改版成 Bootstrap。
-->

---

<div class="page-title"><div class="pt-icon">🗺️</div><div><h2>今日課程地圖</h2><div class="pt-sub">一小時，把 S2 的網站升級</div></div></div>
<div class="title-underline"></div>

<table class="cmp" style="margin-top:8px;">
  <thead><tr><th>單元</th><th>內容</th><th>時間</th></tr></thead>
  <tbody>
    <tr><td><b>1　為什麼需要 CSS 框架</b></td><td>手寫 CSS 的痛點、Bootstrap 是什麼、Bootstrap 5 的新變化</td><td>12 分鐘</td></tr>
    <tr><td><b>2　Grid 與 Utilities</b></td><td>CDN 引入、container / row / col、斷點、工具類別</td><td>16 分鐘</td></tr>
    <tr><td><b>3　元件與深色模式</b></td><td>按鈕、卡片、Navbar、Modal、data-bs-theme</td><td>10 分鐘</td></tr>
    <tr><td><b>4　改版實作</b></td><td>把 S2 的個人網站改成 Bootstrap 版</td><td>15 分鐘</td></tr>
    <tr><td><b>5　AI 協作與比較</b></td><td>抓出 AI 給的舊版寫法、和 Tailwind 比較、優缺點</td><td>7 分鐘</td></tr>
  </tbody>
</table>

<div class="tip-box" style="margin-top:16px;">
  <div class="tip-icon">🎯</div>
  <div>今天結束時，你的個人網站會有<b>導覽列、卡片排版、手機版選單</b>和<b>深色模式</b>，而且幾乎不用寫 CSS。</div>
</div>

<!--
【1 分鐘】
說明今天以「改版自己的網站」為主線，每學一個概念就套用到網站上。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">01</div>
  <h2>為什麼需要 CSS 框架</h2>
  <div class="sec-sub">手寫 CSS 的痛點 · Bootstrap 是什麼 · Bootstrap 5</div>
</div>

<!--
【1 分鐘】
先回顧 S2 的成果，再看看手寫 CSS 會遇到什麼問題。
-->

---

<div class="page-title"><div class="pt-icon">🔙</div><div><h2>回顧：S2 手寫的個人網站</h2><div class="pt-sub">每一行 CSS 都是自己寫的</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="grid-template-columns:1.15fr 1fr;margin-top:8px;align-items:start;">
  <div>
    <img src="/images/s2plus/before.png" class="shot" alt="S2 手寫 CSS 的個人網站">
    <div class="shot-cap">S2 的成果：header、兩張白色卡片、用 Flexbox 排的興趣清單</div>
  </div>
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">style.css（節錄）</div></div>

```css
* { box-sizing: border-box; }
header {
  background-color: #2563eb;
  color: white;
  text-align: center;
  padding: 24px;
}
section {
  max-width: 700px;
  margin: 20px auto;
  padding: 20px;
  background-color: white;
  border-radius: 12px;
}
ul { display: flex; gap: 12px; }
```

</div>
</div>

<!--
【2 分鐘】
請學員打開自己的網站。這已經很不錯了，但如果要再加導覽列、手機版選單、按鈕、提示框，每一個都要從零寫 CSS。
-->

---

<div class="page-title"><div class="pt-icon">😩</div><div><h2>手寫 CSS 的三個痛點</h2><div class="pt-sub">網站越大，問題越明顯</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-3 gap-5" style="margin-top:10px;">
  <div class="card"><div class="card-icon">📱</div><h3>手機版很麻煩</h3><p>要自己寫 <code>@media</code>，決定在哪個寬度換排版，手機、平板、電腦都要測。</p></div>
  <div class="card"><div class="card-icon">🎨</div><h3>風格難一致</h3><p>這頁按鈕圓角 8px、那頁 6px；藍色有三種。人一多、頁面一多就亂掉。</p></div>
  <div class="card"><div class="card-icon">⏳</div><h3>重複造輪子</h3><p>導覽列、表單、彈出視窗、提示框……每個網站都需要，卻每次都從零開始寫。</p></div>
</div>

<div class="tip-box" style="margin-top:20px;">
  <div class="tip-icon">💡</div>
  <div>這些問題大家都遇過，所以有人把<b>常用的樣式和元件先寫好、測好</b>，打包成一個檔案給大家用，這就是 <b>CSS 框架</b>。</div>
</div>

<!--
【2 分鐘】
可以問學員：S2 練習時，誰的網站在手機上看起來怪怪的？大多數人沒有處理手機版。
-->

---

<div class="page-title"><div class="pt-icon">🧰</div><div><h2>CSS 框架是什麼？</h2><div class="pt-sub">別人寫好的樣式工具箱，用 class 名稱來取用</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:10px;">
  <div class="card"><h3>🧱 像樂高積木</h3><p>零件的形狀、顏色都設計好了，你只要決定<b>怎麼組合</b>。在 HTML 加上 <code>class="btn btn-primary"</code>，就得到一顆設計好的按鈕。</p></div>
  <div class="card"><h3>📚 像 C++ 的 STL</h3><p>寫 C++ 不會自己從零寫動態陣列，而是直接用 <code>std::vector</code>。CSS 框架就是網頁樣式的「標準函式庫」。</p></div>
</div>

<table class="cmp" style="margin-top:16px;">
  <thead><tr><th></th><th>手寫 CSS</th><th>CSS 框架</th></tr></thead>
  <tbody>
    <tr><td><b>寫法</b></td><td>自己寫選擇器與屬性</td><td>在 HTML 加上框架提供的 class</td></tr>
    <tr><td><b>手機版</b></td><td>自己寫 <code>@media</code></td><td>內建斷點，加 class 就好</td></tr>
    <tr><td><b>自由度</b></td><td>完全自由</td><td>在框架的規則裡變化</td></tr>
  </tbody>
</table>

<!--
【1 分鐘】
學員學過 C/C++，用 STL 類比最直接：不用重新發明輪子，但要先讀懂說明書，也就是官方文件。
-->

---

<div class="page-title"><div class="pt-icon">🅱️</div><div><h2>Bootstrap 是什麼？</h2><div class="pt-sub">全世界最有名的 CSS 框架之一</div></div></div>
<div class="title-underline"></div>

<div class="timeline" style="margin-top:12px;">
  <div class="tl"><b>2011</b>Twitter 的兩位工程師開源發布</div>
  <div class="tl"><b>v3・2013</b>改成「行動裝置優先」</div>
  <div class="tl"><b>v4・2018</b>排版改用 Flexbox</div>
  <div class="tl"><b>v5・2021</b>移除 jQuery</div>
  <div class="tl"><b>v5.3・2023</b>加入深色模式</div>
  <div class="tl now"><b>5.3.9</b>目前最新穩定版（2026 年 11 月）</div>
</div>

<div class="grid grid-cols-2 gap-5" style="margin-top:18px;">
  <div class="card"><h3>📦 裡面有什麼</h3><p><b>CSS</b>：排版、顏色、文字、元件樣式<br><b>JavaScript</b>：選單展開、彈出視窗等互動</p></div>
  <div class="card"><h3>🌍 誰在用</h3><p>大量的公司官網、後台管理系統、學校網站都用 Bootstrap，學會了也比較容易看懂別人的網站。</p></div>
</div>

<div class="fun-fact" style="margin-top:14px;">
  <div class="ff-icon">🔭</div>
  <div><b>Bootstrap 6</b> 已經在 2026 年 10 月推出 alpha 測試版，還不是正式版。今天學的 v5 是目前的正式版本。</div>
</div>

<!--
【3 分鐘】
Bootstrap 原本是 Twitter 內部用來統一工具介面的樣式，2011 年開源。
版本與日期是 2026 年 12 月查詢 npm 的結果：最新穩定版 5.3.9 於 2026 年 11 月發布，6.0.0 alpha 版於 2026 年 10 月開始發布。上課前可以到 getbootstrap.com 確認有沒有更新的版本。
-->

---

<div class="page-title"><div class="pt-icon">✨</div><div><h2>Bootstrap 5 有什麼不一樣？</h2><div class="pt-sub">網路上很多教學還是 v3、v4，要分得出來</div></div></div>
<div class="title-underline"></div>

<table class="cmp" style="margin-top:8px;">
  <thead><tr><th>變化</th><th>說明</th></tr></thead>
  <tbody>
    <tr><td><b>🚫 不再需要 jQuery</b></td><td>互動功能改用原生 JavaScript 寫成，少載入一個函式庫</td></tr>
    <tr><td><b>🎛️ CSS 變數</b></td><td>顏色、字體都是 <code>--bs-</code> 開頭的變數，改一行就能換主題色</td></tr>
    <tr><td><b>↔️ 支援由右到左（RTL）</b></td><td>左右改叫 start / end，例如 <code>ml-3</code> 改名為 <code>ms-3</code></td></tr>
    <tr><td><b>🧪 Utility API</b></td><td>可以產生自己的工具類別</td></tr>
    <tr><td><b>📺 新增 xxl 斷點</b></td><td>寬度 1400px 以上的大螢幕</td></tr>
    <tr><td><b>🌙 深色模式（5.3 起）</b></td><td>在 HTML 加 <code>data-bs-theme="dark"</code> 就能切換</td></tr>
  </tbody>
</table>

<div class="tip-box" style="margin-top:14px;">
  <div class="tip-icon">⚠️</div>
  <div>網路文章和 AI 常常給你 <b>v4 的寫法</b>，貼上去<b>不會報錯，只是沒效果</b>。今天最後會練習把它們抓出來。</div>
</div>

<!--
【3 分鐘】
重點是 RTL：阿拉伯文、希伯來文是由右往左寫，所以 Bootstrap 5 把 left / right 改名為 start / end，這是 v4 和 v5 最常見的差異。
jQuery 是早期很流行的 JavaScript 函式庫，現在瀏覽器原生功能已經足夠，所以 v5 把它拿掉了。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">02</div>
  <h2>Grid 與 Utilities</h2>
  <div class="sec-sub">CDN 引入 · container / row / col · 斷點 · 工具類別</div>
</div>

<!--
【1 分鐘】
先把 Bootstrap 引入網頁，再學最重要的兩件事：Grid 排版和工具類別。
-->

---

<div class="page-title"><div class="pt-icon">🔌</div><div><h2>引入 Bootstrap：用 CDN</h2><div class="pt-sub">不用下載、不用安裝，貼兩行就能用</div></div></div>
<div class="title-underline"></div>

<div class="code-window xs" style="margin-top:6px;">
<div class="cw-bar"><div class="cw-title">index.html</div></div>

```html
<head>
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <!-- 1. CSS：放在 head 裡 -->
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.9/dist/css/bootstrap.min.css"
        rel="stylesheet" crossorigin="anonymous"
        integrity="sha384-yEPZ7jP9S0QKiUQ0m3jjsO4ProIW7wvR9gXkI7JOGa2XVsw53Yke2bsdkBbjmmiX">
</head>
<body>  ...網頁內容...
  <!-- 2. JavaScript：放在 body 最後面 -->
  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.9/dist/js/bootstrap.bundle.min.js"
          crossorigin="anonymous"
          integrity="sha384-WyOxWvTyr1QaMPfiPJSv76iReVthorl5uWlFtZPyK0IEB0hGzo9y5Bp9mYanr8Bu"></script>
</body>
```

</div>

<table class="cmp dense" style="margin-top:4px;">
  <tbody>
    <tr><td><b>🌐 CDN</b></td><td>放在世界各地的檔案伺服器，由離你近的那台送檔案</td></tr>
    <tr><td><b>🔒 integrity</b></td><td>檔案的「指紋」，檔案被竄改過，瀏覽器就拒絕使用</td></tr>
    <tr><td><b>📦 bundle</b></td><td>內含 Popper，下拉選單、提示框才能正確定位</td></tr>
  </tbody>
</table>

<!--
【3 分鐘】
這兩段請直接從 getbootstrap.com 首頁複製，不要手打，也不要讓 AI 憑記憶產生，因為 integrity 值錯一個字，整個檔案就不會載入。
畫面上的 integrity 值是講師在 2026 年 12 月對 5.3.9 的實際檔案計算出來的，並在瀏覽器確認可以正常載入。
viewport 那一行一定要有，否則手機會用電腦版寬度顯示，Bootstrap 的手機排版就失效了。
integrity 的原理是雜湊，S7 資訊安全課會再提到。
-->

---

<div class="page-title"><div class="pt-icon">✍️</div><div><h2>練習 1：幫網站接上 Bootstrap</h2><div class="pt-sub">2 分鐘</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
  <ol class="num-list">
    <li><span>把 S2 的 <code>my-website</code> 資料夾<b>複製一份</b>，改名為 <code>my-website-bs</code></span></li>
    <li><span>在 <code>&lt;head&gt;</code> 貼上 Bootstrap 的 CSS 那一行</span></li>
    <li><span>在 <code>&lt;/body&gt;</code> 前面貼上 JavaScript 那一行</span></li>
    <li><span>確認有 <code>viewport</code> 那一行</span></li>
    <li><span>用 Live Server 開啟，觀察字體和間距有沒有改變</span></li>
  </ol>
  <div>
    <div class="tip-box"><div class="tip-icon">👀</div><div><b>看出差別了嗎？</b>字體、行高、標題大小都變了。這是 Bootstrap 內建的 <b>Reboot</b>：先把各瀏覽器不一致的預設樣式統一。</div></div>
    <div class="tip-box" style="margin-top:12px;"><div class="tip-icon">🔍</div><div><b>確認有載入：</b>按 F12，在 Console 輸入 <code>bootstrap</code>，看到一個物件就代表 JavaScript 載入成功。</div></div>
  </div>
</div>

<!--
【2 分鐘】
先複製一份，保留原本的版本，方便最後比較前後差異，也避免改壞後回不去。
如果 Console 出現 integrity 相關的錯誤，通常是 integrity 值複製不完整。
-->

---

<div class="page-title"><div class="pt-icon">📐</div><div><h2>Grid：12 欄排版系統</h2><div class="pt-sub">container 包住 row，row 裡面放 col</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="grid-template-columns:1fr 1fr;margin-top:8px;align-items:start;">
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">三層結構</div></div>

```html
<div class="container">     <!-- 置中、限制最大寬度 -->
  <div class="row">         <!-- 一橫列 -->
    <div class="col-4">
      左邊佔 4 欄
    </div>
    <div class="col-8">
      右邊佔 8 欄
    </div>
  </div>
</div>
```

</div>
  <div>
    <ul class="check-list">
      <li><span class="ck">1</span><span><b>container</b>：內容置中，左右留白</span></li>
      <li><span class="ck">2</span><span><b>row</b>：一橫列，把裡面的欄排成一排</span></li>
      <li><span class="ck">3</span><span><b>col</b>：一列總共 <b>12 欄</b>，數字代表佔幾欄</span></li>
    </ul>
    <div class="tip-box" style="margin-top:14px;"><div class="tip-icon">🧮</div><div>為什麼是 12？因為 12 可以被 2、3、4、6 整除：兩欄就是 <code>col-6</code>，三欄就是 <code>col-4</code>，四欄就是 <code>col-3</code>。</div></div>
  </div>
</div>

<!--
【3 分鐘】
Grid 底層其實就是 S2 學過的 Flexbox，Bootstrap 幫我們把常用的寬度先算好了。
可以請學員算：一列要放 3 張卡片，每張用 col 幾？答案是 col-4。
只寫 col 不加數字，代表大家平分剩下的空間。
-->

---

<div class="page-title"><div class="pt-icon">📱</div><div><h2>斷點：不同螢幕寬度，不同排法</h2><div class="pt-sub">一行 class，就能做出手機版</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="grid-template-columns:0.85fr 1.15fr;margin-top:6px;align-items:start;">
  <div>
    <table class="cmp dense">
      <thead><tr><th>斷點</th><th>螢幕寬度</th><th>常見裝置</th></tr></thead>
      <tbody>
        <tr><td>（無）</td><td>未滿 576px</td><td>手機直拿</td></tr>
        <tr><td><code>sm</code></td><td>≥ 576px</td><td>手機橫拿</td></tr>
        <tr><td><code>md</code></td><td>≥ 768px</td><td>平板</td></tr>
        <tr><td><code>lg</code></td><td>≥ 992px</td><td>筆電</td></tr>
        <tr><td><code>xl</code></td><td>≥ 1200px</td><td>桌機</td></tr>
        <tr><td><code>xxl</code></td><td>≥ 1400px</td><td>大螢幕</td></tr>
      </tbody>
    </table>
    <div class="code-window" style="margin-top:10px;">
      <div class="cw-bar"><div class="cw-title">每張卡片</div></div>
<pre style="font-size:13px;">&lt;div class="col-12 col-md-6 col-lg-3"&gt;</pre>
    </div>
  </div>
  <div>
    <div class="shot-cap" style="text-align:left;">400px（手機）：<code>col-12</code> 一張佔滿</div>
    <img src="/images/s2plus/grid-400.png" class="shot" style="width:42%;" alt="手機寬度時一列一張">
    <div class="shot-cap" style="text-align:left;margin-top:6px;">800px（平板）：<code>col-md-6</code> 一列兩張</div>
    <img src="/images/s2plus/grid-800.png" class="shot" style="width:75%;" alt="平板寬度時一列兩張">
    <div class="shot-cap" style="text-align:left;margin-top:6px;">1200px（筆電）：<code>col-lg-3</code> 一列四張</div>
    <img src="/images/s2plus/grid-1200.png" class="shot" alt="筆電寬度時一列四張">
  </div>
</div>

<!--
【3 分鐘】
三張圖是同一份 HTML，在瀏覽器調成三種寬度的實際截圖。
讀法：col-md-6 的意思是「從 md（768px）開始，往上都佔 6 欄」。比它小的寬度，就用前面較小的設定 col-12。
這就是「行動裝置優先」：先寫手機版，再往大螢幕加規則。
現場示範：用 F12 的裝置模式，拖動寬度看卡片重新排列。
-->

---

<div class="page-title"><div class="pt-icon">🧽</div><div><h2>Utilities：工具類別</h2><div class="pt-sub">一個 class 只做一件事，組合起來就是樣式</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:6px;align-items:start;">
  <table class="cmp dense">
    <thead><tr><th>類別</th><th>效果</th></tr></thead>
    <tbody>
      <tr><td><code>m-3</code>、<code>p-3</code></td><td>四邊 margin / padding</td></tr>
      <tr><td><code>mt-2</code>、<code>mb-4</code></td><td>上方 / 下方（t、b）</td></tr>
      <tr><td><code>ms-2</code>、<code>me-2</code></td><td>開頭 / 結尾（start、end）</td></tr>
      <tr><td><code>mx-auto</code>、<code>py-3</code></td><td>左右 / 上下（x、y）</td></tr>
      <tr><td><code>text-center</code>、<code>fw-bold</code></td><td>置中、粗體</td></tr>
      <tr><td><code>text-primary</code>、<code>bg-light</code></td><td>文字顏色、背景顏色</td></tr>
      <tr><td><code>d-flex</code>、<code>gap-2</code></td><td>Flexbox、間距</td></tr>
      <tr><td><code>rounded</code>、<code>shadow</code></td><td>圓角、陰影</td></tr>
    </tbody>
  </table>
  <div>
    <div class="card"><h3>🔢 數字是級距，不是 px</h3><p><code>0</code> 到 <code>5</code> 共六級：0、0.25、0.5、1、1.5、3 倍字體大小。預設字體 16px，<code>p-3</code> 就是 16px。</p></div>
    <div class="card" style="margin-top:12px;"><h3>🎨 顏色有語意</h3><p><code>primary</code> 主色、<code>success</code> 成功、<code>danger</code> 危險、<code>warning</code> 警告、<code>secondary</code> 次要。按鈕、文字、背景都通用。</p></div>
  </div>
</div>

<!--
【3 分鐘】
命名規則：屬性縮寫 加 方向 加 級距。m 是 margin、p 是 padding；t 上、b 下、s 開頭、e 結尾、x 左右、y 上下。
顏色用語意命名，好處是之後換主題色只要改一個地方，所有 primary 都會一起變。
-->

---

<div class="page-title"><div class="pt-icon">⚖️</div><div><h2>同一個效果：手寫 CSS vs Utilities</h2><div class="pt-sub">S2 的興趣清單，改用 Bootstrap 的寫法</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
  <div>
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">S2：HTML + style.css</div></div>

```html
<ul>
  <li>籃球</li>
  <li>畫畫</li>
</ul>
```

```css
ul { display: flex; gap: 12px;
     list-style: none; padding: 0; }
li { background-color: #dbeafe;
     padding: 4px 12px;
     border-radius: 8px; }
```

</div>
  </div>
  <div>
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">Bootstrap：只有 HTML</div></div>

```html
<div class="d-flex flex-wrap gap-2">
  <span class="badge text-bg-primary">籃球</span>
  <span class="badge text-bg-success">畫畫</span>
</div>
```

</div>
    <div class="tip-box" style="margin-top:12px;"><div class="tip-icon">🤔</div><div><b>class 變長了，CSS 卻不見了。</b>好處是不用在兩個檔案之間跳來跳去；缺點是 HTML 會變得比較擠。</div></div>
  </div>
</div>

<!--
【1 分鐘】
這是 Bootstrap 和 Tailwind 這類框架的共同取捨：把樣式寫在 class 裡。
讓學員討論：哪一種比較好讀？沒有標準答案，團隊統一就好。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">03</div>
  <h2>元件與深色模式</h2>
  <div class="sec-sub">按鈕 · 卡片 · 提示框 · Navbar · Modal · data-bs-theme</div>
</div>

<!--
【1 分鐘】
Utilities 是小零件，元件則是已經組好的成品。
-->

---

<div class="page-title"><div class="pt-icon">🧩</div><div><h2>常用元件一覽</h2><div class="pt-sub">都是 Bootstrap 5.3.9 的實際畫面</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="grid-template-columns:1.05fr 0.95fr;margin-top:8px;align-items:start;">
  <img src="/images/s2plus/comp.png" class="shot" alt="按鈕、提示框、卡片、徽章、載入動畫">
<div class="code-window xs">
<div class="cw-bar"><div class="cw-title">對應的寫法</div></div>

```html
<button class="btn btn-primary">primary</button>
<button class="btn btn-outline-secondary">
  outline</button>

<div class="alert alert-success">儲存成功！</div>

<div class="card">
  <div class="card-body">
    <h5 class="card-title">冬季營</h5>
    <p class="card-text">從零開始學網站開發</p>
    <a href="#" class="btn btn-primary btn-sm">
      報名</a>
  </div>
</div>

<span class="badge rounded-pill text-bg-danger">
  99+</span>
<div class="spinner-border text-primary"></div>
```

</div>
</div>

<!--
【2 分鐘】
這些元件之後做活動管理網站都用得到：alert 顯示成功或錯誤訊息、spinner 表示載入中、card 顯示每一筆活動。
不需要背，官方文件 getbootstrap.com 的 Components 分類裡每個元件都有可以直接複製的範例。
-->

---

<div class="page-title"><div class="pt-icon">🧭</div><div><h2>Navbar：會自動變手機選單的導覽列</h2><div class="pt-sub">這個元件需要 JavaScript（bundle）才能展開</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-4" style="grid-template-columns:1fr 200px;margin-top:6px;align-items:start;">
<div>
<div class="code-window xs">
<div class="cw-bar"><div class="cw-title">導覽列</div></div>

```html
<nav class="navbar navbar-expand-md bg-primary" data-bs-theme="dark">
  <div class="container">
    <a class="navbar-brand" href="#">小明的網站</a>
    <button class="navbar-toggler" type="button"
            data-bs-toggle="collapse" data-bs-target="#menu"
            aria-controls="menu" aria-expanded="false" aria-label="切換選單">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="menu">
      <ul class="navbar-nav ms-auto">
        <li class="nav-item"><a class="nav-link" href="#about">關於我</a></li>
      </ul>
    </div>
  </div>
</nav>
```

</div>
<table class="cmp dense" style="margin-top:4px;">
  <tbody>
    <tr><td><code>navbar-expand-md</code></td><td>md 以上展開，比較窄時收成 ☰；<code>ms-auto</code> 把選單推到右邊</td></tr>
    <tr><td><code>data-bs-target="#menu"</code></td><td>要對到 <code>id="menu"</code></td></tr>
  </tbody>
</table>
</div>
  <div>
    <img src="/images/s2plus/after-mobile.png" class="shot" style="width:100%;max-height:400px;object-fit:cover;object-position:top;" alt="手機寬度時點開選單">
    <div class="shot-cap">360px 寬，點下 ☰ 之後</div>
  </div>
</div>

<!--
【3 分鐘】
data-bs-toggle 和 data-bs-target 是 Bootstrap 的 JavaScript 在看的屬性：點了按鈕，就去找 id 是 menu 的區塊展開或收起。
如果 ☰ 按了沒反應，九成是忘了放 bundle 那一行 script，或 target 和 id 沒對上。
右圖是講師用 360px 寬實際點開選單的截圖。
aria 開頭的屬性是給螢幕閱讀器用的，讓視障使用者知道這是一個選單按鈕。
-->

---

<div class="page-title"><div class="pt-icon">🪟</div><div><h2>Modal：彈出視窗</h2><div class="pt-sub">一樣靠 data-bs- 屬性，不用自己寫 JavaScript</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="grid-template-columns:1fr 1fr;margin-top:6px;align-items:start;">
<div class="code-window xs">
<div class="cw-bar"><div class="cw-title">按鈕 + 視窗</div></div>

```html
<button class="btn btn-dark" data-bs-toggle="modal"
        data-bs-target="#hi">打開 Modal</button>
<div class="modal fade" id="hi" tabindex="-1">
  <div class="modal-dialog">
    <div class="modal-content">
      <div class="modal-header">
        <h1 class="modal-title fs-5">確認刪除</h1>
        <button class="btn-close"
                data-bs-dismiss="modal"></button>
      </div>
      <div class="modal-body">確定要刪除嗎？</div>
      <div class="modal-footer">
        <button class="btn btn-danger">刪除</button>
      </div>
    </div>
  </div>
</div>
```

</div>
  <div>
    <img src="/images/s2plus/modal.png" class="shot" alt="點開後的確認刪除視窗">
    <table class="cmp dense" style="margin-top:10px;">
      <thead><tr><th>需要 JavaScript 的元件</th></tr></thead>
      <tbody>
        <tr><td>Collapse（Navbar 選單）、Modal、Dropdown</td></tr>
        <tr><td>Carousel 輪播、Offcanvas 側邊欄、Toast</td></tr>
        <tr><td>Tooltip、Popover（還要另外寫一行初始化）</td></tr>
      </tbody>
    </table>
  </div>
</div>

<!--
【2 分鐘】
右圖是講師實際點下按鈕後的截圖。截圖裡的「取消」按鈕寫法和右上角的關閉按鈕一樣，加上 data-bs-dismiss="modal" 即可，程式碼省略了。
規律：data-bs-toggle 說「要做什麼」，data-bs-target 說「對誰做」，data-bs-dismiss 說「關掉我所在的那個」。
Tooltip 和 Popover 為了效能，預設不會自動啟用，要照官方文件多寫一行 JavaScript 初始化，遇到時查文件即可。
-->

---

<div class="page-title"><div class="pt-icon">🌙</div><div><h2>深色模式：一個屬性搞定</h2><div class="pt-sub">還記得 S2 的深色模式範例嗎？</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="grid-template-columns:1fr 1fr;margin-top:8px;align-items:start;">
  <div>
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">切換按鈕</div></div>

```html
<html lang="zh-Hant" data-bs-theme="light">
...
<button id="theme-btn" class="btn btn-outline-primary">
  🌙 深色模式
</button>
<script>
  const html = document.documentElement;
  document.querySelector('#theme-btn')
    .addEventListener('click', () => {
      const dark = html.dataset.bsTheme === 'dark';
      html.dataset.bsTheme = dark ? 'light' : 'dark';
    });
</script>
```

</div>
  </div>
  <div>
    <img src="/images/s2plus/after-dark.png" class="shot" alt="切換成深色模式的個人網站">
    <div class="tip-box" style="margin-top:12px;"><div class="tip-icon">💡</div><div>S2 要自己替每個區塊寫深色的顏色；Bootstrap 的元件<b>全部內建深色版本</b>，只要改 <code>&lt;html&gt;</code> 上的屬性。</div></div>
  </div>
</div>

<!--
【2 分鐘】
html.dataset.bsTheme 對應的就是 data-bs-theme 這個屬性，dataset 會把 data- 後面的名稱轉成駝峰式。
截圖是實際點下按鈕後的畫面。
也可以只讓某一塊變深色，例如 Navbar 上的 data-bs-theme="dark"，只影響導覽列。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">04</div>
  <h2>改版實作</h2>
  <div class="sec-sub">把 S2 的個人網站改成 Bootstrap 版</div>
</div>

<!--
【1 分鐘】
接下來把學到的全部用在自己的網站上。
-->

---

<div class="page-title"><div class="pt-icon">🔄</div><div><h2>Before / After</h2><div class="pt-sub">同樣的內容，幾乎沒寫 CSS</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
  <div>
    <img src="/images/s2plus/before.png" class="shot" alt="改版前：手寫 CSS">
    <div class="shot-cap">Before：S2 手寫 CSS</div>
  </div>
  <div>
    <img src="/images/s2plus/after.png" class="shot" alt="改版後：Bootstrap 5">
    <div class="shot-cap">After：Bootstrap 5，style.css 一行都沒有</div>
  </div>
</div>

<div class="tip-box" style="margin-top:12px;font-size:15px;">
  <div class="tip-icon">🪜</div>
  <div><b>改版步驟：</b>① 引入 CSS、JS　② <code>&lt;header&gt;</code> 換成 Navbar　③ 內容包進 <code>container</code>、<code>row</code>、<code>col-md-4</code> / <code>col-md-8</code>　④ <code>section</code> 改成 card　⑤ 興趣清單改成 badge　⑥ 加上深色模式按鈕</div>
</div>

<!--
【2 分鐘】
兩張都是實際渲染的截圖，After 的寬度是 820px，md 以上所以是左右兩欄；縮小到手機寬度就會變成上下排列。
After 完全沒有自己的 style.css，所有樣式都來自 Bootstrap 的 class。
-->

---

<div class="page-title"><div class="pt-icon">📄</div><div><h2>改版後的主要內容</h2><div class="pt-sub">Navbar 前一頁看過了，這裡是 main 的部分</div></div></div>
<div class="title-underline"></div>

<div class="code-window xs" style="margin-top:6px;">
<div class="cw-bar"><div class="cw-title">index.html 的 &lt;main&gt;</div></div>

```html
<main class="container my-4">
  <div class="row g-4">
    <div class="col-md-4">                <!-- 左：自我介紹 -->
      <div class="card text-center h-100"><div class="card-body">
        <div class="display-3">🧑‍💻</div>
        <h1 class="h5 mt-2">你好，我是小明！</h1>
        <p class="text-body-secondary">冬季營學員</p>
        <button id="theme-btn" class="btn btn-outline-primary">🌙 深色模式</button>
      </div></div>
    </div>
    <div class="col-md-8">                <!-- 右：關於我、興趣 -->
      <section id="about" class="card mb-4"><div class="card-body">
        <h2 class="h5">關於我</h2>
        <p class="mb-0">我喜歡<strong>打籃球</strong>，也喜歡畫畫。</p>
      </div></section>
      <section id="hobby" class="card"> ...興趣的 badge... </section>
    </div>
  </div>
</main>
```

</div>

<!--
【2 分鐘】
重點講三個 class：g-4 是欄與欄之間的間距；h-100 讓左邊卡片和右邊一樣高；h1 class="h5" 表示語意上是 h1，但外觀用 h5 的大小。
最後一點很重要：標籤用來表達意義，大小交給 class 決定，不要為了字小一點就用 h5 標籤。
-->

---

<div class="page-title"><div class="pt-icon">✍️</div><div><h2>練習 2：改版你的個人網站</h2><div class="pt-sub">10 分鐘</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
  <ul class="check-list">
    <li><span class="ck">1</span><span>把 <code>&lt;header&gt;</code> 換成 <b>Navbar</b>，連到自己網站的區塊</span></li>
    <li><span class="ck">2</span><span>內容用 <code>container</code> → <code>row</code> → <code>col</code> 排成兩欄</span></li>
    <li><span class="ck">3</span><span>每個 <code>section</code> 改成 <b>card</b></span></li>
    <li><span class="ck">4</span><span>至少用到 3 個 utilities（間距、顏色、置中…）</span></li>
    <li><span class="ck">5</span><span>加上深色模式切換按鈕</span></li>
    <li><span class="ck">6</span><span>按 F12 切到手機寬度，確認 ☰ 選單能展開</span></li>
  </ul>
  <div>
    <div class="tip-box"><div class="tip-icon">🗑️</div><div>改完後，把 <code>style.css</code> 裡<b>已經用不到的規則刪掉</b>。自己的 CSS 和 Bootstrap 互相打架，是最常見的「怎麼改都沒效果」原因。</div></div>
    <div class="tip-box" style="margin-top:12px;"><div class="tip-icon">⭐</div><div><b>加分：</b>到官方文件挑一個沒教過的元件（例如 Accordion、Carousel、Toast）加進網站。</div></div>
    <div class="tip-box" style="margin-top:12px;"><div class="tip-icon">🚀</div><div>完成後 <code>git add</code>、<code>commit</code>、<code>push</code>，GitHub Pages 上的網站就更新了。</div></div>
  </div>
</div>

<!--
【10 分鐘】
巡堂時常見問題：
1. ☰ 沒反應：缺 bundle 的 script，或 data-bs-target 與 id 沒對上。
2. 兩欄沒有並排：col 外面忘了包 row，或視窗寬度小於 md。
3. 樣式怪怪的：S2 的 style.css 還在影響，例如 section 的 max-width。
4. 手機上看起來還是電腦版：少了 viewport 那一行。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">05</div>
  <h2>AI 協作與比較</h2>
  <div class="sec-sub">抓出舊版寫法 · Bootstrap vs Tailwind · 優缺點</div>
</div>

<!--
【1 分鐘】
最後來看用 AI 寫 Bootstrap 時最常踩的坑，以及 Bootstrap 的優缺點。
-->

---

<div class="page-title"><div class="pt-icon">🤖</div><div><h2>AI 挑戰：它給的是 Bootstrap 幾？</h2><div class="pt-sub">舊寫法不會報錯，只會「沒效果」</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="grid-template-columns:1.1fr 0.9fr;margin-top:6px;align-items:start;">
  <div>
    <table class="cmp dense">
      <thead><tr><th>AI 常給的（v4）</th><th>Bootstrap 5 正確寫法</th></tr></thead>
      <tbody>
        <tr><td><code>ml-3</code>、<code>mr-auto</code></td><td><code>ms-3</code>、<code>me-auto</code></td></tr>
        <tr><td><code>pl-2</code>、<code>pr-2</code></td><td><code>ps-2</code>、<code>pe-2</code></td></tr>
        <tr><td><code>text-left</code></td><td><code>text-start</code></td></tr>
        <tr><td><code>data-toggle="collapse"</code></td><td><code>data-bs-toggle="collapse"</code></td></tr>
        <tr><td><code>data-target</code>、<code>data-dismiss</code></td><td><code>data-bs-target</code>、<code>data-bs-dismiss</code></td></tr>
        <tr><td>先引入 jQuery</td><td>不需要 jQuery</td></tr>
        <tr><td><code>navbar-dark bg-dark</code></td><td><code>bg-dark</code> + <code>data-bs-theme="dark"</code></td></tr>
      </tbody>
    </table>
  </div>
  <div>
    <div class="code-window">
      <div class="cw-bar"><div class="cw-title">講師實測：把 v4 寫法放進 5.3.9</div></div>
<pre class="out" style="font-size:13px;">ml-auto 的 margin-left：<span class="err">0px</span>（沒效果）
ms-auto 的 margin-left：<span class="ok">436px</span>
data-toggle 的 ☰：<span class="err">點了不會展開</span>
Console 錯誤訊息：<span class="err">沒有</span></pre>
    </div>
    <div class="chat" style="margin-top:12px;">
      <div class="me"><div class="who">挑戰 AI</div>我用的是 Bootstrap <b>5.3</b>。請檢查這段程式有沒有 v4 的 class 或屬性，逐一列出並改正。</div>
    </div>
  </div>
</div>

<!--
【3 分鐘】
左下的實測結果是講師把 ms-auto 換成 ml-auto、data-bs-toggle 換成 data-toggle 後，在瀏覽器量到的：選單沒有被推到右邊，手機選單也打不開，但 Console 一個錯誤都沒有。
這就是最難抓的 bug：不會報錯。所以要先告訴 AI 你用的版本，並要求它對照官方文件檢查。
navbar-dark 在 5.3 被標記為不建議使用，改用 data-bs-theme="dark"，目前還能用，但新程式不要再寫。
課程原則不變：AI 可以幫你檢查、解釋，但每一個 class 你都要知道它在做什麼。
-->

---

<div class="page-title"><div class="pt-icon">🆚</div><div><h2>Bootstrap 與 Tailwind CSS</h2><div class="pt-sub">另一個你一定會聽到的名字</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:6px;">
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">Bootstrap：元件 class</div></div>

```html
<button class="btn btn-primary">報名</button>
```

</div>
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">Tailwind：全部用 utilities 組</div></div>

```html
<button class="bg-blue-600 text-white
  px-4 py-2 rounded-lg hover:bg-blue-700">
  報名</button>
```

</div>
</div>

<table class="cmp" style="margin-top:14px;">
  <thead><tr><th></th><th>Bootstrap</th><th>Tailwind CSS</th></tr></thead>
  <tbody>
    <tr><td><b>思路</b></td><td>提供做好的元件</td><td>只提供小零件，自己組</td></tr>
    <tr><td><b>互動元件</b></td><td>內建 JavaScript（Modal、選單…）</td><td>沒有，要自己寫或搭配其他套件</td></tr>
    <tr><td><b>上手</b></td><td>貼 CDN 就能用，很快</td><td>通常要搭配建置工具</td></tr>
    <tr><td><b>外觀</b></td><td>容易「一看就是 Bootstrap」</td><td>每個網站都長得不一樣</td></tr>
  </tbody>
</table>

<!--
【1 分鐘】
沒有誰比較好，只有適不適合：要快速做出後台、表單、原型，Bootstrap 很方便；要做有設計感、獨特外觀的網站，很多人選 Tailwind。
S8 開始用 Vue 時，兩者都可以搭配。這堂課先學 Bootstrap，因為它不需要建置工具，最容易上手。
-->

---

<div class="page-title"><div class="pt-icon">⚖️</div><div><h2>Bootstrap 的優點與缺點</h2><div class="pt-sub">知道它的限制，才知道什麼時候該用</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;">
  <div class="card"><h3>👍 優點</h3><ul style="margin:6px 0 0;padding-left:20px;line-height:1.7;"><li>很快就能做出整齊、支援手機的網站</li><li>文件完整，範例可以直接複製</li><li>團隊有共同的命名，看得懂彼此的程式</li><li>無障礙（aria）已經幫你考慮了很多</li></ul></div>
  <div class="card"><h3>👎 缺點</h3><ul style="margin:6px 0 0;padding-left:20px;line-height:1.7;"><li>網站容易長得都一樣</li><li>檔案不小：CSS 約 227 KB、JS 約 79 KB</li><li>要改預設樣式時，常和自己的 CSS 打架</li><li>HTML 的 class 會變得很長</li></ul></div>
</div>

<div class="code-window sm" style="margin-top:14px;">
<div class="cw-bar"><div class="cw-title">想換成自己的主題色？在 Bootstrap 之後引入自己的 style.css</div></div>

```css
:root { --bs-primary-rgb: 124, 58, 237; }               /* text-primary、bg-primary 變紫色 */
.btn-primary { --bs-btn-bg: #7c3aed; --bs-btn-border-color: #7c3aed; --bs-btn-hover-bg: #6d28d9; }
```

</div>

<!--
【1 分鐘】
檔案大小是 5.3.9 壓縮版（min）實際下載的大小；瀏覽器下載時還會再經過 gzip 壓縮，實際傳輸量更小，而且 CDN 的檔案常常已經被瀏覽器快取。
下方的覆寫方式講師已在瀏覽器實測：文字、背景、按鈕都會變成紫色。重點是自己的 style.css 要放在 Bootstrap 的 link 後面，才能蓋過去。
-->

---

<div class="page-title"><div class="pt-icon">✅</div><div><h2>重點回顧</h2><div class="pt-sub">遇到問題先查官方文件 getbootstrap.com，記得確認版本是 5.3</div></div></div>
<div class="title-underline"></div>

<ul class="check-list" style="margin-top:6px;">
  <li><span class="ck">1</span><span><b>CSS 框架：</b>別人寫好、測好的樣式工具箱，用 class 名稱取用。</span></li>
  <li><span class="ck">2</span><span><b>引入：</b>head 放 CSS、body 最後放 bundle JS，別忘了 viewport。</span></li>
  <li><span class="ck">3</span><span><b>Grid：</b><code>container</code> → <code>row</code> → <code>col</code>，一列 12 欄，搭配斷點做手機版。</span></li>
  <li><span class="ck">4</span><span><b>Utilities 與元件：</b><code>m-3</code>、<code>d-flex</code> 是零件；card、navbar、modal 是成品。</span></li>
  <li><span class="ck">5</span><span><b>深色模式：</b><code>data-bs-theme="dark"</code>。</span></li>
  <li><span class="ck">6</span><span><b>AI 協作：</b>先說清楚版本，<code>ml-</code>、<code>data-toggle</code> 是 v4 的舊寫法。</span></li>
</ul>

<!--
【1 分鐘】
S7+ 會再用 Bootstrap 5 搭配 Python 做出完整的網頁，今天學的 class 到時都會用到。
-->

---
layout: center
class: end-slide
---

<div style="position:relative;z-index:2;">
  <div style="font-size:72px;line-height:1.2;margin-bottom:12px;">🎉</div>
  <h1>補充課程結束！</h1>
  <p style="margin-top:20px;">下一堂課：Python 程式設計基礎與 AI 協作</p>
</div>

<!--
【1 分鐘】
沒有額外作業。練習 2 沒做完的同學，課後完成並推送到 GitHub Pages。
-->

---
theme: default
title: HTML、CSS、JavaScript 與 GitHub 入門
info: |
  2027 冬季營 S2
  第二堂課：HTML、CSS、JavaScript 與 GitHub 入門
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
  <div class="cover-badge">🏕️ 2027 冬季營 · 第二堂課</div>
  <h1>HTML、CSS、JavaScript<br>與 GitHub 入門</h1>
  <div class="cover-sub">今天結束時，你會有一個放在網路上的個人網站</div>
  <div class="cover-meta">
    <div class="m-chip">🧱 HTML</div>
    <div class="m-chip">🎨 CSS</div>
    <div class="m-chip">⚡ JavaScript</div>
    <div class="m-chip">🌍 GitHub Pages</div>
  </div>
</div>

<!--
【1 分鐘】
上一堂課認識了網站的全貌，今天開始真正動手寫。請學員打開電腦與 VS Code。
-->

---

<div class="page-title"><div class="pt-icon">🗺️</div><div><h2>今日課程地圖</h2><div class="pt-sub">邊學邊做，最後完成自己的個人網站</div></div></div>
<div class="title-underline"></div>

<table class="cmp" style="margin-top:8px;">
  <thead><tr><th>單元</th><th>內容</th><th>時間</th></tr></thead>
  <tbody>
    <tr><td><b>1　HTML 結構</b></td><td>文件結構與基本標籤</td><td>20 分鐘</td></tr>
    <tr><td><b>2　HTML 內容</b></td><td>標題、段落、圖片、超連結</td><td>20 分鐘</td></tr>
    <tr><td><b>3　CSS 基礎</b></td><td>選擇器、顏色、字體</td><td>20 分鐘</td></tr>
    <tr><td><b>4　CSS 排版</b></td><td>Box Model、Flexbox</td><td>25 分鐘</td></tr>
    <tr class="rest"><td>休息</td><td></td><td>10 分鐘</td></tr>
    <tr><td><b>5　JavaScript 基礎</b></td><td>變數與資料型態</td><td>20 分鐘</td></tr>
    <tr><td><b>6　JavaScript 互動</b></td><td>事件與互動</td><td>20 分鐘</td></tr>
    <tr><td><b>7　Git 與 GitHub</b></td><td>版本控制與 GitHub Pages</td><td>15 分鐘</td></tr>
    <tr><td><b>8　實作與作業</b></td><td>用 Git 推送個人網站、成果檢查、作業說明</td><td>30 分鐘</td></tr>
  </tbody>
</table>

<!--
【2 分鐘】
說明每個單元最後都有一個小練習，做完的內容會累積成今天的個人網站。
-->

---

<div class="page-title"><div class="pt-icon">🛠️</div><div><h2>開始之前：建立專案</h2><div class="pt-sub">今天所有檔案都放在同一個資料夾</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:10px;align-items:start;">
  <ol class="num-list tight">
    <li><span>建立資料夾 <code>my-website</code></span></li>
    <li><span>VS Code：<b>檔案 → 開啟資料夾</b>，選擇它</span></li>
    <li><span>新增檔案 <code>index.html</code></span></li>
    <li><span>輸入 <code>!</code> 再按 <b>Enter</b>，自動產生網頁骨架</span></li>
    <li><span>按 <b>Ctrl + S</b>（Mac：<b>⌘ + S</b>）存檔</span></li>
    <li><span>在檔案總管雙擊 <code>index.html</code>，用瀏覽器開啟</span></li>
  </ol>
  <div>
    <div class="code-window">
      <div class="cw-bar"><div class="cw-title">今天完成的資料夾</div></div>
<pre>my-website/
├─ index.html    網頁內容
├─ style.css     外觀樣式
├─ script.js     互動程式
└─ images/
   └─ me.jpg     圖片</pre>
    </div>
    <div class="tip-box" style="margin-top:14px;">
      <div class="tip-icon">🔁</div>
      <div><b>修改的循環：</b>改程式 → 存檔 → 回到瀏覽器重新整理（F5）</div>
    </div>
  </div>
</div>

<!--
【3 分鐘】
課前請學員先安裝 VS Code 並註冊 GitHub 帳號。沒有安裝的學員，可以先使用電腦內建的記事本，存檔時副檔名要是 .html。
檔名一律使用英文小寫，不要有空格，之後上傳到網路才不會出問題。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">01</div>
  <h2>HTML 文件結構</h2>
  <div class="sec-sub">標籤 · 屬性 · 文件骨架 · 語意區塊</div>
</div>

<!--
【1 分鐘】
HTML 負責網頁的結構，也就是網頁上「有什麼」。
-->

---

<div class="page-title"><div class="pt-icon">🏷️</div><div><h2>標籤的寫法</h2><div class="pt-sub">HTML 用標籤把內容包起來，告訴瀏覽器「這是什麼」</div></div></div>
<div class="title-underline"></div>

<div class="anatomy" style="margin-top:22px;">
  <span class="an-tag">&lt;a</span> <span class="an-attr">href=</span><span class="an-val">"https://example.com"</span><span class="an-tag">&gt;</span><span class="an-text">我的連結</span><span class="an-tag">&lt;/a&gt;</span>
</div>

<div class="grid grid-cols-4 gap-3" style="margin-top:16px;">
  <div class="card"><h3 style="color:#db2777;">開始標籤</h3><p><code>&lt;a&gt;</code>，標示內容從這裡開始</p></div>
  <div class="card"><h3 style="color:#0891b2;">屬性</h3><p>補充資訊，寫在開始標籤裡：<code>名稱="值"</code></p></div>
  <div class="card"><h3>內容</h3><p>使用者在畫面上看到的文字</p></div>
  <div class="card"><h3 style="color:#db2777;">結束標籤</h3><p><code>&lt;/a&gt;</code>，多一個斜線</p></div>
</div>

<div class="grid grid-cols-2 gap-5" style="margin-top:16px;">
  <div class="tip-box"><div class="tip-icon">🪆</div><div><b>巢狀：</b>標籤可以包住標籤，但要<b>先開的後關</b>。<br><code>&lt;p&gt;&lt;b&gt;粗體&lt;/b&gt;&lt;/p&gt;</code></div></div>
  <div class="tip-box"><div class="tip-icon">🧩</div><div><b>空元素：</b>沒有內容的標籤不需要結束標籤，例如 <code>&lt;img&gt;</code>、<code>&lt;br&gt;</code>。</div></div>
</div>

<!--
【4 分鐘】
元素 = 開始標籤 + 內容 + 結束標籤。忘記結束標籤是最常見的錯誤，VS Code 會用顏色幫忙提示。
-->

---

<div class="page-title"><div class="pt-icon">📄</div><div><h2>HTML 文件結構</h2><div class="pt-sub">每個網頁都有的骨架</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1.1fr 1fr;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">index.html</div></div>

```html
<!DOCTYPE html>
<html lang="zh-Hant">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="…">
  <title>小明的個人網站</title>
</head>
<body>
  <h1>你好，我是小明！</h1>
</body>
</html>
```

</div>
  <table class="cmp mini">
    <thead><tr><th>這一行</th><th>作用</th></tr></thead>
    <tbody>
      <tr><td><code>&lt;!DOCTYPE&gt;</code></td><td>宣告這是 HTML 文件</td></tr>
      <tr><td><code>&lt;html&gt;</code></td><td>整份文件的根，<code>lang</code> 標示語言</td></tr>
      <tr><td><code>&lt;head&gt;</code></td><td>給瀏覽器看的設定，不會顯示在畫面上</td></tr>
      <tr><td><code>charset</code></td><td>使用 UTF-8 編碼，中文才不會變亂碼</td></tr>
      <tr><td><code>viewport</code></td><td>讓網頁在手機上正常縮放（內容由 VS Code 自動產生）</td></tr>
      <tr><td><code>&lt;title&gt;</code></td><td>瀏覽器分頁上的標題</td></tr>
      <tr><td><code>&lt;body&gt;</code></td><td>所有看得見的內容</td></tr>
    </tbody>
  </table>
</div>

<!--
【4 分鐘】
這就是剛才輸入 ! 自動產生的內容。請學員把 lang 改成 zh-Hant、修改 title，存檔後看看分頁標題的變化。
-->

---

<div class="page-title"><div class="pt-icon">🧱</div><div><h2>語意區塊</h2><div class="pt-sub">用有意義的標籤，把網頁分成幾個區域</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
  <div class="layout-map">
    <div class="lm lm-header">&lt;header&gt; 頁首：網站名稱
      <div class="lm lm-nav">&lt;nav&gt; 導覽列</div>
    </div>
    <div class="lm lm-main">&lt;main&gt; 主要內容
      <div class="lm lm-section">&lt;section&gt; 關於我</div>
      <div class="lm lm-section">&lt;section&gt; 我的興趣</div>
    </div>
    <div class="lm lm-footer">&lt;footer&gt; 頁尾：版權、聯絡方式</div>
  </div>
  <div>
    <table class="cmp">
      <thead><tr><th>標籤</th><th>用途</th></tr></thead>
      <tbody>
        <tr><td><code>&lt;header&gt;</code></td><td>頁首</td></tr>
        <tr><td><code>&lt;nav&gt;</code></td><td>導覽連結</td></tr>
        <tr><td><code>&lt;main&gt;</code></td><td>主要內容，一頁只有一個</td></tr>
        <tr><td><code>&lt;section&gt;</code></td><td>一個主題段落</td></tr>
        <tr><td><code>&lt;footer&gt;</code></td><td>頁尾</td></tr>
        <tr><td><code>&lt;div&gt;</code></td><td>沒有特別意義的容器</td></tr>
      </tbody>
    </table>
    <div class="tip-box" style="margin-top:14px;"><div class="tip-icon">💡</div><div>語意標籤讓搜尋引擎與螢幕閱讀器更容易理解網頁。</div></div>
  </div>
</div>

<!--
【2 分鐘】
這些標籤本身不會改變外觀，外觀之後交給 CSS。
-->

---

<div class="page-title"><div class="pt-icon">✍️</div><div><h2>練習 1：個人網站骨架</h2><div class="pt-sub">3 分鐘</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">index.html 的 &lt;body&gt;</div></div>

```html
<body>
  <header>
    <h1>你好，我是小明！</h1>
  </header>
  <main>
    <section>
      <h2>關於我</h2>
    </section>
  </main>
  <footer>
    <p>© 2027 小明</p>
  </footer>
</body>
```

</div>
  <div>
    <ul class="check-list">
      <li><span class="ck">✓</span><span>修改 <code>&lt;title&gt;</code> 成自己的網站名稱</span></li>
      <li><span class="ck">✓</span><span>在 <code>&lt;body&gt;</code> 加入左邊的三個區塊</span></li>
      <li><span class="ck">✓</span><span>把「小明」改成自己的暱稱</span></li>
      <li><span class="ck">✓</span><span>存檔，重新整理瀏覽器</span></li>
    </ul>
    <div class="tip-box" style="margin-top:14px;"><div class="tip-icon">🔒</div><div>網站會公開在網路上，建議使用<b>暱稱</b>，不要放真實全名。</div></div>
  </div>
</div>

<!--
【3 分鐘】
巡堂檢查：檔名是否為 index.html、是否有存檔、標籤是否有成對關閉。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">02</div>
  <h2>HTML 內容</h2>
  <div class="sec-sub">標題 · 段落 · 圖片 · 超連結 · 清單</div>
</div>

<!--
【1 分鐘】
骨架有了，接下來把內容放進去。
-->

---

<div class="page-title"><div class="pt-icon">🔠</div><div><h2>標題：h1 到 h6</h2><div class="pt-sub">用來表示內容的層級，像書的章節</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">HTML</div></div>

```html
<h1>小明的個人網站</h1>
<h2>關於我</h2>
<h3>我的學校生活</h3>
<h2>我的興趣</h2>
```

</div>
  <div class="preview">
    <div class="pv-bar">瀏覽器顯示</div>
    <div class="pv-body">
      <div style="font-size:30px;font-weight:700;">小明的個人網站</div>
      <div style="font-size:23px;font-weight:700;margin-top:6px;">關於我</div>
      <div style="font-size:18px;font-weight:700;margin-top:6px;">我的學校生活</div>
      <div style="font-size:23px;font-weight:700;margin-top:6px;">我的興趣</div>
    </div>
  </div>
</div>

<div class="tip-box" style="margin-top:16px;">
  <div class="tip-icon">📏</div>
  <div><b>一頁只用一個 h1</b>，層級依序往下。想改變文字大小，請用 CSS，不要為了字小而選 h4。</div>
</div>

<!--
【2 分鐘】
-->

---

<div class="page-title"><div class="pt-icon">📝</div><div><h2>段落與文字</h2><div class="pt-sub">一般文字放在段落裡</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">HTML</div></div>

```html
<p>我喜歡<strong>打籃球</strong>和畫畫。</p>
<p>最近在學<em>網頁設計</em>，
   這是我的第一個網站。</p>
<p>第一行<br>第二行</p>
```

</div>
  <div class="preview">
    <div class="pv-bar">瀏覽器顯示</div>
    <div class="pv-body" style="font-size:17px;line-height:1.6;">
      <p style="margin:0 0 12px;">我喜歡<b>打籃球</b>和畫畫。</p>
      <p style="margin:0 0 12px;">最近在學<em>網頁設計</em>，這是我的第一個網站。</p>
      <p style="margin:0;">第一行<br>第二行</p>
    </div>
  </div>
</div>

<table class="cmp" style="margin-top:14px;">
  <tbody>
    <tr><td><code>&lt;p&gt;</code> 段落</td><td><code>&lt;strong&gt;</code> 重要（粗體）</td><td><code>&lt;em&gt;</code> 強調（斜體）</td><td><code>&lt;br&gt;</code> 換行</td></tr>
  </tbody>
</table>

<!--
【3 分鐘】
重點：在程式碼裡按 Enter 換行，畫面上不會換行，多個空白也只會顯示一個。要換行請用新的段落標籤或 br 標籤。
-->

---

<div class="page-title"><div class="pt-icon">🖼️</div><div><h2>圖片</h2><div class="pt-sub">&lt;img&gt; 沒有結束標籤，靠屬性說明要顯示什麼</div></div></div>
<div class="title-underline"></div>

<div class="code-window" style="margin-top:12px;">
<div class="cw-bar"><div class="cw-title">HTML</div></div>

```html
<img src="images/me.jpg" alt="小明在海邊的照片" width="200">
```

</div>

<table class="cmp" style="margin-top:16px;">
  <thead><tr><th>屬性</th><th>意思</th></tr></thead>
  <tbody>
    <tr><td><code>src</code></td><td>圖片在哪裡（source）</td></tr>
    <tr><td><code>alt</code></td><td>圖片的文字說明：圖片載入失敗時顯示，螢幕閱讀器也會唸出來</td></tr>
    <tr><td><code>width</code></td><td>顯示寬度，只寫寬度時高度會等比例縮放</td></tr>
  </tbody>
</table>

<div class="tip-box" style="margin-top:14px;">
  <div class="tip-icon">📁</div>
  <div>常用格式：<b>.jpg</b> 照片、<b>.png</b> 透明背景、<b>.svg</b> 圖示。照片太大會拖慢網頁，寬度 1000 像素左右就夠用。</div>
</div>

<!--
【3 分鐘】
沒有自己的照片也可以用喜歡的動物、風景或自己的畫作，注意不要使用別人有版權的圖片。
-->

---

<div class="page-title"><div class="pt-icon">🧭</div><div><h2>檔案路徑</h2><div class="pt-sub">圖片和連結最常出錯的地方</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
  <div class="code-window">
    <div class="cw-bar"><div class="cw-title">資料夾結構</div></div>
<pre>my-website/
├─ index.html
├─ about.html
└─ images/
   └─ me.jpg</pre>
  </div>
  <table class="cmp">
    <thead><tr><th>在 index.html 寫</th><th>指向</th></tr></thead>
    <tbody>
      <tr><td><code>about.html</code></td><td>同一層的檔案</td></tr>
      <tr><td><code>images/me.jpg</code></td><td>進入 images 資料夾</td></tr>
      <tr><td><code>../</code></td><td>回到上一層資料夾</td></tr>
      <tr><td><code>https://…</code></td><td>網路上的完整網址</td></tr>
    </tbody>
  </table>
</div>

<div class="grid grid-cols-2 gap-5" style="margin-top:16px;">
  <div class="card"><h3>✅ 使用相對路徑</h3><p><code>images/me.jpg</code> 從目前的檔案出發，整個資料夾搬到哪裡都能用。</p></div>
  <div class="card"><h3>❌ 不要用電腦上的路徑</h3><p><code>C:\Users\…\me.jpg</code> 只有你的電腦找得到，上傳後就會壞掉。</p></div>
</div>

<!--
【3 分鐘】
GitHub Pages 會區分大小寫：Me.JPG 和 me.jpg 是不同檔案。這也是檔名一律小寫的原因。
-->

---

<div class="page-title"><div class="pt-icon">🔗</div><div><h2>超連結</h2><div class="pt-sub">網頁之所以叫「網」，就是因為連結</div></div></div>
<div class="title-underline"></div>

<div class="code-window" style="margin-top:12px;">
<div class="cw-bar"><div class="cw-title">HTML</div></div>

```html
<!-- 連到其他網站，在新分頁開啟 -->
<a href="https://www.wikipedia.org" target="_blank">維基百科</a>

<!-- 連到自己網站的其他頁面 -->
<a href="about.html">關於我</a>

<!-- 跳到同一頁中 id="hobby" 的位置 -->
<a href="#hobby">我的興趣</a>
```

</div>

<div class="grid grid-cols-3 gap-4" style="margin-top:16px;">
  <div class="card"><h3><code>href</code></h3><p>要前往的位置</p></div>
  <div class="card"><h3><code>target="_blank"</code></h3><p>在新分頁開啟</p></div>
  <div class="card"><h3><code>#名稱</code></h3><p>跳到頁面中有這個 <code>id</code> 的元素</p></div>
</div>

<!--
【3 分鐘】
程式碼中以驚嘆號和兩個減號開頭的那幾行是 HTML 的註解，瀏覽器不會顯示，是寫給人看的說明。
-->

---

<div class="page-title"><div class="pt-icon">📋</div><div><h2>清單</h2><div class="pt-sub">列出好幾個項目時使用</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-3 gap-4" style="margin-top:8px;align-items:start;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">無序清單 ul</div></div>

```html
<ul>
  <li>籃球</li>
  <li>畫畫</li>
  <li>寫程式</li>
</ul>
```

</div>
<div class="code-window">
<div class="cw-bar"><div class="cw-title">有序清單 ol</div></div>

```html
<ol>
  <li>建立資料夾</li>
  <li>寫 HTML</li>
  <li>上傳網站</li>
</ol>
```

</div>
  <div class="preview">
    <div class="pv-bar">瀏覽器顯示</div>
    <div class="pv-body" style="font-size:16px;line-height:1.6;">
      <div>• 籃球</div><div>• 畫畫</div><div>• 寫程式</div>
      <div style="margin-top:10px;">1. 建立資料夾</div><div>2. 寫 HTML</div><div>3. 上傳網站</div>
    </div>
  </div>
</div>

<div class="tip-box" style="margin-top:16px;"><div class="tip-icon">💡</div><div><code>&lt;li&gt;</code> 一定要放在 <code>&lt;ul&gt;</code> 或 <code>&lt;ol&gt;</code> 裡。導覽列通常也是用清單加上連結做成的。</div></div>

<!--
【2 分鐘】
-->

---

<div class="page-title"><div class="pt-icon">✍️</div><div><h2>練習 2：填入內容</h2><div class="pt-sub">3 分鐘</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">放進 &lt;main&gt; 裡</div></div>

```html
<section>
  <h2>關於我</h2>
  <img src="images/me.jpg" alt="我的照片"
       width="200">
  <p>我喜歡<strong>打籃球</strong>。</p>
</section>

<section id="hobby">
  <h2>我的興趣</h2>
  <ul>
    <li>籃球</li>
    <li>畫畫</li>
  </ul>
</section>
```

</div>
  <ul class="check-list">
    <li><span class="ck">✓</span><span>建立 <code>images</code> 資料夾，放入一張圖片</span></li>
    <li><span class="ck">✓</span><span>一段自我介紹，用 <code>&lt;strong&gt;</code> 標出重點</span></li>
    <li><span class="ck">✓</span><span>至少三項興趣的清單</span></li>
    <li><span class="ck">✓</span><span>一個連到你喜歡的網站的連結</span></li>
  </ul>
</div>

<!--
【3 分鐘】
圖片顯示不出來時，先檢查：檔名與副檔名是否完全相同、是否放在 images 資料夾裡。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">03</div>
  <h2>CSS 基礎</h2>
  <div class="sec-sub">引入方式 · 語法 · 選擇器 · 顏色 · 字體</div>
</div>

<!--
【1 分鐘】
HTML 決定有什麼，CSS 決定長什麼樣子。
-->

---

<div class="page-title"><div class="pt-icon">🔌</div><div><h2>把 CSS 加到網頁</h2><div class="pt-sub">建議把樣式寫在獨立的 .css 檔案</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
  <div>
<div class="code-window">
<div class="cw-bar"><div class="cw-title">index.html 的 &lt;head&gt;</div></div>

```html
<link rel="stylesheet" href="style.css">
```

</div>
<div class="code-window" style="margin-top:14px;">
<div class="cw-bar"><div class="cw-title">style.css</div></div>

```css
h1 {
  color: tomato;
}
```

</div>
  </div>
  <table class="cmp">
    <thead><tr><th>寫法</th><th>適合</th></tr></thead>
    <tbody>
      <tr><td><b>外部檔案</b><br><code>&lt;link&gt;</code></td><td>✅ 推薦。多個頁面共用同一份樣式</td></tr>
      <tr><td><b>內部樣式</b><br><code>&lt;style&gt;</code></td><td>只有一頁時的快速測試</td></tr>
      <tr><td><b>行內樣式</b><br><code>style="…"</code></td><td>少用，難以維護</td></tr>
    </tbody>
  </table>
</div>

<!--
【3 分鐘】
請學員新增 style.css，加入 link，把 h1 改成番茄色。看到顏色改變，代表連接成功。
-->

---

<div class="page-title"><div class="pt-icon">📐</div><div><h2>CSS 的語法</h2><div class="pt-sub">選誰？改什麼？改成什麼？</div></div></div>
<div class="title-underline"></div>

<div class="anatomy" style="margin-top:22px;">
  <span class="an-tag">h1</span> { <span class="an-attr">color</span>: <span class="an-val">tomato</span>; <span class="an-attr">font-size</span>: <span class="an-val">40px</span>; }
</div>

<div class="grid grid-cols-3 gap-4" style="margin-top:18px;">
  <div class="card"><h3 style="color:#db2777;">選擇器</h3><p>要套用樣式的元素</p></div>
  <div class="card"><h3 style="color:#0891b2;">屬性</h3><p>要改變的項目</p></div>
  <div class="card"><h3 style="color:#059669;">值</h3><p>要改成什麼</p></div>
</div>

<div class="tip-box" style="margin-top:18px;">
  <div class="tip-icon">⚠️</div>
  <div>每一條規則用<b>分號 ;</b> 結尾，整組用<b>大括號 { }</b> 包住，符號都要用<b>半形</b>。註解寫成 <code>/* 這是註解 */</code>。</div>
</div>

<!--
【3 分鐘】
最常見的錯誤：用了全形的冒號或分號、少了右大括號。CSS 寫錯不會跳出錯誤，只是沒有效果。
-->

---

<div class="page-title"><div class="pt-icon">🎯</div><div><h2>選擇器</h2><div class="pt-sub">準確選到想改的元素</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">HTML</div></div>

```html
<h1 id="title">小明的網站</h1>
<p class="intro">歡迎來玩！</p>
<p class="intro note">注意事項</p>
<nav>
  <a href="#hobby">興趣</a>
</nav>
```

</div>
  <table class="cmp">
    <thead><tr><th>選擇器</th><th>選到</th></tr></thead>
    <tbody>
      <tr><td><code>p</code></td><td>所有 <code>&lt;p&gt;</code></td></tr>
      <tr><td><code>.intro</code></td><td>class 有 intro 的元素</td></tr>
      <tr><td><code>#title</code></td><td>id 是 title 的元素</td></tr>
      <tr><td><code>nav a</code></td><td>nav 裡面的 <code>&lt;a&gt;</code></td></tr>
      <tr><td><code>h1, h2</code></td><td>h1 和 h2 都套用</td></tr>
    </tbody>
  </table>
</div>

<div class="grid grid-cols-2 gap-5" style="margin-top:16px;">
  <div class="tip-box"><div class="tip-icon">🏷️</div><div><b>class</b> 可以重複使用，一個元素也能有多個 class；<b>id</b> 在一頁中只能出現一次。</div></div>
  <div class="tip-box"><div class="tip-icon">⚖️</div><div>規則衝突時：<b>id &gt; class &gt; 標籤</b>；一樣強時，寫在後面的優先。</div></div>
</div>

<!--
【4 分鐘】
建議：樣式多用 class，id 留給連結錨點與 JavaScript。
-->

---

<div class="page-title"><div class="pt-icon">🎨</div><div><h2>顏色</h2><div class="pt-sub">文字顏色與背景顏色</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">style.css</div></div>

```css
body {
  color: #1f2937;            /* 文字顏色 */
  background-color: #fef9c3; /* 背景顏色 */
}
.intro {
  color: rgb(37, 99, 235);
  background-color: rgba(37, 99, 235, 0.1);
}
```

</div>
  <table class="cmp">
    <thead><tr><th>寫法</th><th>範例</th></tr></thead>
    <tbody>
      <tr><td>顏色名稱</td><td><span class="sw" style="background:tomato"></span><code>tomato</code></td></tr>
      <tr><td>十六進位</td><td><span class="sw" style="background:#4f46e5"></span><code>#4f46e5</code></td></tr>
      <tr><td>RGB 紅綠藍</td><td><span class="sw" style="background:rgb(16,185,129)"></span><code>rgb(16, 185, 129)</code></td></tr>
      <tr><td>RGBA 加透明度</td><td><span class="sw" style="background:rgba(16,185,129,0.3)"></span><code>rgba(16, 185, 129, 0.3)</code></td></tr>
    </tbody>
  </table>
</div>

<div class="tip-box" style="margin-top:16px;"><div class="tip-icon">👀</div><div>文字和背景要有足夠<b>對比</b>，淺灰字放在白底上很難閱讀。在 VS Code 裡點色塊，可以直接用調色盤選顏色。</div></div>

<!--
【3 分鐘】
rgb 的三個數字是紅、綠、藍，範圍 0 到 255；rgba 第四個數字是透明度，0 是全透明，1 是不透明。
-->

---

<div class="page-title"><div class="pt-icon">🔤</div><div><h2>字體與文字</h2><div class="pt-sub">讓文字好讀</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">style.css</div></div>

```css
body {
  font-family: "Microsoft JhengHei",
               "PingFang TC", sans-serif;
  font-size: 18px;
  line-height: 1.6;
}
h1 {
  font-weight: bold;
  text-align: center;
}
```

</div>
  <table class="cmp">
    <thead><tr><th>屬性</th><th>作用</th></tr></thead>
    <tbody>
      <tr><td><code>font-family</code></td><td>字型，依序找第一個電腦上有的</td></tr>
      <tr><td><code>font-size</code></td><td>文字大小</td></tr>
      <tr><td><code>font-weight</code></td><td>粗細：<code>normal</code>、<code>bold</code></td></tr>
      <tr><td><code>line-height</code></td><td>行高，1.5 到 1.8 比較好讀</td></tr>
      <tr><td><code>text-align</code></td><td>對齊：<code>left</code>、<code>center</code>、<code>right</code></td></tr>
    </tbody>
  </table>
</div>

<!--
【3 分鐘】
微軟正黑體是 Windows 內建字型，蘋方是 Mac 內建字型，最後的 sans-serif 是都沒有時的備案。
設定在 body 的字體，裡面的元素都會繼承。
-->

---

<div class="page-title"><div class="pt-icon">✍️</div><div><h2>練習 3：幫網站上色</h2><div class="pt-sub">3 分鐘</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
  <ul class="check-list">
    <li><span class="ck">✓</span><span>在 <code>body</code> 設定背景色、文字顏色與字體</span></li>
    <li><span class="ck">✓</span><span>讓 <code>h1</code> 置中，換一個代表你的顏色</span></li>
    <li><span class="ck">✓</span><span>為自我介紹段落加上 <code>class="intro"</code>，設定不同的樣式</span></li>
    <li><span class="ck">✓</span><span>調整 <code>line-height</code>，讓文字更好讀</span></li>
  </ul>
  <div class="tip-box"><div class="tip-icon">🔍</div><div><b>樣式沒有出現？</b><br>1. <code>&lt;link&gt;</code> 的檔名是否正確<br>2. 有沒有存檔<br>3. 符號是否都是半形<br>4. 按 F12，在 Elements 分頁點選元素，看看右側套用了哪些樣式</div></div>
</div>

<!--
【3 分鐘】
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">04</div>
  <h2>CSS 排版</h2>
  <div class="sec-sub">Box Model · display · Flexbox</div>
</div>

<!--
【1 分鐘】
網頁上的每個元素都是一個盒子。排版，就是決定盒子的大小與位置。
-->

---

<div class="page-title"><div class="pt-icon">📦</div><div><h2>Box Model 盒子模型</h2><div class="pt-sub">拖曳滑桿，看看每一層的變化</div></div></div>
<div class="title-underline"></div>

<BoxDemo />

<!--
【5 分鐘】
由內而外：內容 content → 內距 padding → 邊框 border → 外距 margin。
padding 在邊框裡面，會跟著背景色；margin 在邊框外面，永遠是透明的。
下方的寬度計算是預設行為，下一頁會介紹 box-sizing。
-->

---

<div class="page-title"><div class="pt-icon">📏</div><div><h2>padding、border、margin 的寫法</h2><div class="pt-sub">四個方向依照順時鐘：上、右、下、左</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">style.css</div></div>

```css
.card {
  width: 300px;
  padding: 16px 24px;  /* 上下 16、左右 24 */
  border: 2px solid #c7d2fe;
  border-radius: 12px; /* 圓角 */
  margin: 20px auto;   /* 左右 auto：置中 */
}

/* 推薦：寬度包含 padding 與 border */
* {
  box-sizing: border-box;
}
```

</div>
  <table class="cmp">
    <thead><tr><th>寫法</th><th>意思</th></tr></thead>
    <tbody>
      <tr><td><code>10px</code></td><td>四邊都是 10</td></tr>
      <tr><td><code>10px 20px</code></td><td>上下 10、左右 20</td></tr>
      <tr><td><code>10px 20px 30px 40px</code></td><td>上、右、下、左</td></tr>
      <tr><td><code>margin-top: 10px</code></td><td>只設定上方</td></tr>
      <tr><td><code>2px solid #ccc</code></td><td>邊框：粗細、樣式、顏色</td></tr>
    </tbody>
  </table>
</div>

<!--
【4 分鐘】
加上 box-sizing: border-box 之後，width: 300px 就是看到的總寬度，計算簡單很多。幾乎所有網站都會加這一段。
-->

---

<div class="page-title"><div class="pt-icon">🧮</div><div><h2>區塊元素與行內元素</h2><div class="pt-sub">為什麼有些元素會自己換行？</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:10px;">
  <div class="card">
    <h3>區塊元素 block</h3>
    <p>佔滿一整列，前後自動換行，可以設定寬高。</p>
    <p style="margin-top:8px;"><code>div</code>、<code>p</code>、<code>h1</code>、<code>section</code>、<code>ul</code></p>
    <div class="blk-demo"><div>&lt;p&gt; 段落一</div><div>&lt;p&gt; 段落二</div></div>
  </div>
  <div class="card">
    <h3>行內元素 inline</h3>
    <p>跟著文字排列，不會換行，寬高由內容決定。</p>
    <p style="margin-top:8px;"><code>a</code>、<code>span</code>、<code>strong</code>、<code>em</code></p>
    <div class="inl-demo">我喜歡 <span>&lt;strong&gt;籃球&lt;/strong&gt;</span> 和 <span>&lt;a&gt;連結&lt;/a&gt;</span> 喔</div>
  </div>
</div>

<div class="tip-box" style="margin-top:18px;"><div class="tip-icon">🔧</div><div>可以用 <code>display</code> 改變：<code>display: block;</code>、<code>display: inline-block;</code>，以及下一頁的 <code>display: flex;</code></div></div>

<!--
【3 分鐘】
img 標籤預設是行內元素，所以圖片下方常會有一點空隙，設定 display: block 可以解決。
-->

---

<div class="page-title"><div class="pt-icon">↔️</div><div><h2>Flexbox 是什麼？</h2><div class="pt-sub">輕鬆把盒子排成一列或一行</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
  <div>
    <div class="flex-axis">
      <div class="fa-main">主軸 main axis →</div>
      <div class="fa-items"><div>1</div><div>2</div><div>3</div></div>
      <div class="fa-cross">↓ 交叉軸</div>
    </div>
    <div style="margin-top:8px;font-size:15px;color:var(--c-text2);">外框是<b>容器</b>（父元素），裡面的 1、2、3 是<b>項目</b>（子元素）</div>
  </div>
  <div>
<div class="code-window">
<div class="cw-bar"><div class="cw-title">只要在「容器」加一行</div></div>

```css
.container {
  display: flex;
}
```

</div>
    <div class="tip-box" style="margin-top:14px;"><div class="tip-icon">💡</div><div>設定在<b>父元素</b>，排列的是它的<b>子元素</b>。預設由左到右排成一列，主軸是水平方向。</div></div>
  </div>
</div>

<!--
【4 分鐘】
常見用途：水平的導覽列、並排的卡片、讓內容上下左右置中。
-->

---

<div class="page-title"><div class="pt-icon">🎛️</div><div><h2>Flexbox 常用屬性</h2><div class="pt-sub">點選按鈕，看看項目怎麼移動</div></div></div>
<div class="title-underline"></div>

<FlexDemo />

<!--
【5 分鐘】
justify-content 控制主軸方向的排列；align-items 控制交叉軸方向的對齊；flex-direction 改變主軸方向；gap 是項目之間的間距。
同時設定 justify-content: center 和 align-items: center，就能讓內容完全置中。
-->

---

<div class="page-title"><div class="pt-icon">✍️</div><div><h2>練習 4：排版</h2><div class="pt-sub">3 分鐘</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">style.css</div></div>

```css
* { box-sizing: border-box; }
section {
  max-width: 700px;
  margin: 20px auto;
  padding: 20px;
  background-color: white;
  border-radius: 12px;
}
ul {
  display: flex;
  gap: 12px;
  list-style: none;  /* 移除圓點 */
  padding: 0;
}
```

</div>
  <div>
    <ul class="check-list">
      <li><span class="ck">✓</span><span>把每個 <code>section</code> 做成置中的白色卡片</span></li>
      <li><span class="ck">✓</span><span>用 Flexbox 讓興趣清單排成一列</span></li>
      <li><span class="ck">✓</span><span>挑戰：替每個 <code>li</code> 加上背景色與圓角，做成標籤的樣子</span></li>
    </ul>
    <div class="tip-box" style="margin-top:14px;"><div class="tip-icon">📱</div><div><code>max-width</code> 讓卡片在大螢幕不會太寬，在手機上又能自動縮小。</div></div>
  </div>
</div>

<!--
【3 分鐘】
完成後進入休息。休息前提醒學員存檔。
-->

---
layout: center
class: break-slide
---

<div class="break-icon">☕</div>
<h1>休息 10 分鐘</h1>
<p>接下來：JavaScript，讓網頁動起來</p>

<!--
【10 分鐘】
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">05</div>
  <h2>JavaScript 基礎</h2>
  <div class="sec-sub">主控台 · 變數 · 資料型態 · 運算</div>
</div>

<!--
【1 分鐘】
HTML 是結構、CSS 是外觀，JavaScript 負責行為。它是真正的程式語言。
-->

---

<div class="page-title"><div class="pt-icon">🧪</div><div><h2>在哪裡寫 JavaScript？</h2><div class="pt-sub">寫在 script.js，再從 HTML 載入</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
  <div>
<div class="code-window">
<div class="cw-bar"><div class="cw-title">index.html：放在 &lt;/body&gt; 前面</div></div>

```html
  <script src="script.js"></script>
</body>
```

</div>
<div class="code-window" style="margin-top:14px;">
<div class="cw-bar"><div class="cw-title">script.js</div></div>

```js
console.log('Hello, JavaScript!')
```

</div>
  </div>
  <div>
    <div class="card"><h3>主控台 Console</h3><p>按 <b>F12</b> → <b>Console</b> 分頁，就能看到 <code>console.log()</code> 印出的內容，程式出錯時也會在這裡顯示紅字。</p></div>
    <div class="tip-box" style="margin-top:14px;"><div class="tip-icon">📍</div><div>放在 body 最後面，是為了讓網頁內容先載入完成，JavaScript 才找得到它們。</div></div>
  </div>
</div>

<!--
【3 分鐘】
Console 也可以直接輸入程式並按 Enter 執行，適合拿來做小實驗。接下來的範例都可以在 Console 裡試。
-->

---

<div class="page-title"><div class="pt-icon">📦</div><div><h2>變數：幫資料取名字</h2><div class="pt-sub">像貼了標籤的盒子，把資料存起來之後再使用</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">script.js</div></div>

```js
const name = '小明'   // 不會改變的值
let score = 80        // 之後會改變的值

score = score + 10
console.log(name, score)  // 小明 90

name = '小華'  // ❌ 錯誤：const 不能重新指定
```

</div>
  <div>
    <table class="cmp">
      <thead><tr><th>宣告方式</th><th>用途</th></tr></thead>
      <tbody>
        <tr><td><code>const</code></td><td>值不會再改變，<b>優先使用</b></td></tr>
        <tr><td><code>let</code></td><td>值之後會改變</td></tr>
        <tr><td><code>var</code></td><td>舊寫法，現在不建議使用</td></tr>
      </tbody>
    </table>
    <div class="tip-box" style="margin-top:14px;"><div class="tip-icon">✏️</div><div><b>命名規則：</b>使用英文、數字、底線，不能用數字開頭，大小寫視為不同。多個單字建議寫成 <code>userName</code>。</div></div>
  </div>
</div>

<!--
【4 分鐘】
= 在程式裡不是「等於」，而是「把右邊的值放進左邊」。score = score + 10 意思是把 score 加 10 後再存回去。
-->

---

<div class="page-title"><div class="pt-icon">🔢</div><div><h2>資料型態</h2><div class="pt-sub">不同種類的資料，能做的事也不同</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:0.85fr 1.15fr;">
  <table class="cmp">
    <thead><tr><th>型態</th><th>範例</th></tr></thead>
    <tbody>
      <tr><td><b>字串</b> string</td><td><code>'小明'</code>、<code>"Hello"</code></td></tr>
      <tr><td><b>數字</b> number</td><td><code>15</code>、<code>3.14</code></td></tr>
      <tr><td><b>布林</b> boolean</td><td><code>true</code>、<code>false</code></td></tr>
      <tr><td><b>陣列</b> array</td><td><code>['籃球', '畫畫']</code></td></tr>
      <tr><td><b>物件</b> object</td><td><code>{ name: '小明', age: 15 }</code></td></tr>
      <tr><td><b>空值</b></td><td><code>null</code>、<code>undefined</code></td></tr>
    </tbody>
  </table>
<div class="code-window">
<div class="cw-bar"><div class="cw-title">陣列與物件（在 Console 試試看）</div></div>

```js
const hobbies = ['籃球', '畫畫', '寫程式']
hobbies[0]      // '籃球'（從 0 開始）
hobbies.length  // 3

const me = { name: '小明', age: 15 }
me.name         // '小明'

typeof 15       // 'number'
```

</div>
</div>

<!--
【5 分鐘】
陣列的位置從 0 開始，是初學者最常搞錯的地方。typeof 可以查出資料的型態。
物件就是 S1 介紹 JSON 時看到的格式。
-->

---

<div class="page-title"><div class="pt-icon">➕</div><div><h2>運算與字串</h2><div class="pt-sub">小心：數字和字串相加，結果不一樣</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">在 Console 試試看</div></div>

```js
10 + 3      // 13
10 % 3      // 1（餘數）
1 + 1       // 2
'1' + 1     // '11'  字串會接在一起！

const name = '小明'
const age = 15
`我是${name}，今年${age}歲`
// '我是小明，今年15歲'

age === 15  // true
age > 18    // false
```

</div>
  <table class="cmp">
    <thead><tr><th>符號</th><th>意思</th></tr></thead>
    <tbody>
      <tr><td><code>+ - * /</code></td><td>加、減、乘、除</td></tr>
      <tr><td><code>%</code></td><td>餘數</td></tr>
      <tr><td><code>`…${ }…`</code></td><td>樣板字串，把變數放進文字</td></tr>
      <tr><td><code>===</code></td><td>是否相等</td></tr>
      <tr><td><code>!==</code></td><td>是否不相等</td></tr>
      <tr><td><code>&gt; &lt; &gt;= &lt;=</code></td><td>比較大小</td></tr>
    </tbody>
  </table>
</div>

<!--
【4 分鐘】
樣板字串用的是反引號 `（鍵盤左上角、數字 1 左邊），不是單引號。
判斷相等請用三個等號 ===，兩個等號會自動轉換型態，容易出錯。
-->

---

<div class="page-title"><div class="pt-icon">✍️</div><div><h2>練習 5：用程式介紹自己</h2><div class="pt-sub">3 分鐘</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
  <ul class="check-list">
    <li><span class="ck">✓</span><span>在 <code>script.js</code> 用 <code>const</code> 存自己的暱稱</span></li>
    <li><span class="ck">✓</span><span>用陣列存三個興趣</span></li>
    <li><span class="ck">✓</span><span>用樣板字串，在 Console 印出：<br>「我是___，我有 3 個興趣，第一個是___」</span></li>
    <li><span class="ck">✓</span><span>打開 F12 → Console 確認結果</span></li>
  </ul>
<div class="code-window" v-click>
<div class="cw-bar"><div class="cw-title">參考答案</div></div>

```js
const name = '小明'
const hobbies = ['籃球', '畫畫', '寫程式']

const msg = `我是${name}，` +
  `我有 ${hobbies.length} 個興趣，` +
  `第一個是${hobbies[0]}`

console.log(msg)
```

</div>
</div>

<!--
【3 分鐘】
先讓學員自己寫，按一下再顯示參考答案。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">06</div>
  <h2>JavaScript 事件與互動</h2>
  <div class="sec-sub">選取元素 · 修改畫面 · 監聽事件</div>
</div>

<!--
【1 分鐘】
回憶 S1：事件發生 → 執行 JavaScript → 修改 DOM → 畫面更新。今天親手做一次。
-->

---

<div class="page-title"><div class="pt-icon">👆</div><div><h2>步驟一：選取元素</h2><div class="pt-sub">先找到要操作的對象</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:0.85fr 1.15fr;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">index.html</div></div>

```html
<h1 id="title">你好，我是小明！</h1>
<button id="hello-btn">打招呼</button>
```

</div>
<div class="code-window">
<div class="cw-bar"><div class="cw-title">script.js</div></div>

```js
const title = document.querySelector('#title')
const btn = document.querySelector('#hello-btn')

console.log(title)
```

</div>
</div>

<div class="grid grid-cols-2 gap-5" style="margin-top:16px;">
  <div class="card"><h3><code>document.querySelector()</code></h3><p>括號裡放的是 <b>CSS 選擇器</b>：<code>#id</code>、<code>.class</code>、標籤名稱都可以，會找到<b>第一個</b>符合的元素。</p></div>
  <div class="card"><h3>找不到時會得到 <code>null</code></h3><p>接下來使用它就會出錯。請檢查名稱拼字，以及 <code>&lt;script&gt;</code> 是否放在 body 最後面。</p></div>
</div>

<!--
【4 分鐘】
這裡看到 CSS 選擇器的好處：學會一次，在 JavaScript 也能用。
-->

---

<div class="page-title"><div class="pt-icon">🖌️</div><div><h2>步驟二：修改內容與樣式</h2><div class="pt-sub">改變 DOM，畫面就會跟著更新</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1.3fr 1fr;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">script.js</div></div>

```js
const title = document.querySelector('#title')

// 修改文字
title.textContent = '歡迎光臨！'

// 修改單一樣式
title.style.color = 'tomato'

// 加上、移除、切換 class（推薦）
title.classList.add('big')
title.classList.remove('big')
title.classList.toggle('big')
```

</div>
  <table class="cmp">
    <thead><tr><th>寫法</th><th>作用</th></tr></thead>
    <tbody>
      <tr><td><code>textContent</code></td><td>讀取或修改文字</td></tr>
      <tr><td><code>style.屬性</code></td><td>直接修改一個樣式</td></tr>
      <tr><td><code>classList.add()</code></td><td>加上 class</td></tr>
      <tr><td><code>classList.remove()</code></td><td>移除 class</td></tr>
      <tr><td><code>classList.toggle()</code></td><td>有就移除，沒有就加上</td></tr>
    </tbody>
  </table>
</div>

<!--
【4 分鐘】
推薦用 classList：樣式寫在 CSS，JavaScript 只負責切換 class，分工清楚。
CSS 的 background-color，在 JavaScript 要寫成 style.backgroundColor。
-->

---

<div class="page-title"><div class="pt-icon">🔔</div><div><h2>步驟三：監聽事件</h2><div class="pt-sub">當某件事發生時，執行一段程式</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1.3fr 1fr;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">script.js</div></div>

```js
const btn = document.querySelector('#hello-btn')
const title = document.querySelector('#title')

btn.addEventListener('click', () => {
  title.textContent = '很高興認識你！👋'
})
```

</div>
  <table class="cmp">
    <thead><tr><th>事件</th><th>什麼時候發生</th></tr></thead>
    <tbody>
      <tr><td><code>click</code></td><td>點擊</td></tr>
      <tr><td><code>input</code></td><td>在輸入框打字</td></tr>
      <tr><td><code>mouseover</code></td><td>滑鼠移到上面</td></tr>
      <tr><td><code>keydown</code></td><td>按下鍵盤</td></tr>
      <tr><td><code>submit</code></td><td>送出表單</td></tr>
    </tbody>
  </table>
</div>

<div class="tip-box" style="margin-top:16px;"><div class="tip-icon">🗣️</div><div>用中文讀一次：「<b>btn</b>，請<b>監聽</b>『<b>click</b>』事件，發生時就執行 <code>{ }</code> 裡的程式。」</div></div>

<!--
【4 分鐘】
() => { } 是箭頭函式，可以先把它當成「一段等待被執行的程式」。函式之後的課程會再深入。
-->

---

<div class="page-title"><div class="pt-icon">🌙</div><div><h2>完整範例：深色模式</h2><div class="pt-sub">三種語言合作，下方按鈕可以直接點</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-4" style="margin-top:8px;align-items:start;">
<div>

<div class="code-window">
<div class="cw-bar"><div class="cw-title">HTML</div></div>

```html
<button id="theme-btn">切換深色模式</button>
```

</div>
<div style="height:10px"></div>

<div class="code-window">
<div class="cw-bar"><div class="cw-title">CSS</div></div>

```css
body.dark {
  background: #111827;
  color: white;
}
```

</div>
</div>
<div class="code-window">
<div class="cw-bar"><div class="cw-title">JavaScript</div></div>

```js
const btn =
  document.querySelector('#theme-btn')

btn.addEventListener('click', () => {
  document.body.classList.toggle('dark')
})
```

</div>
</div>

<div class="dark-demo" style="margin-top:14px;">
  <div><b>小明的個人網站</b><br><span>點右邊的按鈕試試看 →</span></div>
  <button class="demo-btn" @click="$event.currentTarget.parentElement.classList.toggle('dark')">切換深色模式</button>
</div>

<!--
【4 分鐘】
簡報上的按鈕可以現場點擊示範。重點：JavaScript 只做了一件事，就是切換 body 的 dark class；顏色由 CSS 決定。
-->

---

<div class="page-title"><div class="pt-icon">✍️</div><div><h2>練習 6：加入互動</h2><div class="pt-sub">5 分鐘，二選一</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;">
  <div class="card">
    <h3>🅰 打招呼按鈕</h3>
    <p>新增一個按鈕，點擊後修改 <code>h1</code> 的文字。</p>
    <p style="margin-top:8px;">提示：<code>querySelector</code>、<code>addEventListener</code>、<code>textContent</code></p>
  </div>
  <div class="card">
    <h3>🅱 深色模式</h3>
    <p>照著上一頁完成深色模式切換。</p>
    <p style="margin-top:8px;">提示：在 CSS 寫好 <code>body.dark</code>，再用 <code>classList.toggle</code></p>
  </div>
</div>

<div class="card" style="margin-top:14px;">
  <h3>⭐ 挑戰：按讚計數器</h3>
  <p>用 <code>let count = 0</code> 記錄次數，每點一下按鈕就加 1，並把數字顯示在畫面上。</p>
</div>

<div class="tip-box" style="margin-top:14px;"><div class="tip-icon">🐞</div><div>沒有反應時，打開 <b>F12 → Console</b>，看看有沒有紅色錯誤訊息，並注意它提到的行號。</div></div>

<!--
【3 分鐘】
這一頁預留 3 分鐘，加上前一頁示範的時間，大約有 5 分鐘可以動手。
常見錯誤：querySelector 的 # 漏寫、id 拼字不一致、script 放在 head 裡。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">07</div>
  <h2>Git 與 GitHub</h2>
  <div class="sec-sub">版本控制 · 常用名詞 · GitHub Pages · 網路安全</div>
</div>

<!--
【1 分鐘】
網站做好了，接下來要讓全世界都看得到。
-->

---

<div class="page-title"><div class="pt-icon">🕰️</div><div><h2>為什麼需要版本控制？</h2><div class="pt-sub">你是不是也有這些檔案？</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
  <div class="code-window">
    <div class="cw-bar"><div class="cw-title">沒有版本控制</div></div>
<pre>報告.docx
報告_修改.docx
報告_最終版.docx
報告_最終版2.docx
報告_真的最終版.docx</pre>
  </div>
  <div class="code-window">
    <div class="cw-bar"><div class="cw-title">使用 Git</div></div>
<pre>報告.docx
&nbsp;
a1c3  新增封面
7f2e  補上第二章
c9d4  修正錯字
e8b1  加入結論</pre>
  </div>
</div>

<div class="grid grid-cols-3 gap-4" style="margin-top:16px;">
  <div class="card"><h3>📸 保存版本</h3><p>每次修改都留下紀錄與說明</p></div>
  <div class="card"><h3>⏪ 回到過去</h3><p>改壞了也能還原</p></div>
  <div class="card"><h3>👥 多人合作</h3><p>知道誰在什麼時候改了什麼</p></div>
</div>

<!--
【3 分鐘】
Git 只保留一份檔案，但記得每一個版本。左邊的 a1c3 這類編號，是每個版本自動產生的識別碼。
-->

---

<div class="page-title"><div class="pt-icon">📖</div><div><h2>Git 常用名詞</h2><div class="pt-sub">看懂這幾個字，就能開始使用 GitHub</div></div></div>
<div class="title-underline"></div>

<table class="cmp" style="margin-top:10px;">
  <thead><tr><th>名詞</th><th>意思</th><th>比喻</th></tr></thead>
  <tbody>
    <tr><td><b>Repository</b>（儲存庫）</td><td>一個專案的資料夾，連同所有歷史紀錄</td><td>一本相簿</td></tr>
    <tr><td><b>Commit</b>（提交）</td><td>保存一個版本，並寫下說明</td><td>拍一張照片並寫上日期</td></tr>
    <tr><td><b>Push</b>（推送）</td><td>把電腦上的版本上傳到 GitHub</td><td>把相簿備份到雲端</td></tr>
    <tr><td><b>Pull</b>（拉取）</td><td>把 GitHub 上的新版本下載到電腦</td><td>從雲端同步回來</td></tr>
    <tr><td><b>Clone</b>（複製）</td><td>把整個專案下載到自己的電腦</td><td>複製一整本相簿</td></tr>
    <tr><td><b>Branch</b>（分支）</td><td>另開一條線嘗試新功能，不影響主線</td><td>平行時空</td></tr>
  </tbody>
</table>

<div class="tip-box" style="margin-top:14px;"><div class="tip-icon">💬</div><div><b>Commit 訊息</b>要寫清楚做了什麼，例如「新增興趣清單」，而不是「更新」。</div></div>

<!--
【4 分鐘】
今天實作會用到 Repository、Commit 與 Push，在終端機用 git 指令完成。Clone、Pull、Branch 先認識名稱即可。
-->

---

<div class="page-title"><div class="pt-icon">🌐</div><div><h2>Git、GitHub 與 GitHub Pages</h2><div class="pt-sub">三個名字很像，用途不同</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-3 gap-4" style="margin-top:12px;">
  <div class="card" style="border-top:5px solid #f05032;">
    <div class="card-icon" style="background:#f05032;">🌿</div>
    <h3>Git</h3>
    <p>安裝在電腦上的<b>版本控制工具</b>。</p>
  </div>
  <div class="card" style="border-top:5px solid #24292f;">
    <div class="card-icon" style="background:#24292f;">🐙</div>
    <h3>GitHub</h3>
    <p>存放 Git 專案的<b>網站</b>，可以備份、分享、合作。</p>
  </div>
  <div class="card" style="border-top:5px solid var(--c-success);">
    <div class="card-icon tint-green">🚀</div>
    <h3>GitHub Pages</h3>
    <p>GitHub 提供的<b>免費網站託管</b>，把 HTML、CSS、JavaScript 變成公開網站。</p>
  </div>
</div>

<div class="url-bar" style="margin-top:20px;font-size:22px;"><span style="color:#a5b4fc;">https://</span><span style="color:#fcd34d;">你的帳號</span><span style="color:#67e8f9;">.github.io</span></div>
<div style="margin-top:8px;font-size:15px;color:var(--c-text2);text-align:center;">儲存庫命名為「<b>你的帳號.github.io</b>」，就會得到這個網址。GitHub Pages 只能放靜態網站，沒有後端與資料庫。</div>

<!--
【5 分鐘】
連結 S1：GitHub Pages 屬於「靜態網站託管」。今天的個人網站只有前端檔案，正好適合。
-->

---

<div class="page-title"><div class="pt-icon">🛡️</div><div><h2>上傳前：保護自己</h2><div class="pt-sub">公開的儲存庫和網站，全世界都看得到</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-4" style="margin-top:10px;">
  <div class="card"><h3>🙅 不要公開的個人資料</h3><p>真實全名、電話、住址、學校班級、身分證字號，以及看得出這些資訊的照片。</p></div>
  <div class="card"><h3>🔑 不要上傳密碼</h3><p>任何帳號密碼或金鑰，都不能寫在網站的檔案裡。</p></div>
  <div class="card"><h3>🖼️ 尊重版權</h3><p>使用自己拍的、畫的，或標示可以免費使用的圖片。</p></div>
  <div class="card"><h3>🕓 刪掉不等於消失</h3><p>Git 會保留歷史紀錄，上傳前請先想清楚。</p></div>
</div>

<!--
【2 分鐘】
未成年學員特別提醒：用暱稱，大頭照可以用卡通頭像或畫作代替。GitHub 帳號需年滿 13 歲才能註冊。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">08</div>
  <h2>個人網站上線</h2>
  <div class="sec-sub">建立儲存庫 · git push · 開啟 GitHub Pages</div>
</div>

<!--
【1 分鐘】
-->

---

<div class="page-title"><div class="pt-icon">📋</div><div><h2>個人介紹網站的內容</h2><div class="pt-sub">把今天學的全部放進去</div></div></div>
<div class="title-underline"></div>

<table class="cmp" style="margin-top:10px;">
  <thead><tr><th>技術</th><th>必備內容</th></tr></thead>
  <tbody>
    <tr><td><b>HTML</b></td><td>header、main、footer；h1 與 h2；一段自我介紹；一張圖片；興趣清單；一個連結</td></tr>
    <tr><td><b>CSS</b></td><td>背景色與字體；使用 class；至少一處使用 Flexbox；卡片的 padding 與圓角</td></tr>
    <tr><td><b>JavaScript</b></td><td>至少一個按鈕互動（打招呼、深色模式或計數器）</td></tr>
    <tr><td><b>檔案</b></td><td>首頁名稱必須是 <code>index.html</code>；檔名使用英文小寫、不含空格</td></tr>
  </tbody>
</table>

<div class="tip-box" style="margin-top:16px;"><div class="tip-icon">✅</div><div>還沒完成也沒關係，先推送目前的版本，之後修改再 push 一次就會更新。</div></div>

<!--
【2 分鐘】
-->

---

<div class="page-title"><div class="pt-icon">1️⃣</div><div><h2>步驟一：用 Git 推送到 GitHub</h2><div class="pt-sub">先在 GitHub 建立空的儲存庫，再從 VS Code 的終端機推送</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1fr 1fr;">
  <ol class="num-list tight">
    <li><span>GitHub 右上角 <b>＋</b> → <b>New repository</b>，名稱輸入 <code>你的帳號.github.io</code></span></li>
    <li><span>選 <b>Public</b>，<b>不要</b>勾選 README，建立後複製網址</span></li>
    <li><span>在 VS Code 開啟 <code>my-website</code>，按 <b>Ctrl + `</b> 打開終端機，輸入右邊的指令</span></li>
    <li><span>第一次 push 時，依照視窗登入 GitHub</span></li>
  </ol>
<div class="code-window">
<div class="cw-bar"><div class="cw-title">終端機</div></div>

```bash
# 第一次使用 Git 才需要設定
git config --global user.name "你的暱稱"
git config --global user.email "你的信箱"

git init
git add .
git commit -m "第一版個人網站"
git branch -M main
git remote add origin 剛才複製的網址
git push -u origin main
```

</div>
</div>

<div class="tip-box" style="margin-top:14px;"><div class="tip-icon">🔁</div><div><b>之後修改網站：</b><code>git add .</code> → <code>git commit -m "說明"</code> → <code>git push</code>，三行就能更新。</div></div>

<!--
【4 分鐘】
講師先完整示範一次，邊打邊說明每一行：
git init：讓這個資料夾開始用 Git 記錄版本。
git add .：把所有檔案放進這次要保存的清單（點代表目前資料夾的全部）。
git commit -m：保存一個版本，-m 後面是說明。
git branch -M main：把主線命名為 main。
git remote add origin：告訴 Git 雲端的儲存庫在哪裡，origin 是它的名字。
git push -u origin main：把版本推送上去，-u 讓之後只要打 git push。
注意：
1. 終端機的位置必須是 my-website 資料夾，index.html 才會在儲存庫最外層。
2. user.email 會出現在公開的提交紀錄裡。未成年學員建議使用 GitHub 的 noreply 信箱（GitHub → Settings → Emails → 勾選 Keep my email addresses private，會顯示一組 noreply 信箱）。
3. Windows 版 Git 會跳出瀏覽器登入視窗。macOS 若要求輸入密碼，GitHub 不接受帳號密碼，需要改用 Personal Access Token，建議課前先測試一次。
4. 如果建立儲存庫時勾了 README，push 會被拒絕；最簡單的處理方式是刪掉儲存庫重建。
-->

---

<div class="page-title"><div class="pt-icon">2️⃣</div><div><h2>步驟二：開啟 GitHub Pages</h2><div class="pt-sub">幾分鐘後，網站就上線了</div></div></div>
<div class="title-underline"></div>

<ol class="num-list tight" style="margin-top:10px;">
  <li><span>在儲存庫頁面點選 <b>Settings</b> → 左側的 <b>Pages</b></span></li>
  <li><span><b>Source</b> 選擇 <b>Deploy from a branch</b></span></li>
  <li><span><b>Branch</b> 選擇 <code>main</code>、資料夾選 <code>/ (root)</code>，按 <b>Save</b></span></li>
  <li><span>等待 1～2 分鐘，重新整理 Pages 頁面，上方會出現網站網址</span></li>
  <li><span>打開 <code>https://你的帳號.github.io</code>，看到自己的網站！🎉</span></li>
</ol>

<div class="tip-box" style="margin-top:14px;"><div class="tip-icon">💡</div><div>如果 Pages 頁面已經顯示網址，代表已經自動啟用，可以直接開啟。</div></div>

<!--
【4 分鐘】
GitHub 介面偶爾會改版，按鈕位置若不同，以 Settings → Pages 為準。
-->

---

<div class="page-title"><div class="pt-icon">⏱️</div><div><h2>動手做：讓網站上線</h2><div class="pt-sub">9 分鐘，完成的同學可以幫忙旁邊的人</div></div></div>
<div class="title-underline"></div>

<table class="cmp" style="margin-top:10px;">
  <thead><tr><th>遇到的狀況</th><th>先檢查這裡</th></tr></thead>
  <tbody>
    <tr><td>網址顯示 <b>404</b></td><td>儲存庫名稱是否正確；push 是否成功；<code>index.html</code> 是否在最外層；是否等了 1～2 分鐘</td></tr>
    <tr><td><b>圖片不見</b></td><td>路徑與檔名大小寫是否完全相同；images 資料夾是否有推送上去</td></tr>
    <tr><td><b>沒有樣式</b></td><td><code>style.css</code> 是否有推送上去；<code>&lt;link&gt;</code> 的檔名是否正確</td></tr>
    <tr><td><b>改了沒變化</b></td><td>是否有 commit 並 push；再等一下，或按 <b>Ctrl + F5</b> 強制重新整理</td></tr>
  </tbody>
</table>

<!--
【9 分鐘】
講師與助教巡堂。完成的學員把網址貼到課程群組或聊天室。
-->

---

<div class="page-title"><div class="pt-icon">✅</div><div><h2>成果檢查</h2><div class="pt-sub">打開自己的網址，逐項確認</div></div></div>
<div class="title-underline"></div>

<ul class="check-list" style="margin-top:10px;">
  <li><span class="ck">1</span><span>用 <code>https://你的帳號.github.io</code> 可以打開網站</span></li>
  <li><span class="ck">2</span><span>標題、自我介紹、圖片、興趣清單、連結都正確顯示</span></li>
  <li><span class="ck">3</span><span>有自己的配色與字體，版面是置中的卡片</span></li>
  <li><span class="ck">4</span><span>按鈕可以互動，F12 的 Console 沒有紅色錯誤</span></li>
  <li><span class="ck">5</span><span>用<b>手機</b>打開也能正常閱讀</span></li>
</ul>

<!--
【4 分鐘】
可以邀請兩三位學員分享畫面，請大家說出各自用了哪些今天學到的技巧。
-->

---

<div class="page-title"><div class="pt-icon">📝</div><div><h2>作業：完成個人介紹網站</h2><div class="pt-sub">下一堂課前完成</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:10px;align-items:start;">
  <div>
    <ol class="num-list tight">
      <li><span>補齊「個人介紹網站的內容」中的所有必備項目</span></li>
      <li><span>新增一個區塊，例如「我的作品」或「我的目標」</span></li>
      <li><span>每次修改都 commit 並 push，寫清楚 Commit 說明</span></li>
      <li><span>繳交：網站網址 <code>https://你的帳號.github.io</code></span></li>
    </ol>
  </div>
  <div class="card">
    <h3>⭐ 加分挑戰</h3>
    <p>• 新增第二個頁面 <code>about.html</code>，並用導覽列互相連結</p>
    <p style="margin-top:6px;">• 用 Flexbox 做出三張並排的卡片</p>
    <p style="margin-top:6px;">• 做一個按讚計數器</p>
  </div>
</div>

<div class="tip-box" style="margin-top:16px;"><div class="tip-icon">🙋</div><div>卡關時，先看 F12 的錯誤訊息，再對照今天的簡報。把問題和截圖一起提出，別人比較容易幫上忙。</div></div>

<!--
【4 分鐘】
說明繳交方式與期限（請依實際安排補充）。
-->

---
layout: center
class: end-slide
---

<div style="position:relative;z-index:2;">
  <div style="font-size:72px;line-height:1.2;margin-bottom:12px;">🎉</div>
  <h1>你的網站上線了！</h1>
  <p style="margin-top:20px;">HTML 是結構、CSS 是外觀、JavaScript 是行為</p>
</div>

<!--
【2 分鐘】
恭喜大家完成第一個公開網站，提醒繳交作業。
-->

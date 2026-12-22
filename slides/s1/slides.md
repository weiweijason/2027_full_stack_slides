---
theme: default
title: 認識網站與開發環境建置
info: |
  2027 冬季營 S1
  第一堂課：認識網站與開發環境建置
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
  <div class="cover-badge">🏕️ 2027 冬季營 · 第一堂課</div>
  <h1>認識網站與<br>開發環境建置</h1>
  <div class="cover-sub">一堂課看懂網站前端、後端與資料庫</div>
  <div class="cover-meta">
    <div class="m-chip">🌐 網站如何運作</div>
    <div class="m-chip">🖥️ 前端</div>
    <div class="m-chip">⚙️ 後端與資料庫</div>
    <div class="m-chip">🚀 開發與上線</div>
  </div>
</div>

<!--
【3 分鐘】
自我介紹，並請學員舉手：今天用過幾個網站？有沒有人寫過程式？
說明今天以聽講為主，不需要先安裝任何軟體。
-->

---

<div class="page-title"><div class="pt-icon">🎯</div><div><h2>教學目標</h2><div class="pt-sub">本堂課結束後，你將能夠…</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-3 gap-5" style="margin-top:16px;">
  <div class="card">
    <div class="card-icon tint-indigo">🌐</div>
    <h3>說明網站如何運作</h3>
    <p>從輸入網址到畫面出現，說得出中間經過 DNS、HTTP 請求與回應。</p>
  </div>
  <div class="card">
    <div class="card-icon tint-cyan">🧩</div>
    <h3>分辨前端與後端</h3>
    <p>看到一個功能，能判斷它由前端、後端還是資料庫負責，以及三者如何合作。</p>
  </div>
  <div class="card">
    <div class="card-icon tint-green">🛠️</div>
    <h3>認識開發工具</h3>
    <p>知道編輯器、終端機、Git 各做什麼，以及網站如何放上網路。</p>
  </div>
</div>

<div class="tip-box" style="margin-top:26px;">
  <div class="tip-icon">🍱</div>
  <div>今天全程用同一個例子：<b>線上訂餐網站</b>。從打開菜單到送出訂單，看看每一步是誰在工作。</div>
</div>

<!--
【3 分鐘】
強調今天不要求背指令或語法，重點是建立全貌。之後每堂課都會回到這張地圖上的某一塊。
-->

---

<div class="page-title"><div class="pt-icon">🗺️</div><div><h2>課程地圖</h2><div class="pt-sub">今天的學習路線</div></div></div>
<div class="title-underline"></div>

<table class="cmp dense" style="margin-top:4px;">
  <thead><tr><th>單元</th><th>會學到</th><th>時間</th></tr></thead>
  <tbody>
    <tr><td><b>開場</b></td><td>目標與課程地圖</td><td>10 分鐘</td></tr>
    <tr><td><b>1　網站如何運作</b></td><td>Client / Server、網址、DNS、HTTP</td><td>40 分鐘</td></tr>
    <tr class="rest"><td>休息</td><td></td><td>10 分鐘</td></tr>
    <tr><td><b>2　前端</b></td><td>HTML、CSS、JavaScript、瀏覽器、框架</td><td>35 分鐘</td></tr>
    <tr class="rest"><td>休息</td><td></td><td>10 分鐘</td></tr>
    <tr><td><b>3　後端與資料庫</b></td><td>API、JSON、SQL、登入、資訊安全</td><td>40 分鐘</td></tr>
    <tr><td><b>4　開發與上線</b></td><td>終端機、Python、Node.js、Git、部署</td><td>20 分鐘</td></tr>
    <tr><td><b>小實作</b></td><td>用瀏覽器觀察一個真實網站</td><td>10 分鐘</td></tr>
    <tr><td><b>5　SSH 金鑰</b></td><td>公鑰與私鑰、Ed25519 與 RSA、ssh-keygen</td><td>20 分鐘</td></tr>
    <tr><td><b>回顧</b></td><td>重點整理與提問</td><td>5 分鐘</td></tr>
  </tbody>
</table>

<!--
【4 分鐘】
說明休息時間與提問方式。課程包含兩次休息。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">01</div>
  <h2>網站如何運作</h2>
  <div class="sec-sub">Client / Server · 網址 · DNS · HTTP</div>
</div>

<!--
【1 分鐘】
先問：在瀏覽器輸入網址按下 Enter，到畫面出現，中間發生了什麼事？收集幾個答案，這一單元結束時再回來對照。
-->

---

<div class="page-title"><div class="pt-icon">🧩</div><div><h2>前端、後端與資料庫</h2><div class="pt-sub">網站的三大角色</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-3 gap-5" style="margin-top:12px;">
  <div class="card" style="border-top:5px solid var(--c-primary);">
    <div class="card-icon tint-indigo">🖥️</div>
    <h3>前端 Frontend</h3>
    <p>使用者看得見、能操作的介面。</p>
    <p style="margin-top:8px;"><b>技術：</b>HTML、CSS、JavaScript</p>
    <p style="margin-top:8px;"><b>餐廳比喻：</b>前廳，負責菜單、擺盤與點餐</p>
  </div>
  <div class="card" style="border-top:5px solid var(--c-accent);">
    <div class="card-icon tint-cyan">⚙️</div>
    <h3>後端 Backend</h3>
    <p>在伺服器上處理規則與運算的程式。</p>
    <p style="margin-top:8px;"><b>技術：</b>Python、Node.js、Java…</p>
    <p style="margin-top:8px;"><b>餐廳比喻：</b>後廚，接到訂單後實際做菜</p>
  </div>
  <div class="card" style="border-top:5px solid var(--c-success);">
    <div class="card-icon tint-green">🗄️</div>
    <h3>資料庫 Database</h3>
    <p>長期保存與查詢資料的系統。</p>
    <p style="margin-top:8px;"><b>技術：</b>MySQL、PostgreSQL、MongoDB</p>
    <p style="margin-top:8px;"><b>餐廳比喻：</b>倉庫，食材與帳本都放在這裡</p>
  </div>
</div>

<!--
【4 分鐘】
用訂餐網站對應：菜單畫面是前端；計算總金額、檢查是否還有貨是後端；菜色與訂單紀錄在資料庫。
可以問：「購物車圖示上的數字」是誰負責顯示的？
-->

---

<div class="page-title"><div class="pt-icon">🔁</div><div><h2>Client / Server 架構</h2><div class="pt-sub">一方提出請求，一方給出回應</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:10px;">
  <div class="card">
    <div class="card-icon tint-indigo">🌐</div>
    <h3>Client 客戶端</h3>
    <p>你手上的裝置與<b>瀏覽器</b>（Chrome、Safari、Edge）。<br>負責提出請求，並把結果顯示出來。</p>
  </div>
  <div class="card">
    <div class="card-icon tint-cyan">🖥️</div>
    <h3>Server 伺服器端</h3>
    <p>一台隨時開機、連上網路的電腦，執行 <b>Web Server</b>（Nginx、Apache）。負責接收請求並回傳內容。</p>
  </div>
</div>

<div class="flow" style="margin-top:22px;">
  <div class="step"><span class="s-icon">1️⃣</span><div class="s-label">輸入網址</div><div class="s-desc">使用者打開訂餐網站</div></div>
  <div class="arrow">→</div>
  <div class="step"><span class="s-icon">2️⃣</span><div class="s-label">送出請求</div><div class="s-desc">瀏覽器向伺服器要網頁</div></div>
  <div class="arrow">→</div>
  <div class="step"><span class="s-icon">3️⃣</span><div class="s-label">回傳回應</div><div class="s-desc">伺服器送回網頁內容</div></div>
  <div class="arrow">→</div>
  <div class="step"><span class="s-icon">4️⃣</span><div class="s-label">顯示畫面</div><div class="s-desc">瀏覽器解析並畫出網頁</div></div>
</div>

<!--
【4 分鐘】
重點：伺服器也是電腦，只是任務不同。一般瀏覽網頁時，都是客戶端先開口，伺服器才回應。
補充：手機 App 也是 Client，常常和網站共用同一個後端。
-->

---

<div class="page-title"><div class="pt-icon">🔗</div><div><h2>看懂網址</h2><div class="pt-sub">URL 告訴瀏覽器：用什麼方式、去哪裡、拿什麼</div></div></div>
<div class="title-underline"></div>

<div class="url-bar" style="margin-top:14px;"><span style="color:#a5b4fc;">https://</span><span style="color:#67e8f9;">www.example.com</span><span style="color:#6ee7b7;">/menu</span><span style="color:#fcd34d;">?type=rice</span></div>

<table class="cmp" style="margin-top:20px;">
  <thead><tr><th>片段</th><th>名稱</th><th>意思</th></tr></thead>
  <tbody>
    <tr><td><code>https://</code></td><td><b>協定</b> Protocol</td><td>用哪一種方式溝通</td></tr>
    <tr><td><code>www.example.com</code></td><td><b>網域</b> Domain</td><td>要找哪一台伺服器</td></tr>
    <tr><td><code>/menu</code></td><td><b>路徑</b> Path</td><td>要伺服器上的哪一份內容</td></tr>
    <tr><td><code>?type=rice</code></td><td><b>查詢參數</b> Query</td><td>附加條件，例如只看飯類</td></tr>
    <tr><td><code>:443</code></td><td><b>連接埠</b> Port</td><td>伺服器的哪一個入口；HTTPS 預設 443，通常省略</td></tr>
  </tbody>
</table>

<!--
【4 分鐘】
現場打開一個搜尋引擎，搜尋任意關鍵字，請學員在網址列找出查詢參數。
Port 可以比喻成大樓的門號；之後開發時會看到 localhost:3000，就是自己電腦的 3000 號入口。
-->

---

<div class="page-title"><div class="pt-icon">📇</div><div><h2>DNS：網際網路的電話簿</h2><div class="pt-sub">把好記的網域，翻譯成電腦使用的 IP 位址</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:10px;align-items:start;">
  <div>
    <div class="card">
      <h3>為什麼需要 DNS？</h3>
      <p>人記得住 <code>example.com</code>，電腦連線需要的是像 <code>203.0.113.10</code> 的 <b>IP 位址</b>。DNS（Domain Name System）負責查出兩者的對應。</p>
    </div>
    <div class="code-window" style="margin-top:16px;">
      <div class="cw-bar"><div class="cw-title">查詢網域（示意）</div></div>
<pre>$ nslookup example.com
Name:     example.com
Address:  203.0.113.10</pre>
    </div>
  </div>
  <table class="cmp">
    <thead><tr><th>DNS 紀錄</th><th>用途</th></tr></thead>
    <tbody>
      <tr><td><b>A</b></td><td>網域 → IPv4 位址</td></tr>
      <tr><td><b>AAAA</b></td><td>網域 → IPv6 位址</td></tr>
      <tr><td><b>CNAME</b></td><td>網域 → 另一個網域（別名）</td></tr>
      <tr><td><b>MX</b></td><td>指定收信的郵件伺服器</td></tr>
      <tr><td><b>TXT</b></td><td>文字資訊，常用來驗證網域擁有者</td></tr>
    </tbody>
  </table>
</div>

<!--
【5 分鐘】
畫面上的 IP 是文件示範用的位址，實際查詢會得到不同結果，可現場執行 nslookup 示範。
查過的結果會暫存（快取），所以修改 DNS 後要等一段時間才會全部生效。
紀錄類型不用背，之後替網站設定自己的網域時會再遇到 A 與 CNAME。
-->

---

<div class="page-title"><div class="pt-icon">📨</div><div><h2>HTTP：請求與回應</h2><div class="pt-sub">瀏覽器與伺服器的共同語言</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:10px;">
  <div class="code-window">
    <div class="cw-bar"><div class="cw-title">Request 請求：Client → Server</div></div>
<pre>GET /menu HTTP/1.1
Host: www.example.com
Accept: text/html
Accept-Language: zh-TW</pre>
  </div>
  <div class="code-window">
    <div class="cw-bar"><div class="cw-title">Response 回應：Server → Client</div></div>
<pre>HTTP/1.1 200 OK
Content-Type: text/html
&nbsp;
&lt;html&gt; … 菜單內容 … &lt;/html&gt;</pre>
  </div>
</div>

<div class="grid grid-cols-3 gap-5" style="margin-top:18px;">
  <div class="card"><h3>起始行</h3><p>請求寫「要做什麼、要哪裡」；回應寫「結果如何」。</p></div>
  <div class="card"><h3>標頭 Header</h3><p>附加說明，例如語言、內容格式、登入憑證。</p></div>
  <div class="card"><h3>主體 Body</h3><p>真正的內容，例如網頁、圖片，或送出的訂單資料。</p></div>
</div>

<!--
【5 分鐘】
可用寄包裹比喻：起始行是寄件單、標頭是貼在外箱的標籤、主體是箱子裡的東西。
HTTP 是「無狀態」的：每次請求互相獨立，伺服器不會自動記得你是誰。這是後面講登入時的伏筆。
-->

---

<div class="page-title"><div class="pt-icon">✉️</div><div><h2>HTTP 方法</h2><div class="pt-sub">告訴伺服器：這次想做什麼</div></div></div>
<div class="title-underline"></div>

<table class="cmp" style="margin-top:14px;">
  <thead><tr><th>方法</th><th>用途</th><th>訂餐網站的例子</th></tr></thead>
  <tbody>
    <tr><td><code>GET</code></td><td><b>取得</b>資料</td><td>打開菜單、查看我的訂單</td></tr>
    <tr><td><code>POST</code></td><td><b>新增</b>或送出資料</td><td>送出一筆新訂單</td></tr>
    <tr><td><code>PUT</code> / <code>PATCH</code></td><td><b>修改</b>資料（整筆／部分）</td><td>把數量從 1 份改成 2 份</td></tr>
    <tr><td><code>DELETE</code></td><td><b>刪除</b>資料</td><td>取消訂單</td></tr>
  </tbody>
</table>

<div class="tip-box" style="margin-top:22px;">
  <div class="tip-icon">💡</div>
  <div>在網址列按下 Enter，送出的就是 <b>GET</b>。密碼這類資料要放在 POST 的主體裡，不能放在網址上，因為網址會留在瀏覽紀錄中。</div>
</div>

<!--
【4 分鐘】
問學員：按讚、上傳照片、搜尋，各是哪一種方法？（通常是 POST、POST、GET）
-->

---

<div class="page-title"><div class="pt-icon">🚦</div><div><h2>HTTP 狀態碼</h2><div class="pt-sub">伺服器用三位數字回報結果</div></div></div>
<div class="title-underline"></div>

<div class="status-grid" style="margin-top:10px;">
  <div class="status-card st-2xx"><div class="code">200</div><div class="name">OK</div><div class="desc">成功取得內容。</div></div>
  <div class="status-card st-3xx"><div class="code">301</div><div class="name">Moved Permanently</div><div class="desc">已永久搬家，瀏覽器會自動前往新網址。</div></div>
  <div class="status-card st-4xx"><div class="code">401</div><div class="name">Unauthorized</div><div class="desc">還沒登入，伺服器不知道你是誰。</div></div>
  <div class="status-card st-4xx"><div class="code">403</div><div class="name">Forbidden</div><div class="desc">沒有權限，伺服器拒絕提供。</div></div>
  <div class="status-card st-4xx"><div class="code">404</div><div class="name">Not Found</div><div class="desc">找不到內容，可能是網址打錯。</div></div>
  <div class="status-card st-5xx"><div class="code">500</div><div class="name">Internal Server Error</div><div class="desc">伺服器的程式出錯了。</div></div>
</div>

<div class="tip-box" style="margin-top:16px;">
  <div class="tip-icon">🧠</div>
  <div><b>看第一個數字：</b>2 成功、3 轉址、4 請求這一方有問題、5 伺服器有問題。</div>
</div>

<!--
【4 分鐘】
只要記住第一個數字的意思。除錯時，4 開頭先檢查自己送出的請求，5 開頭先看伺服器。
-->

---

<div class="page-title"><div class="pt-icon">🔒</div><div><h2>HTTP 與 HTTPS</h2><div class="pt-sub">多一個 S，多一層加密</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:12px;">
  <div class="card">
    <div class="card-icon tint-slate">📮</div>
    <h3>HTTP：像寄明信片</h3>
    <p>內容沒有加密。同一個網路上的人，有機會看到或竄改你傳送的資料。</p>
  </div>
  <div class="card">
    <div class="card-icon tint-green">🔐</div>
    <h3>HTTPS：像寄上鎖的箱子</h3>
    <p>使用 <b>TLS</b> 加密，途中的人看不懂內容。網站也要出示<b>憑證</b>，證明它真的是這個網域。</p>
  </div>
</div>

<div class="tip-box" style="margin-top:24px;">
  <div class="tip-icon">⚠️</div>
  <div><b>HTTPS 不代表網站可信。</b>它只保證連線過程有加密；詐騙網站一樣可以使用 HTTPS，輸入資料前仍要確認網域是否正確。</div>
</div>

<!--
【4 分鐘】
現場點開瀏覽器網址列左側的圖示，查看連線是否安全。
-->

---

<div class="page-title"><div class="pt-icon">🧵</div><div><h2>串起來：按下 Enter 之後</h2><div class="pt-sub">打開訂餐網站的完整過程</div></div></div>
<div class="title-underline"></div>

<ol class="num-list tight" style="margin-top:10px;">
  <li><span><b>解析網址</b>：瀏覽器看懂協定、網域與路徑</span></li>
  <li><span><b>查詢 DNS</b>：把網域換成 IP 位址</span></li>
  <li><span><b>建立連線</b>：連上伺服器，並建立 HTTPS 加密</span></li>
  <li><span><b>送出請求</b>：<code>GET /menu</code></span></li>
  <li><span><b>伺服器處理</b>：後端程式執行，需要時查詢資料庫</span></li>
  <li><span><b>回傳回應</b>：<code>200 OK</code> 與網頁內容</span></li>
  <li><span><b>顯示畫面</b>：瀏覽器再下載圖片、樣式與程式，畫出網頁</span></li>
</ol>

<!--
【3 分鐘】
回到單元開頭收集的答案，和這七個步驟對照。整個過程通常只要幾秒，甚至更短。
-->

---

<div class="page-title"><div class="pt-icon">🙋</div><div><h2>想一想：網站如何運作</h2><div class="pt-sub">先自己想，再看答案</div></div></div>
<div class="title-underline"></div>

<div class="qa">
  <div class="q">網站打不開，顯示「找不到伺服器 IP 位址」，哪一步出了問題？</div>
  <div class="a" v-click>DNS 查詢。網域可能打錯，或 DNS 沒有設定好。</div>
  <div class="q">頁面顯示 500，重新檢查網址有用嗎？</div>
  <div class="a" v-click>通常沒有。5 開頭代表伺服器端出錯，需要網站的開發者處理。</div>
  <div class="q">送出訂單時，瀏覽器通常使用哪一個 HTTP 方法？</div>
  <div class="a" v-click>POST，因為要新增一筆資料。</div>
</div>

<!--
【2 分鐘】
每按一次顯示一個答案。結束後進入第一次休息。
-->

---
layout: center
class: break-slide
---

<div class="break-icon">☕</div>
<h1>休息 10 分鐘</h1>
<p>接下來：前端，使用者看得見的世界</p>

<!--
【10 分鐘】
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">02</div>
  <h2>前端</h2>
  <div class="sec-sub">HTML · CSS · JavaScript · 瀏覽器 · 框架</div>
</div>

<!--
【1 分鐘】
前端程式會下載到使用者的瀏覽器裡執行，這是它和後端最大的差別。
-->

---

<div class="page-title"><div class="pt-icon">🏠</div><div><h2>前端三大技術</h2><div class="pt-sub">如果網頁是一棟房子</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-3 gap-5" style="margin-top:12px;">
  <div class="card" style="border-top:5px solid #e34f26;">
    <div class="card-icon" style="background:#e34f26;">🧱</div>
    <h3>HTML：結構</h3>
    <p>房子的骨架與隔間。</p>
    <p style="margin-top:8px;">決定網頁上<b>有什麼</b>：標題、段落、圖片、按鈕。</p>
  </div>
  <div class="card" style="border-top:5px solid #2563eb;">
    <div class="card-icon" style="background:#2563eb;">🎨</div>
    <h3>CSS：外觀</h3>
    <p>油漆、家具與擺設。</p>
    <p style="margin-top:8px;">決定網頁<b>長什麼樣子</b>：顏色、字體、大小、排列。</p>
  </div>
  <div class="card" style="border-top:5px solid #eab308;">
    <div class="card-icon" style="background:#eab308;">⚡</div>
    <h3>JavaScript：行為</h3>
    <p>電燈開關與門鈴。</p>
    <p style="margin-top:8px;">決定網頁<b>會做什麼</b>：點擊反應、計算、更新內容。</p>
  </div>
</div>

<div class="tip-box" style="margin-top:22px;">
  <div class="tip-icon">📚</div>
  <div>今天先認識三者的分工，下一堂課會開始動手寫 HTML。</div>
</div>

<!--
【4 分鐘】
HTML 是標記語言，CSS 是樣式語言，JavaScript 才是一般所說的程式語言。
JavaScript 和 Java 是兩種不同的語言，只是名字相近。
-->

---

<div class="page-title"><div class="pt-icon">🔘</div><div><h2>同一個按鈕，三種語言</h2><div class="pt-sub">「加入購物車」按鈕是怎麼來的</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-3 gap-4" style="margin-top:12px;">
  <div class="code-window">
    <div class="cw-bar"><div class="cw-title">HTML：有一個按鈕</div></div>
<pre>&lt;button id="add"&gt;
  加入購物車
&lt;/button&gt;</pre>
  </div>
  <div class="code-window">
    <div class="cw-bar"><div class="cw-title">CSS：紫底白字</div></div>
<pre>#add {
  background: #4f46e5;
  color: white;
}</pre>
  </div>
  <div class="code-window">
    <div class="cw-bar"><div class="cw-title">JavaScript：點了有反應</div></div>
<pre>add.onclick = () =&gt; {
  count = count + 1
  show(count)
}</pre>
  </div>
</div>

<div class="card demo-row" style="margin-top:22px;">
  <div><div class="mini-label">只有 HTML</div><button class="raw-btn">加入購物車</button></div>
  <div><div class="mini-label">加上 CSS</div><button class="demo-btn">加入購物車</button></div>
  <div><div class="mini-label">加上 JavaScript（點點看）</div><button class="demo-btn" @click="$event.currentTarget.nextElementSibling.textContent = Number($event.currentTarget.nextElementSibling.textContent) + 1">加入購物車</button><span class="demo-count">0</span></div>
</div>

<!--
【5 分鐘】
不需要解釋語法細節，讓學員看出三段程式各自負責的事。
第三個按鈕可以現場點擊，數字會增加；前兩個點了沒有反應。程式碼為簡化示意。
-->

---

<div class="page-title"><div class="pt-icon">🖼️</div><div><h2>瀏覽器如何畫出網頁</h2><div class="pt-sub">從文字檔變成畫面，稱為渲染（Rendering）</div></div></div>
<div class="title-underline"></div>

<div class="flow" style="margin-top:18px;">
  <div class="step"><span class="s-icon">📄</span><div class="s-label">讀取 HTML</div><div class="s-desc">建立內容的樹狀結構（DOM）</div></div>
  <div class="arrow">→</div>
  <div class="step"><span class="s-icon">🎨</span><div class="s-label">套用 CSS</div><div class="s-desc">算出每個元素的樣式</div></div>
  <div class="arrow">→</div>
  <div class="step"><span class="s-icon">📐</span><div class="s-label">排版</div><div class="s-desc">算出位置與大小</div></div>
  <div class="arrow">→</div>
  <div class="step"><span class="s-icon">🖌️</span><div class="s-label">繪製</div><div class="s-desc">把像素畫到螢幕上</div></div>
</div>

<div class="grid grid-cols-2 gap-5" style="margin-top:26px;">
  <div class="card">
    <h3>為什麼有些網站載入很慢？</h3>
    <p>圖片太大、檔案太多，或 JavaScript 執行太久，都會讓畫面延後出現。</p>
  </div>
  <div class="card">
    <h3>為什麼要用不同瀏覽器測試？</h3>
    <p>各家瀏覽器對部分功能的支援程度不同，同一份程式碼的結果可能有些微差異。</p>
  </div>
</div>

<!--
【4 分鐘】
JavaScript 可以在過程中修改 DOM，瀏覽器就會重新排版與繪製。下一頁說明 DOM。
-->

---

<div class="page-title"><div class="pt-icon">🌳</div><div><h2>DOM 與事件</h2><div class="pt-sub">JavaScript 如何讓網頁動起來</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:10px;align-items:start;">
  <div class="code-window">
    <div class="cw-bar"><div class="cw-title">DOM：瀏覽器眼中的網頁</div></div>
<pre>html
├─ head
│  └─ title  「美味訂餐」
└─ body
   ├─ h1      「今日菜單」
   ├─ ul
   │  ├─ li   「雞腿飯」
   │  └─ li   「排骨飯」
   └─ button  「送出訂單」</pre>
  </div>
  <div>
    <div class="card">
      <h3>DOM：網頁的樹狀結構</h3>
      <p>瀏覽器把 HTML 轉成一棵樹。JavaScript 可以找到其中任何一個元素，修改、新增或刪除它。</p>
    </div>
    <div class="card" style="margin-top:14px;">
      <h3>事件：使用者做了什麼</h3>
      <p>點擊、輸入、捲動都會觸發<b>事件</b>（Event）。程式事先約定好「發生這件事時，就執行那段程式」。</p>
    </div>
  </div>
</div>

<div class="tip-box" style="margin-top:16px;">
  <div class="tip-icon">🔄</div>
  <div>互動的基本模式：<b>事件發生 → 執行 JavaScript → 修改 DOM → 畫面更新</b></div>
</div>

<!--
【5 分鐘】
用按鈕例子再走一次：點擊（事件）→ 數量加一（程式）→ 修改數字（DOM）→ 看到新數字（畫面）。
-->

---

<div class="page-title"><div class="pt-icon">📡</div><div><h2>前端如何向後端要資料</h2><div class="pt-sub">不用重新整理，也能更新畫面</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:10px;align-items:start;">
  <div class="code-window">
    <div class="cw-bar"><div class="cw-title">JavaScript（簡化示意）</div></div>
<pre>// 1. 向後端發出請求
const res = await fetch('/api/menu')
// 2. 把回應轉成資料
const menu = await res.json()
// 3. 更新畫面
showMenu(menu)</pre>
  </div>
  <div>
    <div class="card">
      <h3>傳統做法</h3>
      <p>每次操作都向伺服器要一整頁，整個畫面重新載入。</p>
    </div>
    <div class="card" style="margin-top:14px;">
      <h3>現代做法</h3>
      <p>JavaScript 在背景只要需要的<b>資料</b>，再更新畫面的一小部分。</p>
    </div>
  </div>
</div>

<div class="tip-box" style="margin-top:18px;">
  <div class="tip-icon">⏳</div>
  <div><b>等待時怎麼辦？</b>網路需要時間，所以程式碼裡有 <code>await</code>（等待）。好的介面會顯示「載入中」，並在失敗時告訴使用者。</div>
</div>

<!--
【5 分鐘】
例子：社群網站往下滑會自動出現新貼文；地圖拖曳時會補上新的區塊。
這裡的 /api/menu 就是後端提供的 API，第三單元會詳細說明。
-->

---

<div class="page-title"><div class="pt-icon">📱</div><div><h2>響應式設計 RWD</h2><div class="pt-sub">同一個網頁，適應不同大小的螢幕</div></div></div>
<div class="title-underline"></div>

<div class="rwd" style="margin-top:14px;">
  <div><div class="dev dev-pc"><i></i><i></i><i></i><i></i></div><b>電腦</b><span>一列四道菜</span></div>
  <div><div class="dev dev-pad"><i></i><i></i><i></i><i></i></div><b>平板</b><span>一列兩道菜</span></div>
  <div><div class="dev dev-phone"><i></i><i></i><i></i></div><b>手機</b><span>一列一道菜</span></div>
</div>

<div class="grid grid-cols-2 gap-5" style="margin-top:18px;">
  <div class="card"><h3>怎麼做到？</h3><p>CSS 可以依照螢幕寬度套用不同樣式，這個功能叫做 <b>Media Query</b>（媒體查詢）。</p></div>
  <div class="card"><h3>也要考慮所有使用者</h3><p>文字夠大、對比清楚、圖片有文字說明，讓視障者也能使用，稱為<b>無障礙設計</b>。</p></div>
</div>

<!--
【3 分鐘】
現場示範：打開任一網站，把瀏覽器視窗拉窄，觀察版面如何變化。
-->

---

<div class="page-title"><div class="pt-icon">🧰</div><div><h2>前端框架與工具</h2><div class="pt-sub">網站變複雜時，站在別人的肩膀上</div></div></div>
<div class="title-underline"></div>

<table class="cmp" style="margin-top:14px;">
  <thead><tr><th>類型</th><th>解決什麼問題</th><th>代表工具</th></tr></thead>
  <tbody>
    <tr><td><b>介面框架</b></td><td>把畫面拆成可重複使用的元件，資料改變時自動更新</td><td>React、Vue、Angular</td></tr>
    <tr><td><b>CSS 框架</b></td><td>提供現成樣式，加快排版</td><td>Tailwind CSS、Bootstrap</td></tr>
    <tr><td><b>型別檢查</b></td><td>替 JavaScript 加上型別，提早發現錯誤</td><td>TypeScript</td></tr>
    <tr><td><b>建置工具</b></td><td>整理並壓縮程式碼，讓網站載入更快</td><td>Vite、Webpack</td></tr>
  </tbody>
</table>

<div class="tip-box" style="margin-top:20px;">
  <div class="tip-icon">🌱</div>
  <div><b>學習順序：</b>先學會 HTML、CSS、JavaScript，再學框架。框架會更換，基礎會一直用到。</div>
</div>

<!--
【3 分鐘】
元件可以用樂高比喻：菜色卡片做好一次，就能重複放一百張。
名稱聽過即可，不必現在選擇。
-->

---

<div class="page-title"><div class="pt-icon">🍪</div><div><h2>瀏覽器可以記住資料</h2><div class="pt-sub">為什麼關掉網頁，購物車還在？</div></div></div>
<div class="title-underline"></div>

<table class="cmp" style="margin-top:14px;">
  <thead><tr><th>儲存方式</th><th>保留多久</th><th>自動傳給伺服器</th><th>常見用途</th></tr></thead>
  <tbody>
    <tr><td><b>Cookie</b></td><td>可設定期限</td><td>會</td><td>維持登入狀態</td></tr>
    <tr><td><b>localStorage</b></td><td>直到被清除</td><td>不會</td><td>深色模式、購物車</td></tr>
    <tr><td><b>sessionStorage</b></td><td>關閉分頁就消失</td><td>不會</td><td>填到一半的表單</td></tr>
  </tbody>
</table>

<div class="tip-box" style="margin-top:22px;">
  <div class="tip-icon">🔍</div>
  <div>這些資料存在<b>使用者自己的瀏覽器</b>裡，使用者可以查看和修改，換一台裝置也不會跟著過去。重要資料要存在後端的資料庫。</div>
</div>

<!--
【3 分鐘】
連結生活經驗：網站跳出的 Cookie 同意視窗；清除瀏覽資料後，大部分網站都要重新登入。
-->

---

<div class="page-title"><div class="pt-icon">🙋</div><div><h2>想一想：前端</h2><div class="pt-sub">先自己想，再看答案</div></div></div>
<div class="title-underline"></div>

<div class="qa">
  <div class="q">想把按鈕從藍色改成綠色，要修改哪一種程式碼？</div>
  <div class="a" v-click>CSS，它負責外觀。</div>
  <div class="q">按下愛心後，圖示立刻變紅，是誰做的？</div>
  <div class="a" v-click>JavaScript 收到點擊事件，修改了 DOM。</div>
  <div class="q">換一台電腦登入，按過的愛心還在，代表資料存在哪裡？</div>
  <div class="a" v-click>後端的資料庫，而不只是瀏覽器裡。</div>
</div>

<!--
【2 分鐘】
第三題帶出下一單元。結束後進入第二次休息。
-->

---
layout: center
class: break-slide
---

<div class="break-icon">🍵</div>
<h1>休息 10 分鐘</h1>
<p>接下來：後端與資料庫，畫面背後的工作</p>

<!--
【10 分鐘】
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">03</div>
  <h2>後端與資料庫</h2>
  <div class="sec-sub">API · JSON · SQL · 登入 · 資訊安全</div>
</div>

<!--
【1 分鐘】
前端程式在使用者的瀏覽器執行；後端程式在我們自己的伺服器執行，使用者看不到也改不了。
-->

---

<div class="page-title"><div class="pt-icon">⚙️</div><div><h2>後端在做什麼？</h2><div class="pt-sub">按下「送出訂單」之後</div></div></div>
<div class="title-underline"></div>

<div class="flow" style="margin-top:14px;">
  <div class="step"><span class="s-icon">📥</span><div class="s-label">接收請求</div><div class="s-desc">收到一筆訂單</div></div>
  <div class="arrow">→</div>
  <div class="step"><span class="s-icon">🛂</span><div class="s-label">檢查</div><div class="s-desc">登入了嗎？資料正確嗎？</div></div>
  <div class="arrow">→</div>
  <div class="step"><span class="s-icon">🧮</span><div class="s-label">執行規則</div><div class="s-desc">確認庫存、計算金額</div></div>
  <div class="arrow">→</div>
  <div class="step"><span class="s-icon">🗄️</span><div class="s-label">存取資料</div><div class="s-desc">把訂單寫入資料庫</div></div>
  <div class="arrow">→</div>
  <div class="step"><span class="s-icon">📤</span><div class="s-label">回傳結果</div><div class="s-desc">告訴前端訂單成立</div></div>
</div>

<div class="card" style="margin-top:26px;">
  <h3>為什麼不全部交給前端？</h3>
  <p><b>安全：</b>前端程式在使用者手上，可以被修改。如果金額由前端決定，有人就能把 100 元改成 1 元。</p>
  <p style="margin-top:8px;"><b>共用：</b>所有使用者看到的庫存必須一致，需要一個統一管理的地方。</p>
</div>

<!--
【4 分鐘】
「金額改成 1 元」是最容易理解的例子，記得強調：重要的檢查一定要在後端再做一次。
-->

---

<div class="page-title"><div class="pt-icon">🗣️</div><div><h2>後端語言與框架</h2><div class="pt-sub">框架把常用功能先準備好，不必從零開始</div></div></div>
<div class="title-underline"></div>

<table class="cmp" style="margin-top:14px;">
  <thead><tr><th>語言</th><th>常見框架</th><th>特色</th></tr></thead>
  <tbody>
    <tr><td><b>Python</b></td><td>Django、Flask、FastAPI</td><td>語法易讀，和資料分析、AI 容易結合</td></tr>
    <tr><td><b>JavaScript</b>（Node.js）</td><td>Express、NestJS</td><td>前後端使用同一種語言</td></tr>
    <tr><td><b>Java</b></td><td>Spring Boot</td><td>銀行與大型企業系統常用</td></tr>
    <tr><td><b>PHP</b></td><td>Laravel</td><td>歷史悠久，WordPress 也使用它</td></tr>
    <tr><td><b>C#</b></td><td>ASP.NET Core</td><td>微軟開發，和微軟產品整合良好</td></tr>
  </tbody>
</table>

<div class="tip-box" style="margin-top:18px;">
  <div class="tip-icon">🧭</div>
  <div>沒有「最好」的語言。學會一種之後，概念大多可以帶到另一種。</div>
</div>

<!--
【3 分鐘】
框架替你處理接收請求、網址對應等重複工作，讓你專注在自己的功能上。WordPress 用的是 PHP 語言，不是 Laravel 框架。
-->

---

<div class="page-title"><div class="pt-icon">🤝</div><div><h2>API：前後端的約定</h2><div class="pt-sub">可以點什麼、怎麼點、會拿到什麼</div></div></div>
<div class="title-underline"></div>

<div class="card" style="margin-top:8px;">
  <p><b>API</b>（應用程式介面）就像餐廳的點餐單：顧客不需要進廚房，只要照格式填寫，就能拿到餐點。前端也不需要知道後端怎麼寫，只要照約定的網址與格式發出請求。</p>
</div>

<table class="cmp" style="margin-top:12px;">
  <thead><tr><th>請求</th><th>意思</th></tr></thead>
  <tbody>
    <tr><td><code>GET /api/orders</code></td><td>取得訂單列表</td></tr>
    <tr><td><code>GET /api/orders/12</code></td><td>取得第 12 號訂單</td></tr>
    <tr><td><code>POST /api/orders</code></td><td>新增一筆訂單</td></tr>
    <tr><td><code>PATCH /api/orders/12</code></td><td>修改第 12 號訂單</td></tr>
    <tr><td><code>DELETE /api/orders/12</code></td><td>刪除第 12 號訂單</td></tr>
  </tbody>
</table>

<div style="margin-top:10px;font-size:15px;color:var(--c-text2);">這種「網址代表資源、方法代表動作」的設計風格，稱為 <b>REST</b>。</div>

<!--
【5 分鐘】
和第一單元的 HTTP 方法連結：同一個網址搭配不同方法，意思就不同。
API 也可以開放給別人使用，例如天氣、地圖、金流服務。
-->

---

<div class="page-title"><div class="pt-icon">📦</div><div><h2>JSON：交換資料的格式</h2><div class="pt-sub">前端和後端用不同語言，也能看懂彼此</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:10px;">
  <div class="code-window">
    <div class="cw-bar"><div class="cw-title">前端送出：POST /api/orders</div></div>
<pre>{
  "items": [
    { "name": "雞腿飯", "qty": 2 },
    { "name": "紅茶", "qty": 1 }
  ],
  "note": "不要辣"
}</pre>
  </div>
  <div class="code-window">
    <div class="cw-bar"><div class="cw-title">後端回傳：201 Created</div></div>
<pre>{
  "orderId": 12,
  "total": 230,
  "paid": false,
  "status": "準備中"
}</pre>
  </div>
</div>

<div class="grid grid-cols-3 gap-5" style="margin-top:16px;">
  <div class="card"><h3><code>{ }</code> 物件</h3><p>一組「名稱：值」，描述一件事物</p></div>
  <div class="card"><h3><code>[ ]</code> 陣列</h3><p>依序排列的多筆資料</p></div>
  <div class="card"><h3>值的種類</h3><p>文字、數字、true / false、null，也能再放物件或陣列</p></div>
</div>

<!--
【5 分鐘】
請學員觀察：前端送出的資料裡沒有金額。金額由後端計算，呼應前面的安全觀念。
201 也是 2 開頭的成功狀態碼，意思是「已建立」。
-->

---

<div class="page-title"><div class="pt-icon">🏗️</div><div><h2>網頁在哪裡產生？</h2><div class="pt-sub">靜態網站、SSR 與 CSR</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-3 gap-5" style="margin-top:12px;">
  <div class="card" style="border-top:5px solid var(--c-success);">
    <h3>靜態網站</h3>
    <p>檔案事先做好，每個人拿到的都一樣。</p>
    <p style="margin-top:8px;"><b>優點：</b>快速、便宜、容易維護</p>
    <p style="margin-top:8px;"><b>適合：</b>作品集、說明文件、活動頁</p>
  </div>
  <div class="card" style="border-top:5px solid var(--c-accent);">
    <h3>伺服器產生 SSR</h3>
    <p>收到請求時，後端才組合出完整網頁。</p>
    <p style="margin-top:8px;"><b>優點：</b>內容即時，搜尋引擎容易讀取</p>
    <p style="margin-top:8px;"><b>適合：</b>新聞、電商商品頁</p>
  </div>
  <div class="card" style="border-top:5px solid var(--c-primary);">
    <h3>瀏覽器產生 CSR</h3>
    <p>先下載程式，再用 API 取得資料並畫出網頁。</p>
    <p style="margin-top:8px;"><b>優點：</b>操作流暢，像使用 App</p>
    <p style="margin-top:8px;"><b>適合：</b>後台系統、線上編輯工具</p>
  </div>
</div>

<div class="tip-box" style="margin-top:22px;">
  <div class="tip-icon">🍱</div>
  <div><b>便當比喻：</b>靜態是已經包好的便當，SSR 是點餐後現做，CSR 是把食材送到家自己組合。</div>
</div>

<!--
【4 分鐘】
SSR = Server-Side Rendering，CSR = Client-Side Rendering。實務上常混合使用。
-->

---

<div class="page-title"><div class="pt-icon">🗄️</div><div><h2>資料庫：兩大類型</h2><div class="pt-sub">大量資料要能安全保存，也要能快速查到</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;">
  <div class="card" style="border-top:5px solid var(--c-primary);">
    <h3>關聯式資料庫（SQL）</h3>
    <p>像多張互相關聯的 Excel 表格，欄位事先定義好。</p>
    <table class="cmp mini" style="margin-top:8px;">
      <thead><tr><th>id</th><th>user_id</th><th>total</th></tr></thead>
      <tbody><tr><td>12</td><td>7</td><td>230</td></tr><tr><td>13</td><td>9</td><td>100</td></tr></tbody>
    </table>
    <p style="margin-top:8px;"><b>代表：</b>MySQL、PostgreSQL、SQLite</p>
    <p style="margin-top:4px;"><b>適合：</b>訂單、會員、帳務</p>
  </div>
  <div class="card" style="border-top:5px solid var(--c-success);">
    <h3>非關聯式資料庫（NoSQL）</h3>
    <p>格式較有彈性，例如每筆資料都是一份類似 JSON 的文件。</p>
    <div class="code-window" style="margin-top:8px;">
<pre>{ "id": 12, "user": "小美",
  "tags": ["不要辣", "外帶"] }</pre>
    </div>
    <p style="margin-top:8px;"><b>代表：</b>MongoDB、Redis、Firestore</p>
    <p style="margin-top:4px;"><b>適合：</b>聊天訊息、快取、格式多變的資料</p>
  </div>
</div>

<div class="tip-box" style="margin-top:14px;">
  <div class="tip-icon">🔑</div>
  <div><b>主鍵</b>（<code>id</code>）是每筆資料獨一無二的編號；<b>外鍵</b>（<code>user_id</code>）用來連到會員表。</div>
</div>

<!--
【4 分鐘】
為什麼不用 Excel？多人同時寫入會衝突、資料量大時變慢，也難以控制誰能看什麼。
一個網站可以同時使用兩種資料庫。
-->

---

<div class="page-title"><div class="pt-icon">🔎</div><div><h2>CRUD：資料的四種操作</h2><div class="pt-sub">大多數網站功能，都是這四件事的組合</div></div></div>
<div class="title-underline"></div>

<table class="cmp" style="margin-top:12px;">
  <thead><tr><th>操作</th><th>HTTP 方法</th><th>SQL 指令</th><th>例子</th></tr></thead>
  <tbody>
    <tr><td><b>C</b>reate 新增</td><td><code>POST</code></td><td><code>INSERT</code></td><td>送出訂單</td></tr>
    <tr><td><b>R</b>ead 讀取</td><td><code>GET</code></td><td><code>SELECT</code></td><td>查看訂單</td></tr>
    <tr><td><b>U</b>pdate 更新</td><td><code>PUT</code> / <code>PATCH</code></td><td><code>UPDATE</code></td><td>修改數量</td></tr>
    <tr><td><b>D</b>elete 刪除</td><td><code>DELETE</code></td><td><code>DELETE</code></td><td>取消訂單</td></tr>
  </tbody>
</table>

<div class="code-window" style="margin-top:18px;">
  <div class="cw-bar"><div class="cw-title">SQL：找出 7 號會員的訂單，金額由高到低</div></div>
<pre>SELECT id, total FROM orders
WHERE user_id = 7
ORDER BY total DESC;</pre>
</div>

<!--
【4 分鐘】
把 SQL 當英文句子唸一次：從 orders 選出 id 和 total，條件是 user_id 等於 7，依 total 由大到小排序。
請學員把社群網站的發文、看文、編輯、刪文對應到 CRUD。
-->

---

<div class="page-title"><div class="pt-icon">🪪</div><div><h2>網站怎麼記得我登入了？</h2><div class="pt-sub">HTTP 不會記得你，所以每次請求都要出示證明</div></div></div>
<div class="title-underline"></div>

<div class="flow" style="margin-top:12px;">
  <div class="step"><span class="s-icon">🔑</span><div class="s-label">送出帳密</div><div class="s-desc">透過 HTTPS 傳送</div></div>
  <div class="arrow">→</div>
  <div class="step"><span class="s-icon">✅</span><div class="s-label">後端驗證</div><div class="s-desc">和資料庫比對</div></div>
  <div class="arrow">→</div>
  <div class="step"><span class="s-icon">🎫</span><div class="s-label">發給憑證</div><div class="s-desc">常存在 Cookie 裡</div></div>
  <div class="arrow">→</div>
  <div class="step"><span class="s-icon">🔁</span><div class="s-label">每次附上</div><div class="s-desc">後端就認得你</div></div>
</div>

<div class="grid grid-cols-2 gap-5" style="margin-top:18px;">
  <div class="card"><h3>驗證 Authentication</h3><p><b>你是誰？</b>例如密碼、簡訊驗證碼、Google 登入。<br>失敗時通常回傳 401。</p></div>
  <div class="card"><h3>授權 Authorization</h3><p><b>你能做什麼？</b>顧客只能看自己的訂單，店長可以看全部。失敗時通常回傳 403。</p></div>
</div>

<div style="margin-top:12px;font-size:15px;color:var(--c-text2);">常見做法有兩種：<b>Session</b> 把登入紀錄存在伺服器；<b>Token</b>（如 JWT）把簽署過的資訊交給客戶端保管。</div>

<!--
【4 分鐘】
遊樂園比喻：入口驗票是驗證，手環是憑證，手環顏色決定能玩哪些設施是授權。
Session 與 Token 知道名稱和差別即可。
-->

---

<div class="page-title"><div class="pt-icon">🛡️</div><div><h2>資訊安全基本觀念</h2><div class="pt-sub">不要相信任何來自使用者的資料</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-4" style="margin-top:12px;">
  <div class="card"><h3>🔐 密碼不能直接儲存</h3><p>要先經過<b>雜湊</b>（Hash）轉成難以還原的字串。就算資料庫外洩，也不會直接看到密碼。</p></div>
  <div class="card"><h3>💉 SQL Injection</h3><p>攻擊者在輸入欄填入 SQL 片段，讓資料庫執行。<b>防範：</b>使用參數化查詢，不要自己拼接字串。</p></div>
  <div class="card"><h3>🧨 XSS 跨站腳本攻擊</h3><p>攻擊者在留言中放入程式碼，讓其他人的瀏覽器執行。<b>防範：</b>顯示前先把特殊符號轉換成純文字。</p></div>
  <div class="card"><h3>🗝️ 金鑰不能放在前端</h3><p>前端程式碼人人都看得到。API 金鑰和資料庫密碼要放在後端，也不要上傳到 GitHub。</p></div>
</div>

<div class="tip-box" style="margin-top:18px;">
  <div class="tip-icon">📌</div>
  <div><b>前端檢查是為了好用，後端檢查是為了安全。</b>兩邊都要做。</div>
</div>

<!--
【3 分鐘】
只講觀念與防範，不示範攻擊。提醒：未經同意測試別人的網站可能違法。
-->

---

<div class="page-title"><div class="pt-icon">🍱</div><div><h2>完整走一次：送出訂單</h2><div class="pt-sub">前端、後端、資料庫如何合作</div></div></div>
<div class="title-underline"></div>

<div class="lanes" style="margin-top:8px;">
  <div class="lane-h" style="background:var(--c-primary);">🖥️ 前端</div><div class="lane-h" style="background:#0e7490;">⚙️ 後端</div><div class="lane-h" style="background:#047857;">🗄️ 資料庫</div>
  <div class="cell"><b>1</b>點擊按鈕，用 POST 送出 JSON</div><div></div><div></div>
  <div></div><div class="cell"><b>2</b>確認登入、檢查資料</div><div></div>
  <div></div><div></div><div class="cell"><b>3</b>查出菜色價格與庫存</div>
  <div></div><div class="cell"><b>4</b>計算金額，要求儲存</div><div></div>
  <div></div><div></div><div class="cell"><b>5</b>寫入訂單，產生編號 12</div>
  <div></div><div class="cell"><b>6</b>回傳 201 與訂單 JSON</div><div></div>
  <div class="cell"><b>7</b>修改 DOM，顯示「訂單成立」</div><div></div><div></div>
</div>

<!--
【2 分鐘】
依照編號由上往下走。這一頁串起前三個單元，可以請一位學員試著說一遍。
-->

---

<div class="page-title"><div class="pt-icon">🙋</div><div><h2>想一想：後端與資料庫</h2><div class="pt-sub">先自己想，再看答案</div></div></div>
<div class="title-underline"></div>

<div class="qa">
  <div class="q">網頁已經檢查「數量不能是負數」，後端還要檢查嗎？</div>
  <div class="a" v-click>要。有人可以跳過網頁，直接向 API 發送請求。</div>
  <div class="q">已經登入，卻不能進入店長後台，是驗證還是授權的問題？</div>
  <div class="a" v-click>授權。網站知道你是誰，但你沒有這個權限。</div>
</div>

<!--
【1 分鐘】
時間不夠時可以只問第二題。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">04</div>
  <h2>開發與上線</h2>
  <div class="sec-sub">開發流程 · 終端機 · Python · Node.js · Git · 部署</div>
</div>

<!--
【1 分鐘】
知道網站由什麼組成之後，來看開發者每天使用哪些工具。這一單元由講師示範，學員先看懂即可。
-->

---

<div class="page-title"><div class="pt-icon">🚀</div><div><h2>網站開發流程</h2><div class="pt-sub">一個網站從構想到上線的旅程</div></div></div>
<div class="title-underline"></div>

<div class="flow" style="margin-top:16px;">
  <div class="step"><span class="s-icon">💡</span><div class="s-label">需求規劃</div><div class="s-desc">給誰用？解決什麼問題？</div></div>
  <div class="arrow">→</div>
  <div class="step"><span class="s-icon">🎨</span><div class="s-label">設計</div><div class="s-desc">畫面、操作流程與資料</div></div>
  <div class="arrow">→</div>
  <div class="step"><span class="s-icon">⌨️</span><div class="s-label">開發</div><div class="s-desc">撰寫前端與後端</div></div>
  <div class="arrow">→</div>
  <div class="step"><span class="s-icon">🧪</span><div class="s-label">測試</div><div class="s-desc">檢查功能與相容性</div></div>
  <div class="arrow">→</div>
  <div class="step"><span class="s-icon">🌍</span><div class="s-label">部署上線</div><div class="s-desc">放到伺服器供人使用</div></div>
</div>

<div class="grid grid-cols-3 gap-5" style="margin-top:26px;">
  <div class="card"><h3>前端工程師</h3><p>製作介面與互動，讓網站好看、好用。</p></div>
  <div class="card"><h3>後端工程師</h3><p>設計 API、規則與資料庫，確保正確和安全。</p></div>
  <div class="card"><h3>全端工程師</h3><p>前後端都能處理，常見於小型團隊。</p></div>
</div>

<!--
【3 分鐘】
上線不是終點，之後會依使用者回饋再回到規劃，反覆改進。
團隊裡還有設計師、專案經理、測試與維運人員。
-->

---

<div class="page-title"><div class="pt-icon">🧑‍💻</div><div><h2>開發者的工具箱</h2><div class="pt-sub">先知道各自的用途</div></div></div>
<div class="title-underline"></div>

<table class="cmp" style="margin-top:14px;">
  <thead><tr><th>工具</th><th>用來做什麼</th><th>常見選擇</th></tr></thead>
  <tbody>
    <tr><td><b>程式碼編輯器</b></td><td>撰寫程式，提供顏色標示、自動完成與錯誤提示</td><td>VS Code</td></tr>
    <tr><td><b>瀏覽器開發者工具</b></td><td>檢查網頁結構、樣式與網路請求</td><td>Chrome、Edge 的 F12</td></tr>
    <tr><td><b>終端機</b></td><td>用文字指令操作電腦、啟動程式</td><td>PowerShell、Terminal</td></tr>
    <tr><td><b>執行環境</b></td><td>讓電腦能執行某種語言的程式</td><td>Python、Node.js</td></tr>
    <tr><td><b>版本控制</b></td><td>記錄每次修改，與他人合作</td><td>Git、GitHub</td></tr>
  </tbody>
</table>

<div class="tip-box" style="margin-top:18px;">
  <div class="tip-icon">🤖</div>
  <div>AI 工具可以協助寫程式與解釋錯誤，但你仍要看得懂並檢查結果，所以基礎很重要。</div>
</div>

<!--
【3 分鐘】
現場打開 VS Code，快速指出檔案列表、編輯區與內建終端機的位置。
-->

---

<div class="page-title"><div class="pt-icon">⌨️</div><div><h2>終端機與基本指令</h2><div class="pt-sub">用文字指令操作電腦</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:10px;align-items:start;">
  <table class="cmp">
    <thead><tr><th>指令</th><th>作用</th></tr></thead>
    <tbody>
      <tr><td><code>pwd</code></td><td>顯示目前所在的資料夾</td></tr>
      <tr><td><code>ls</code></td><td>列出資料夾內容</td></tr>
      <tr><td><code>cd 名稱</code></td><td>進入資料夾</td></tr>
      <tr><td><code>cd ..</code></td><td>回到上一層</td></tr>
      <tr><td><code>mkdir 名稱</code></td><td>建立資料夾</td></tr>
    </tbody>
  </table>
  <div class="code-window">
    <div class="cw-bar"><div class="cw-title">終端機（示意）</div></div>
<pre>$ pwd
/Users/you
$ mkdir my-website
$ cd my-website
$ pwd
/Users/you/my-website</pre>
  </div>
</div>

<div class="tip-box" style="margin-top:18px;">
  <div class="tip-icon">🪟</div>
  <div>Windows 請使用 <b>PowerShell</b>，macOS 請使用<b>終端機（Terminal）</b>，上面的指令兩邊都能用。<code>$</code> 是提示符號，不需要輸入。</div>
</div>

<!--
【4 分鐘】
講師現場示範一次，同時打開檔案總管對照：指令建立的資料夾，和用滑鼠建立的完全一樣。
PowerShell 的輸出格式會和畫面略有不同。
-->

---

<div class="page-title"><div class="pt-icon">🐍</div><div><h2>Python 與 Node.js</h2><div class="pt-sub">兩種常見的後端執行環境</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:12px;">
  <div class="card" style="border-top:5px solid #3776ab;">
    <div class="card-icon" style="background:#3776ab;">🐍</div>
    <h3>Python</h3>
    <p>語法直覺，適合初學者，廣泛用於後端、資料分析與 AI。</p>
    <p style="margin-top:8px;"><b>套件管理：</b><code>pip</code></p>
    <p style="margin-top:8px;"><b>確認安裝：</b><code>python --version</code></p>
  </div>
  <div class="card" style="border-top:5px solid #3c873a;">
    <div class="card-icon" style="background:#3c873a;">🟢</div>
    <h3>Node.js</h3>
    <p>讓 JavaScript 離開瀏覽器，也能在電腦和伺服器上執行。</p>
    <p style="margin-top:8px;"><b>套件管理：</b><code>npm</code></p>
    <p style="margin-top:8px;"><b>確認安裝：</b><code>node --version</code></p>
  </div>
</div>

<div class="tip-box" style="margin-top:22px;">
  <div class="tip-icon">📦</div>
  <div><b>套件</b>是別人寫好、可以直接使用的程式。安裝時，Python 選擇最新穩定版，Node.js 選擇 <b>LTS</b>（長期支援版）。</div>
</div>

<!--
【3 分鐘】
兩者不需要都精通。macOS 的 Python 指令可能是 python3。
本堂課不安裝，之後需要時再一起處理。
-->

---

<div class="page-title"><div class="pt-icon">🌿</div><div><h2>Git 與 GitHub</h2><div class="pt-sub">程式碼的時光機，與團隊合作的平台</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:10px;">
  <div class="card"><h3>Git：版本控制工具</h3><p>安裝在自己的電腦上，記錄每一次修改，可以比較差異，也能回到過去的版本。</p></div>
  <div class="card"><h3>GitHub：線上平台</h3><p>把 Git 專案放到網路上，方便備份、分享、合作，也可以直接發布網站。</p></div>
</div>

<div class="flow" style="margin-top:18px;">
  <div class="step"><span class="s-icon">✏️</span><div class="s-label">修改檔案</div><div class="s-desc">在自己的電腦上</div></div>
  <div class="arrow">→</div>
  <div class="step"><span class="s-icon">🧺</span><div class="s-label">git add</div><div class="s-desc">選擇要記錄的修改</div></div>
  <div class="arrow">→</div>
  <div class="step"><span class="s-icon">📸</span><div class="s-label">git commit</div><div class="s-desc">存成一個版本</div></div>
  <div class="arrow">→</div>
  <div class="step"><span class="s-icon">☁️</span><div class="s-label">git push</div><div class="s-desc">上傳到 GitHub</div></div>
</div>

<div class="tip-box" style="margin-top:18px;">
  <div class="tip-icon">📌</div>
  <div>可從 <b>git-scm.com</b> 下載。第一次使用前，要先設定姓名與 Email，Git 才知道每次修改是誰做的。</div>
</div>

<!--
【3 分鐘】
對照經驗：報告_最終版、報告_最終版2、報告_真的最終版。Git 就是解決這個問題。
設定指令：git config --global user.name "你的名字"，以及 git config --global user.email "你的信箱"。
-->

---

<div class="page-title"><div class="pt-icon">🌍</div><div><h2>部署：讓全世界看到</h2><div class="pt-sub">從自己的電腦，搬到隨時在線的伺服器</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:10px;">
  <div class="card"><h3>開發環境</h3><p>網址通常是 <code>localhost</code>，也就是「這台電腦自己」。通常只有你看得到，可以放心測試。</p></div>
  <div class="card"><h3>正式環境</h3><p>使用公開的網域與 HTTPS。所有人都能使用，修改前要先測試。</p></div>
</div>

<table class="cmp" style="margin-top:18px;">
  <thead><tr><th>部署方式</th><th>適合</th><th>例子</th></tr></thead>
  <tbody>
    <tr><td><b>靜態網站託管</b></td><td>只有前端檔案的網站</td><td>GitHub Pages、Netlify</td></tr>
    <tr><td><b>應用程式平台</b></td><td>有後端程式，但不想自己管理伺服器</td><td>Render、Railway</td></tr>
    <tr><td><b>雲端主機</b></td><td>需要完整控制，也要自己維護</td><td>AWS、Google Cloud、Azure</td></tr>
  </tbody>
</table>

<!--
【3 分鐘】
最後一哩路：買網域 → 在 DNS 設定紀錄指向伺服器 → 開啟 HTTPS。正好用到第一單元的內容。
-->

---

<div class="page-title"><div class="pt-icon">🧪</div><div><h2>小實作：看看網站的背後</h2><div class="pt-sub">只需要瀏覽器，10 分鐘</div></div></div>
<div class="title-underline"></div>

<ol class="num-list" style="margin-top:12px;">
  <li><span>用電腦版 Chrome 或 Edge 打開 <code>example.com</code>，按下 <b>F12</b>（Mac 按 <b>⌥ ⌘ I</b>）</span></li>
  <li><span>切換到 <b>Network（網路）</b>分頁，重新整理，點選第一筆請求，找出<b>方法</b>和<b>狀態碼</b></span></li>
  <li><span>切換到 <b>Elements（元素）</b>分頁，<b>雙擊</b>標題文字，改成自己的名字</span></li>
  <li><span>再次重新整理，觀察發生了什麼事</span></li>
</ol>

<div v-click class="tip-box" style="margin-top:20px;">
  <div class="tip-icon">💡</div>
  <div><b>為什麼名字不見了？</b>你修改的只是自己瀏覽器裡的 DOM。重新整理後，瀏覽器又用原本的內容重新畫了一次。</div>
</div>

<!--
【10 分鐘】
1 分鐘示範、6 分鐘操作、3 分鐘討論。按一下才會顯示最後的說明，先讓學員自己回答。
狀態碼可能顯示 304，代表內容沒有改變，瀏覽器使用先前暫存的版本。
沒有電腦的學員可以和旁邊的人一組，或看講師示範。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">05</div>
  <h2>建立自己的 SSH 金鑰</h2>
  <div class="sec-sub">金鑰對 · Ed25519 與 RSA · ssh-keygen · 未來的用途</div>
</div>

<!--
【1 分鐘】
最後一個單元：做一把屬於自己的數位鑰匙。之後推送程式到 GitHub、連線到 S10 的 Ubuntu 伺服器都會用到它。
-->

---

<div class="page-title"><div class="pt-icon">🔑</div><div><h2>SSH 金鑰：一把鎖、一把鑰匙</h2><div class="pt-sub">不用每次輸入密碼，也能證明「我就是我」</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:10px;">
  <div class="card"><h3>🔓 公鑰 Public Key ＝ 鎖</h3><p>可以複製很多份，<b>放心交給</b> GitHub、伺服器。別人拿到鎖，也做不出鑰匙。</p><p style="margin-top:6px;">檔名：<code>id_ed25519.pub</code></p></div>
  <div class="card"><h3>🗝️ 私鑰 Private Key ＝ 鑰匙</h3><p><b>只留在你的電腦裡</b>，永遠不交給任何人、不上傳、不貼給 AI。</p><p style="margin-top:6px;">檔名：<code>id_ed25519</code>（沒有副檔名）</p></div>
</div>

<div class="flow" style="margin-top:18px;">
  <div class="step"><span class="s-icon">🖥️</span><div class="s-label">伺服器出題</div><div class="s-desc">「證明你有鑰匙」</div></div>
  <div class="arrow">→</div>
  <div class="step"><span class="s-icon">✍️</span><div class="s-label">用私鑰簽名</div><div class="s-desc">在你的電腦上完成</div></div>
  <div class="arrow">→</div>
  <div class="step"><span class="s-icon">🔍</span><div class="s-label">用公鑰驗證</div><div class="s-desc">對得上就放行</div></div>
</div>

<div class="tip-box" style="margin-top:16px;">
  <div class="tip-icon">💡</div>
  <div>整個過程<b>私鑰從來沒有離開你的電腦</b>，網路上傳的只有「簽名」。就算被偷聽，也拿不到鑰匙。</div>
</div>

<!--
【4 分鐘】
這種「公開一把、私藏一把」的做法叫做非對稱加密，S7 會再仔細說明原理，今天只要記住：鎖可以公開，鑰匙只能自己留著。
和密碼比較：密碼每次都要送到對方那裡比對；金鑰登入時，私鑰本身不會被送出去。
-->

---

<div class="page-title"><div class="pt-icon">⚖️</div><div><h2>Ed25519 與 RSA</h2><div class="pt-sub">兩種最常見的金鑰，做的事情一樣，作法不同</div></div></div>
<div class="title-underline"></div>

<table class="cmp" style="margin-top:8px;">
  <thead><tr><th></th><th>🆕 Ed25519</th><th>🏛️ RSA</th></tr></thead>
  <tbody>
    <tr><td><b>數學基礎</b></td><td>橢圓曲線（2011 年發表）</td><td>大質數分解（1977 年發表）</td></tr>
    <tr><td><b>金鑰長度</b></td><td>固定 256 位元</td><td>建議 3072 或 4096 位元</td></tr>
    <tr><td><b>公鑰字串</b></td><td>約 100 個字元</td><td>4096 位元約 740 個字元</td></tr>
    <tr><td><b>速度</b></td><td>產生、簽名都很快</td><td>金鑰越長越慢</td></tr>
    <tr><td><b>相容性</b></td><td>現代系統都支援</td><td>非常老的系統也支援</td></tr>
    <tr><td><b>建議</b></td><td>✅ 新建金鑰首選</td><td>連不上舊設備時再用</td></tr>
  </tbody>
</table>

<div class="tip-box" style="margin-top:14px;">
  <div class="tip-icon">🤝</div>
  <div><b>共通點：</b>兩者都是<b>非對稱</b>的金鑰對，一把公開、一把私藏；都用來<b>證明身分（簽名）</b>；私鑰都絕對不能外流。</div>
</div>

<!--
【4 分鐘】
長度的數字不用背：Ed25519 的 256 位元，安全強度大約等於 RSA 3072 位元，所以它又短又安全。
公鑰字串長度是用 ssh-keygen 實際產生後量的：Ed25519 約 100 字元，RSA 4096 約 740 字元。
OpenSSH 9.5 起，ssh-keygen 不加參數時預設就是產生 Ed25519；GitHub 文件也建議使用 Ed25519。
看到 DSA 或 1024 位元的 RSA 是過時又不安全的，不要使用。
-->

---

<div class="page-title"><div class="pt-icon">🛠️</div><div><h2>動手做：產生你的 Ed25519 金鑰</h2><div class="pt-sub">Windows 打開 PowerShell，macOS 打開「終端機」，指令都一樣</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="grid-template-columns:1.25fr 1fr;margin-top:8px;align-items:start;">
  <div class="code-window">
    <div class="cw-bar"><div class="cw-title">終端機</div></div>
<pre style="font-size:13px;">$ ssh-keygen -t ed25519 -C "你的暱稱或信箱"
Generating public/private ed25519 key pair.
Enter file in which to save the key
  (C:\Users\student/.ssh/id_ed25519):    ← 直接 Enter
Enter passphrase (empty for no passphrase):
Enter same passphrase again:
Your identification has been saved in …/id_ed25519
Your public key has been saved in …/id_ed25519.pub
The key fingerprint is:
SHA256:E3RVpg/wimZ/FDVC…6PY1Mo 你的暱稱或信箱</pre>
  </div>
  <table class="cmp">
    <thead><tr><th>參數</th><th>意思</th></tr></thead>
    <tbody>
      <tr><td style="white-space:nowrap;"><code>-t ed25519</code></td><td>金鑰種類（type）</td></tr>
      <tr><td style="white-space:nowrap;"><code>-C "…"</code></td><td>註解，方便辨認是哪台電腦的金鑰</td></tr>
      <tr><td>存放位置</td><td>直接 Enter，用預設的 <code>.ssh</code> 資料夾</td></tr>
      <tr><td>passphrase</td><td>保護私鑰的密碼，輸入時<b>畫面不會顯示</b></td></tr>
    </tbody>
  </table>
</div>

<div class="tip-box" style="margin-top:14px;">
  <div class="tip-icon">⚠️</div>
  <div>如果出現 <code>Overwrite (y/n)?</code>，代表<b>已經有金鑰了</b>，請輸入 <b>n</b>。覆蓋掉會讓原本設定好的 GitHub、伺服器全部連不上。</div>
</div>

<!--
【6 分鐘】
畫面上的輸出是講師實際執行 ssh-keygen 的結果，使用者名稱改成 student，指紋中間省略。macOS 的預設路徑會顯示 /Users/你的名字/.ssh/id_ed25519。
passphrase 建議設定：電腦被借走或私鑰檔被複製時，對方沒有 passphrase 仍然用不了。輸入時畫面完全不會動，是正常的。
-C 後面的註解會出現在公鑰最後面，而公鑰會交給別人，所以未成年學員請用暱稱，不要填個人信箱。
Windows 10 以後已內建 OpenSSH；如果顯示找不到 ssh-keygen，到「設定、系統、選用功能」安裝 OpenSSH 用戶端。
跑完後還有一段由符號組成的 randomart 圖，只是方便人眼比對，不用理會。
-->

---

<div class="page-title"><div class="pt-icon">📄</div><div><h2>看看產生了什麼</h2><div class="pt-sub">兩個檔案，一個可以給別人，一個絕對不行</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
  <div>
    <table class="cmp">
      <thead><tr><th>系統</th><th>存放位置</th></tr></thead>
      <tbody>
        <tr><td><b>Windows</b></td><td><code>C:\Users\你的名字\.ssh\</code></td></tr>
        <tr><td><b>macOS</b></td><td><code>/Users/你的名字/.ssh/</code></td></tr>
      </tbody>
    </table>
    <div class="code-window" style="margin-top:14px;">
      <div class="cw-bar"><div class="cw-title">顯示公鑰</div></div>
<pre style="font-size:13px;"># macOS
cat ~/.ssh/id_ed25519.pub
&nbsp;
# Windows PowerShell
Get-Content $HOME\.ssh\id_ed25519.pub</pre>
    </div>
  </div>
  <div>
    <div class="code-window">
      <div class="cw-bar"><div class="cw-title">id_ed25519.pub（公鑰，可以給）</div></div>
<pre style="font-size:12px;white-space:pre-wrap;word-break:break-all;">ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIL64FLg0DSAYIrc2elUjPUmutFDcErDFIeV7sN3G08DD 你的暱稱或信箱</pre>
    </div>
    <div class="code-window" style="margin-top:12px;">
      <div class="cw-bar"><div class="cw-title">id_ed25519（私鑰，絕對不給）</div></div>
<pre style="font-size:12px;">-----BEGIN OPENSSH PRIVATE KEY-----
🙈 內容不展示
&#45;----END OPENSSH PRIVATE KEY-----</pre>
    </div>
  </div>
</div>

<ul class="check-list" style="margin-top:14px;">
  <li><span class="ck">!</span><span>要給別人的永遠是 <b><code>.pub</code></b> 結尾的那個；私鑰不上傳 GitHub、不傳 LINE、不貼給 AI。</span></li>
</ul>

<!--
【4 分鐘】
畫面上的公鑰是講師在暫存資料夾產生、用完即刪的示範金鑰，大家的內容都會不一樣。
.ssh 是隱藏資料夾，在檔案總管或 Finder 預設看不到，用指令查看最直接。
私鑰外流的補救：馬上到 GitHub 或伺服器刪掉對應的公鑰，再重新產生一組。
提醒：換新電腦時，可以為新電腦另外產生一組金鑰，不需要複製舊私鑰。
-->

---

<div class="page-title"><div class="pt-icon">🧭</div><div><h2>這把鑰匙之後會用在哪裡？</h2><div class="pt-sub">今天先產生好，之後的課程會一一用到</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:10px;">
  <div class="card"><h3>🐙 GitHub 推送程式（S2）</h3><p>把公鑰貼到 GitHub 的 <b>Settings → SSH and GPG keys</b>，之後 <code>git push</code> 不用再登入。</p></div>
  <div class="card"><h3>🐧 連線 Ubuntu 伺服器（S10）</h3><p>把公鑰放到伺服器上，就能用 <code>ssh</code> 安全登入，比密碼登入安全得多。</p></div>
  <div class="card"><h3>✍️ 簽署 Git 提交</h3><p>用同一把金鑰替 commit 簽名，GitHub 會顯示 <b>Verified</b>，證明真的是你提交的。</p></div>
  <div class="card"><h3>🚀 自動化部署</h3><p>讓 GitHub Actions 等自動化流程用專屬金鑰登入伺服器，更新網站。</p></div>
</div>

<div class="tip-box" style="margin-top:16px;">
  <div class="tip-icon">🔐</div>
  <div>想知道「為什麼公開鎖、鑰匙卻安全」？S7 資訊安全課會介紹<b>對稱與非對稱加密</b>，到時再回頭看這把金鑰。</div>
</div>

<!--
【3 分鐘】
今天只要產生金鑰、找到公鑰檔就好，貼到 GitHub 和伺服器的步驟會在用到的那堂課示範。
自動化部署用的金鑰通常會另外產生一組專用的，不要把個人金鑰放進自動化流程。
-->

---

<div class="page-title"><div class="pt-icon">✅</div><div><h2>重點回顧</h2><div class="pt-sub">今天你已經認識了網站的全貌</div></div></div>
<div class="title-underline"></div>

<ul class="check-list" style="margin-top:12px;">
  <li><span class="ck">1</span><span><b>網站如何運作：</b>瀏覽器透過 DNS 找到伺服器，再用 HTTP 請求與回應交換內容。</span></li>
  <li><span class="ck">2</span><span><b>前端：</b>HTML 是結構、CSS 是外觀、JavaScript 是行為，都在瀏覽器裡執行。</span></li>
  <li><span class="ck">3</span><span><b>後端：</b>負責檢查、規則與安全，透過 API 和 JSON 與前端溝通。</span></li>
  <li><span class="ck">4</span><span><b>資料庫：</b>長期保存資料，基本操作是新增、讀取、更新、刪除。</span></li>
  <li><span class="ck">5</span><span><b>開發與上線：</b>用編輯器寫程式、用 Git 記錄版本，最後部署到伺服器。</span></li>
  <li><span class="ck">6</span><span><b>SSH 金鑰：</b>公鑰可以給別人、私鑰只留在自己電腦；新金鑰用 Ed25519。</span></li>
</ul>

<!--
【4 分鐘】
請學員各用一句話說出前端、後端、資料庫的工作，並開放提問。
-->

---
layout: center
class: end-slide
---

<div style="position:relative;z-index:2;">
  <div style="font-size:72px;line-height:1.2;margin-bottom:12px;">🎉</div>
  <h1>本堂課結束！</h1>
  <p style="margin-top:20px;">下一堂課：動手寫出你的第一個 HTML 網頁</p>
</div>

<!--
【1 分鐘】
今天沒有作業。下一堂課會實際撰寫 HTML，請記得帶電腦。
-->

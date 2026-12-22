---
theme: default
title: FastAPI 後端 API 開發
info: |
  2027 冬季營 S4
  第四堂課：FastAPI 後端 API 開發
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
  <div class="cover-badge">🏕️ 2027 冬季營 · 第四堂課 · 後端開發</div>
  <h1>FastAPI<br>後端 API 開發</h1>
  <div class="cover-sub">讓其他程式透過 HTTP，跟你的後端交換資料</div>
  <div class="cover-meta">
    <div class="m-chip">🔌 API</div>
    <div class="m-chip">📮 GET · POST · PUT · DELETE</div>
    <div class="m-chip">⚡ FastAPI</div>
    <div class="m-chip">📝 API 規格書</div>
  </div>
</div>

<!--
【1 分鐘】
專案一的活動系統只能在終端機用選單操作。網頁、手機 App 都沒辦法用它。
今天要做的，就是讓後端提供「API」，任何程式都能透過網路來新增、查詢、修改、刪除活動。
-->

---

<div class="page-title"><div class="pt-icon">🗺️</div><div><h2>今日課程地圖</h2><div class="pt-sub">一邊學、一邊把「活動管理 API」的五支 API 做出來</div></div></div>
<div class="title-underline"></div>

<table class="cmp dense" style="margin-top:4px;">
  <thead><tr><th>單元</th><th>內容</th><th>🤖 AI 協作</th><th style="width:56px;">分鐘</th></tr></thead>
  <tbody>
    <tr><td><b>1　API 是什麼</b></td><td>點餐比喻、為什麼需要 API</td><td>用 C++ 對照請 AI 解釋</td><td>10</td></tr>
    <tr><td><b>2　RESTful API</b></td><td>資源、網址設計、JSON</td><td>請 AI 審查你的網址設計</td><td>10</td></tr>
    <tr><td><b>3　HTTP Method</b></td><td>GET、POST、PUT、DELETE</td><td>挑戰 AI：GET 可以刪資料嗎？</td><td>12</td></tr>
    <tr><td><b>4　安裝 FastAPI</b></td><td>框架比較、venv、pip 與 uv</td><td>AI 給的指令要對照官方文件</td><td>20</td></tr>
    <tr><td><b>5　第一支 API</b></td><td>Hello API、執行與測試</td><td></td><td>8</td></tr>
    <tr class="rest"><td>休息</td><td></td><td></td><td>10</td></tr>
    <tr><td><b>6　Path 與 Query</b></td><td>GET /events、GET /events/{id}</td><td></td><td>10</td></tr>
    <tr><td><b>7　Request Body</b></td><td>JSON、POST /events</td><td>找出 AI 的 id 重複 Bug</td><td>10</td></tr>
    <tr><td><b>8　Pydantic</b></td><td>資料格式與驗證</td><td></td><td>10</td></tr>
    <tr><td><b>9　狀態碼與錯誤</b></td><td>404、201、204、PUT、DELETE、Health Check</td><td>挑戰 AI：錯誤也回 200？</td><td>18</td></tr>
    <tr><td><b>10　Swagger UI</b></td><td>測試五支 API、作業說明</td><td>請 AI 列測試案例，你來補</td><td>15</td></tr>
  </tbody>
</table>

<!--
【2 分鐘】
前一個小時檢討了專案一，接下來兩小時是新內容。
今天的程式會累積成同一個專案：活動管理 API。每個單元加一點，最後完成五支 API。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">01</div>
  <h2>API 是什麼？</h2>
  <div class="sec-sub">點餐的比喻 · 為什麼需要 API · 跨網路的函式</div>
</div>

<!--
【0 分鐘】
直接進入下一頁。
-->

---

<div class="page-title"><div class="pt-icon">🍜</div><div><h2>API 就像餐廳的點餐窗口</h2><div class="pt-sub">API：Application Programming Interface，程式和程式之間溝通的介面</div></div></div>
<div class="title-underline"></div>

<div class="flow" style="margin-top:18px;">
  <div class="step"><span class="s-icon">🙋</span><div class="s-label">客人</div><div class="s-desc">網頁、App<br>（前端）</div></div>
  <div class="arrow">→</div>
  <div class="step"><span class="s-icon">🧾</span><div class="s-label">點餐窗口</div><div class="s-desc">照菜單點餐<br>（API）</div></div>
  <div class="arrow">→</div>
  <div class="step"><span class="s-icon">👨‍🍳</span><div class="s-label">廚房</div><div class="s-desc">處理資料<br>（後端）</div></div>
  <div class="arrow">→</div>
  <div class="step"><span class="s-icon">🗄️</span><div class="s-label">倉庫</div><div class="s-desc">存放食材<br>（資料庫）</div></div>
</div>

<div class="grid grid-cols-3 gap-4" style="margin-top:18px;">
  <div class="card"><div class="card-icon tint-indigo">📋</div><h3>有固定的菜單</h3><p>能點什麼、要給什麼資訊，事先講好。</p></div>
  <div class="card"><div class="card-icon tint-cyan">🚪</div><h3>看不到廚房</h3><p>客人不需要知道菜怎麼做，廚房也能自由改裝。</p></div>
  <div class="card"><div class="card-icon tint-green">🔁</div><h3>回應有固定格式</h3><p>點了什麼就拿到什麼；賣完了也會清楚告訴你。</p></div>
</div>

<!--
【3 分鐘】
接續 S1 的線上訂餐網站。前端是客人，後端是廚房，API 就是中間的點餐窗口。
三個重點：菜單事先定好（規格）、客人看不到廚房（隱藏實作）、回應有固定格式（包含錯誤時怎麼回應）。
今天的作業「API 規格書」就是在寫這份菜單。
-->

---

<div class="page-title"><div class="pt-icon">📱</div><div><h2>為什麼需要 API？</h2><div class="pt-sub">一個後端，服務很多種前端</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
<div>
  <div class="flow" style="margin-top:6px;">
    <div class="step"><span class="s-icon">🌐</span><div class="s-label">網頁</div></div>
    <div class="step"><span class="s-icon">📱</span><div class="s-label">手機 App</div></div>
    <div class="step"><span class="s-icon">🤖</span><div class="s-label">其他程式</div></div>
  </div>
  <div style="text-align:center;font-size:26px;margin:6px 0;">⬇ 都呼叫同一組 API ⬇</div>
  <div class="flow">
    <div class="step"><span class="s-icon">⚡</span><div class="s-label">活動管理後端</div><div class="s-desc">FastAPI</div></div>
  </div>
</div>
<div>
  <ul class="check-list">
    <li><span class="ck">1</span><span><b>前後端分工：</b>前端專心做畫面，後端專心處理資料</span></li>
    <li><span class="ck">2</span><span><b>寫一次，到處用：</b>網頁和 App 共用同一套邏輯與資料</span></li>
    <li><span class="ck">3</span><span><b>保護資料：</b>前端不能直接碰資料庫，所有存取都要經過後端檢查</span></li>
    <li><span class="ck">4</span><span><b>開放合作：</b>天氣、地圖、AI 服務都是透過 API 提供給別人使用</span></li>
  </ul>
</div>
</div>

<!--
【2 分鐘】
專案一的問題：邏輯和選單綁在一起，只能在終端機用。
把後端做成 API，網頁、App、甚至別人的程式都能用。第 3 點很重要：如果前端可以直接改資料庫，任何人打開 F12 都能改資料，所以所有檢查都要在後端做。
-->

---

<div class="page-title"><div class="pt-icon">🔁</div><div><h2>用 C++ 來理解：API 就是「跨網路的函式」</h2><div class="pt-sub">你早就在用 API 了：標頭檔就是一種 API</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">C++：呼叫函式庫的函式</div></div>

```cpp
// 你只需要知道「宣告」，不用知道內部怎麼寫
vector<Event> list_events();
Event get_event(int id);

Event e = get_event(1);
```

</div>
<div class="code-window">
<div class="cw-bar"><div class="cw-title">Web API：透過 HTTP 呼叫</div></div>

```http
GET /events/1 HTTP/1.1
Host: api.example.com
```

<pre class="out"><span class="dim">回應</span>
200 OK
{"id": 1, "name": "Python 入門工作坊"}</pre>
</div>
</div>

<div class="grid grid-cols-2 gap-5" style="margin-top:12px;">
  <div class="tip-box"><div class="tip-icon">🎯</div><div>差別在於：呼叫的是<b>另一台電腦</b>上的程式，參數和回傳值要用<b>文字（JSON）</b>傳遞。</div></div>
  <div class="tip-box"><div class="tip-icon">🤖</div><div><b>練習：</b>告訴 AI「我會 C++」，請它用函式庫對照解釋 API，並舉一個它解釋不到的差異。</div></div>
</div>

<!--
【3 分鐘】
C++ 的函式宣告告訴你：函式名稱、要給什麼參數、會回傳什麼。API 規格也一樣：網址、要給什麼資料、會回傳什麼。
差異：網路可能斷線、對方可能回傳錯誤，資料要轉成文字傳遞。
練習的重點是再一次練習「說出背景」的提問技巧，並請 AI 自己指出比喻的限制。
-->

---

<div class="page-title"><div class="pt-icon">📦</div><div><h2>API 傳的資料：JSON</h2><div class="pt-sub">S1 看過的格式，和 Python 的 dict、list 幾乎一模一樣</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">JSON（網路上傳遞的文字）</div></div>

```json
{
  "id": 1,
  "name": "Python 入門工作坊",
  "date": "2027-01-20",
  "capacity": 30,
  "fee": 300,
  "is_open": true,
  "tags": ["程式", "入門"]
}
```

</div>
<div>
<table class="cmp">
  <thead><tr><th>JSON</th><th>Python</th></tr></thead>
  <tbody>
    <tr><td><code>{ }</code> 物件</td><td><code>dict</code></td></tr>
    <tr><td><code>[ ]</code> 陣列</td><td><code>list</code></td></tr>
    <tr><td><code>"文字"</code></td><td><code>str</code></td></tr>
    <tr><td><code>30</code>、<code>3.5</code></td><td><code>int</code>、<code>float</code></td></tr>
    <tr><td><code>true</code> / <code>false</code></td><td><code>True</code> / <code>False</code></td></tr>
    <tr><td><code>null</code></td><td><code>None</code></td></tr>
  </tbody>
</table>
<div class="tip-box" style="margin-top:10px;"><div class="tip-icon">⚠️</div><div>JSON 只能用<b>雙引號</b>，最後一項後面<b>不能有逗號</b>。</div></div>
</div>
</div>

<!--
【2 分鐘】
FastAPI 會自動在 Python 的 dict、list 和 JSON 之間轉換，所以我們寫 Python 就好。
但測試 API 時要自己打 JSON，常見錯誤是用單引號、或最後多一個逗號。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">02</div>
  <h2>RESTful API</h2>
  <div class="sec-sub">資源 · 網址設計 · 無狀態</div>
</div>

<!--
【0 分鐘】
直接進入下一頁。
-->

---

<div class="page-title"><div class="pt-icon">🧭</div><div><h2>REST：用「資源」來設計 API</h2><div class="pt-sub">大家都照同一套規則，別人一看就知道怎麼用</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-3 gap-4" style="margin-top:10px;">
  <div class="card"><div class="card-icon tint-indigo">📁</div><h3>1. 網址代表資源</h3><p>網址是<b>名詞</b>，指向一種資料：<code>/events</code> 是所有活動，<code>/events/1</code> 是 1 號活動。</p></div>
  <div class="card"><div class="card-icon tint-cyan">📮</div><h3>2. 方法代表動作</h3><p>要做什麼由 HTTP Method 決定：查詢用 GET、新增用 POST……（下一個單元）</p></div>
  <div class="card"><div class="card-icon tint-green">🧾</div><h3>3. 每次請求都獨立</h3><p>伺服器不記得你上一次問了什麼，每次請求都要帶齊需要的資訊。</p></div>
</div>

<div class="tip-box" style="margin-top:16px;"><div class="tip-icon">💡</div><div>REST 不是程式語言或套件，而是一種<b>設計風格</b>。符合這種風格的 API 就叫 RESTful API。</div></div>

<!--
【4 分鐘】
第 3 點「無狀態」：就像每次到點餐窗口都要重新說你要什麼，窗口不會記得你剛剛點過什麼。這讓伺服器容易擴充，因為任何一台伺服器都能處理任何一個請求。
登入狀態怎麼辦？每次請求都附上一張「通行證」（S1 講過的 Cookie 或 Token），之後的課程會再談。
-->

---

<div class="page-title"><div class="pt-icon">🔗</div><div><h2>網址設計：好 vs 不好</h2><div class="pt-sub">網址只放名詞，動作交給 Method</div></div></div>
<div class="title-underline"></div>

<table class="cmp" style="margin-top:8px;">
  <thead><tr><th>想做的事</th><th>❌ 不好的設計</th><th>✅ RESTful 設計</th></tr></thead>
  <tbody>
    <tr><td>查詢所有活動</td><td><code>GET /getAllEvents</code></td><td><code>GET /events</code></td></tr>
    <tr><td>查詢 1 號活動</td><td><code>GET /getEvent?id=1</code></td><td><code>GET /events/1</code></td></tr>
    <tr><td>新增活動</td><td><code>POST /createEvent</code></td><td><code>POST /events</code></td></tr>
    <tr><td>修改 1 號活動</td><td><code>POST /updateEvent/1</code></td><td><code>PUT /events/1</code></td></tr>
    <tr><td>刪除 1 號活動</td><td><code>GET /deleteEvent?id=1</code></td><td><code>DELETE /events/1</code></td></tr>
  </tbody>
</table>

<div class="tip-box" style="margin-top:14px;"><div class="tip-icon">🤖</div><div><b>練習：</b>先自己設計「參與者」的網址（查全部、查一筆、新增、修改、刪除），寫完再請 AI 審查。AI 的建議你同意嗎？為什麼？</div></div>

<!--
【6 分鐘】
規則：網址用複數名詞、小寫；同一種資源的網址都長得一樣，只有 Method 不同。
練習 3 分鐘：先自己寫，再問 AI。參考答案：GET /participants、GET /participants/{id}、POST /participants、PUT /participants/{id}、DELETE /participants/{id}。
如果 AI 提出 /participants/{id}/events 這種巢狀網址，可以順便討論它代表什麼（某位參與者報名的活動）。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">03</div>
  <h2>HTTP Method</h2>
  <div class="sec-sub">GET · POST · PUT · DELETE</div>
</div>

<!--
【0 分鐘】
直接進入下一頁。
-->

---

<div class="page-title"><div class="pt-icon">📮</div><div><h2>四個最常用的 HTTP Method</h2><div class="pt-sub">剛好對應資料的四種操作：CRUD</div></div></div>
<div class="title-underline"></div>

<table class="cmp" style="margin-top:8px;">
  <thead><tr><th>Method</th><th>用途</th><th>CRUD</th><th>有沒有 Body</th><th>專案一的函式</th></tr></thead>
  <tbody>
    <tr><td><b>GET</b></td><td>查詢資料</td><td>Read</td><td>沒有</td><td><code>list_events</code>、<code>get_event</code></td></tr>
    <tr><td><b>POST</b></td><td>新增資料</td><td>Create</td><td>有</td><td><code>create_event</code></td></tr>
    <tr><td><b>PUT</b></td><td>修改（整筆取代）</td><td>Update</td><td>有</td><td><code>update_event</code></td></tr>
    <tr><td><b>DELETE</b></td><td>刪除資料</td><td>Delete</td><td>通常沒有</td><td>（專案一沒有刪除活動）</td></tr>
  </tbody>
</table>

<div class="grid grid-cols-2 gap-5" style="margin-top:14px;">
  <div class="tip-box"><div class="tip-icon">🔁</div><div>S1 講過的 CRUD 和 SQL 的 <code>SELECT</code>、<code>INSERT</code>、<code>UPDATE</code>、<code>DELETE</code> 也是同一組概念。</div></div>
  <div class="tip-box"><div class="tip-icon">📨</div><div><b>Body</b>：請求裡夾帶的資料，例如新增活動時要送出的名稱、日期、名額。</div></div>
</div>

<!--
【3 分鐘】
對照專案一：每個 API 背後，其實就是呼叫一個像專案一那樣的函式。API 只是把函式「開一個窗口」到網路上。
GET 和 DELETE 只要網址就夠了；POST 和 PUT 要把資料放在 Body 裡送過去。
-->

---

<div class="page-title"><div class="pt-icon">🎯</div><div><h2>同一個網址，不同的 Method</h2><div class="pt-sub">活動管理 API：今天要完成的五支 API</div></div></div>
<div class="title-underline"></div>

<table class="cmp" style="margin-top:8px;">
  <thead><tr><th>Method</th><th>Endpoint</th><th>功能</th><th>成功時回應</th></tr></thead>
  <tbody>
    <tr><td><b>GET</b></td><td><code>/events</code></td><td>查詢活動列表</td><td>200 ＋ 活動 list</td></tr>
    <tr><td><b>GET</b></td><td><code>/events/{id}</code></td><td>查詢單筆活動</td><td>200 ＋ 一個活動</td></tr>
    <tr><td><b>POST</b></td><td><code>/events</code></td><td>新增活動</td><td>201 ＋ 新的活動</td></tr>
    <tr><td><b>PUT</b></td><td><code>/events/{id}</code></td><td>修改活動</td><td>200 ＋ 修改後的活動</td></tr>
    <tr><td><b>DELETE</b></td><td><code>/events/{id}</code></td><td>刪除活動</td><td>204（沒有內容）</td></tr>
  </tbody>
</table>

<div class="tip-box" style="margin-top:14px;"><div class="tip-icon">🧩</div><div>只有兩種網址：<code>/events</code>（整個集合）和 <code>/events/{id}</code>（其中一筆）。<b>Endpoint</b> 是「Method ＋ 網址」的組合，一個 Endpoint 就是一支 API。</div></div>

<!--
【3 分鐘】
這張表就是今天的目標，也是作業規格書的總覽表。
{id} 代表這個位置會換成真正的編號，例如 /events/1。
成功時回應的狀態碼 201、204 等第 9 單元再說明，現在先有印象。
-->

---

<div class="page-title"><div class="pt-icon">🥊</div><div><h2>Method 的重要性質與 AI 挑戰</h2><div class="pt-sub">選錯 Method，不只是「不好看」而已</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
<div>
<table class="cmp mini">
  <thead><tr><th>Method</th><th>只讀取？</th><th>重複送出結果相同？</th></tr></thead>
  <tbody>
    <tr><td>GET</td><td>✅</td><td>✅</td></tr>
    <tr><td>POST</td><td>❌</td><td>❌ 送兩次就新增兩筆</td></tr>
    <tr><td>PUT</td><td>❌</td><td>✅ 改成同樣內容</td></tr>
    <tr><td>DELETE</td><td>❌</td><td>✅ 刪掉了就是刪掉了</td></tr>
  </tbody>
</table>
<div class="tip-box" style="margin-top:10px;"><div class="tip-icon">📝</div><div><b>PATCH</b> 也是修改，但只送「要改的欄位」；PUT 是送出整筆資料取代。</div></div>
</div>
<div>
  <div class="chat">
    <div class="me"><div class="who">你</div>我想用 <code>GET /events/1/delete</code> 來刪除活動，這樣在瀏覽器網址列就能刪，很方便。可以嗎？</div>
  </div>
  <div class="tip-box" style="margin-top:10px;"><div class="tip-icon">🤖</div><div><b>練習：</b>問 AI 這個問題，再追問「瀏覽器預先載入連結、或搜尋引擎爬到這個網址，會發生什麼事？」看它的回答有沒有說服你。</div></div>
</div>
</div>

<!--
【4 分鐘】
GET 應該只讀取，瀏覽器、搜尋引擎、快取都假設 GET 不會改變資料，所以可能自動發出 GET 請求。如果 GET 會刪資料，有人只是點開一個連結、或爬蟲爬過，資料就不見了。
「重複送出結果相同」叫做冪等（idempotent）。網路不穩時，用戶端可能重送請求，POST 重送就會多新增一筆，這是購物網站重複下單的原因之一。
練習 2 分鐘。觀察 AI 是否會被你的「很方便」說服而同意，這是 S3 提醒過的：AI 可能順著你的說法。
-->

---

<div class="page-title"><div class="pt-icon">🩹</div><div><h2>那 PATCH 呢？</h2><div class="pt-sub">為什麼很多教學（包括今天）只用 PUT，有些團隊也盡量不用 PATCH</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1.25fr 1fr;">
<div>
  <ul class="check-list">
    <li><span class="ck">1</span><span><b>「沒送」和「送 null」很難分</b>：<code>{"fee": null}</code> 是要清空，還是不改？要多寫程式判斷</span></li>
    <li><span class="ck">2</span><span><b>格式不只一種</b>：直接送要改的欄位（JSON Merge Patch），或送一串操作指令（JSON Patch），前後端要先講好</span></li>
    <li><span class="ck">3</span><span><b>不一定冪等</b>：「人數加 1」這種 PATCH 重送兩次就加兩次</span></li>
    <li><span class="ck">4</span><span><b>歷史因素</b>：PATCH 2010 年才正式成為標準，HTML 表單也只能送 GET、POST</span></li>
  </ul>
</div>
<div>
<table class="cmp mini">
  <thead><tr><th>大型 API</th><th>修改用</th></tr></thead>
  <tbody>
    <tr><td>GitHub</td><td><b>PATCH</b></td></tr>
    <tr><td>Stripe（金流）</td><td><b>POST</b></td></tr>
    <tr><td>今天的活動 API</td><td><b>PUT</b></td></tr>
  </tbody>
</table>
<div class="tip-box" style="margin-top:10px;"><div class="tip-icon">🎯</div><div>PATCH 沒有被淘汰，只是<b>規則比較多</b>。先把 PUT 做好；需要「只改一個欄位」時，FastAPI 也有 <code>@app.patch</code>。</div></div>
</div>
</div>

<!--
【2 分鐘】
要說清楚：並不是大家都不用 PATCH，GitHub 的 API 就大量使用 PATCH；但也有很多團隊為了規則簡單，只用 PUT，甚至像 Stripe 一律用 POST 修改。
做 PATCH 時，FastAPI 常見寫法是 Pydantic model 的欄位全部設為可選，再用 model_dump(exclude_unset=True) 只取出用戶端真的有送的欄位。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">04</div>
  <h2>安裝 FastAPI</h2>
  <div class="sec-sub">FastAPI 是什麼 · 框架比較 · venv · pip 與 uv</div>
</div>

<!--
【0 分鐘】
直接進入下一頁。
-->

---

<div class="page-title"><div class="pt-icon">⚡</div><div><h2>FastAPI 是什麼？</h2><div class="pt-sub">Python 的 Web API 框架，寫函式就能變成 API</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-3 gap-4" style="margin-top:10px;">
  <div class="card"><div class="card-icon tint-indigo">✍️</div><h3>寫起來就是函式</h3><p>一個 Python 函式加一行標記，就是一支 API。</p></div>
  <div class="card"><div class="card-icon tint-cyan">🛡️</div><h3>自動檢查資料</h3><p>參數寫上型態，送錯格式的資料會被自動擋下，就像 C++ 的型態檢查。</p></div>
  <div class="card"><div class="card-icon tint-green">📖</div><h3>自動產生文件</h3><p>內建 Swagger UI 網頁，不用另外寫工具就能測試每一支 API。</p></div>
</div>

<div class="tip-box" style="margin-top:16px;"><div class="tip-icon">🤔</div><div>Python 能寫後端的框架不只一個。為什麼這門課選 FastAPI？接下來三頁來比較。</div></div>

<!--
【3 分鐘】
S1 介紹過後端語言和框架。今天選 FastAPI，因為它把「型態」用在檢查資料上，大家有 C/C++ 的型態概念會很好理解，而且自動產生的文件可以直接拿來測試。
-->

---

<div class="page-title"><div class="pt-icon">🐍</div><div><h2>Python 後端三大框架</h2><div class="pt-sub">Django、Flask、FastAPI：定位不同，沒有誰淘汰誰</div></div></div>
<div class="title-underline"></div>

<table class="cmp mini" style="margin-top:6px;">
  <thead><tr><th style="width:110px;"></th><th>Django</th><th>Flask</th><th>FastAPI</th></tr></thead>
  <tbody>
    <tr><td><b>誕生</b></td><td>2005 年</td><td>2010 年</td><td>2018 年</td></tr>
    <tr><td><b>定位</b></td><td>全功能（電池全包）</td><td>微框架，需要什麼自己加</td><td>專門做 API</td></tr>
    <tr><td><b>內建</b></td><td>ORM、後台管理、會員、表單、範本</td><td>路由、範本，其他靠擴充套件</td><td>型態驗證、自動 API 文件</td></tr>
    <tr><td><b>做 API</b></td><td>通常再加 Django REST Framework</td><td>自己處理 JSON 與驗證</td><td>內建，寫好函式就是 API</td></tr>
    <tr><td><b>運作方式</b></td><td>WSGI，新版也支援 ASGI</td><td>WSGI（同步）</td><td>ASGI，原生支援 <code>async</code></td></tr>
    <tr><td><b>適合</b></td><td>內容網站、需要後台的系統</td><td>小工具、想自己挑零件</td><td>前後端分離、給 App 用的 API</td></tr>
  </tbody>
</table>

<div class="tip-box" style="margin-top:10px;"><div class="tip-icon">🔧</div><div><b>WSGI／ASGI</b>：Python 程式和伺服器之間的介面規格。ASGI 較新，等待資料庫時可以先處理別的請求。</div></div>

<!--
【4 分鐘】
用 C++ 類比：Django 像是一整套 IDE 加框架，什麼都幫你準備好；Flask 像只給你編譯器和標準函式庫，其他自己挑；FastAPI 則是專門為「寫 API」設計的工具。
其他名字聽過就好：FastAPI 底層用的是 Starlette（負責處理 HTTP），資料驗證是 Pydantic；Litestar 是另一個和 FastAPI 同類型的框架。
常被引用的使用者：Django 有 Instagram；Flask 有早期的 Pinterest；FastAPI 官網列出 Microsoft、Uber、Netflix 的部分服務。大公司通常同時用很多種技術，不代表全公司只用一種。
-->

---

<div class="page-title"><div class="pt-icon">⚔️</div><div><h2>同一支 API，Flask vs FastAPI</h2><div class="pt-sub">程式看起來差不多，差別在「資料錯了會怎樣」</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:4px;align-items:start;">
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">Flask</div></div>

```python
from flask import Flask, request
app = Flask(__name__)

@app.post("/events")
def create_event():
    data = request.get_json()
    return {"name": data["name"],
            "capacity": data["capacity"]}, 201
```

</div>
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">FastAPI</div></div>

```python
from fastapi import FastAPI
from pydantic import BaseModel
app = FastAPI()

class EventIn(BaseModel):
    name: str
    capacity: int

@app.post("/events", status_code=201)
def create_event(data: EventIn):
    return data
```

</div>
</div>

<table class="cmp mini" style="margin-top:8px;">
  <thead><tr><th>送出的資料</th><th>Flask</th><th>FastAPI</th></tr></thead>
  <tbody>
    <tr><td><code>{"name": "A", "capacity": 30}</code></td><td><b>201</b> ✅</td><td><b>201</b> ✅</td></tr>
    <tr><td><code>{"name": "A", "capacity": "很多"}</code></td><td><b>201</b> 😱 照單全收</td><td><b>422</b> capacity 要是整數</td></tr>
    <tr><td><code>{"name": "A"}</code>（少了 capacity）</td><td><b>500</b> 😱 KeyError，程式出錯</td><td><b>422</b> capacity 必填</td></tr>
  </tbody>
</table>

<!--
【4 分鐘】
表格每一列都是實際執行的結果（Flask 3.1、FastAPI 0.168）。
Flask 不是做不到，而是要自己寫檢查：判斷欄位有沒有、型態對不對、錯了回什麼狀態碼。程式一大，這些檢查很容易漏，漏了就變成 500，這正是專案一裡 KeyError 的問題。
FastAPI 把檢查交給型態標記：寫上 capacity: int，型態錯就自動回 422，還會說是哪個欄位錯。這和 C/C++ 編譯器幫你檢查型態是同一個精神。
Django 的寫法：urls.py 設定網址，views.py 寫函式回傳 JsonResponse，要做驗證通常再加 Django REST Framework 的 Serializer。
-->

---

<div class="page-title"><div class="pt-icon">🏆</div><div><h2>為什麼越來越多人選 FastAPI？</h2><div class="pt-sub">但「適合」比「流行」重要</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:6px;align-items:start;">
<div>
  <div class="mini-label">選 FastAPI 的理由</div>
  <ul class="check-list">
    <li><span class="ck">1</span><span><b>型態就是驗證</b>：寫上型態，錯誤資料自動擋下</span></li>
    <li><span class="ck">2</span><span><b>文件自動產生</b>：Swagger UI 和程式永遠同步</span></li>
    <li><span class="ck">3</span><span><b>效能好</b>：ASGI 加上 <code>async</code>，等待時可以處理別的請求</span></li>
    <li><span class="ck">4</span><span><b>剛好符合現在的架構</b>：前端用 Vue／React，後端只負責 API</span></li>
  </ul>
</div>
<div>
  <div class="mini-label">什麼時候 Django／Flask 更好</div>
  <ul class="check-list">
    <li><span class="ck">1</span><span>需要<b>後台管理介面</b>、會員系統一次到位 → Django</span></li>
    <li><span class="ck">2</span><span>公司<b>既有系統</b>就是 Django／Flask，改寫的成本太高</span></li>
    <li><span class="ck">3</span><span>網頁直接由後端產生（不分前後端） → Django、Flask 都很成熟</span></li>
  </ul>
</div>
</div>

<div class="tip-box" style="margin-top:10px;"><div class="tip-icon">🎯</div><div>我們做的正是<b>前後端分離</b>：S8 用 Vue 做前端，後端只提供 API。觀念學會了，換框架只是換寫法。</div></div>

<!--
【4 分鐘】
業界會用 Stack Overflow 的開發者調查、GitHub 星星數等來看框架熱門程度。FastAPI 近幾年成長很快，但 Django 和 Flask 的使用者仍然非常多，三個都會繼續存在。
另外兩個優點：有了型態，編輯器的自動完成和錯誤提示更準；Django 已有約 20 年的套件與資料，遇到問題幾乎都查得到解法。
重點不是背哪個最紅，而是知道每個工具適合解決什麼問題。面試或工作時被問到「為什麼選這個框架」，要能說出理由。
-->

---

<div class="page-title"><div class="pt-icon">🏗️</div><div><h2>建立專案</h2><div class="pt-sub">用 S3 學過的 venv，一個專案一個環境</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1fr 1.15fr;">
<div>
  <ol class="num-list tight">
    <li><span>建立資料夾 <code>event-api</code>，用 VS Code 開啟</span></li>
    <li><span>按 <b>Ctrl + `</b> 打開終端機</span></li>
    <li><span>建立並啟用虛擬環境</span></li>
    <li><span>安裝 FastAPI，記錄到 <code>requirements.txt</code></span></li>
    <li><span>新增檔案 <code>main.py</code></span></li>
  </ol>
  <div class="tip-box" style="margin-top:12px;"><div class="tip-icon">🐍</div><div>需要 <b>Python 3.10 以上</b>，先用 <code>python --version</code> 確認。</div></div>
</div>
<div class="code-window">
<div class="cw-bar"><div class="cw-title">終端機</div></div>

```bash
python -m venv .venv

# Windows
.venv\Scripts\activate
# macOS
source .venv/bin/activate

pip install "fastapi[standard]"
pip freeze > requirements.txt
```

</div>
</div>

<!--
【5 分鐘】
"fastapi[standard]" 的中括號代表「連同常用的附加套件一起安裝」，包含開發用的伺服器。引號要加，有些終端機會把中括號當成特殊符號。
啟用成功後，終端機前面會出現 (.venv)。
請大家實際操作，助教巡堂協助。今天的程式需要 Python 3.10 以上，因為會用到 str | None 的寫法。
-->

---

<div class="page-title"><div class="pt-icon">🚀</div><div><h2>pip 之外的新選擇：uv</h2><div class="pt-sub">用 Rust 寫成，一個工具包辦 pip、venv、Python 版本管理</div></div></div>
<div class="title-underline"></div>

<table class="cmp mini" style="margin-top:4px;">
  <thead><tr><th>要做的事</th><th>今天的做法（pip ＋ venv）</th><th>uv 的做法</th></tr></thead>
  <tbody>
    <tr><td>建立專案</td><td>建資料夾，<code>python -m venv .venv</code></td><td><code>uv init event-api</code></td></tr>
    <tr><td>啟用虛擬環境</td><td><code>.venv\Scripts\activate</code></td><td>不用，<code>uv run</code> 會自動使用</td></tr>
    <tr><td>安裝套件</td><td><code>pip install "fastapi[standard]"</code></td><td><code>uv add "fastapi[standard]"</code></td></tr>
    <tr><td>記錄套件清單</td><td><code>pip freeze &gt; requirements.txt</code></td><td>自動寫入 <code>pyproject.toml</code> 與 <code>uv.lock</code></td></tr>
    <tr><td>照清單安裝</td><td><code>pip install -r requirements.txt</code></td><td><code>uv sync</code></td></tr>
    <tr><td>執行程式</td><td><code>fastapi dev main.py</code></td><td><code>uv run fastapi dev main.py</code></td></tr>
    <tr><td>安裝 Python</td><td>到官網下載安裝程式</td><td><code>uv python install 3.13</code></td></tr>
  </tbody>
</table>

<div class="grid grid-cols-2 gap-5" style="margin-top:10px;">
  <div class="tip-box"><div class="tip-icon">⚡</div><div><b>快</b>：官方宣稱比 pip 快 10～100 倍。安裝過的套件會快取，第二次幾乎瞬間完成。</div></div>
  <div class="tip-box"><div class="tip-icon">🔒</div><div><b>uv.lock</b>：記錄每個套件（包含套件的套件）的確切版本，組員安裝的版本會一模一樣。</div></div>
</div>

<!--
【4 分鐘】
uv 是 Astral 公司開發的，他們也做了 Python 的程式碼檢查工具 Ruff。uv 用 Rust 撰寫，所以速度很快。
我實際試過 uv 0.14：uv init、uv add "fastapi[standard]"、uv run 都能正常運作，uv add 會自動建立 .venv 和 uv.lock。
uv 也有相容模式 uv pip install，指令和 pip 一樣，只是換成 uv 來執行。
pyproject.toml 是 Python 官方規範的專案設定檔，類似前端的 package.json，S8 會看到。
-->

---

<div class="page-title"><div class="pt-icon">🧱</div><div><h2>那為什麼這門課用 pip？</h2><div class="pt-sub">先學會地基，再用工具省時間</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-4 gap-3" style="margin-top:6px;">
  <div class="card"><div class="card-icon tint-indigo">📦</div><h3>pip 是內建的</h3><p>安裝 Python 就有 pip 和 venv，任何電腦、伺服器都能直接用，不用另外安裝。</p></div>
  <div class="card"><div class="card-icon tint-cyan">📚</div><h3>到處都用 pip</h3><p>官方文件、教學文章、錯誤訊息、S10 的 Dockerfile，幾乎都用 pip 的寫法。</p></div>
  <div class="card"><div class="card-icon tint-green">🧠</div><h3>觀念完全一樣</h3><p>uv 做的事還是「建立 venv、安裝套件、記錄清單」。懂了 pip，才知道 uv 替你做了什麼。</p></div>
  <div class="card"><div class="card-icon tint-amber">🔍</div><h3>出問題時看得懂</h3><p>工具自動做完一切很方便，但壞掉時，只有懂底層的人知道從哪裡查起。</p></div>
</div>

<div class="tip-box" style="margin-top:12px;"><div class="tip-icon">🎓</div><div>就像先學 C 的指標和記憶體，再用 C++ 的 <code>vector</code> 和智慧指標：<b>先懂原理，再用好工具</b>。課程結束後，很推薦自己試試 uv。</div></div>

<!--
【3 分鐘】
這呼應 S3 以來的主軸：不只會用工具，還要知道工具在做什麼。
許多新專案已經改用 uv，學生之後在 GitHub 上看到 pyproject.toml 和 uv.lock 不要慌，對照上一頁的表格就知道怎麼安裝和執行。
-->

---

<div class="page-title"><div class="pt-icon">🤖</div><div><h2>AI 給的指令，要對照官方文件</h2><div class="pt-sub">框架更新很快，AI 學到的可能是舊版寫法</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">AI 常給的寫法（舊教學）</div></div>

```bash
pip install fastapi uvicorn
uvicorn main:app --reload
```

</div>
<div class="code-window">
<div class="cw-bar"><div class="cw-title">目前官方文件的寫法</div></div>

```bash
pip install "fastapi[standard]"
fastapi dev main.py
```

</div>
</div>

<div class="grid grid-cols-2 gap-5" style="margin-top:14px;">
  <div class="tip-box"><div class="tip-icon">✅</div><div>兩種都能用：<code>fastapi dev</code> 底層也是啟動 uvicorn。但版本差異大時，舊寫法可能直接出錯。</div></div>
  <div class="tip-box"><div class="tip-icon">🔎</div><div><b>習慣：</b>AI 給的安裝指令，先到官方文件 <b>fastapi.tiangolo.com</b> 確認，再執行。</div></div>
</div>

<!--
【2 分鐘】
這是 S3「對照官方文件」的延續。今天上課用官方寫法 fastapi dev。
如果學生問 AI 得到不同的指令，不要慌，先判斷是不是同一件事的舊寫法。
-->

---

<div class="page-title"><div class="pt-icon">📁</div><div><h2>今天的專案結構</h2><div class="pt-sub">先用最簡單的方式：資料存在 Python 的 list 裡</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">event-api/</div></div>

```text
event-api/
├── .venv/              虛擬環境（不要上傳）
├── main.py             今天的程式都寫在這裡
├── requirements.txt    套件清單
└── API_SPEC.md         作業：API 規格書
```

</div>
<div>
  <ul class="check-list">
    <li><span class="ck">1</span><span>資料存在 <b>list</b> 裡，程式重新啟動就會<b>回到初始資料</b></span></li>
    <li><span class="ck">2</span><span>這樣可以先專心理解 API 怎麼運作</span></li>
    <li><span class="ck">3</span><span>之後的課程會換成真正的資料庫</span></li>
  </ul>
  <div class="tip-box" style="margin-top:12px;"><div class="tip-icon">🙈</div><div>記得在 <code>.gitignore</code> 加上 <code>.venv/</code>。</div></div>
</div>
</div>

<!--
【2 分鐘】
重新啟動就回到初始資料，是因為 list 只存在記憶體裡。這是刻意的簡化，等學到資料庫就會解決。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">05</div>
  <h2>建立第一支 API</h2>
  <div class="sec-sub">Hello API · 執行 · 在瀏覽器測試</div>
</div>

<!--
【0 分鐘】
直接進入下一頁。
-->

---

<div class="page-title"><div class="pt-icon">👋</div><div><h2>第一支 API</h2><div class="pt-sub">一個函式 ＋ 一行標記 ＝ 一支 API</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1.1fr 1fr;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">main.py</div></div>

```python
from fastapi import FastAPI

app = FastAPI()


@app.get("/")
def home():
    return {"message": "Hello, FastAPI!"}


@app.get("/hello/{name}")
def hello(name: str):
    return {"message": f"你好，{name}"}
```

</div>
<div>
  <ul class="check-list">
    <li><span class="ck">1</span><span><code>app = FastAPI()</code>：建立這個 API 應用程式</span></li>
    <li><span class="ck">2</span><span><code>@app.get("/")</code>：收到 <b>GET /</b> 時，執行下面的函式</span></li>
    <li><span class="ck">3</span><span>回傳 dict，FastAPI 自動轉成 JSON</span></li>
    <li><span class="ck">4</span><span><code>{name}</code>：網址裡的這一段，會傳給同名參數</span></li>
  </ul>
  <div class="tip-box" style="margin-top:10px;"><div class="tip-icon">🎀</div><div><code>@</code> 開頭的叫<b>裝飾器</b>：把下面的函式「登記」到某個網址。</div></div>
</div>
</div>

<!--
【4 分鐘】
裝飾器現在只要知道它的作用：把函式和網址、Method 綁在一起。
不需要寫 main 函式或迴圈去等待請求，FastAPI 會幫你處理：收到請求、找到對應的函式、把回傳值轉成 JSON。
-->

---

<div class="page-title"><div class="pt-icon">▶️</div><div><h2>執行與測試</h2><div class="pt-sub">啟動伺服器，再用瀏覽器發出 GET 請求</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1.25fr 1fr;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">終端機</div></div>
<pre class="out"><span class="dim">$ fastapi dev main.py</span>
 ⚡️ Starting FastAPI in development mode
 🌐 Server started at
    http://127.0.0.1:8000
    Documentation at
    http://127.0.0.1:8000/docs
<span class="dim">INFO: Application startup complete.
INFO: "GET / HTTP/1.1" 200 OK</span></pre>
</div>
<div>
  <ol class="num-list tight">
    <li><span>瀏覽器打開 <code>127.0.0.1:8000</code></span></li>
    <li><span>再試 <code>127.0.0.1:8000/hello/小明</code></span></li>
    <li><span>修改程式後存檔，伺服器會<b>自動重新載入</b></span></li>
    <li><span>按 <b>Ctrl + C</b> 停止伺服器</span></li>
  </ol>
  <div class="tip-box" style="margin-top:10px;"><div class="tip-icon">🏠</div><div><code>127.0.0.1</code> 是「這台電腦自己」，<code>8000</code> 是連接埠。</div></div>
</div>
</div>

<div class="tip-box" style="margin-top:12px;"><div class="tip-icon">✍️</div><div><b>練習：</b>新增一支 <code>GET /about</code>，回傳你的暱稱和今天的日期。終端機的紀錄裡會看到你的每一次請求。</div></div>

<!--
【4 分鐘】
瀏覽器在網址列輸入網址，發出的就是 GET 請求，所以 GET 可以直接用瀏覽器測試。POST、PUT、DELETE 不行，後面要用 Swagger UI。
127.0.0.1 是 S1 講過的 IP 位址，指向自己的電腦。只有你自己的電腦連得到，別人連不到。
-->

---
layout: center
class: break-slide
---

<div class="break-icon">☕</div>
<h1>休息 10 分鐘</h1>
<p>接下來：實作活動管理 API</p>

<!--
【10 分鐘】
休息前確認每位學生都已經能在瀏覽器看到 Hello, FastAPI!，沒有的請助教協助。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">06</div>
  <h2>Path 與 Query</h2>
  <div class="sec-sub">GET /events · GET /events/{id}</div>
</div>

<!--
【0 分鐘】
直接進入下一頁。
-->

---

<div class="page-title"><div class="pt-icon">🛣️</div><div><h2>Path Parameter：網址裡的變數</h2><div class="pt-sub">實作前兩支 API：查詢列表、查詢單筆</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:2px;align-items:start;grid-template-columns:1.45fr 1fr;">
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">main.py</div></div>

```python
events = [   # 寫在 app = FastAPI() 下面
    {"id": 1, "name": "Python 入門工作坊",
     "date": "2027-01-20", "capacity": 30, "fee": 300},
    {"id": 2, "name": "AI 應用講座",
     "date": "2027-01-21", "capacity": 50, "fee": 0},
]
@app.get("/events")
def list_events():
    return events

@app.get("/events/{event_id}")
def get_event(event_id: int):
    for event in events:
        if event["id"] == event_id:
            return event
    return None   # 第 9 單元改成 404
```

</div>
<div>
<table class="cmp mini">
  <thead><tr><th>請求</th><th>結果</th></tr></thead>
  <tbody>
    <tr><td><code>/events/1</code></td><td>1 號活動</td></tr>
    <tr><td><code>/events/99</code></td><td><code>null</code>，狀態碼 200 😕</td></tr>
    <tr><td><code>/events/abc</code></td><td><b>422</b>：不是整數</td></tr>
  </tbody>
</table>
<div class="tip-box" style="margin-top:10px;"><div class="tip-icon">🔁</div><div>寫上 <code>event_id: int</code>，FastAPI 自動轉成整數，轉不了就擋下。</div></div>
</div>
</div>

<!--
【5 分鐘】
請學生把 main.py 改成這樣，用瀏覽器測三個網址。
/events/99 回傳 null，狀態碼卻是 200（成功），呼叫的人會以為成功了，這不對。先記住這個問題，第 9 單元修正。
/events/abc 回傳 422，是 FastAPI 自動做的。如果沒寫 int，event_id 會是字串 "1"，和整數 1 比對永遠不相等，這種 Bug 在專案一見過類似的。
-->

---

<div class="page-title"><div class="pt-icon">❓</div><div><h2>Query Parameter：問號後面的條件</h2><div class="pt-sub">用來篩選、搜尋、分頁，通常是選填</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1.5fr 1fr;">
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">修改 list_events</div></div>

```python
@app.get("/events")
def list_events(keyword: str | None = None, limit: int = 10):
    result = events
    if keyword is not None:
        result = [e for e in events if keyword in e["name"]]
    return result[:limit]
```

</div>
<div>
<table class="cmp mini">
  <thead><tr><th>請求</th><th>結果</th></tr></thead>
  <tbody>
    <tr><td><code>/events</code></td><td>全部（最多 10 筆）</td></tr>
    <tr><td><code>/events?keyword=AI</code></td><td>名稱有 AI 的活動</td></tr>
    <tr><td><code>/events?limit=1</code></td><td>只回傳 1 筆</td></tr>
    <tr><td><code>/events?limit=abc</code></td><td><b>422</b></td></tr>
  </tbody>
</table>
</div>
</div>

<table class="cmp mini" style="margin-top:12px;">
  <thead><tr><th></th><th>Path Parameter</th><th>Query Parameter</th></tr></thead>
  <tbody>
    <tr><td>寫法</td><td><code>/events/1</code></td><td><code>/events?keyword=AI&amp;limit=5</code></td></tr>
    <tr><td>用途</td><td>指定<b>哪一筆</b>資源</td><td><b>篩選</b>、搜尋、排序、分頁</td></tr>
    <tr><td>FastAPI 怎麼分</td><td>網址裡有 <code>{ }</code> 的同名參數</td><td>其他簡單型態的參數</td></tr>
  </tbody>
</table>

<!--
【5 分鐘】
str | None = None 的意思：可以是字串，也可以是 None，預設是 None（沒給就不篩選）。有預設值的參數就是選填。
[e for e in events if ...] 是 list comprehension，等同 S3 寫過的 for 迴圈加 append。
多個 Query 用 & 連接。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">07</div>
  <h2>Request Body</h2>
  <div class="sec-sub">POST /events · 把資料放在請求裡送出</div>
</div>

<!--
【0 分鐘】
直接進入下一頁。
-->

---

<div class="page-title"><div class="pt-icon">📨</div><div><h2>Request Body：新增活動</h2><div class="pt-sub">資料太多放不進網址，就放在 Body 裡用 JSON 送出</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1.15fr 1fr;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">main.py（新增）</div></div>

```python
next_id = 3     # 下一個活動的編號


@app.post("/events")
def create_event(data: dict):
    global next_id
    event = {"id": next_id, **data}
    events.append(event)
    next_id += 1
    return event
```

</div>
<div>
<div class="code-window">
<div class="cw-bar"><div class="cw-title">送出的 Body（JSON）</div></div>

```json
{"name": "網頁設計工作坊", "date": "2027-01-22",
 "capacity": 20, "fee": 500}
```

</div>
<ul class="check-list" style="margin-top:10px;">
  <li><span class="ck">1</span><span><code>**data</code>：把 data 的內容展開，放進新的 dict</span></li>
  <li><span class="ck">2</span><span>要<b>修改</b>函式外的變數，要先寫 <code>global</code></span></li>
</ul>
</div>
</div>

<div class="tip-box" style="margin-top:12px;"><div class="tip-icon">🔁</div><div>C++ 的函式可以直接改全域變數；Python 不寫 <code>global</code> 的話，<code>next_id += 1</code> 會被當成區域變數而出錯。</div></div>

<!--
【5 分鐘】
瀏覽器網址列只能發 GET，POST 要等到第 10 單元用 Swagger UI 測試。現在先寫好程式。
編號由伺服器產生，不讓用戶端自己決定，避免重複。
-->

---

<div class="page-title"><div class="pt-icon">🐞</div><div><h2>練習：找出 AI 程式的 Bug</h2><div class="pt-sub">請 AI 寫「新增活動」，它常常這樣產生編號</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">AI 的寫法</div></div>

```python
@app.post("/events")
def create_event(data: dict):
    event = {"id": len(events) + 1, **data}
    events.append(event)
    return event
```

</div>
<div>
  <div class="mini-label">先自己想：照順序做這三件事</div>
  <ol class="num-list tight">
    <li><span>一開始有 1、2、3 號活動</span></li>
    <li><span>刪除 2 號活動</span></li>
    <li><span>新增一個活動，它是幾號？</span></li>
  </ol>
  <div class="code-window" style="margin-top:10px;" v-click>
<pre class="out"><span class="dim">剩下的編號</span>
[1, 3]
<span class="dim">新增後</span>
<span class="err">[1, 3, 3]   ← 編號重複了！</span></pre>
  </div>
</div>
</div>

<div class="tip-box" style="margin-top:12px;" v-click><div class="tip-icon">🎯</div><div>「資料筆數」不等於「最大編號」。只測「新增」不會發現，<b>要把刪除和新增組合起來測</b>。專案一學到的：Bug 常出現在功能和功能之間。</div></div>

<!--
【5 分鐘】
先讓學生自己推算 2 分鐘，再按出答案。這個結果我實際跑過：刪除 2 號後 len 是 2，新編號是 3，和原本的 3 號重複。
之後用 /events/3 查詢，只會找到第一個 3 號，第二個永遠查不到、也刪不掉。
如果時間允許，請學生把這段貼給 AI，問「這段程式有沒有問題」，看 AI 會不會自己發現；再告訴它刪除後新增的情境，看它怎麼修。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">08</div>
  <h2>Pydantic Schema</h2>
  <div class="sec-sub">定義資料格式 · 自動驗證</div>
</div>

<!--
【0 分鐘】
直接進入下一頁。
-->

---

<div class="page-title"><div class="pt-icon">🚧</div><div><h2>問題：<code>dict</code> 什麼都收</h2><div class="pt-sub">用 dict 接收 Body，送什麼都會被存進去</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">送出亂七八糟的 Body</div></div>

```json
{"capacity": "十", "hello": "world"}
```

<pre class="out"><span class="dim">回應 200</span>
<span class="err">{"id": 4,
 "capacity": "十",
 "hello": "world"}</span></pre>
</div>
<div>
  <ul class="check-list">
    <li><span class="ck">✗</span><span>沒有名稱、沒有日期也能新增</span></li>
    <li><span class="ck">✗</span><span>名額是文字「十」</span></li>
    <li><span class="ck">✗</span><span>多了一個不認識的欄位</span></li>
  </ul>
  <div class="tip-box" style="margin-top:12px;"><div class="tip-icon">💥</div><div>錯誤的資料存進去後，之後計算名額時才會出錯，而且很難追到源頭。</div></div>
</div>
</div>

<!--
【2 分鐘】
這是實際送出後的結果。專案一的 validator 模組就是在做這件事：檢查資料。FastAPI 搭配 Pydantic，可以把這些檢查寫成「資料格式的定義」，不用每個欄位手寫 if。
-->

---

<div class="page-title"><div class="pt-icon">📐</div><div><h2>用 Pydantic 定義資料格式</h2><div class="pt-sub">就像 C++ 的 struct，但會自動檢查</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1.5fr 1fr;">
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">main.py</div></div>

```python
from pydantic import BaseModel, Field

class EventIn(BaseModel):     # 新增、修改時送來的資料
    name: str = Field(min_length=1, max_length=50)
    date: str
    capacity: int = Field(gt=0)        # 大於 0
    fee: int = Field(default=0, ge=0)  # 選填，至少 0

class Event(EventIn):         # 回傳的資料：多一個 id
    id: int

@app.post("/events", response_model=Event)
def create_event(data: EventIn):
    global next_id
    event = {"id": next_id, **data.model_dump()}
    ...
```

</div>
<div>
<div class="code-window">
<div class="cw-bar"><div class="cw-title">C++ 對照</div></div>

```cpp
struct EventIn {
    string name;
    string date;
    int capacity;
    int fee = 0;
};
```

</div>
<div class="tip-box" style="margin-top:10px;"><div class="tip-icon">🧩</div><div><code>model_dump()</code>：把 Pydantic 物件轉回 dict。<code>Event</code> 繼承 <code>EventIn</code>，多一個 <code>id</code>。</div></div>
</div>
</div>

<!--
【5 分鐘】
gt 是 greater than，ge 是 greater or equal。和專案一的 is_valid_capacity、is_valid_fee 是同樣的規則，但用宣告的方式寫。
response_model=Event 告訴 FastAPI 回傳的格式，也會顯示在自動產生的文件上。
為什麼分成 EventIn 和 Event？新增時 id 由伺服器產生，用戶端不應該送 id；回傳時要有 id。
-->

---

<div class="page-title"><div class="pt-icon">🛡️</div><div><h2>資料錯了，自動回傳 422</h2><div class="pt-sub">函式根本不會被執行，錯誤的資料進不來</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1fr 1.25fr;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">送出</div></div>

```json
{
  "name": "",
  "date": "2027-01-22",
  "capacity": 0
}
```

</div>
<div class="code-window">
<div class="cw-bar"><div class="cw-title">回應 422（節錄）</div></div>
<pre class="out"><span class="err">{"detail": [
 {"loc": ["body", "name"],
  "msg": "String should have
          at least 1 character"},
 {"loc": ["body", "capacity"],
  "msg": "Input should be
          greater than 0"}
]}</span></pre>
</div>
</div>

<div class="grid grid-cols-2 gap-5" style="margin-top:14px;">
  <div class="tip-box"><div class="tip-icon">📍</div><div><code>loc</code> 指出錯在哪裡：<code>body</code> 裡的 <code>name</code>。一次列出<b>所有</b>錯誤。</div></div>
  <div class="tip-box"><div class="tip-icon">✍️</div><div><b>練習：</b>把 <code>create_event</code> 改成用 <code>EventIn</code>，再送一次「十」的那筆資料，看看回應。</div></div>
</div>

<!--
【3 分鐘】
這是實際的回應，我省略了一些欄位。422 代表「格式看得懂，但內容不符合規則」。
注意 Pydantic 會把 "30" 這種數字字串轉成 30，但「十」轉不了就會擋下。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">09</div>
  <h2>狀態碼與錯誤處理</h2>
  <div class="sec-sub">200 · 201 · 204 · 404 · 422 · PUT 與 DELETE · Health Check</div>
</div>

<!--
【0 分鐘】
直接進入下一頁。
-->

---

<div class="page-title"><div class="pt-icon">🚦</div><div><h2>狀態碼：告訴對方「結果如何」</h2><div class="pt-sub">S1 學過的狀態碼，現在由你來決定要回傳哪一個</div></div></div>
<div class="title-underline"></div>

<table class="cmp" style="margin-top:8px;">
  <thead><tr><th style="width:90px;">狀態碼</th><th>意思</th><th>活動管理 API 什麼時候用</th></tr></thead>
  <tbody>
    <tr><td><b>200</b></td><td>OK，成功</td><td>查詢、修改成功</td></tr>
    <tr><td><b>201</b></td><td>Created，已建立</td><td>新增活動成功</td></tr>
    <tr><td><b>204</b></td><td>No Content，成功但沒有內容</td><td>刪除成功</td></tr>
    <tr><td><b>400</b></td><td>Bad Request，請求有問題</td><td>違反規則，例如名額改得比已報名人數少</td></tr>
    <tr><td><b>404</b></td><td>Not Found，找不到</td><td>活動編號不存在</td></tr>
    <tr><td><b>422</b></td><td>資料格式不符</td><td>Pydantic 自動處理</td></tr>
    <tr><td><b>500</b></td><td>伺服器錯誤</td><td>程式出錯了，<b>永遠不該是故意回傳的</b></td></tr>
  </tbody>
</table>

<!--
【3 分鐘】
2 開頭是成功，4 開頭是用戶端的問題，5 開頭是伺服器的問題。
如果 API 回傳 500，代表程式有沒處理到的錯誤，例如專案一那種 KeyError。
今天的程式用不到 400，作業的規格書如果有自己設計的規則可以用它。
-->

---

<div class="page-title"><div class="pt-icon">🚫</div><div><h2>找不到就回傳 404</h2><div class="pt-sub">用 HTTPException 中斷函式，並回傳錯誤</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1.5fr 1fr;">
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">main.py</div></div>

```python
from fastapi import FastAPI, HTTPException

def find_event(event_id: int):
    for event in events:
        if event["id"] == event_id:
            return event
    raise HTTPException(status_code=404,
                        detail="找不到這個活動")

@app.get("/events/{event_id}", response_model=Event)
def get_event(event_id: int):
    return find_event(event_id)

# 新增成功改回傳 201
@app.post("/events", response_model=Event, status_code=201)
```

</div>
<div>
<div class="code-window">
<div class="cw-bar"><div class="cw-title">GET /events/99</div></div>
<pre class="out"><span class="dim">回應 404</span>
<span class="err">{"detail": "找不到這個活動"}</span></pre>
</div>
<div class="tip-box" style="margin-top:10px;"><div class="tip-icon">🔁</div><div><code>raise</code> 就像 C++ 的 <code>throw</code>：函式立刻中斷，FastAPI 接住後轉成錯誤回應。</div></div>
</div>
</div>

<!--
【3 分鐘】
把「找活動」寫成一個共用函式 find_event，查詢、修改、刪除都會用到，這是 S3 學到的：重複的程式寫成函式。
POST 加上 status_code=201，新增成功時回傳 201。
-->

---

<div class="page-title"><div class="pt-icon">✏️</div><div><h2>完成 PUT 與 DELETE</h2><div class="pt-sub">有了 find_event，最後兩支 API 都很短</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1.25fr 1fr;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">main.py</div></div>

```python
@app.put("/events/{event_id}", response_model=Event)
def update_event(event_id: int, data: EventIn):
    event = find_event(event_id)
    event.update(data.model_dump())
    return event


@app.delete("/events/{event_id}", status_code=204)
def delete_event(event_id: int):
    event = find_event(event_id)
    events.remove(event)
```

</div>
<div>
  <ul class="check-list">
    <li><span class="ck">1</span><span>PUT 同時有 Path（哪一筆）和 Body（新內容）</span></li>
    <li><span class="ck">2</span><span><code>event.update(...)</code>：用新的值覆蓋 dict 的欄位</span></li>
    <li><span class="ck">3</span><span>DELETE 成功回傳 204，函式不用 <code>return</code></span></li>
    <li><span class="ck">4</span><span>編號不存在：兩支都會回傳 404</span></li>
  </ul>
</div>
</div>

<!--
【2 分鐘】
五支 API 到這裡全部完成。
event 是 list 裡那個 dict 本身（S3 講過的「傳參考」），所以改 event 就是改 list 裡的資料。
-->

---

<div class="page-title"><div class="pt-icon">🥊</div><div><h2>挑戰 AI：錯誤也回 200？</h2><div class="pt-sub">AI 常寫出「看起來有處理錯誤」的程式</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">AI 常見的寫法</div></div>

```python
@app.delete("/events/{event_id}")
def delete_event(event_id: int):
    for event in events:
        if event["id"] == event_id:
            events.remove(event)
            return {"message": "刪除成功"}
    return {"error": "找不到活動"}
```

</div>
<div>
  <div class="mini-label">問自己，也問 AI</div>
  <ul class="check-list">
    <li><span class="ck">1</span><span>找不到時，狀態碼是多少？</span></li>
    <li><span class="ck">2</span><span>前端要怎麼判斷成功或失敗？要比對中文字嗎？</span></li>
    <li><span class="ck">3</span><span>邊走訪 list 邊刪除，安全嗎？</span></li>
  </ul>
  <div class="tip-box" style="margin-top:10px;"><div class="tip-icon">🎯</div><div>錯誤要用<b>狀態碼</b>表達。回傳 200 加上錯誤訊息，等於告訴對方「成功了」。</div></div>
</div>
</div>

<!--
【2 分鐘】
答案：1. 200，因為沒有指定。2. 前端只能比對文字，訊息一改就壞。3. 這段剛好在刪除後立刻 return，所以沒出錯；但如果拿掉 return 繼續走訪，邊走訪邊刪除會跳過元素，和 C++ 在迴圈裡 erase vector 的問題一樣。
這是規格書要寫清楚「錯誤時回傳什麼」的原因。
-->

---

<div class="page-title"><div class="pt-icon">💓</div><div><h2>Health Check：API 的心跳</h2><div class="pt-sub">一支專門回答「你還活著嗎？」的 API，設計 API 時就該加上</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-3 gap-4" style="margin-top:6px;">
  <div class="card"><div class="card-icon tint-indigo">🩺</div><h3>監控程式</h3><p>定期呼叫，沒回應就通知工程師。</p></div>
  <div class="card"><div class="card-icon tint-cyan">⚖️</div><h3>負載平衡器</h3><p>服務開好幾台時，自動避開不健康的那台。</p></div>
  <div class="card"><div class="card-icon tint-green">🐳</div><h3>Docker／Kubernetes</h3><p>容器不健康就自動重啟（S10 會用到 Docker）。</p></div>
  <div class="card"><div class="card-icon tint-amber">🚀</div><h3>部署之後</h3><p>新版上線先打 <code>/health</code>，確認啟動成功。</p></div>
  <div class="card"><div class="card-icon tint-rose">🐞</div><h3>自己除錯</h3><p><code>/health</code> 正常，就先查自己的程式，不是伺服器掛了。</p></div>
  <div class="card"><div class="card-icon tint-slate">🔌</div><h3>確認網路通不通</h3><p>防火牆、Port 設好了沒，打一支最簡單的 API 最快。</p></div>
</div>

<!--
【3 分鐘】
類比：醫院的生命徵象監測器。病人不用開口，機器每隔幾秒量一次心跳，異常就響警報。
程式在你電腦上跑時，你自己就看得到；上線後放在別人的機房，你看不到它，只能靠 Health Check 來知道它的狀態。
所以業界的習慣是：開新的 API 專案，第一支就寫 /health。
-->

---

<div class="page-title"><div class="pt-icon">🏷️</div><div><h2>常見的健康檢查路徑</h2><div class="pt-sub">名稱沒有強制標準，但這幾個大家一看就懂</div></div></div>
<div class="title-underline"></div>

<table class="cmp" style="margin-top:6px;">
  <thead><tr><th style="width:150px;">路徑</th><th>慣用意思</th><th>常見回應</th></tr></thead>
  <tbody>
    <tr><td><code>/health</code></td><td>最通用：服務是否正常</td><td><code>{"status": "ok"}</code></td></tr>
    <tr><td><code>/healthz</code></td><td>Google 與 Kubernetes 的習慣，多一個 z 避免和一般網址撞名</td><td><code>ok</code></td></tr>
    <tr><td><code>/ping</code></td><td>最陽春：只證明程式活著</td><td><code>pong</code></td></tr>
    <tr><td><code>/heartbeat</code></td><td>心跳：給監控系統定期呼叫</td><td><code>{"status": "ok"}</code></td></tr>
    <tr><td><code>/live</code>、<code>/livez</code></td><td><b>存活</b>：程式有沒有卡死，失敗就重新啟動</td><td>200 或 503</td></tr>
    <tr><td><code>/ready</code>、<code>/readyz</code></td><td><b>就緒</b>：能不能接客（資料庫連上了沒）</td><td>200 或 503</td></tr>
    <tr><td><code>/status</code></td><td>常帶更多資訊（版本、相依服務），通常要登入才能看</td><td>詳細 JSON</td></tr>
  </tbody>
</table>

<div class="tip-box" style="margin-top:12px;"><div class="tip-icon">📌</div><div>一個團隊選一種，<b>寫進 API 規格書</b>，所有服務都用同一個名字，監控設定才好統一。</div></div>

<!--
【3 分鐘】
z 結尾的說法來自 Google 內部的慣例，Kubernetes 沿用下來，Kubernetes 本身的 API Server 就提供 /livez 和 /readyz。
Spring Boot（Java）用 /actuator/health，ASP.NET Core 常用 /health，所以各語言的名字大同小異。
-->

---

<div class="page-title"><div class="pt-icon">🛠️</div><div><h2>實作：加上 <code>GET /health</code></h2><div class="pt-sub">三行程式，卻是上線後最常被呼叫的 API</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:6px;align-items:start;grid-template-columns:1.2fr 1fr;">
<div>
<div class="code-window">
<div class="cw-bar"><div class="cw-title">main.py</div></div>

```python
@app.get("/health")
def health():
    return {"status": "ok"}
```

</div>
<div class="code-window" style="margin-top:10px;">
<div class="cw-bar"><div class="cw-title">GET /health</div></div>
<pre class="out"><span class="dim">HTTP/1.1 200 OK
content-type: application/json</span>
<span class="ok">{"status":"ok"}</span></pre>
</div>
</div>
<div>
  <div class="mini-label">設計原則</div>
  <ul class="check-list">
    <li><span class="ck">1</span><span><b>快</b>：不做複雜運算，毫秒內回應</span></li>
    <li><span class="ck">2</span><span><b>不用登入</b>：監控程式沒有帳號</span></li>
    <li><span class="ck">3</span><span><b>不洩漏資訊</b>：不放版本號、資料庫位址、金鑰</span></li>
    <li><span class="ck">4</span><span><b>用狀態碼說話</b>：正常 200，異常 503</span></li>
    <li><span class="ck">5</span><span><b>不改資料</b>：只能是 GET</span></li>
  </ul>
</div>
</div>

<!--
【3 分鐘】
回應是實際執行的結果。
版本號為什麼不能公開？攻擊者知道你用哪個版本，就能直接查那個版本有哪些已知漏洞（S7 會再談資訊安全）。
加好之後打開 Swagger UI，會看到多了一支 /health，請大家測試一次。
-->

---

<div class="page-title"><div class="pt-icon">🔬</div><div><h2>淺層檢查 vs 深層檢查</h2><div class="pt-sub">「程式還活著」和「可以正常服務」是兩件事</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:4px;align-items:start;grid-template-columns:1.25fr 1fr;">
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">main.py（S6 加上資料庫後）</div></div>

```python
from fastapi import Response

@app.get("/ready")
def ready(response: Response):
    try:
        check_database()    # 例如查詢 SELECT 1
    except Exception:
        response.status_code = 503
        return {"status": "unavailable"}
    return {"status": "ok"}
```

</div>
<div>
<table class="cmp mini">
  <thead><tr><th>情況</th><th>/health</th><th>/ready</th></tr></thead>
  <tbody>
    <tr><td>一切正常</td><td><b>200</b></td><td><b>200</b></td></tr>
    <tr><td>資料庫連不上</td><td><b>200</b></td><td><b>503</b></td></tr>
    <tr><td>程式卡死</td><td>沒有回應</td><td>沒有回應</td></tr>
  </tbody>
</table>
<div class="tip-box" style="margin-top:10px;"><div class="tip-icon">🚦</div><div><b>503 Service Unavailable</b>：暫時無法服務，等一下再來。和 500「程式出錯」不同。</div></div>
</div>
</div>

<div class="tip-box" style="margin-top:10px;"><div class="tip-icon">⚠️</div><div>深層檢查不要太重：監控每幾秒呼叫一次，如果每次都跑大量查詢，<b>健康檢查反而會把伺服器拖垮</b>。</div></div>

<!--
【3 分鐘】
今天資料還存在 list 裡，所以只需要 /health。S6 加上資料庫後，可以再加一支 /ready 檢查資料庫。
表格是我實際執行的結果：用一個假的 check_database 模擬資料庫連不上，/health 仍是 200，/ready 回 503。
Kubernetes 的用法：liveness 失敗就重啟容器；readiness 失敗就暫時不送流量過來，但不重啟。資料庫暫時斷線時重啟後端也沒用，所以兩者要分開。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">10</div>
  <h2>Swagger UI</h2>
  <div class="sec-sub">測試五支 API · 作業：API 規格書</div>
</div>

<!--
【0 分鐘】
直接進入下一頁。
-->

---

<div class="page-title"><div class="pt-icon">📖</div><div><h2>Swagger UI：自動產生的 API 文件</h2><div class="pt-sub">打開 <code>127.0.0.1:8000/docs</code>，每一支 API 都能直接測試</div></div></div>
<div class="title-underline"></div>

<div class="flow" style="margin-top:18px;">
  <div class="step"><span class="s-icon">📂</span><div class="s-label">展開</div><div class="s-desc">點一支 API</div></div>
  <div class="arrow">→</div>
  <div class="step"><span class="s-icon">🖊️</span><div class="s-label">Try it out</div><div class="s-desc">進入編輯模式</div></div>
  <div class="arrow">→</div>
  <div class="step"><span class="s-icon">⌨️</span><div class="s-label">填參數</div><div class="s-desc">Path、Query、Body</div></div>
  <div class="arrow">→</div>
  <div class="step"><span class="s-icon">🚀</span><div class="s-label">Execute</div><div class="s-desc">送出請求</div></div>
  <div class="arrow">→</div>
  <div class="step"><span class="s-icon">👀</span><div class="s-label">看回應</div><div class="s-desc">狀態碼與內容</div></div>
</div>

<div class="grid grid-cols-2 gap-5" style="margin-top:18px;">
  <div class="tip-box"><div class="tip-icon">📐</div><div>下方 <b>Schemas</b> 會列出 <code>EventIn</code> 和 <code>Event</code> 的欄位與限制，這就是 Pydantic 定義的格式。</div></div>
  <div class="tip-box"><div class="tip-icon">📋</div><div>回應區有 <b>Curl</b> 指令，代表同一個請求用終端機也能送出。</div></div>
</div>

<!--
【3 分鐘】
現場示範：展開 POST /events，Try it out，Body 已經有範例，修改內容後 Execute，看到 201 和新的活動。再用 GET /events 確認真的新增了。
Swagger UI 是從程式自動產生的，所以程式改了文件就跟著改。但它只寫得出「格式」，寫不出「這支 API 的用途、規則與錯誤情況」，這就是今天作業要你補上的。
-->

---

<div class="page-title"><div class="pt-icon">🧪</div><div><h2>實作：用 Swagger UI 測試五支 API</h2><div class="pt-sub">不只測成功，每支 API 都要測「失敗的情況」</div></div></div>
<div class="title-underline"></div>

<table class="cmp dense" style="margin-top:4px;">
  <thead><tr><th>API</th><th>成功的情況</th><th>失敗的情況</th></tr></thead>
  <tbody>
    <tr><td><code>GET /events</code></td><td>全部、<code>keyword=AI</code>、<code>limit=1</code></td><td><code>limit=abc</code> → 422</td></tr>
    <tr><td><code>GET /events/{id}</code></td><td>1 號 → 200</td><td>99 號 → 404、<code>abc</code> → 422</td></tr>
    <tr><td><code>POST /events</code></td><td>正確資料 → 201，再用 GET 確認</td><td>名稱空白、名額 0、名額「十」→ 422</td></tr>
    <tr><td><code>PUT /events/{id}</code></td><td>修改 1 號 → 200，再用 GET 確認</td><td>99 號 → 404、少了必填欄位 → 422</td></tr>
    <tr><td><code>DELETE /events/{id}</code></td><td>刪除 2 號 → 204</td><td>再刪一次 2 號 → 404</td></tr>
  </tbody>
</table>

<div class="tip-box" style="margin-top:12px;"><div class="tip-icon">🔗</div><div><b>組合測試：</b>刪除 2 號 → 新增一筆 → 查詢全部。新活動的編號是多少？有沒有重複？</div></div>

<!--
【5 分鐘】
這張表我在完整程式上全部實際測過，結果都和表上一致：刪除 2 號後再新增，新活動是 4 號，不會重複。
提醒：伺服器重新啟動或程式存檔自動重新載入，資料會回到初始的 2 筆。如果測到一半資料不見，就是這個原因。
-->

---

<div class="page-title"><div class="pt-icon">🤖</div><div><h2>練習：請 AI 列測試案例，你來補</h2><div class="pt-sub">AI 很會列「常見情況」，但它不知道你的規格</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
<div>
  <div class="chat">
    <div class="me"><div class="who">你</div>這是我的 PUT /events/{event_id}（附上程式）。請列出應該測試的情況，每一個寫出預期的狀態碼。先不要改程式。</div>
  </div>
  <div class="tip-box" style="margin-top:10px;"><div class="tip-icon">✍️</div><div>拿到清單後，<b>每一個都到 Swagger UI 實際送一次</b>，結果和 AI 說的一樣嗎？</div></div>
</div>
<div>
  <div class="mini-label">AI 常漏掉的，你來想</div>
  <ul class="check-list">
    <li><span class="ck">?</span><span>修改後，再查詢一次，資料真的變了嗎？</span></li>
    <li><span class="ck">?</span><span>Body 裡放了 <code>id</code>，編號會被改掉嗎？</span></li>
    <li><span class="ck">?</span><span>修改失敗時，原本的資料有沒有被改到？</span></li>
  </ul>
</div>
</div>

<!--
【2 分鐘】
這三個問題的答案：會變；不會，因為 EventIn 沒有 id 欄位，Pydantic 預設會忽略多出來的欄位；資料格式錯誤時，422 在進入函式前就擋下，所以不會改到。
最後一個就是專案一 B05 的觀念：失敗時不能改到任何資料。
-->

---

<div class="page-title"><div class="pt-icon">📝</div><div><h2>課後作業：撰寫 API 規格書</h2><div class="pt-sub">規格書是前端和後端的「合約」，先寫清楚，大家才能分工</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
<div>
  <div class="mini-label">一、完成程式</div>
  <ul class="check-list">
    <li><span class="ck">1</span><span>完成今天的五支 API</span></li>
    <li><span class="ck">2</span><span>用 Swagger UI 測過每支 API 的成功與失敗情況</span></li>
  </ul>
  <div class="mini-label" style="margin-top:12px;">二、撰寫 <code>API_SPEC.md</code></div>
  <ul class="check-list">
    <li><span class="ck">1</span><span><b>總覽表：</b>所有 API 的 Method、網址、用途</span></li>
    <li><span class="ck">2</span><span><b>資料模型：</b>每個欄位的型態、必填、限制</span></li>
    <li><span class="ck">3</span><span><b>每支 API 一節：</b>參數、Body、所有可能的回應</span></li>
  </ul>
</div>
<div>
  <div class="mini-label">三、自己設計一個新資源</div>
  <div class="card"><p>為<b>參與者</b> <code>/participants</code> 寫出完整規格（至少查詢列表、查詢單筆、新增、刪除）。<b>先寫規格，不用寫程式。</b></p></div>
  <div class="tip-box" style="margin-top:10px;"><div class="tip-icon">⚖️</div><div><b>規格要和程式一致：</b>規格裡寫的每個回應，都要在 Swagger UI 實際送出確認過。</div></div>
</div>
</div>

<!--
【2 分鐘】
作業的重點在規格書，不是程式。今天的程式上課已經寫完了。
第三部分是「先設計、後實作」：真實工作中，前後端會先講好規格再分頭開發。
繳交方式與期限：（請依實際安排補上）
-->

---

<div class="page-title"><div class="pt-icon">📄</div><div><h2>規格書範例：一支 API 要寫什麼</h2><div class="pt-sub">每一支 API 都照這個格式寫，「失敗時」和「成功時」一樣重要</div></div></div>
<div class="title-underline"></div>

<div class="card" style="margin-top:4px;padding:12px 18px;">
  <h3 style="margin:0 0 4px;">查詢單筆活動　<code>GET /events/{event_id}</code></h3>
  <p style="margin:0 0 6px;">用途：取得一個活動的完整資料，給活動詳情頁使用。</p>
  <div class="grid gap-4" style="grid-template-columns:1fr 1.9fr;align-items:start;">
  <table class="cmp mini">
    <thead><tr><th>Path 參數</th><th>型態</th><th>必填</th></tr></thead>
    <tbody><tr><td><code>event_id</code></td><td>int</td><td>是</td></tr></tbody>
  </table>
  <table class="cmp mini">
    <thead><tr><th style="white-space:nowrap;">狀態碼</th><th style="white-space:nowrap;">情況</th><th>回應範例</th></tr></thead>
    <tbody>
      <tr><td>200</td><td>成功</td><td><code>{"id": 1, "name": "Python 入門工作坊", ...}</code></td></tr>
      <tr><td>404</td><td>活動不存在</td><td><code>{"detail": "找不到這個活動"}</code></td></tr>
      <tr><td>422</td><td>event_id 不是整數</td><td><code>{"detail": [...]}</code></td></tr>
    </tbody>
  </table>
  </div>
</div>

<div class="tip-box" style="margin-top:12px;"><div class="tip-icon">🤖</div><div><b>AI 使用規則：</b>規格書要自己寫。寫完可以請 AI <b>檢查漏了哪些情況</b>，但每一條建議都要自己到 Swagger UI 驗證，並在文件最後註明 AI 協助了哪裡。</div></div>

<!--
【2 分鐘】
有 Body 的 API（POST、PUT）還要多一個「Request Body」表格，列出每個欄位的型態、必填、限制和範例。
Swagger UI 可以幫你確認格式，但「用途」和「什麼情況回傳什麼」要你自己寫，這也是最能看出你懂不懂的地方。
-->

---

<div class="page-title"><div class="pt-icon">✅</div><div><h2>驗收標準</h2><div class="pt-sub">今天結束時，你應該能做到這些</div></div></div>
<div class="title-underline"></div>

<ul class="check-list" style="margin-top:12px;">
  <li><span class="ck">1</span><span>能說明 <b>API 的用途</b>，以及為什麼前端不直接存取資料</span></li>
  <li><span class="ck">2</span><span>能說出 <b>GET、POST、PUT、DELETE</b> 的差異，以及為什麼不能用 GET 刪資料</span></li>
  <li><span class="ck">3</span><span>能用 FastAPI 建立基本的 API，並說明每一行在做什麼</span></li>
  <li><span class="ck">4</span><span>能用 <b>Swagger UI</b> 測試 API 的成功與失敗情況</span></li>
  <li><span class="ck">5</span><span>能正確回傳 <b>201、204、404、422</b> 等狀態碼</span></li>
  <li><span class="ck">6</span><span>能寫出一份別人看得懂、和程式一致的 <b>API 規格書</b></span></li>
</ul>

<!--
【1 分鐘】
-->

---
layout: center
class: end-slide
---

<div style="position:relative;z-index:2;">
  <div style="font-size:72px;line-height:1.2;margin-bottom:12px;">🔌</div>
  <h1 style="font-size:48px;line-height:1.3;">先講好規格，<br>再寫程式</h1>
  <p style="margin-top:20px;">API 是合約 · 錯誤也要有規格 · 寫了就要測</p>
</div>

<!--
【0 分鐘】
開放提問。
-->

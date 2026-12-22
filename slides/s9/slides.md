---
theme: default
title: Vue 與 FastAPI 前後端整合
info: |
  2027 冬季營 S9
  第九堂課：前後端分離、Axios、JSON、CRUD 串接、CORS、Loading 與錯誤處理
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
  <div class="cover-badge">🏕️ 2027 冬季營 · 第九堂課 · 前端開發</div>
  <h1>Vue 與 FastAPI<br>前後端整合</h1>
  <div class="cover-sub">假資料退場，網站第一次真的會動</div>
  <div class="cover-meta">
    <div class="m-chip">📡 Axios</div>
    <div class="m-chip">📦 JSON</div>
    <div class="m-chip">🔁 GET · POST · PUT · DELETE</div>
    <div class="m-chip">🚧 CORS</div>
  </div>
</div>

<!--
【1 分鐘】
S4 到 S6 做了後端，S8 做了前端，今天把兩邊接起來：S8 的假資料換成 S6 的資料庫。
今天結束時，在網頁上新增的活動會真的寫進 SQLite，重新整理、重開伺服器都還在。
-->

---

<div class="page-title"><div class="pt-icon">🗺️</div><div><h2>今日課程地圖</h2><div class="pt-sub">第一節：前後端溝通　第二節：完整功能整合</div></div></div>
<div class="title-underline"></div>

<table class="cmp dense xs" style="margin-top:4px;">
  <thead><tr><th>單元</th><th>內容</th><th>🤖 AI 協作</th><th style="width:56px;">分鐘</th></tr></thead>
  <tbody>
    <tr><td><b>1　前後端分離架構</b></td><td>兩個伺服器、誰負責什麼</td><td></td><td>12</td></tr>
    <tr><td><b>2　HTTP Client 與 Axios</b></td><td>fetch vs Axios、async/await</td><td>AI 忘了 await</td><td>15</td></tr>
    <tr><td><b>3　JSON 資料傳遞</b></td><td>三種語言的對照、Content-Type、422</td><td>AI 編的測試資料</td><td>20</td></tr>
    <tr><td><b>4　GET、POST、PUT、DELETE</b></td><td>四個 Method 的 Axios 寫法</td><td></td><td>20</td></tr>
    <tr><td><b>5　CORS</b></td><td>被擋的樣子、預檢請求</td><td>AI 叫你全部開放</td><td>15</td></tr>
    <tr class="rest"><td>休息</td><td></td><td></td><td>10</td></tr>
    <tr><td><b>6　Vue 呼叫 FastAPI</b></td><td>api.js、攔截器、登入登出</td><td></td><td>20</td></tr>
    <tr><td><b>7　回傳資料與畫面更新</b></td><td>列表、搜尋、刪除、詳細頁</td><td>AI 先改畫面再呼叫 API</td><td>20</td></tr>
    <tr><td><b>8　表單資料提交</b></td><td>新增、編輯</td><td></td><td>15</td></tr>
    <tr><td><b>9　Loading、錯誤與回饋</b></td><td>三種狀態、錯誤訊息、提示</td><td>AI 只寫 console.log</td><td>15</td></tr>
    <tr><td><b>10　整合測試、作業</b></td><td>測試清單、F12 Network</td><td></td><td>15</td></tr>
  </tbody>
</table>

<!--
【2 分鐘】
課堂實作：活動管理網站前後端串接。列表從資料庫來、新增會寫入資料庫、可以修改和刪除，並且在畫面上顯示每個操作的結果。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">01</div>
  <h2>前後端分離架構</h2>
  <div class="sec-sub">兩個伺服器，各做各的事</div>
</div>

<!--
【0 分鐘】
直接進入下一頁。
-->

---

<div class="page-title"><div class="pt-icon">🧩</div><div><h2>手上已經有兩塊拼圖</h2><div class="pt-sub">今天的工作：把它們接起來</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:10px;">
  <div class="card"><div class="card-icon tint-green">🖼️</div><h3>S8：Vue 前端（event-web）</h3><p>有列表、詳細、新增、編輯四個頁面，但資料寫死在 <code>events.js</code>。<b>重新整理，新增的活動就不見了。</b></p></div>
  <div class="card"><div class="card-icon tint-indigo">⚙️</div><h3>S6：FastAPI 後端（event-api）</h3><p>資料存在 SQLite，有登入、有權限檢查。但只能在 <b>Swagger UI</b> 操作，一般使用者不會用。</p></div>
</div>

<div class="tip-box" style="margin-top:14px;"><div class="tip-icon">🔌</div><div>做法：把 <code>events.js</code> 裡的 <code>addEvent</code>、<code>removeEvent</code>……換成<b>呼叫 API</b>。畫面幾乎不用改。</div></div>

<!--
【4 分鐘】
S8 最後一頁講過：假資料的四個函式剛好對應 CRUD，就是為了今天換掉。
請學生確認兩個專案都在手邊、都能啟動。建議放在同一個資料夾，例如 event-app 底下的 backend 和 frontend，S10 做 Docker 會用到這個結構。
-->

---

<div class="page-title"><div class="pt-icon">🏗️</div><div><h2>今天的架構：兩個伺服器</h2><div class="pt-sub">前端和後端是<b>兩個獨立的程式</b>，只靠 HTTP 和 JSON 溝通</div></div></div>
<div class="title-underline"></div>

<div class="arch" style="margin-top:18px;grid-template-columns:1fr auto 1fr auto 1fr auto 0.8fr;">
  <div class="box front"><div class="bi">⚡</div><div class="bt">Vite 開發伺服器</div><div class="bd">localhost:5173<br>只送出 HTML、JS、CSS</div></div>
  <div class="ar">① 載入網頁<br><span class="big">→</span></div>
  <div class="box front"><div class="bi">🖥️</div><div class="bt">瀏覽器</div><div class="bd">執行 Vue 的程式<br>顯示畫面、處理點擊</div></div>
  <div class="ar">② 呼叫 API<br><span class="big">⇄</span><br>JSON</div>
  <div class="box back"><div class="bi">🐍</div><div class="bt">FastAPI</div><div class="bd">127.0.0.1:8000<br>檢查、權限、規則</div></div>
  <div class="ar">SQL<br><span class="big">⇄</span></div>
  <div class="box db"><div class="bi">🗄️</div><div class="bt">SQLite</div><div class="bd">events.db</div></div>
</div>

<div class="tip-box" style="margin-top:22px;"><div class="tip-icon">💡</div><div>網頁載入後，<b>瀏覽器直接呼叫 FastAPI</b>，不經過 Vite。所以要開兩個終端機，兩個都要在跑。</div></div>

<!--
【4 分鐘】
重點：Vite 只是把前端的檔案送給瀏覽器；真正呼叫 API 的是瀏覽器裡的 JavaScript。
這也是第 5 單元 CORS 出現的原因：網頁來自 5173，API 在 8000，對瀏覽器來說是兩個不同的網站。
-->

---

<div class="page-title"><div class="pt-icon">🤝</div><div><h2>前端和後端各負責什麼</h2><div class="pt-sub">S1 說過的分工，今天真的要寫出來</div></div></div>
<div class="title-underline"></div>

<table class="cmp" style="margin-top:8px;">
  <thead><tr><th></th><th>前端（Vue）</th><th>後端（FastAPI）</th></tr></thead>
  <tbody>
    <tr><td><b>資料</b></td><td>暫存在 <code>ref</code>，重新整理就沒了</td><td>存在資料庫，是唯一的正本</td></tr>
    <tr><td><b>檢查</b></td><td>為了<b>體驗</b>：馬上提示哪裡填錯</td><td>為了<b>安全</b>：一定要再檢查一次</td></tr>
    <tr><td><b>權限</b></td><td>可以把按鈕藏起來</td><td>真正決定能不能做</td></tr>
    <tr><td><b>畫面</b></td><td>全部由它負責</td><td>完全不管畫面，只回 JSON</td></tr>
  </tbody>
</table>

<div class="tip-box" style="margin-top:12px;"><div class="tip-icon">🔁</div><div>好處：同一組 API，以後可以同時給網站、手機 App、LINE Bot 使用。</div></div>

<div class="fun-fact" style="margin-top:10px;"><div class="ff-icon">😂</div><div>AI 時代，工程師都在擔心失業，網路上已經想好退路了：<b>前端</b>轉<b>前台</b>，<b>後端</b>轉<b>後廚</b>。</div></div>

<!--
【4 分鐘】
S8 第 7 單元講過「前端檢查、後端也要檢查」，今天會實際看到：前端沒擋住的錯誤，後端會回 422；沒權限的操作，後端會回 403。
笑話接一句：AI 會寫程式，但看得懂程式、知道前後端怎麼分工、會檢查 AI 對不對的人，才不會被取代，這正是這門課要練的能力。
-->

---

<div class="page-title"><div class="pt-icon">🎯</div><div><h2>今天要做出的網站</h2><div class="pt-sub">外觀和 S8 差不多，但每個操作都會打到後端</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1.15fr 1fr;">
  <img src="/images/s9/app-list.png" class="shot" alt="登入後的活動列表">
  <ul class="check-list">
    <li><span class="ck">1</span><span>列表從<b>資料庫</b>讀取，可以搜尋</span></li>
    <li><span class="ck">2</span><span>新增活動，寫入資料庫</span></li>
    <li><span class="ck">3</span><span>修改、刪除活動</span></li>
    <li><span class="ck">4</span><span>登入、登出（S5 的 JWT）</span></li>
    <li><span class="ck">5</span><span>每個操作都顯示結果：成功、失敗、載入中</span></li>
  </ul>
</div>

<!--
【0 分鐘】
（包含在第 1 單元的時間內）截圖是今天完成的程式實際執行的畫面：登入後上方出現綠色的提示訊息。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">02</div>
  <h2>HTTP Client 與 Axios</h2>
  <div class="sec-sub">讓 JavaScript 送出 HTTP 請求</div>
</div>

<!--
【0 分鐘】
直接進入下一頁。
-->

---

<div class="page-title"><div class="pt-icon">📡</div><div><h2>fetch 還是 Axios？</h2><div class="pt-sub">都是「HTTP Client」：用程式送出請求、拿回回應</div></div></div>
<div class="title-underline"></div>

<table class="cmp" style="margin-top:8px;">
  <thead><tr><th></th><th>fetch（S5 用過）</th><th>Axios（今天用）</th></tr></thead>
  <tbody>
    <tr><td><b>安裝</b></td><td>瀏覽器內建</td><td><code>npm install axios</code></td></tr>
    <tr><td><b>送 JSON</b></td><td>自己 <code>JSON.stringify</code>、自己設 Content-Type</td><td>直接給物件</td></tr>
    <tr><td><b>讀回應</b></td><td>再 <code>await res.json()</code> 一次</td><td><code>res.data</code> 就是了</td></tr>
    <tr><td><b>404、500</b></td><td><b>不算錯誤</b>，要自己檢查 <code>res.ok</code></td><td>自動丟出錯誤，進 <code>catch</code></td></tr>
    <tr><td><b>共用設定</b></td><td>每次都要寫一遍</td><td><code>axios.create</code>、攔截器</td></tr>
  </tbody>
</table>

<div class="tip-box" style="margin-top:12px;"><div class="tip-icon">💡</div><div>fetch 完全做得到，只是要多寫幾行。Axios 是把常用的部分包好的<b>程式庫</b>，就像 C++ 用 STL 不用自己寫 linked list。</div></div>

<!--
【4 分鐘】
最容易踩到的是第四列：fetch 收到 404 或 500 也算「成功拿到回應」，不會進 catch。Axios 預設只要狀態碼不是 2xx 就當作錯誤，錯誤處理比較直覺。
-->

---

<div class="page-title"><div class="pt-icon">🚀</div><div><h2>安裝 Axios，送出第一個請求</h2><div class="pt-sub">先在 HomeView 試試看，第 6 單元再整理成共用設定</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-4" style="margin-top:6px;align-items:start;grid-template-columns:1fr 1.2fr;">
<div>
<div class="code-window">
<div class="cw-bar"><div class="cw-title">終端機（frontend 資料夾）</div></div>
<pre class="out"><span class="dim">$</span> npm install axios
<span class="dim">$</span> npm ls axios
└── <span class="ok">axios@1.22.0</span></pre>
</div>
<div class="code-window sm xs" style="margin-top:10px;">
<div class="cw-bar"><div class="cw-title">backend/main.py：先加 CORS（S5 學過）</div></div>

```python
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)
```

</div>
</div>
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">src/views/HomeView.vue（暫時的測試）</div></div>

```js
import axios from 'axios'
import { onMounted } from 'vue'

onMounted(async () => {
  const res = await axios.get(
    'http://127.0.0.1:8000/events')
  console.log(res.status, res.data)
})
```

<pre class="out" style="margin:0;padding:8px 16px;border-top:1px solid #334155;"><span class="dim">Console：</span>200 (3) [{…}, {…}, {…}]</pre>
</div>
</div>

<!--
【5 分鐘】
加 CORS 那段先照打，第 5 單元再解釋細節。S5 的 origin 是 Live Server 的 127.0.0.1:5500，今天改成 Vite 的 localhost:5173。
onMounted：元件出現在畫面上之後執行，最適合「一進頁面就去拿資料」。
axios 的版本號不用一樣，1.x 都可以。
-->

---

<div class="page-title"><div class="pt-icon">⏳</div><div><h2>async / await：等網路回來</h2><div class="pt-sub">網路請求要時間，JavaScript 不會停下來等，除非你叫它等</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">回應物件 res 裡面有什麼</div></div>

```js
const res = await api.get('/events')

res.status    // 200
res.data      // [{ id: 1, name: ... }, ...]
res.headers   // { 'content-type': ... }
```

</div>
<div>
  <ul class="check-list">
    <li><span class="ck">1</span><span><code>await</code> 只能寫在 <code>async</code> 函式裡面</span></li>
    <li><span class="ck">2</span><span>請求失敗會<b>丟出錯誤</b>，用 <code>try / catch</code> 接住（第 9 單元）</span></li>
    <li><span class="ck">3</span><span>資料在 <code>res.data</code>，不是 <code>res</code> 本身</span></li>
  </ul>
  <div class="tip-box" style="margin-top:10px;"><div class="tip-icon">🧵</div><div>C++ 對照：像 <code>std::future</code>，先拿到一張「之後會有結果」的單子，<code>await</code> 就是等它完成。</div></div>
</div>
</div>

<!--
【4 分鐘】
可以比喻成點外送：下單之後拿到訂單編號（Promise），你可以先做別的事；await 就是站在門口等外送到。
如果學生沒學過 C++ 的 future，跳過那個比喻也沒關係。
-->

---

<div class="page-title"><div class="pt-icon">🤖</div><div><h2>AI 挑戰：忘了 await</h2><div class="pt-sub">AI 寫的程式看起來對，畫面卻一片空白</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">AI 寫的</div></div>

```js
const events = ref([])

onMounted(() => {
  const res = api.get('/events')
  events.value = res.data
})
```

<pre class="out" style="margin:0;padding:8px 16px;border-top:1px solid #334155;"><span class="dim">console.log(res)：</span><span class="err">Promise { &lt;pending&gt; }</span></pre>
</div>
<div class="chat">
  <div class="me"><div class="who">你</div>畫面沒有出現活動。<code>res</code> 印出來是 Promise，請解釋為什麼 <code>res.data</code> 是 undefined，並改成正確的寫法。</div>
</div>
</div>

<div class="tip-box" style="margin-top:12px;"><div class="tip-icon">🔍</div><div>看到 <code>Promise { &lt;pending&gt; }</code> 或 <code>undefined</code>，第一個檢查：<b>有沒有 await？函式有沒有 async？</b></div></div>

<!--
【2 分鐘】
Promise pending 那行是實際執行的結果：沒有 await，拿到的是還沒完成的 Promise，它沒有 data 屬性，所以是 undefined。
改法：onMounted(async () 開頭，api.get 前面加 await。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">03</div>
  <h2>JSON 資料傳遞</h2>
  <div class="sec-sub">前後端的共同語言</div>
</div>

<!--
【0 分鐘】
直接進入下一頁。
-->

---

<div class="page-title"><div class="pt-icon">📦</div><div><h2>JSON：兩種語言之間的翻譯</h2><div class="pt-sub">JavaScript 和 Python 不認識彼此的變數，只好約定一種文字格式</div></div></div>
<div class="title-underline"></div>

<table class="cmp" style="margin-top:8px;">
  <thead><tr><th>JavaScript</th><th>JSON 文字</th><th>Python</th><th>Pydantic 欄位</th></tr></thead>
  <tbody>
    <tr><td>物件 <code>{ }</code></td><td><code>{"name": "講座"}</code></td><td>dict</td><td><code>BaseModel</code></td></tr>
    <tr><td>陣列 <code>[ ]</code></td><td><code>[1, 2, 3]</code></td><td>list</td><td><code>list[int]</code></td></tr>
    <tr><td>字串</td><td><code>"2027-01-20"</code></td><td>str</td><td><code>str</code></td></tr>
    <tr><td>數字</td><td><code>30</code></td><td>int / float</td><td><code>int</code></td></tr>
    <tr><td><code>true</code> / <code>false</code></td><td><code>true</code></td><td><code>True</code></td><td><code>bool</code></td></tr>
    <tr><td><code>null</code></td><td><code>null</code></td><td><code>None</code></td><td><code>str | None</code></td></tr>
  </tbody>
</table>

<div class="tip-box" style="margin-top:10px;"><div class="tip-icon">🔤</div><div>JSON 一定用<b>雙引號</b>，也沒有日期型態，日期都用字串傳，例如 <code>"2027-01-20"</code>。</div></div>

<!--
【4 分鐘】
送出時：JS 物件 → JSON 文字（Axios 自動 JSON.stringify）→ FastAPI 讀成 dict → Pydantic 檢查並轉成物件。
回來時反過來：ORM 物件 → Pydantic → JSON 文字 → Axios 自動 JSON.parse 成 JS 物件。
-->

---

<div class="page-title"><div class="pt-icon">🔄</div><div><h2>一個活動的旅程</h2><div class="pt-sub">新增活動時，同一筆資料換了四種樣子</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-3" style="margin-top:6px;align-items:start;grid-template-columns:1fr 1fr;">
<div class="code-window sm xs">
<div class="cw-bar"><div class="cw-title">① Vue：表單的 reactive 物件</div></div>

```js
{ name: '寒假讀書會', date: '2027-02-01',
  capacity: 15, fee: 0 }
```

</div>
<div class="code-window sm xs">
<div class="cw-bar"><div class="cw-title">② 網路上：Request Body（純文字）</div></div>

```json
{"name":"寒假讀書會","date":"2027-02-01",
"capacity":15,"fee":0}
```

</div>
<div class="code-window sm xs">
<div class="cw-bar"><div class="cw-title">③ FastAPI：Pydantic 檢查後的 EventIn</div></div>

```python
EventIn(name='寒假讀書會', date='2027-02-01',
        capacity=15, fee=0)
```

</div>
<div class="code-window sm xs">
<div class="cw-bar"><div class="cw-title">④ 回到 Vue：res.data（201 Created）</div></div>

```js
{ name: '寒假讀書會', date: '2027-02-01',
  capacity: 15, fee: 0, id: 5, owner_id: 1 }
```

</div>
</div>

<div class="tip-box" style="margin-top:10px;"><div class="tip-icon">🆔</div><div>④ 多了 <code>id</code> 和 <code>owner_id</code>：是<b>後端</b>決定的。前端用這個 id 跳到新活動的頁面。</div></div>

<!--
【4 分鐘】
四段都是實際執行的結果（③ 是 Pydantic 物件印出來的樣子）。
提醒：欄位名稱沿用後端的 snake_case（owner_id），前端不要自己改成 ownerId，兩邊要一模一樣才對得上。
-->

---

<div class="page-title"><div class="pt-icon">🏷️</div><div><h2>Content-Type：告訴對方 Body 是什麼格式</h2><div class="pt-sub">Axios 會依照你給的資料，自動設定這個 Header</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
<div class="code-window sm xs">
<div class="cw-bar"><div class="cw-title">給物件 → JSON（新增活動）</div></div>

```js
api.post('/events', { name: '講座', capacity: 30 })
```

<pre class="out" style="margin:0;padding:8px 14px;border-top:1px solid #334155;font-size:12px;"><span class="dim">Content-Type:</span> application/json
<span class="dim">Body:</span> {"name":"講座","capacity":30}</pre>
</div>
<div class="code-window sm xs">
<div class="cw-bar"><div class="cw-title">給 URLSearchParams → 表單（登入）</div></div>

```js
api.post('/auth/login', new URLSearchParams({
  username: 'amy', password: 'password123' }))
```

<pre class="out" style="margin:0;padding:8px 14px;border-top:1px solid #334155;font-size:12px;"><span class="dim">Content-Type:</span> application/x-www-form-urlencoded
<span class="dim">Body:</span> username=amy&amp;password=password123</pre>
</div>
</div>

<div class="tip-box" style="margin-top:12px;"><div class="tip-icon">🔐</div><div>S5 教過：FastAPI 的登入用 <code>OAuth2PasswordRequestForm</code>，收的是<b>表單格式</b>。送 JSON 過去會得到 422。</div></div>

<!--
【4 分鐘】
兩邊的 Content-Type 和 Body 是在瀏覽器實際抓到的請求內容。
這是串接時最常卡住的地方之一：其他 API 都送 JSON，只有登入要送表單。
-->

---

<div class="page-title"><div class="pt-icon">🚫</div><div><h2>422：資料格式不對</h2><div class="pt-sub">Pydantic 擋下來，並且告訴你是<b>哪個欄位、什麼問題</b></div></div></div>
<div class="title-underline"></div>

<div class="code-window sm xs" style="margin-top:6px;">
<div class="cw-bar"><div class="cw-title">capacity 送了空字串 ""，回應 422</div></div>

```json
{
  "detail": [
    {
      "type": "int_parsing",
      "loc": ["body", "capacity"],
      "msg": "Input should be a valid integer, unable to parse string as an integer",
      "input": ""
    }
  ]
}
```

</div>

<div class="grid grid-cols-3 gap-3" style="margin-top:10px;">
  <div class="tip-box"><div class="tip-icon">📍</div><div><code>loc</code>：出錯的位置，這裡是 Body 的 <code>capacity</code></div></div>
  <div class="tip-box"><div class="tip-icon">📋</div><div><code>detail</code> 是<b>陣列</b>，可能同時有好幾個錯誤</div></div>
  <div class="tip-box"><div class="tip-icon">🧪</div><div>實測：送 <code>"30"</code> 會<b>自動轉成 30</b>；送 <code>""</code> 才會 422</div></div>
</div>

<!--
【4 分鐘】
這是實際回應。表單的數字欄位被清空時，v-model.number 會給空字串，所以前端要先檢查。
注意：401、403、404 的 detail 是字串，422 的 detail 是陣列，第 9 單元寫錯誤訊息時要分開處理。
-->

---

<div class="page-title"><div class="pt-icon">🤖</div><div><h2>AI 挑戰：AI 編的測試資料</h2><div class="pt-sub">請 AI 產生一筆活動資料來測試新增 API</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
<div>
<div class="code-window sm xs">
<div class="cw-bar"><div class="cw-title">AI 給的資料</div></div>

```json
{ "title": "講座", "date": "2027-02-01",
  "max_people": 30 }
```

</div>
<div class="code-window sm xs" style="margin-top:10px;">
<div class="cw-bar"><div class="cw-title">後端回應 422（節錄）</div></div>

```json
{ "detail": [
  { "type": "missing", "loc": ["body", "name"],
    "msg": "Field required" },
  { "type": "missing", "loc": ["body", "capacity"],
    "msg": "Field required" } ] }
```

</div>
</div>
<div>
  <div class="chat">
    <div class="me"><div class="who">你</div>這是我的 Pydantic Schema（貼上 EventIn）。請照<b>這個</b>欄位名稱產生 3 筆測試資料，其中一筆要故意違反規則，並說明預期的狀態碼。</div>
  </div>
  <div class="tip-box" style="margin-top:12px;"><div class="tip-icon">🔍</div><div>AI 沒看過你的程式，只能<b>猜</b>欄位名稱。給它 Schema，它才有根據。</div></div>
</div>
</div>

<!--
【4 分鐘】
title 和 max_people 是很常見的猜測。後端回應是實際執行的結果：多送的 title、max_people 會被忽略，少的 name、capacity 被抓出來。
練習：讓學生照右邊的方式問 AI，再用 Swagger 送出驗證 AI 說的狀態碼對不對。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">04</div>
  <h2>GET、POST、PUT、DELETE 串接</h2>
  <div class="sec-sub">S4 的五支 API，換成 Axios 呼叫</div>
</div>

<!--
【0 分鐘】
直接進入下一頁。
-->

---

<div class="page-title"><div class="pt-icon">🗂️</div><div><h2>五支 API 的 Axios 寫法</h2><div class="pt-sub">左邊是 S4 的規格書，右邊是今天要寫的程式</div></div></div>
<div class="title-underline"></div>

<table class="cmp" style="margin-top:8px;">
  <thead><tr><th>Method</th><th>API</th><th>Axios</th><th>要登入</th><th>成功</th></tr></thead>
  <tbody>
    <tr><td><span class="tag get">GET</span></td><td><code>/events</code></td><td><code>api.get('/events', { params })</code></td><td></td><td>200</td></tr>
    <tr><td><span class="tag get">GET</span></td><td><code>/events/{id}</code></td><td><code>api.get(`/events/${id}`)</code></td><td></td><td>200</td></tr>
    <tr><td><span class="tag post">POST</span></td><td><code>/events</code></td><td><code>api.post('/events', data)</code></td><td>✅</td><td>201</td></tr>
    <tr><td><span class="tag put">PUT</span></td><td><code>/events/{id}</code></td><td><code>api.put(`/events/${id}`, data)</code></td><td>✅</td><td>200</td></tr>
    <tr><td><span class="tag del">DELETE</span></td><td><code>/events/{id}</code></td><td><code>api.delete(`/events/${id}`)</code></td><td>✅</td><td>204</td></tr>
  </tbody>
</table>

<div class="tip-box" style="margin-top:12px;"><div class="tip-icon">📐</div><div>規律：<b>網址</b>放在第一個參數，<b>Body</b> 放在第二個。GET 和 DELETE 沒有 Body。</div></div>

<!--
【4 分鐘】
api 是第 6 單元會建立的共用設定（axios.create），這裡先當成 axios 看待。
反引號的字串（樣板字串）是 S2 教過的：把 id 放進網址裡。
-->

---

<div class="page-title"><div class="pt-icon">🙋</div><div><h2>第六個 Method：OPTIONS</h2><div class="pt-sub">你不會寫它，但打開 F12 的 Network，最常看到的就是它</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:6px;align-items:start;grid-template-columns:1.15fr 1fr;">
<table class="cmp mini">
  <thead><tr><th></th><th>GET、POST、PUT、DELETE</th><th>OPTIONS</th></tr></thead>
  <tbody>
    <tr><td><b>誰送的</b></td><td>我們的程式（Axios）</td><td><b>瀏覽器自動送</b></td></tr>
    <tr><td><b>目的</b></td><td>查詢、新增、修改、刪除資料</td><td>先問一聲：「這個請求可以送嗎？」</td></tr>
    <tr><td><b>Body</b></td><td>POST、PUT 有</td><td>沒有</td></tr>
    <tr><td><b>FastAPI 要寫路由嗎</b></td><td>要</td><td>不用，<code>CORSMiddleware</code> 代為回答</td></tr>
    <tr><td><b>失敗的話</b></td><td>看狀態碼</td><td>真正的請求不會送出，出現 <b>CORS 錯誤</b></td></tr>
  </tbody>
</table>
<div>
<div class="code-window sm xs">
<div class="cw-bar"><div class="cw-title">實測：操作網站時 uvicorn 的紀錄（節錄）</div></div>
<pre class="out" style="font-size:12px;">POST /auth/login          200  <span class="dim">← 表單登入：不用問</span>
<span class="ok">OPTIONS /events?limit=50  200</span>  <span class="dim">← 帶 Token：先問</span>
GET /events?limit=50      200
<span class="ok">OPTIONS /events           200</span>  <span class="dim">← 送 JSON：先問</span>
POST /events              201
<span class="ok">OPTIONS /events/6         200</span>  <span class="dim">← PUT：先問</span>
PUT /events/6             200</pre>
</div>
<div class="tip-box" style="margin-top:10px;"><div class="tip-icon">🔑</div><div>會先問的情況：帶 <code>Authorization</code> Header、送 JSON、用 PUT 或 DELETE。同一個網址問過之後，<b>600 秒內</b>不用再問。</div></div>
</div>
</div>

<!--
【4 分鐘】
右邊是實際操作今天的網站時，後端 uvicorn 印出的紀錄：未登入時看列表沒有 OPTIONS；登入後，每個請求都帶 Authorization Header，所以會先問。
登入用的是表單格式（S5），屬於「簡單請求」，不用先問。
同一個網址問過之後會記住一段時間（max-age 600 秒），所以後面刪除 /events/6 時沒有再問一次。
OPTIONS 本身也是一個正式的 HTTP Method，用來詢問伺服器支援什麼；現在最常看到它的地方就是 CORS 預檢。第 5 單元會再詳細看它的 Header。
-->

---


<div class="page-title"><div class="pt-icon">🔍</div><div><h2><span class="tag get">GET</span> 查詢：Query 參數交給 params</h2><div class="pt-sub">不用自己拼 <code>?keyword=...&amp;limit=...</code></div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">程式</div></div>

```js
const res = await api.get('/events', {
  params: { keyword: 'AI', limit: 5 },
})
console.log(res.data)
```

<pre class="out" style="margin:0;padding:8px 16px;border-top:1px solid #334155;font-size:12px;"><span class="dim">實際送出：</span>GET /events?keyword=AI&amp;limit=5</pre>
</div>
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">res.data（200）</div></div>

```js
[
  { name: 'AI 應用講座', date: '2027-01-21',
    capacity: 50, fee: 0, id: 2, owner_id: 1 }
]
```

</div>
</div>

<div class="tip-box" style="margin-top:12px;"><div class="tip-icon">✨</div><div>值是 <code>undefined</code> 的參數會自動略過。搜尋框空白時給 <code>keyword: undefined</code>，網址就不會出現 keyword。</div></div>

<!--
【4 分鐘】
兩邊都是實際執行的結果。Axios 也會自動處理中文和特殊字元的編碼。
查單筆：api.get 加上 id，回應是一個物件而不是陣列。
-->

---

<div class="page-title"><div class="pt-icon">✍️</div><div><h2><span class="tag post">POST</span> <span class="tag put">PUT</span> 新增與修改：帶 Body 和 Token</h2><div class="pt-sub">這兩支要登入：Header 要有 <code>Authorization: Bearer ...</code></div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
<div class="code-window sm xs">
<div class="cw-bar"><div class="cw-title">新增：201 Created</div></div>

```js
const res = await api.post('/events', {
  name: '寒假讀書會', date: '2027-02-01',
  capacity: 15, fee: 0,
})
res.status   // 201
res.data.id  // 5（後端給的新 id）
```

</div>
<div class="code-window sm xs">
<div class="cw-bar"><div class="cw-title">修改：200 OK</div></div>

```js
const res = await api.put('/events/5', {
  name: '寒假讀書會', date: '2027-02-01',
  capacity: 25, fee: 0,
})
res.status         // 200
res.data.capacity  // 25
```

</div>
</div>

<div class="grid grid-cols-2 gap-5" style="margin-top:12px;">
  <div class="tip-box"><div class="tip-icon">📝</div><div>PUT 要送<b>整筆</b>資料（S4 學過），只送 capacity 會得到 422。</div></div>
  <div class="tip-box"><div class="tip-icon">🔑</div><div>Token 怎麼放進 Header？第 6 單元用攔截器自動處理，不用每次寫。</div></div>
</div>

<!--
【5 分鐘】
結果都是實際執行的。沒登入就呼叫，會得到 401；用別人的帳號修改，會得到 403。
-->

---

<div class="page-title"><div class="pt-icon">🗑️</div><div><h2><span class="tag del">DELETE</span> 刪除：204 沒有內容</h2><div class="pt-sub">成功了，但後端什麼都沒回</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">程式與實際結果</div></div>

```js
const res = await api.delete('/events/5')
res.status   // 204
res.data     // ''（空字串）
```

</div>
<div>
  <ul class="check-list">
    <li><span class="ck">1</span><span>204 表示「成功，沒有內容可以給你」</span></li>
    <li><span class="ck">2</span><span>不要用 <code>res.data</code> 判斷成功與否：<b>沒丟出錯誤就是成功</b></span></li>
    <li><span class="ck">3</span><span>畫面要自己把那筆活動拿掉（第 7 單元）</span></li>
  </ul>
</div>
</div>

<!--
【3 分鐘】
res.data 是空字串是實際執行的結果。常見錯誤是寫 if (res.data) 判斷成功，結果永遠是 false。
-->

---

<div class="page-title"><div class="pt-icon">🧪</div><div><h2>練習：先用 Swagger，再用程式</h2><div class="pt-sub">同一支 API，兩種方式各呼叫一次，比對結果</div></div></div>
<div class="title-underline"></div>

<ul class="check-list" style="margin-top:10px;">
  <li><span class="ck">1</span><span>在 Swagger UI 呼叫 <code>GET /events?keyword=AI</code>，記下回應</span></li>
  <li><span class="ck">2</span><span>在 HomeView 用 Axios 呼叫同一支 API，用 <code>console.log</code> 印出 <code>res.data</code></span></li>
  <li><span class="ck">3</span><span>F12 → <b>Network</b>，點那個請求，對照 Request URL、Status、Response</span></li>
  <li><span class="ck">4</span><span>故意把網址打成 <code>/event</code>（少一個 s），看會得到什麼</span></li>
</ul>

<div class="tip-box" style="margin-top:12px;"><div class="tip-icon">🎯</div><div>第 4 步的答案：<code>404</code>、<code>{"detail": "Not Found"}</code>。這是 FastAPI 找不到<b>網址</b>，不是找不到活動。</div></div>

<!--
【4 分鐘】
目的：確認「Swagger 上看到的」和「程式拿到的」是同一份資料，建立對 API 的信心。
第 4 步的 404 是實際結果。要分辨兩種 404：網址錯是 Not Found，活動不存在是「找不到這個活動」。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">05</div>
  <h2>CORS 跨來源資源共享</h2>
  <div class="sec-sub">瀏覽器的保護機制</div>
</div>

<!--
【0 分鐘】
直接進入下一頁。
-->

---

<div class="page-title"><div class="pt-icon">🏠</div><div><h2>來源（Origin）＝ 協定 + 主機 + Port</h2><div class="pt-sub">三個有一個不同，就是不同的來源</div></div></div>
<div class="title-underline"></div>

<table class="cmp" style="margin-top:8px;">
  <thead><tr><th>網頁來源</th><th>API</th><th>同一個來源？</th></tr></thead>
  <tbody>
    <tr><td><code>http://localhost:5173</code></td><td><code>http://localhost:5173/api</code></td><td>✅ 同源</td></tr>
    <tr><td><code>http://localhost:5173</code></td><td><code>http://localhost:8000</code></td><td>❌ Port 不同</td></tr>
    <tr><td><code>http://localhost:5173</code></td><td><code>http://127.0.0.1:5173</code></td><td>❌ <b>主機名稱不同</b></td></tr>
    <tr><td><code>http://example.com</code></td><td><code>https://example.com</code></td><td>❌ 協定不同</td></tr>
  </tbody>
</table>

<div class="tip-box" style="margin-top:12px;"><div class="tip-icon">⚠️</div><div><code>localhost</code> 和 <code>127.0.0.1</code> 雖然是同一台電腦，對瀏覽器來說是<b>不同的來源</b>。allow_origins 要寫你網址列上看到的那個。</div></div>

<!--
【3 分鐘】
S5 和 S7 都提過 CORS，今天會真的遇到。第三列最常踩到：Vite 顯示 localhost:5173，學生卻在 allow_origins 寫 127.0.0.1:5173。
-->

---

<div class="page-title"><div class="pt-icon">🧱</div><div><h2>被擋下來的時候長什麼樣子</h2><div class="pt-sub">實測：從 <code>127.0.0.1:5174</code> 開網頁，後端只允許 <code>localhost:5173</code></div></div></div>
<div class="title-underline"></div>

<div class="code-window sm xs" style="margin-top:6px;">
<div class="cw-bar"><div class="cw-title">瀏覽器 Console（紅字）</div></div>
<pre class="out" style="font-size:13px;"><span class="err">Access to XMLHttpRequest at 'http://127.0.0.1:8000/events?limit=50'
from origin 'http://127.0.0.1:5174' has been blocked by CORS policy:
No 'Access-Control-Allow-Origin' header is present on the requested resource.</span></pre>
</div>

<div class="grid grid-cols-2 gap-4" style="margin-top:10px;align-items:start;">
<div class="code-window sm xs">
<div class="cw-bar"><div class="cw-title">同一時間，後端終端機</div></div>
<pre class="out" style="font-size:13px;">"GET /events?limit=50 HTTP/1.1" <span class="ok">200 OK</span></pre>
</div>
<div class="tip-box"><div class="tip-icon">😮</div><div>後端<b>有收到、也回應了</b>。是瀏覽器看到回應裡沒有許可，<b>不讓 JavaScript 讀</b>。</div></div>
</div>

<div class="tip-box" style="margin-top:10px;"><div class="tip-icon">🕵️</div><div>Axios 這時拿不到任何回應，只會說 <code>Network Error</code>，看起來和「後端沒開」一樣。<b>一定要看 Console 的紅字</b>才分得出來。</div></div>

<!--
【4 分鐘】
三段都是實際的訊息。這頁的重點：CORS 是「瀏覽器」在保護使用者，不是後端拒絕。
所以用 curl、Swagger、Python 呼叫都不會遇到 CORS，只有瀏覽器裡的 JavaScript 會。
-->

---

<div class="page-title"><div class="pt-icon">✈️</div><div><h2>預檢請求（Preflight）</h2><div class="pt-sub">帶 Token 或送 JSON 之前，瀏覽器會先用 OPTIONS 問一聲</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-4" style="margin-top:6px;align-items:start;grid-template-columns:1fr 1.3fr;">
<div class="code-window sm xs">
<div class="cw-bar"><div class="cw-title">① 瀏覽器先問</div></div>
<pre class="out" style="font-size:12px;">OPTIONS /events
Origin: http://localhost:5173
Access-Control-Request-Method: POST
Access-Control-Request-Headers:
    authorization,content-type</pre>
</div>
<div class="code-window sm xs">
<div class="cw-bar"><div class="cw-title">② FastAPI 的 CORSMiddleware 回答（200）</div></div>
<pre class="out" style="font-size:12px;">access-control-allow-origin: <span class="ok">http://localhost:5173</span>
access-control-allow-methods: DELETE, GET, HEAD,
    OPTIONS, PATCH, POST, PUT, ...
access-control-allow-headers: <span class="ok">authorization,content-type</span>
access-control-max-age: 600</pre>
</div>
</div>

<div class="tip-box" style="margin-top:12px;"><div class="tip-icon">🔁</div><div>③ 許可了，瀏覽器才送出真正的 POST。F12 Network 會看到<b>兩筆</b>請求，第一筆是 OPTIONS，這是正常的。</div></div>

<!--
【4 分鐘】
兩邊的 Header 是用 curl 模擬預檢實際得到的回應（節錄）。max-age 600 表示 600 秒內不用再問一次。
簡單的 GET 不會預檢；送 JSON 或帶 Authorization Header 就會。
-->

---

<div class="page-title"><div class="pt-icon">🤖</div><div><h2>AI 挑戰：「改成 * 就好了」</h2><div class="pt-sub">問 AI 怎麼解決 CORS 錯誤，常見的回答</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">AI 的建議</div></div>

```python
allow_origins=["*"]
```

</div>
<div class="chat">
  <div class="me"><div class="who">你</div>改成 * 之後，哪些網站可以呼叫我的 API？如果之後 Token 改放在 Cookie，會有什麼風險？只允許我的前端，要怎麼寫？</div>
</div>
</div>

<table class="cmp mini" style="margin-top:12px;">
  <thead><tr><th>情況</th><th>正確做法</th></tr></thead>
  <tbody>
    <tr><td>開發中</td><td>只列出前端網址：<code>http://localhost:5173</code></td></tr>
    <tr><td>正式上線（S10）</td><td>用 Nginx 讓前端和 <code>/api</code> 在<b>同一個網址</b>：同源，就不需要 CORS</td></tr>
  </tbody>
</table>

<!--
【4 分鐘】
* 的意思是任何網站的 JavaScript 都可以呼叫你的 API。今天用 Header 帶 Token，風險較小；但習慣很重要，S5 也講過。
預告 S10：上線時前端和 API 會放在同一個網址底下（/ 和 /api），根本不會跨來源。
-->

---
layout: center
class: end-slide
---

<div style="position:relative;z-index:2;">
  <div style="font-size:72px;line-height:1.2;margin-bottom:12px;">☕</div>
  <h1 style="font-size:48px;line-height:1.3;">休息 10 分鐘</h1>
  <p style="margin-top:20px;">回來之後，把整個網站接上後端</p>
</div>

<!--
【10 分鐘】
休息前確認：每個人都能在 Console 看到 200 和活動陣列。看到 CORS 紅字的同學，請先檢查 allow_origins。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">06</div>
  <h2>Vue 呼叫 FastAPI</h2>
  <div class="sec-sub">共用設定、Token、登入登出</div>
</div>

<!--
【0 分鐘】
直接進入下一頁。
-->

---

<div class="page-title"><div class="pt-icon">📁</div><div><h2>今天要改的檔案</h2><div class="pt-sub">假資料 <code>data/events.js</code> 刪掉，換成三個小檔案</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1fr 1fr;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">frontend/src</div></div>
<pre class="out">src/
├── <span class="ok">api.js</span>        <span class="dim">Axios 共用設定（新）</span>
├── <span class="ok">auth.js</span>       <span class="dim">登入狀態（新）</span>
├── <span class="ok">notice.js</span>     <span class="dim">提示訊息（新）</span>
├── App.vue       <span class="dim">顯示提示訊息</span>
├── router/       <span class="dim">加上 /login</span>
├── components/   <span class="dim">NavBar、EventForm</span>
└── views/
    ├── HomeView.vue
    ├── EventDetailView.vue
    ├── EventCreateView.vue
    ├── EventEditView.vue
    └── <span class="ok">LoginView.vue</span> <span class="dim">（新）</span></pre>
</div>
<div>
  <div class="code-window">
  <div class="cw-bar"><div class="cw-title">兩個終端機</div></div>
<pre class="out"><span class="dim"># 終端機 1：backend</span>
<span class="dim">$</span> uvicorn main:app --reload
&nbsp;
<span class="dim"># 終端機 2：frontend</span>
<span class="dim">$</span> npm run dev</pre>
  </div>
  <div class="tip-box" style="margin-top:10px;"><div class="tip-icon">🔑</div><div>後端需要 <code>SECRET_KEY</code> 環境變數（S5），沒設定會啟動失敗。</div></div>
</div>
</div>

<!--
【3 分鐘】
VS Code 的終端機右上角有「分割」按鈕，可以左右各開一個。
提醒：每次開新的終端機，後端都要先啟動虛擬環境（S3 的 venv）。
-->

---

<div class="page-title"><div class="pt-icon">⚙️</div><div><h2>api.js：所有請求的共用設定</h2><div class="pt-sub">網址只寫一次，之後只要寫 <code>/events</code></div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1.1fr 1fr;">
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">src/api.js（骨架）</div></div>

```js
import axios from 'axios'
import { logout } from './auth.js'

// 所有 API 共用的設定
const api = axios.create({
  baseURL: 'http://127.0.0.1:8000',
  timeout: 5000,
})

export default api
```

</div>
<div>
  <ul class="check-list">
    <li><span class="ck">1</span><span><code>baseURL</code>：後端的網址，S10 上線時只要改這裡</span></li>
    <li><span class="ck">2</span><span><code>timeout</code>：5 秒沒回應就當作失敗，不會一直轉圈</span></li>
    <li><span class="ck">3</span><span>其他檔案 <code>import api from '../api.js'</code> 就能用</span></li>
  </ul>
</div>
</div>

<!--
【4 分鐘】
這就是 S3 學過的「把重複的東西抽成函式或模組」。如果每個檔案都寫完整網址，換伺服器時就要改十幾個地方。
logout 下一頁的攔截器會用到。
-->

---

<div class="page-title"><div class="pt-icon">🛂</div><div><h2>攔截器：每個請求自動帶 Token</h2><div class="pt-sub">像機場的安檢站：每個請求出發前、回來後都會經過</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:6px;align-items:start;grid-template-columns:1.25fr 1fr;">
<div class="code-window sm xs">
<div class="cw-bar"><div class="cw-title">src/api.js（中段，接在 axios.create 後面）</div></div>

```js
// 送出前：有 Token 就放進 Authorization Header
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// 收到 401：Token 過期或無效，清掉登入狀態
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) logout()
    return Promise.reject(err)
  },
)
```

</div>
<div>
  <div class="tip-box"><div class="tip-icon">✅</div><div>實測：登入後的 POST、PUT、DELETE 都自動帶上 <code>Authorization: Bearer …</code>，沒登入的就沒有。</div></div>
  <div class="tip-box" style="margin-top:10px;"><div class="tip-icon">🍪</div><div>S5 講過：放 localStorage 會被 XSS 讀走。課堂先用最簡單的做法，正式產品可以考慮 HttpOnly Cookie。</div></div>
</div>
</div>

<!--
【4 分鐘】
?. 是「可選串連」：沒有 response（例如後端沒開）時不會出錯，直接得到 undefined。
response 攔截器一定要 return Promise.reject(err)，否則錯誤會被吞掉，呼叫的地方以為成功了。
-->

---

<div class="page-title"><div class="pt-icon">🔐</div><div><h2>登入頁：LoginView.vue</h2><div class="pt-sub">送出表單格式，拿到 Token 存起來</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-4" style="margin-top:6px;align-items:start;grid-template-columns:1.25fr 1fr;">
<div class="code-window sm xs">
<div class="cw-bar"><div class="cw-title">src/views/LoginView.vue（script 節錄）</div></div>

```js
const form = reactive({ username: '', password: '' })
const error = ref('')

async function onSubmit() {
  try {
    // 登入 API 收的是表單格式，不是 JSON（S5）
    const body = new URLSearchParams({
      username: form.username,
      password: form.password,
    })
    const res = await api.post('/auth/login', body)
    saveLogin(res.data.access_token, form.username)
    router.push('/')
  } catch (err) {
    error.value = errorMessage(err)
  }
}
```

</div>
<div>
<div class="code-window sm xs">
<div class="cw-bar"><div class="cw-title">src/auth.js（節錄）</div></div>

```js
export const username =
  ref(localStorage.getItem('username') ?? '')

export function saveLogin(token, name) {
  localStorage.setItem('token', token)
  localStorage.setItem('username', name)
  username.value = name
}
```

</div>
<div class="tip-box" style="margin-top:10px;"><div class="tip-icon">🧪</div><div>密碼打錯，畫面顯示後端回的「帳號或密碼錯誤」（401）。</div></div>
</div>
</div>

<!--
【5 分鐘】
username 是放在 auth.js 的 ref，所以導覽列、各頁面都能讀到同一個登入狀態（S8 假資料用 reactive 共用，是同樣的道理）。
errorMessage 是第 9 單元會寫的函式，先知道它會把錯誤轉成中文訊息就好。
記得在 router 加上 path 為 /login 的路由。
-->

---

<div class="page-title"><div class="pt-icon">🧭</div><div><h2>導覽列：顯示登入狀態、登出</h2><div class="pt-sub">JWT 的登出：前端把 Token 丟掉就好（S5）</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:6px;align-items:start;grid-template-columns:1.15fr 1fr;">
<div class="code-window sm xs">
<div class="cw-bar"><div class="cw-title">src/components/NavBar.vue（節錄）</div></div>

```vue
<script setup>
import { logout, username } from '../auth.js'

function onLogout() {
  logout()            // 刪掉 localStorage 的 Token
  showNotice('已登出')
  router.push('/')
}
</script>

<template>
  <template v-if="username">
    <span class="user">👤 {{ username }}</span>
    <button @click="onLogout">登出</button>
  </template>
  <RouterLink v-else to="/login">登入</RouterLink>
</template>
```

</div>
<div>
  <ul class="check-list">
    <li><span class="ck">1</span><span><code>username</code> 有值就顯示帳號和登出，沒有就顯示登入</span></li>
    <li><span class="ck">2</span><span>重新整理後還是登入狀態：因為 auth.js 一開始就從 localStorage 讀回來</span></li>
    <li><span class="ck">3</span><span>Token 過期時，攔截器呼叫 <code>logout()</code>，導覽列自動變回「登入」</span></li>
  </ul>
</div>
</div>

<!--
【4 分鐘】
第 3 點是實際測過的：把 localStorage 的 token 改成亂碼再新增活動，後端回 401，導覽列立刻變回「登入」，畫面顯示「請先登入」。
template 包 template：外層的 template 不會出現在畫面上，只是用來把兩個元素一起 v-if。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">07</div>
  <h2>API 回傳資料與畫面更新</h2>
  <div class="sec-sub">res.data 放進 ref，畫面自己會變</div>
</div>

<!--
【0 分鐘】
直接進入下一頁。
-->

---

<div class="page-title"><div class="pt-icon">📋</div><div><h2>列表頁：一進來就去拿資料</h2><div class="pt-sub">S8 的 <code>events</code> 從假資料，變成 API 的回應</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-4" style="margin-top:6px;align-items:start;grid-template-columns:1.55fr 1fr;">
<div class="code-window sm xs">
<div class="cw-bar"><div class="cw-title">src/views/HomeView.vue（script 節錄）</div></div>

```js
const events = ref([])
const loading = ref(false)
const error = ref('')

async function load() {
  loading.value = true
  try {
    const res = await api.get('/events', {
      params: { keyword: keyword.value || undefined, limit: 50 },
    })
    events.value = res.data     // 畫面自動更新
  } catch (err) {
    error.value = errorMessage(err)
  } finally {
    loading.value = false
  }
}
onMounted(load)
```

</div>
<div>
  <ul class="check-list">
    <li><span class="ck">1</span><span>API 回傳 JSON，Axios 放在 <code>res.data</code></span></li>
    <li><span class="ck">2</span><span>放進 <code>events.value</code></span></li>
    <li><span class="ck">3</span><span>響應式（S8）：<code>v-for</code> 自動重新畫出卡片</span></li>
  </ul>
  <div class="tip-box" style="margin-top:10px;"><div class="tip-icon">🧹</div><div><code>finally</code>：成功或失敗都會執行，用來關掉「載入中」。</div></div>
</div>
</div>

<!--
【5 分鐘】
跟 S8 比：template 幾乎不用改，只是資料來源從 import 的假資料，換成 API。這就是 S8 說「你只管資料，畫面自動跟著變」的好處。
limit 50：S4 的 API 預設只回 10 筆。
-->

---

<div class="page-title"><div class="pt-icon">🔎</div><div><h2>搜尋：交給後端</h2><div class="pt-sub">S8 在前端用 filter；資料多了以後，讓資料庫找比較快</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">template</div></div>

```vue
<form class="search" @submit.prevent="load">
  <input v-model="keyword"
         placeholder="搜尋活動名稱">
  <button>搜尋</button>
</form>
```

</div>
<table class="cmp mini">
  <thead><tr><th></th><th>S8：前端搜尋</th><th>S9：後端搜尋</th></tr></thead>
  <tbody>
    <tr><td>做法</td><td><code>computed</code> + <code>filter</code></td><td>送 <code>keyword</code> 給 API</td></tr>
    <tr><td>時機</td><td>每打一個字</td><td>按下搜尋</td></tr>
    <tr><td>適合</td><td>資料少、已經全部載入</td><td>資料多、在資料庫裡</td></tr>
  </tbody>
</table>
</div>

<div class="tip-box" style="margin-top:12px;"><div class="tip-icon">🧪</div><div>實測：搜尋「AI」，網址是 <code>/events?keyword=AI&amp;limit=50</code>，只剩「AI 應用講座」。</div></div>

<!--
【3 分鐘】
為什麼不每打一個字就呼叫 API：打「Python」會送出 6 個請求。要做即時搜尋，可以用 debounce（停止打字 0.3 秒後才送），這裡先不教。
-->

---

<div class="page-title"><div class="pt-icon">🗑️</div><div><h2>刪除之後，畫面怎麼更新？</h2><div class="pt-sub">API 成功之後，才改畫面</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:6px;align-items:start;grid-template-columns:1.2fr 1fr;">
<div class="code-window sm xs">
<div class="cw-bar"><div class="cw-title">HomeView.vue</div></div>

```js
async function onDelete(id) {
  if (!confirm('確定要刪除嗎？')) return
  try {
    await api.delete(`/events/${id}`)
    // 走到這裡 = 後端刪除成功
    events.value = events.value.filter((e) => e.id !== id)
    showNotice('已刪除活動')
  } catch (err) {
    showNotice(errorMessage(err), 'error')
  }
}
```

</div>
<table class="cmp mini">
  <thead><tr><th>方法</th><th>優點</th><th>缺點</th></tr></thead>
  <tbody>
    <tr><td>① 從陣列拿掉那筆</td><td>快，不用再呼叫 API</td><td>別人同時新增的看不到</td></tr>
    <tr><td>② 重新呼叫 <code>load()</code></td><td>保證和資料庫一致</td><td>多一次請求</td></tr>
  </tbody>
</table>
</div>

<!--
【4 分鐘】
兩種都可以，課堂用 ①。重點是順序：await 成功之後才改畫面。
EventCard 的 emit('delete', id) 和 S8 一樣，父元件只是把 removeEvent 換成呼叫 API。
-->

---

<div class="page-title"><div class="pt-icon">📄</div><div><h2>詳細頁：用網址的 id 去查</h2><div class="pt-sub">S8 在陣列裡 find，現在改成 <code>GET /events/{id}</code></div></div></div>
<div class="title-underline"></div>

<div class="grid gap-4" style="margin-top:6px;align-items:start;grid-template-columns:1fr 1fr;">
<div class="code-window sm xs">
<div class="cw-bar"><div class="cw-title">EventDetailView.vue（script）</div></div>

```js
const route = useRoute()
const event = ref(null)
const error = ref('')

onMounted(async () => {
  try {
    const res = await api.get(
      `/events/${route.params.id}`)
    event.value = res.data
  } catch (err) {
    error.value = errorMessage(err)
  }
})
```

</div>
<div class="code-window sm xs">
<div class="cw-bar"><div class="cw-title">template（節錄）</div></div>

```vue
<p v-if="error" class="error">{{ error }}</p>
<div v-else-if="event">
  <h2>{{ event.name }}</h2>
  <p>日期：{{ event.date }}</p>
  ...
</div>
<p v-else>載入中…</p>
```

</div>
</div>

<div class="tip-box" style="margin-top:12px;"><div class="tip-icon">🧪</div><div>實測：打開 <code>/events/99</code>，後端回 404，畫面顯示「找不到這個活動」，這段文字是<b>後端</b>給的。</div></div>

<!--
【4 分鐘】
S8 要用 Number() 把網址的 id 轉成數字；現在 id 直接放進網址字串，不用轉。
一開始 event 是 null，所以要有「載入中」的分支，否則 event.name 會出錯。
-->

---

<div class="page-title"><div class="pt-icon">🤖</div><div><h2>AI 挑戰：先改畫面，再呼叫 API</h2><div class="pt-sub">AI 寫的刪除，看起來比較快</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
<div class="code-window sm xs">
<div class="cw-bar"><div class="cw-title">AI 寫的</div></div>

```js
function onDelete(id) {
  events.value = events.value.filter(
    (e) => e.id !== id)
  api.delete(`/events/${id}`)
}
```

</div>
<div class="chat">
  <div class="me"><div class="who">你</div>如果 API 回 403（不是自己的活動），畫面會怎樣？重新整理之後呢？請改成 API 成功才更新畫面，失敗要顯示錯誤。</div>
</div>
</div>

<div class="grid grid-cols-2 gap-5" style="margin-top:12px;">
  <div class="tip-box"><div class="tip-icon">👻</div><div>結果：活動從畫面消失，<b>重新整理又跑回來</b>，使用者以為刪除失靈。</div></div>
  <div class="tip-box"><div class="tip-icon">🔍</div><div>檢查重點：呼叫 API 有沒有 <code>await</code>？有沒有 <code>catch</code>？</div></div>
</div>

<!--
【4 分鐘】
練習：用 bob 登入，刪除 amy 建立的活動，比較 AI 的寫法和上一頁的寫法。
進階：先改畫面再呼叫 API 叫「樂觀更新」（Optimistic Update），真的有人這樣做，但失敗時一定要把資料放回去。AI 常常只寫了前半段。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">08</div>
  <h2>表單資料提交</h2>
  <div class="sec-sub">新增用 POST，編輯用 PUT</div>
</div>

<!--
【0 分鐘】
直接進入下一頁。
-->

---

<div class="page-title"><div class="pt-icon">➕</div><div><h2>新增：POST 之後跳到新活動</h2><div class="pt-sub">EventForm 不用改，只改收到 submit 之後做什麼</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-4" style="margin-top:6px;align-items:start;grid-template-columns:1.15fr 1fr;">
<div class="code-window sm xs">
<div class="cw-bar"><div class="cw-title">EventCreateView.vue（script）</div></div>

```js
const router = useRouter()
const saving = ref(false)
const error = ref('')

async function onSubmit(data) {
  saving.value = true
  try {
    const res = await api.post('/events', data)
    showNotice('新增成功')
    router.push(`/events/${res.data.id}`)
  } catch (err) {
    error.value = errorMessage(err)
  } finally {
    saving.value = false
  }
}
```

</div>
<div>
<div class="code-window sm xs">
<div class="cw-bar"><div class="cw-title">template</div></div>

```vue
<p v-if="error" class="error">{{ error }}</p>
<EventForm submit-text="新增"
  :busy="saving" @submit="onSubmit" />
```

</div>
  <ul class="check-list" style="margin-top:8px;">
    <li><span class="ck">1</span><span>新的 id 是<b>後端</b>給的：<code>res.data.id</code></span></li>
    <li><span class="ck">2</span><span>沒登入就送出：顯示「請先登入」（401）</span></li>
  </ul>
</div>
</div>

<!--
【4 分鐘】
S8 的 addEvent 回傳假的 id；現在 id 由資料庫產生。對照 S8 同一頁，改的只有 onSubmit 裡面。
-->

---

<div class="page-title"><div class="pt-icon">✏️</div><div><h2>編輯：先 GET，再 PUT</h2><div class="pt-sub">表單要先填好原本的資料</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-4" style="margin-top:6px;align-items:start;grid-template-columns:1.25fr 1fr;">
<div>
<div class="code-window sm xs">
<div class="cw-bar"><div class="cw-title">EventEditView.vue（script 節錄）</div></div>

```js
const id = route.params.id
const event = ref(null)

onMounted(async () => {
  const res = await api.get(`/events/${id}`)   // ① 先拿原本的資料
  event.value = res.data
})

async function onSubmit(data) {
  await api.put(`/events/${id}`, data)        // ② 送出整筆
  showNotice('已儲存')
  router.push(`/events/${id}`)
}
```

</div>
<div class="code-window sm xs" style="margin-top:8px;">
<div class="cw-bar"><div class="cw-title">template</div></div>

```vue
<EventForm v-if="event" :initial="event"
  submit-text="儲存" :busy="saving" @submit="onSubmit" />
```

</div>
</div>
<div>
  <div class="tip-box"><div class="tip-icon">⚠️</div><div><code>v-if="event"</code> 不能少：EventForm 只在<b>建立時</b>複製一次 initial。資料還沒回來就建立，表單會是空的。</div></div>
  <div class="tip-box" style="margin-top:10px;"><div class="tip-icon">✂️</div><div>為了放進投影片，這頁省略了 try / catch 和 saving，完整版寫法和新增頁一樣。</div></div>
</div>
</div>

<!--
【4 分鐘】
v-if 的問題很常見：EventForm 裡 reactive({ ...props.initial }) 只執行一次。如果一開始 initial 是 null 或預設值，之後資料回來也不會更新表單。
-->

---

<div class="page-title"><div class="pt-icon">🕵️</div><div><h2>前端多送了 owner_id，會怎樣？</h2><div class="pt-sub">編輯時，表單把整個活動物件送了回去</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:6px;align-items:start;grid-template-columns:1.1fr 1fr;">
<div class="code-window sm xs">
<div class="cw-bar"><div class="cw-title">實際送出的 PUT Body</div></div>

```json
{ "name": "Python 入門工作坊", "date": "2027-01-20",
  "capacity": 30, "fee": 150,
  "id": 1, "owner_id": 1 }
```

</div>
<div>
  <ul class="check-list">
    <li><span class="ck">1</span><span><code>EventIn</code> 沒有 <code>id</code>、<code>owner_id</code>，Pydantic 直接<b>忽略</b></span></li>
    <li><span class="ck">2</span><span>就算有人在 F12 把 owner_id 改成 999，也改不了擁有者</span></li>
    <li><span class="ck">3</span><span>擁有者由後端從 <b>Token</b> 判斷，不相信前端送來的值</span></li>
  </ul>
</div>
</div>

<div class="tip-box" style="margin-top:12px;"><div class="tip-icon">🛡️</div><div>原則：<b>前端送來的一切都可能被改過</b>。這就是 S4 把 EventIn 和 EventOut 分開的原因。</div></div>

<!--
【3 分鐘】
這是在瀏覽器實際抓到的 Body。可以讓學生打開 Swagger，自己送一個帶 owner_id: 999 的 PUT，確認擁有者沒有變。
-->

---

<div class="page-title"><div class="pt-icon">🧪</div><div><h2>練習：完成新增與編輯</h2><div class="pt-sub">照著做，每一步都打開 F12 Network 看請求</div></div></div>
<div class="title-underline"></div>

<ul class="check-list" style="margin-top:10px;">
  <li><span class="ck">1</span><span>登入後新增一個活動，確認跳到新活動的頁面</span></li>
  <li><span class="ck">2</span><span>在 Network 找到那個 POST：Status 201、Request Headers 有 Authorization</span></li>
  <li><span class="ck">3</span><span>編輯費用後儲存，回到列表確認有更新</span></li>
  <li><span class="ck">4</span><span>用 SQLite Viewer 打開 <code>events.db</code>，確認資料真的寫進資料庫</span></li>
  <li><span class="ck">5</span><span>把後端關掉再打開，重新整理，資料還在</span></li>
</ul>

<!--
【4 分鐘】
第 4、5 步是今天最有成就感的地方：S6 的「重新啟動資料還在」，現在從網頁上就看得到。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">09</div>
  <h2>Loading、錯誤訊息與操作回饋</h2>
  <div class="sec-sub">讓使用者知道發生了什麼事</div>
</div>

<!--
【0 分鐘】
直接進入下一頁。
-->

---

<div class="page-title"><div class="pt-icon">🚦</div><div><h2>每個 API 請求都有三種狀態</h2><div class="pt-sub">寫畫面時，三種都要想到</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:6px;align-items:start;grid-template-columns:1.1fr 1fr;">
<div class="code-window sm xs">
<div class="cw-bar"><div class="cw-title">HomeView.vue（template 節錄）</div></div>

```vue
<p v-if="loading">載入中…</p>

<p v-else-if="error" class="error">
  {{ error }} <button @click="load">重試</button>
</p>

<p v-else-if="events.length === 0">目前沒有活動</p>

<div v-else class="list">
  <EventCard v-for="event in events" ... />
</div>
```

</div>
<div>
  <img src="/images/s9/down.png" class="shot" alt="後端沒啟動時的畫面">
  <div class="tip-box" style="margin-top:10px;"><div class="tip-icon">🧪</div><div>實測：關掉後端再重新整理，顯示錯誤和「重試」按鈕；後端開回來，按重試就好了。</div></div>
</div>
</div>

<!--
【4 分鐘】
三種狀態加上「空的」，一共四種畫面：載入中、錯誤、沒有資料、有資料。
沒有處理載入中，網路慢的時候使用者會看到「目前沒有活動」，誤以為資料不見了。
-->

---

<div class="page-title"><div class="pt-icon">💬</div><div><h2>errorMessage：把錯誤翻成人話</h2><div class="pt-sub">所有頁面共用，寫在 api.js</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-4" style="margin-top:6px;align-items:start;grid-template-columns:1.55fr 1fr;">
<div class="code-window sm xs">
<div class="cw-bar"><div class="cw-title">src/api.js（下半）</div></div>

```js
export function errorMessage(err) {
  // 沒有回應：後端沒開、網路斷了，或被 CORS 擋下
  if (!err.response) {
    return '連不上伺服器：後端沒啟動，或被 CORS 擋下'
      + '（按 F12 看 Console）'
  }
  const { status, data } = err.response
  // FastAPI 預設的英文訊息
  if (status === 401 && data?.detail === 'Not authenticated') {
    return '請先登入'
  }
  // 我們自己寫的 detail：直接顯示
  if (typeof data?.detail === 'string') return data.detail
  if (status === 422) return '資料格式不正確'
  return `發生錯誤（${status}）`
}
```

</div>
<table class="cmp mini">
  <thead><tr><th>狀況</th><th>畫面顯示</th></tr></thead>
  <tbody>
    <tr><td>沒登入</td><td>請先登入</td></tr>
    <tr><td>密碼錯</td><td>帳號或密碼錯誤</td></tr>
    <tr><td>刪別人的</td><td>只能刪除自己建立的活動</td></tr>
    <tr><td>活動不存在</td><td>找不到這個活動</td></tr>
    <tr><td>格式錯</td><td>資料格式不正確</td></tr>
  </tbody>
</table>
</div>

<!--
【4 分鐘】
右表都是實際測試的畫面文字。中間三個是 S5、S6 自己寫在 HTTPException 的 detail，所以後端訊息寫清楚，前端就輕鬆。
Not authenticated 是測試時發現的：沒帶 Token 時，FastAPI 回的是預設的英文訊息，所以另外翻譯。
-->

---

<div class="page-title"><div class="pt-icon">📣</div><div><h2>操作回饋：提示訊息與停用按鈕</h2><div class="pt-sub">按下去之後，使用者要馬上知道「有在動」和「結果如何」</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-4" style="margin-top:6px;align-items:start;grid-template-columns:1fr 1fr;">
<div>
<div class="code-window sm xs">
<div class="cw-bar"><div class="cw-title">src/notice.js：3 秒後自動消失</div></div>

```js
export const notice = ref(null)   // { text, type }
let timer

export function showNotice(text, type = 'success') {
  notice.value = { text, type }
  clearTimeout(timer)
  timer = setTimeout(() => (notice.value = null), 3000)
}
```

</div>
<div class="code-window sm xs" style="margin-top:8px;">
<div class="cw-bar"><div class="cw-title">EventForm.vue：送出中停用按鈕</div></div>

```vue
<button type="submit" :disabled="busy">
  {{ busy ? '處理中…' : submitText }}
</button>
```

</div>
</div>
<div>
  <img src="/images/s9/err-403.png" class="shot" alt="刪除別人的活動時顯示的錯誤提示">
  <img src="/images/s9/busy.png" class="shot" alt="送出中按鈕顯示處理中" style="margin-top:8px;">
</div>
</div>

<!--
【4 分鐘】
右上：bob 刪除 amy 的活動，紅色提示是後端的 403 訊息。右下：送出後、回應前，按鈕變成「處理中…」並停用。
停用按鈕可以防止連點兩次，新增出兩筆一樣的活動。
App.vue 裡用 v-if="notice" 顯示提示，:class 依 type 切換綠色或紅色。
-->

---

<div class="page-title"><div class="pt-icon">🤖</div><div><h2>AI 挑戰：錯誤只寫 console.log</h2><div class="pt-sub">程式不會壞，但使用者什麼都不知道</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
<div class="code-window sm xs">
<div class="cw-bar"><div class="cw-title">AI 常寫的</div></div>

```js
try {
  await api.post('/events', data)
  router.push('/')
} catch (err) {
  console.log(err)
}
```

</div>
<div class="chat">
  <div class="me"><div class="who">你</div>使用者按了新增，結果 401 或 422，他會看到什麼？請把錯誤顯示在畫面上，並區分 401、403、422 和連不上伺服器。</div>
</div>
</div>

<div class="tip-box" style="margin-top:12px;"><div class="tip-icon">🔍</div><div>看到 <code>catch</code> 裡只有 <code>console.log</code>，就問自己：<b>使用者</b>會知道失敗了嗎？</div></div>

<!--
【3 分鐘】
使用者不會打開 F12。按了沒反應，他只會一直按，或以為網站壞了。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">10</div>
  <h2>前後端整合測試</h2>
  <div class="sec-sub">成功的路要測，失敗的路更要測</div>
</div>

<!--
【0 分鐘】
直接進入下一頁。
-->

---

<div class="page-title"><div class="pt-icon">✅</div><div><h2>整合測試清單</h2><div class="pt-sub">準備兩個帳號（amy、bob），一項一項做，對照 Network 的狀態碼</div></div></div>
<div class="title-underline"></div>

<table class="cmp dense xs" style="margin-top:4px;">
  <thead><tr><th>#</th><th>操作</th><th>API 結果</th><th>畫面應該顯示</th></tr></thead>
  <tbody>
    <tr><td>1</td><td>沒登入就新增活動</td><td>401</td><td>請先登入</td></tr>
    <tr><td>2</td><td>密碼打錯</td><td>401</td><td>帳號或密碼錯誤</td></tr>
    <tr><td>3</td><td>amy 登入</td><td>200</td><td>導覽列出現 👤 amy</td></tr>
    <tr><td>4</td><td>新增活動</td><td>201</td><td>新增成功，跳到新活動</td></tr>
    <tr><td>5</td><td>搜尋「AI」</td><td>200</td><td>只剩名稱有 AI 的活動</td></tr>
    <tr><td>6</td><td>編輯費用</td><td>200</td><td>已儲存，費用更新</td></tr>
    <tr><td>7</td><td>打開 /events/99</td><td>404</td><td>找不到這個活動</td></tr>
    <tr><td>8</td><td>bob 刪除 amy 的活動</td><td>403</td><td>只能刪除自己建立的活動，活動還在</td></tr>
    <tr><td>9</td><td>bob 刪除自己的活動</td><td>204</td><td>已刪除活動</td></tr>
    <tr><td>10</td><td>關掉後端，重新整理</td><td>連不上</td><td>錯誤訊息和重試按鈕</td></tr>
    <tr><td>11</td><td>重新啟動後端</td><td>200</td><td>活動都還在</td></tr>
  </tbody>
</table>

<!--
【5 分鐘】
這 11 項都用今天的參考程式實際測過，結果和表格一致。
請學生兩人一組，一個操作、一個看 Network 對照。
-->

---

<div class="page-title"><div class="pt-icon">🔬</div><div><h2>F12 Network：串接的除錯工具</h2><div class="pt-sub">點一個請求，四個分頁回答四個問題</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-4" style="margin-top:10px;">
  <div class="card"><div class="card-icon tint-indigo">📍</div><h3>Headers</h3><p>送到<b>哪個網址</b>？用什麼 Method？狀態碼多少？有沒有帶 <code>Authorization</code>？</p></div>
  <div class="card"><div class="card-icon tint-green">📤</div><h3>Payload</h3><p>前端<b>送了什麼</b>？欄位名稱、型態對不對？</p></div>
  <div class="card"><div class="card-icon tint-amber">📥</div><h3>Response</h3><p>後端<b>回了什麼</b>？422 的話看 <code>loc</code> 和 <code>msg</code>。</p></div>
  <div class="card"><div class="card-icon tint-rose">⏱️</div><h3>Timing</h3><p>花了<b>多久</b>？太慢是前端還是後端的問題？</p></div>
</div>

<!--
【3 分鐘】
除錯順序：先看 Network 有沒有這個請求（沒有 = 前端沒送出），再看狀態碼，再看 Response。
這個習慣比問 AI 更快：把 Response 的內容貼給 AI，它才能給出有根據的答案。
-->

---

<div class="page-title"><div class="pt-icon">🩺</div><div><h2>常見錯誤對照表</h2><div class="pt-sub">先看症狀，再去對的地方找原因</div></div></div>
<div class="title-underline"></div>

<table class="cmp dense xs" style="margin-top:4px;">
  <thead><tr><th>你看到</th><th>可能原因</th><th>去哪裡查</th></tr></thead>
  <tbody>
    <tr><td>Console：<code>blocked by CORS policy</code></td><td>allow_origins 沒有前端網址；localhost 和 127.0.0.1 混用</td><td>網址列 vs allow_origins</td></tr>
    <tr><td><code>Network Error</code>、<code>ERR_CONNECTION_REFUSED</code></td><td>後端沒開、Port 打錯</td><td>後端的終端機</td></tr>
    <tr><td>404 <code>{"detail": "Not Found"}</code></td><td>網址拼錯，例如 <code>/event</code></td><td>Network → Request URL</td></tr>
    <tr><td>401</td><td>沒登入、Token 過期、SECRET_KEY 換過</td><td>Request Headers 的 Authorization</td></tr>
    <tr><td>422</td><td>欄位名稱、型態不對；登入送成 JSON</td><td>Response 的 loc、msg</td></tr>
    <tr><td>畫面沒變</td><td>忘了 await；沒把 res.data 放進 ref</td><td><code>console.log</code></td></tr>
  </tbody>
</table>

<!--
【3 分鐘】
SECRET_KEY 換過：後端重開時如果用了不同的 SECRET_KEY，之前發出的 Token 全部失效，會得到 401，重新登入就好。
-->

---

<div class="page-title"><div class="pt-icon">📝</div><div><h2>課後作業：個人專題前後端串接</h2><div class="pt-sub">S8 的前端，接上你自己的 API</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-4" style="margin-top:8px;">
<ul class="check-list">
  <li><span class="ck">1</span><span>一個<b>資料列表</b>：從資料庫讀取</span></li>
  <li><span class="ck">2</span><span>一個<b>新增</b>功能：寫入資料庫</span></li>
  <li><span class="ck">3</span><span>一個<b>修改</b>功能</span></li>
  <li><span class="ck">4</span><span>一個<b>刪除</b>功能</span></li>
</ul>
<div>
  <ul class="check-list">
    <li><span class="ck">5</span><span>每個操作都有載入中、錯誤訊息、成功提示</span></li>
    <li><span class="ck">6</span><span>照今天的測試清單，寫一份<b>自己專題的</b>測試紀錄</span></li>
  </ul>
  <div class="tip-box" style="margin-top:10px;"><div class="tip-icon">🤖</div><div>用了 AI 的地方要註明，並能用 F12 Network 說明每個操作送了什麼、收到什麼。</div></div>
</div>
</div>

<!--
【2 分鐘】
加分方向：註冊頁面、只有擁有者才顯示編輯和刪除按鈕（需要後端多一支 API 回傳目前登入的使用者）。
繳交方式與期限：待補。
-->

---

<div class="page-title"><div class="pt-icon">🏁</div><div><h2>驗收標準</h2><div class="pt-sub">今天結束時，你應該能做到這些</div></div></div>
<div class="title-underline"></div>

<ul class="check-list" style="margin-top:10px;">
  <li><span class="ck">1</span><span>能說明前端與後端如何透過 HTTP 和 JSON 交換資料</span></li>
  <li><span class="ck">2</span><span>能使用 Axios 呼叫 GET、POST、PUT、DELETE</span></li>
  <li><span class="ck">3</span><span>能正確處理 JSON，看得懂 422 的錯誤內容</span></li>
  <li><span class="ck">4</span><span>能說明 CORS 的用途，以及被擋下時的樣子</span></li>
  <li><span class="ck">5</span><span>網站能透過 API 正常操作資料庫，重新啟動後資料還在</span></li>
</ul>

<!--
【2 分鐘】
下一堂（S10）：把今天的前後端放進 Docker，部署到 Ubuntu 伺服器，讓外面的人也能連進來。
-->

---
layout: center
class: end-slide
---

<div style="position:relative;z-index:2;">
  <div style="font-size:72px;line-height:1.2;margin-bottom:12px;">🔌</div>
  <h1 style="font-size:48px;line-height:1.3;">前端顯示，後端把關<br>JSON 是共同語言</h1>
  <p style="margin-top:20px;">Axios · CORS · 載入中、錯誤、成功都要讓使用者知道</p>
</div>

<!--
【0 分鐘】
開放提問。
-->

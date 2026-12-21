---
theme: default
title: 資料庫與 FastAPI 整合
info: |
  2027 冬季營 S6
  第六堂課：資料庫、SQL、SQLAlchemy ORM、Alembic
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
  <div class="cover-badge">🏕️ 2027 冬季營 · 第六堂課 · 後端開發</div>
  <h1>資料庫<br>與 FastAPI 整合</h1>
  <div class="cover-sub">重新啟動之後，資料還在</div>
  <div class="cover-meta">
    <div class="m-chip">🗄️ 關聯式資料庫</div>
    <div class="m-chip">📝 SQL</div>
    <div class="m-chip">🧩 SQLAlchemy ORM</div>
    <div class="m-chip">🔁 Alembic</div>
  </div>
</div>

<!--
【1 分鐘】
S4、S5 的活動和帳號都存在 Python 的 list、dict 裡，伺服器一重新啟動就全部消失。
今天要把資料存進資料庫，完成一個真正能用的後端。
-->

---

<div class="page-title"><div class="pt-icon">🗺️</div><div><h2>今日課程地圖</h2><div class="pt-sub">第一節：資料庫與 SQL　第二節：把資料庫接進 FastAPI</div></div></div>
<div class="title-underline"></div>

<table class="cmp dense xs" style="margin-top:4px;">
  <thead><tr><th>單元</th><th>內容</th><th>🤖 AI 協作</th><th style="width:56px;">分鐘</th></tr></thead>
  <tbody>
    <tr><td><b>1　資料庫的用途</b></td><td>為什麼不用 list、不用檔案</td><td></td><td>12</td></tr>
    <tr><td><b>2　關聯式資料庫</b></td><td>用表格存、用關聯連</td><td></td><td>15</td></tr>
    <tr><td><b>3　Table、Row、Column</b></td><td>型態、限制、CREATE TABLE</td><td></td><td>18</td></tr>
    <tr><td><b>4　Primary Key、Foreign Key</b></td><td>一對多、多對多</td><td></td><td>15</td></tr>
    <tr><td><b>5　SQL 基本語法</b></td><td>SELECT、INSERT、UPDATE、DELETE、JOIN</td><td>AI 寫的 SQL 要檢查</td><td>22</td></tr>
    <tr class="rest"><td>休息</td><td></td><td></td><td>10</td></tr>
    <tr><td><b>6　SQLite</b></td><td>Python 內建的 sqlite3</td><td></td><td>12</td></tr>
    <tr><td><b>7　SQLAlchemy ORM</b></td><td>用 Python 物件操作資料庫</td><td>AI 常給舊版寫法</td><td>17</td></tr>
    <tr><td><b>8　models.py</b></td><td>定義資料表、關聯</td><td></td><td>17</td></tr>
    <tr><td><b>9　Alembic</b></td><td>資料表結構的版本控制</td><td>自動產生的 migration 要讀過</td><td>12</td></tr>
    <tr><td><b>10　FastAPI 整合</b></td><td>get_db、改寫五支 API</td><td></td><td>17</td></tr>
    <tr><td><b>11　CRUD 測試</b></td><td>重新啟動後資料還在、作業</td><td></td><td>10</td></tr>
  </tbody>
</table>

<!--
【2 分鐘】
今天的程式接續 S5：活動 API 加上會員登入，最後全部改成存在資料庫。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">01</div>
  <h2>資料庫的用途</h2>
  <div class="sec-sub">為什麼不用 list · 為什麼不用檔案</div>
</div>

<!--
【0 分鐘】
直接進入下一頁。
-->

---

<div class="page-title"><div class="pt-icon">💨</div><div><h2>現在的問題：重新啟動就消失</h2><div class="pt-sub">list 和 dict 存在記憶體裡，程式結束，記憶體就還給作業系統</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">S4、S5 的 main.py</div></div>

```python
events = [ {...}, {...} ]   # 記憶體
users = {}                  # 記憶體
```

</div>
<div>
<table class="cmp mini">
  <thead><tr><th></th><th>記憶體（RAM）</th><th>硬碟（磁碟）</th></tr></thead>
  <tbody>
    <tr><td>速度</td><td>非常快</td><td>較慢</td></tr>
    <tr><td>關機、程式結束</td><td><b>消失</b></td><td><b>保留</b></td></tr>
    <tr><td>C++ 對照</td><td>變數、<code>vector</code></td><td><code>fstream</code> 寫的檔案</td></tr>
  </tbody>
</table>
</div>
</div>

<div class="tip-box" style="margin-top:14px;"><div class="tip-icon">🎯</div><div>今天的目標：<b>註冊的帳號、新增的活動，重新啟動 FastAPI 之後都還在。</b></div></div>

<!--
【4 分鐘】
請學生回想：S4 測試時，存檔讓伺服器自動重新載入，資料就回到初始的兩筆。
真實網站不可能每次更新程式就讓所有會員消失，所以要把資料存到硬碟上。
-->

---

<div class="page-title"><div class="pt-icon">📄</div><div><h2>存成 JSON 檔案不就好了？</h2><div class="pt-sub">小程式可以，網站會遇到這些問題</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-4" style="margin-top:10px;">
  <div class="card"><div class="card-icon tint-rose">👥</div><h3>很多人同時寫入</h3><p>兩個人同時報名，各自讀檔、改、寫回去，後寫的會蓋掉先寫的。</p></div>
  <div class="card"><div class="card-icon tint-amber">🐢</div><h3>資料變多就變慢</h3><p>找一筆活動，要把整個檔案讀進來一筆一筆比對。</p></div>
  <div class="card"><div class="card-icon tint-indigo">🧩</div><h3>資料不一致</h3><p>刪掉一位使用者，他建立的活動還指著他，沒有人會阻止。</p></div>
  <div class="card"><div class="card-icon tint-cyan">💥</div><h3>寫到一半當機</h3><p>檔案只寫了一半，整個檔案壞掉，所有資料都讀不出來。</p></div>
</div>

<!--
【4 分鐘】
資料庫就是專門解決這四個問題的軟體：同時存取、快速搜尋、保證資料一致、當機也不會寫壞。
第三點就是專案一 B05、B11 那種資料不一致的問題，資料庫可以從結構上防止一部分。
-->

---

<div class="page-title"><div class="pt-icon">🗂️</div><div><h2>常見的資料庫</h2><div class="pt-sub">S1 介紹過 SQL 與 NoSQL，今天專心學關聯式資料庫</div></div></div>
<div class="title-underline"></div>

<table class="cmp" style="margin-top:8px;">
  <thead><tr><th>類型</th><th>代表</th><th>特色</th></tr></thead>
  <tbody>
    <tr><td rowspan="3"><b>關聯式（SQL）</b></td><td><b>SQLite</b></td><td>一個檔案就是一個資料庫，Python 內建（今天使用）</td></tr>
    <tr><td>PostgreSQL</td><td>功能完整，正式網站最常用之一</td></tr>
    <tr><td>MySQL</td><td>歷史悠久，非常多網站使用</td></tr>
    <tr><td rowspan="2"><b>非關聯式（NoSQL）</b></td><td>MongoDB</td><td>存 JSON 般的文件，結構有彈性</td></tr>
    <tr><td>Redis</td><td>資料放在記憶體，速度極快，常用來做快取</td></tr>
  </tbody>
</table>

<div class="tip-box" style="margin-top:14px;"><div class="tip-icon">🔁</div><div>今天學的 SQL 和 SQLAlchemy，換成 PostgreSQL 或 MySQL 幾乎一樣，通常只要改連線網址。</div></div>

<!--
【4 分鐘】
選 SQLite 的原因：不用安裝伺服器、Python 內建、整個資料庫就是一個檔案，最適合學習。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">02</div>
  <h2>關聯式資料庫</h2>
  <div class="sec-sub">用表格存 · 用關聯連</div>
</div>

<!--
【0 分鐘】
直接進入下一頁。
-->

---

<div class="page-title"><div class="pt-icon">📊</div><div><h2>資料存在一張一張的表格裡</h2><div class="pt-sub">就像 Excel：每張表存一種資料</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1fr 1.6fr;">
<div>
  <div class="mini-label">users</div>
  <table class="cmp mini">
    <thead><tr><th>id</th><th>username</th></tr></thead>
    <tbody><tr><td>1</td><td>xiaoming</td></tr><tr><td>2</td><td>xiaohua</td></tr></tbody>
  </table>
</div>
<div>
  <div class="mini-label">events</div>
  <table class="cmp mini">
    <thead><tr><th>id</th><th>name</th><th>date</th><th>fee</th><th>owner_id</th></tr></thead>
    <tbody>
      <tr><td>1</td><td>Python 入門工作坊</td><td>2027-01-20</td><td>300</td><td><b>1</b></td></tr>
      <tr><td>2</td><td>AI 應用講座</td><td>2027-01-21</td><td>0</td><td><b>1</b></td></tr>
      <tr><td>3</td><td>校園黑客松</td><td>2027-01-23</td><td>600</td><td><b>2</b></td></tr>
    </tbody>
  </table>
</div>
</div>

<div class="tip-box" style="margin-top:16px;"><div class="tip-icon">🔗</div><div><b>關聯：</b><code>events.owner_id</code> 存的是 <code>users.id</code>。看到 owner_id = 1，就到 users 找 id = 1 的人：xiaoming。</div></div>

<!--
【5 分鐘】
「關聯式」指的就是表格之間用編號互相連結。
問學生：3 號活動是誰建立的？答案：owner_id 是 2，查 users 表，是 xiaohua。
-->

---

<div class="page-title"><div class="pt-icon">✂️</div><div><h2>為什麼要拆成好幾張表？</h2><div class="pt-sub">每一份資料只存一次</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
<div>
  <div class="mini-label">❌ 全部放在一張表</div>
  <table class="cmp mini">
    <thead><tr><th>活動</th><th>建立者</th><th>建立者 email</th></tr></thead>
    <tbody>
      <tr><td>Python 入門工作坊</td><td>xiaoming</td><td>ming@example.com</td></tr>
      <tr><td>AI 應用講座</td><td>xiaoming</td><td><b>ming@exmaple.com</b></td></tr>
    </tbody>
  </table>
  <div class="tip-box" style="margin-top:10px;"><div class="tip-icon">😵</div><div>同一個人的 email 存了兩次，還打錯一次。改 email 時要改很多列，漏改就不一致。</div></div>
</div>
<div>
  <div class="mini-label">✅ 拆開，用編號連結</div>
  <ul class="check-list">
    <li><span class="ck">1</span><span>使用者資料只存在 <b>users</b> 一次</span></li>
    <li><span class="ck">2</span><span>活動只記 <b>owner_id</b></span></li>
    <li><span class="ck">3</span><span>改 email 只要改一個地方</span></li>
  </ul>
  <div class="tip-box" style="margin-top:10px;"><div class="tip-icon">🔁</div><div>就像寫程式不要複製貼上同一段邏輯，而是寫成函式呼叫。</div></div>
</div>
</div>

<!--
【5 分鐘】
這個原則叫做正規化（normalization），不用記名詞，記住「同一份資料只存一次」。
請學生找出左邊表格的錯字：exmaple。這就是重複存資料的後果。
-->

---

<div class="page-title"><div class="pt-icon">🔁</div><div><h2>對照專案一：dict 變成資料表</h2><div class="pt-sub">專案一的 db 其實已經是關聯式的設計</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">專案一的資料</div></div>

```python
db = {
    "events": {"E001": {...}, ...},
    "participants": {"P001": {...}, ...},
    "registrations": [
        {"event_id": "E001",
         "participant_id": "P001",
         "amount": 240,
         "status": "registered"},
    ],
}
```

</div>
<div>
<table class="cmp mini">
  <thead><tr><th>專案一</th><th>資料庫</th></tr></thead>
  <tbody>
    <tr><td><code>db["events"]</code></td><td>events 表</td></tr>
    <tr><td><code>db["participants"]</code></td><td>participants 表</td></tr>
    <tr><td><code>db["registrations"]</code></td><td>registrations 表</td></tr>
    <tr><td><code>"E001"</code> 這個鍵</td><td>主鍵（Primary Key）</td></tr>
    <tr><td>報名紀錄的 <code>event_id</code></td><td>外鍵（Foreign Key）</td></tr>
  </tbody>
</table>
<div class="tip-box" style="margin-top:10px;"><div class="tip-icon">🎯</div><div>專案一 B10 拿錯欄位比對，在資料庫裡就是 JOIN 錯了欄位。</div></div>
</div>
</div>

<!--
【5 分鐘】
專案一的報名紀錄就是一張「連接兩張表」的表，第 4 單元會說明它叫多對多關聯。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">03</div>
  <h2>Table、Row、Column</h2>
  <div class="sec-sub">型態 · 限制 · CREATE TABLE</div>
</div>

<!--
【0 分鐘】
直接進入下一頁。
-->

---

<div class="page-title"><div class="pt-icon">🧱</div><div><h2>三個基本名詞</h2><div class="pt-sub">用 C++ 的 struct 來理解</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">C++</div></div>

```cpp
struct Event {          // Table 的結構
    int id;             // Column
    string name;        // Column
    int fee;            // Column
};
vector<Event> events;   // Table 的內容
// 每 push_back 一筆就是一個 Row
events.push_back({1, "Python 入門工作坊", 300});
```

</div>
<div>
<table class="cmp">
  <thead><tr><th>名詞</th><th>意思</th></tr></thead>
  <tbody>
    <tr><td><b>Table</b> 資料表</td><td>一種資料，例如活動</td></tr>
    <tr><td><b>Column</b> 欄位</td><td>每筆資料都有的屬性，有固定<b>型態</b></td></tr>
    <tr><td><b>Row</b> 列、紀錄</td><td>一筆資料，例如一場活動</td></tr>
    <tr><td><b>Schema</b> 結構</td><td>有哪些表、每張表有哪些欄位</td></tr>
  </tbody>
</table>
</div>
</div>

<!--
【5 分鐘】
和 Python 的 dict 不同，資料表的每一列都必須有相同的欄位，型態也固定，更像 C++ 的 struct。
Schema 這個詞今天會一直出現：models.py 就是用來定義 schema 的。
-->

---

<div class="page-title"><div class="pt-icon">🏷️</div><div><h2>欄位的型態與限制</h2><div class="pt-sub">限制（constraint）讓資料庫幫你擋下錯誤的資料</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
<table class="cmp">
  <thead><tr><th>SQLite 型態</th><th>存什麼</th></tr></thead>
  <tbody>
    <tr><td><code>INTEGER</code></td><td>整數</td></tr>
    <tr><td><code>REAL</code></td><td>小數</td></tr>
    <tr><td><code>TEXT</code></td><td>文字（日期也常存成文字）</td></tr>
    <tr><td><code>BLOB</code></td><td>二進位資料</td></tr>
  </tbody>
</table>
<table class="cmp">
  <thead><tr><th>限制</th><th>作用</th></tr></thead>
  <tbody>
    <tr><td><code>NOT NULL</code></td><td>不能是空值</td></tr>
    <tr><td><code>UNIQUE</code></td><td>不能重複，例如帳號</td></tr>
    <tr><td><code>DEFAULT 0</code></td><td>沒給值時的預設值</td></tr>
    <tr><td><code>CHECK (capacity &gt; 0)</code></td><td>必須符合條件</td></tr>
  </tbody>
</table>
</div>

<div class="tip-box" style="margin-top:14px;"><div class="tip-icon">🛡️</div><div>Pydantic 擋住 API 送來的錯誤資料；資料庫的限制是<b>最後一道防線</b>，不管資料從哪裡來都會檢查。</div></div>

<!--
【6 分鐘】
NULL 是「沒有值」，類似 Python 的 None。
SQLite 的型態比較寬鬆，其他資料庫（PostgreSQL）型態更嚴格，例如有專門的 DATE 型態。
-->

---

<div class="page-title"><div class="pt-icon">🏗️</div><div><h2>建立資料表：CREATE TABLE</h2><div class="pt-sub">SQL 是資料庫的語言，關鍵字習慣用大寫</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1.4fr 1fr;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">schema.sql</div></div>

```sql
CREATE TABLE users (
    id       INTEGER PRIMARY KEY,
    username TEXT NOT NULL UNIQUE
);

CREATE TABLE events (
    id       INTEGER PRIMARY KEY,
    name     TEXT    NOT NULL,
    date     TEXT    NOT NULL,
    capacity INTEGER NOT NULL CHECK (capacity > 0),
    fee      INTEGER NOT NULL DEFAULT 0,
    owner_id INTEGER NOT NULL REFERENCES users(id)
);
```

</div>
<div>
  <ul class="check-list">
    <li><span class="ck">1</span><span>每個欄位：<b>名稱 型態 限制</b></span></li>
    <li><span class="ck">2</span><span><code>PRIMARY KEY</code>、<code>REFERENCES</code>：下一個單元</span></li>
    <li><span class="ck">3</span><span>每個敘述以 <code>;</code> 結尾，像 C++</span></li>
  </ul>
  <div class="tip-box" style="margin-top:10px;"><div class="tip-icon">🔁</div><div>和 Pydantic 的 EventIn 比一比：同樣的規則，寫在不同的地方。</div></div>
</div>
</div>

<!--
【5 分鐘】
這段 SQL 我實際在 SQLite 執行過，第 5 單元的範例都是在這兩張表上跑的。
今天第二節會用 SQLAlchemy 產生這段 SQL，不用手寫，但要看得懂。
-->

---

<div class="page-title"><div class="pt-icon">✍️</div><div><h2>練習：設計報名表</h2><div class="pt-sub">先在紙上畫，不用寫程式</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:10px;align-items:start;">
<div>
  <div class="mini-label">需求</div>
  <ul class="check-list">
    <li><span class="ck">1</span><span>記錄「誰」報名了「哪個活動」</span></li>
    <li><span class="ck">2</span><span>要記錄應繳金額</span></li>
    <li><span class="ck">3</span><span>取消時不刪除，改狀態（像專案一）</span></li>
  </ul>
</div>
<div>
  <div class="mini-label">請寫出</div>
  <ul class="check-list">
    <li><span class="ck">?</span><span>表格名稱</span></li>
    <li><span class="ck">?</span><span>每個欄位的名稱、型態、限制</span></li>
    <li><span class="ck">?</span><span>哪些欄位連到其他表？</span></li>
  </ul>
</div>
</div>

<!--
【2 分鐘】
參考答案：registrations(id INTEGER PRIMARY KEY, event_id INTEGER NOT NULL REFERENCES events(id), user_id INTEGER NOT NULL REFERENCES users(id), amount INTEGER NOT NULL, status TEXT NOT NULL DEFAULT 'registered')。
下一個單元會用到這張表。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">04</div>
  <h2>Primary Key、Foreign Key</h2>
  <div class="sec-sub">主鍵 · 外鍵 · 一對多 · 多對多</div>
</div>

<!--
【0 分鐘】
直接進入下一頁。
-->

---

<div class="page-title"><div class="pt-icon">🔑</div><div><h2>主鍵與外鍵</h2><div class="pt-sub">主鍵：找到「這一筆」　外鍵：指向「另一張表的那一筆」</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:10px;">
  <div class="card"><div class="card-icon tint-indigo">🔑</div><h3>Primary Key 主鍵</h3><p>每一列的<b>唯一識別</b>，不能重複、不能是空值。<br><code>id INTEGER PRIMARY KEY</code>：新增時沒給值，SQLite 會自動編號。</p></div>
  <div class="card"><div class="card-icon tint-cyan">🔗</div><h3>Foreign Key 外鍵</h3><p>存的是<b>另一張表的主鍵</b>。<br><code>owner_id ... REFERENCES users(id)</code>：資料庫會檢查這個 id 真的存在。</p></div>
</div>

<div class="tip-box" style="margin-top:14px;"><div class="tip-icon">🎯</div><div>還記得 S4 用 <code>len(events) + 1</code> 產生 id 會重複嗎？交給資料庫的主鍵自動編號，就不會有這個問題。</div></div>

<!--
【5 分鐘】
我實際測試過：刪除 2 號活動後再新增，SQLite 給的是 4 號，不會和既有的重複。
注意：如果刪除的是編號最大的那一筆，SQLite 可能會重新使用那個編號；需要永不重複時要加 AUTOINCREMENT。
-->

---

<div class="page-title"><div class="pt-icon">🕸️</div><div><h2>關聯的種類</h2><div class="pt-sub">設計資料庫時，先想清楚兩種資料是什麼關係</div></div></div>
<div class="title-underline"></div>

<table class="cmp" style="margin-top:8px;">
  <thead><tr><th style="width:120px;">關係</th><th>例子</th><th>怎麼存</th></tr></thead>
  <tbody>
    <tr><td><b>一對多</b></td><td>一個使用者建立<b>很多</b>活動，一個活動只有<b>一個</b>建立者</td><td>在「多」的那邊放外鍵：<code>events.owner_id</code></td></tr>
    <tr><td><b>多對多</b></td><td>一個人報名很多活動，一個活動有很多人報名</td><td>多一張<b>中間表</b>：<code>registrations</code>，存兩個外鍵</td></tr>
    <tr><td><b>一對一</b></td><td>一個使用者有一份個人檔案</td><td>其中一邊放外鍵，並加 <code>UNIQUE</code></td></tr>
  </tbody>
</table>

<div class="flow" style="margin-top:16px;">
  <div class="step"><span class="s-icon">👤</span><div class="s-label">users</div></div>
  <div class="arrow">←</div>
  <div class="step"><span class="s-icon">🎟️</span><div class="s-label">registrations</div><div class="s-desc">user_id · event_id</div></div>
  <div class="arrow">→</div>
  <div class="step"><span class="s-icon">📅</span><div class="s-label">events</div></div>
</div>

<!--
【5 分鐘】
剛剛練習設計的報名表，就是多對多的中間表。專案一的 registrations list 也是同樣的設計。
-->

---

<div class="page-title"><div class="pt-icon">🛡️</div><div><h2>資料庫幫你擋下錯誤</h2><div class="pt-sub">以下錯誤都是實際執行得到的訊息</div></div></div>
<div class="title-underline"></div>

<table class="cmp" style="margin-top:8px;">
  <thead><tr><th>操作</th><th>錯誤訊息</th></tr></thead>
  <tbody>
    <tr><td>新增活動，owner_id = 99（不存在）</td><td><code>FOREIGN KEY constraint failed</code></td></tr>
    <tr><td>刪除一位還有活動的使用者</td><td><code>FOREIGN KEY constraint failed</code></td></tr>
    <tr><td>新增活動，名額 0</td><td><code>CHECK constraint failed: capacity &gt; 0</code></td></tr>
    <tr><td>註冊已存在的帳號</td><td><code>UNIQUE constraint failed: users.username</code></td></tr>
  </tbody>
</table>

<div class="tip-box" style="margin-top:14px;"><div class="tip-icon">⚠️</div><div><b>SQLite 的陷阱：</b>預設<b>不檢查外鍵</b>，每次連線都要先執行 <code>PRAGMA foreign_keys = ON</code>。我實際測過：沒加這行，owner_id = 99 也能新增成功。</div></div>

<!--
【5 分鐘】
專案一的 B05 取消報名沒有檢查資料一致性；資料庫的外鍵可以從結構上防止「指向不存在的資料」。
PRAGMA 這個陷阱非常常見，連很多教學文章都沒提，第二節的 database.py 會處理。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">05</div>
  <h2>SQL 基本語法</h2>
  <div class="sec-sub">INSERT · SELECT · UPDATE · DELETE · JOIN</div>
</div>

<!--
【0 分鐘】
直接進入下一頁。
-->

---

<div class="page-title"><div class="pt-icon">➕</div><div><h2>INSERT：新增資料</h2><div class="pt-sub">CRUD 的 C（Create）</div></div></div>
<div class="title-underline"></div>

<div class="code-window" style="margin-top:4px;">
<div class="cw-bar"><div class="cw-title">SQL</div></div>

```sql
INSERT INTO users (username) VALUES ('xiaoming');
INSERT INTO users (username) VALUES ('xiaohua');

INSERT INTO events (name, date, capacity, fee, owner_id)
VALUES ('Python 入門工作坊', '2027-01-20', 30, 300, 1);
INSERT INTO events (name, date, capacity, fee, owner_id)
VALUES ('AI 應用講座', '2027-01-21', 50, 0, 1);
INSERT INTO events (name, date, capacity, fee, owner_id)
VALUES ('校園黑客松', '2027-01-23', 20, 600, 2);
```

</div>

<div class="grid grid-cols-2 gap-5" style="margin-top:12px;">
  <div class="tip-box"><div class="tip-icon">🔑</div><div>沒有給 <code>id</code>，SQLite 自動編號 1、2、3。</div></div>
  <div class="tip-box"><div class="tip-icon">✏️</div><div>SQL 的文字用<b>單引號</b>，和 JSON 相反。</div></div>
</div>

<!--
【4 分鐘】
欄位名稱和值的順序要一一對應。
-->

---

<div class="page-title"><div class="pt-icon">🔍</div><div><h2>SELECT：查詢資料</h2><div class="pt-sub">CRUD 的 R（Read），最常用的 SQL</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1.25fr 1fr;">
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">SQL</div></div>

```sql
-- 全部欄位、全部資料
SELECT * FROM events;

-- 指定欄位、條件、排序
SELECT name, fee FROM events
WHERE fee > 0
ORDER BY fee DESC;

-- 模糊搜尋：% 代表任意文字
SELECT id, name FROM events
WHERE name LIKE '%講座%';

-- 每個人建立了幾個活動
SELECT owner_id, COUNT(*) FROM events
GROUP BY owner_id;
```

</div>
<div class="code-window">
<div class="cw-bar"><div class="cw-title">實際結果</div></div>
<pre class="out"><span class="dim">fee &gt; 0，由高到低</span>
('校園黑客松', 600)
('Python 入門工作坊', 300)
&nbsp;
<span class="dim">LIKE '%講座%'</span>
(2, 'AI 應用講座')
&nbsp;
<span class="dim">GROUP BY owner_id</span>
(1, 2)
(2, 1)</pre>
</div>
</div>

<!--
【5 分鐘】
右邊是用 Python sqlite3 實際執行的結果。
SELECT 的閱讀順序：從哪張表（FROM）→ 篩選（WHERE）→ 排序（ORDER BY）→ 要哪些欄位（SELECT）。
-- 開頭是 SQL 的註解。
-->

---

<div class="page-title"><div class="pt-icon">🔗</div><div><h2>JOIN：把兩張表接起來</h2><div class="pt-sub">「每個活動的建立者叫什麼名字？」</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1.3fr 1fr;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">SQL</div></div>

```sql
SELECT events.name, users.username
FROM events
JOIN users ON events.owner_id = users.id;
```

</div>
<div class="code-window">
<div class="cw-bar"><div class="cw-title">實際結果</div></div>
<pre class="out">('Python 入門工作坊', 'xiaoming')
('AI 應用講座', 'xiaoming')
('校園黑客松', 'xiaohua')</pre>
</div>
</div>

<div class="tip-box" style="margin-top:14px;"><div class="tip-icon">🔁</div><div>用 C++ 想：兩層迴圈，外層走訪 events、內層找 id 相等的 user。資料庫會用更有效率的方法做這件事。</div></div>

<!--
【4 分鐘】
ON 後面是「怎麼對應」：活動的 owner_id 等於使用者的 id。
如果 ON 寫錯欄位，就是專案一 B10 的錯誤：結果會是空的或錯的。
-->

---

<div class="page-title"><div class="pt-icon">✏️</div><div><h2>UPDATE、DELETE：修改與刪除</h2><div class="pt-sub">CRUD 的 U 和 D，一定要加 WHERE</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">SQL</div></div>

```sql
UPDATE events SET fee = 250
WHERE id = 1;

DELETE FROM events
WHERE id = 2;
```

</div>
<div>
  <div class="card" style="border-left:4px solid #e11d48;"><h3>💥 忘了 WHERE</h3><p><code>DELETE FROM events;</code><br>會刪掉<b>整張表</b>的資料，而且不會先問你。</p></div>
  <div class="tip-box" style="margin-top:10px;"><div class="tip-icon">🧪</div><div>習慣：先用同樣的 WHERE 寫一次 <code>SELECT</code>，確認選到的是對的，再改成 UPDATE、DELETE。</div></div>
</div>
</div>

<!--
【4 分鐘】
真實世界有很多因為漏了 WHERE 而清空資料的事故。所以正式資料庫一定要有備份，而且不要直接在正式資料庫上手動下指令。
-->

---

<div class="page-title"><div class="pt-icon">🥊</div><div><h2>AI 寫的 SQL 要檢查：SQL Injection</h2><div class="pt-sub">把使用者輸入直接拼進 SQL，是最危險的寫法</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1.3fr 1fr;">
<div>
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">❌ 用 f-string 拼接</div></div>

```python
keyword = "' OR '1'='1"     # 使用者輸入
sql = ("SELECT id, name FROM events "
       f"WHERE name = '{keyword}'")
cur.execute(sql).fetchall()
```

<pre class="out"><span class="err">[(1, 'Python 入門工作坊'), (3, '校園黑客松')]</span></pre>
</div>
<div class="code-window sm" style="margin-top:10px;">
<div class="cw-bar"><div class="cw-title">✅ 用 ? 參數</div></div>

```python
cur.execute("SELECT id, name FROM events "
            "WHERE name = ?", (keyword,)).fetchall()
```

<pre class="out"><span class="ok">[]</span></pre>
</div>
</div>
<div>
  <ul class="check-list">
    <li><span class="ck">1</span><span>拼接後變成 <code>WHERE name = '' OR '1'='1'</code>，條件永遠成立，<b>所有資料</b>都被查出來</span></li>
    <li><span class="ck">2</span><span>同樣手法可以繞過登入、刪除資料</span></li>
    <li><span class="ck">3</span><span>用 <code>?</code>，輸入永遠只會被當成「值」</span></li>
  </ul>
  <div class="tip-box" style="margin-top:10px;"><div class="tip-icon">🤖</div><div><b>練習：</b>請 AI 寫「依名稱搜尋活動」的 sqlite3 程式，檢查它有沒有用 f-string 拼 SQL。</div></div>
</div>
</div>

<!--
【5 分鐘】
兩個結果都是實際執行的：拼接版本查出所有活動，參數版本查不到任何東西，因為沒有活動的名稱真的叫那串文字。
SQL Injection 是最常見的網站漏洞之一。第二節的 SQLAlchemy 會自動使用參數，但如果用它的 text() 自己拼字串，一樣會有問題。
-->

---
layout: center
class: break-slide
---

<div class="break-icon">☕</div>
<h1>休息 10 分鐘</h1>
<p>接下來：把資料庫接進 FastAPI</p>

<!--
【10 分鐘】
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">06</div>
  <h2>SQLite</h2>
  <div class="sec-sub">一個檔案就是一個資料庫</div>
</div>

<!--
【0 分鐘】
直接進入下一頁。
-->

---

<div class="page-title"><div class="pt-icon">🪶</div><div><h2>SQLite 的特色</h2><div class="pt-sub">世界上使用最廣的資料庫之一，你的手機裡就有</div></div></div>
<div class="title-underline"></div>

<table class="cmp" style="margin-top:8px;">
  <thead><tr><th></th><th>SQLite</th><th>PostgreSQL、MySQL</th></tr></thead>
  <tbody>
    <tr><td><b>安裝</b></td><td>不用，Python 內建 <code>sqlite3</code></td><td>要安裝並啟動資料庫伺服器</td></tr>
    <tr><td><b>資料存在</b></td><td>一個 <code>.db</code> 檔案</td><td>資料庫伺服器裡</td></tr>
    <tr><td><b>連線</b></td><td>直接開檔案</td><td>透過網路，要帳號密碼</td></tr>
    <tr><td><b>同時寫入</b></td><td>一次只能一個人寫</td><td>很多人同時寫</td></tr>
    <tr><td><b>適合</b></td><td>學習、手機 App、小型網站</td><td>正式上線、流量大的網站</td></tr>
  </tbody>
</table>

<div class="tip-box" style="margin-top:14px;"><div class="tip-icon">🙈</div><div><code>events.db</code> 裡有使用者的資料，記得加進 <code>.gitignore</code>，不要上傳到 GitHub。</div></div>

<!--
【4 分鐘】
SQLite 不適合大量同時寫入，但讀取很快。很多 App 的本地資料都存在 SQLite。
-->

---

<div class="page-title"><div class="pt-icon">🐍</div><div><h2>用 Python 的 sqlite3 操作</h2><div class="pt-sub">不用安裝任何套件</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1.75fr 1fr;">
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">sql_demo.py</div></div>

```python
import sqlite3

conn = sqlite3.connect("camp.db")   # 沒有就建立
conn.execute("PRAGMA foreign_keys = ON")
cur = conn.cursor()

sql = ("INSERT INTO events (name, date, capacity, owner_id) "
       "VALUES (?, ?, ?, ?)")
cur.execute(sql, ("資料分析講座", "2027-01-24", 10, 1))
conn.commit()                       # 寫入才會真的存檔

rows = cur.execute("SELECT id, name FROM events").fetchall()
print(rows)
conn.close()
```

</div>
<div>
  <ul class="check-list">
    <li><span class="ck">1</span><span><code>connect</code>：打開（或建立）資料庫檔案</span></li>
    <li><span class="ck">2</span><span><code>execute</code>：執行 SQL，值用 <code>?</code></span></li>
    <li><span class="ck">3</span><span><code>commit</code>：確認寫入；沒 commit 就關掉，修改會消失</span></li>
    <li><span class="ck">4</span><span><code>fetchall</code>：取回結果，每列是一個 tuple</span></li>
  </ul>
</div>
</div>

<!--
【5 分鐘】
請學生把第一節的 SQL 放進 Python 執行一次，看到 camp.db 檔案被建立。
commit 的概念叫做交易（transaction）：一組修改要嘛全部成功，要嘛全部取消，不會只寫一半。這解決了第 1 單元「寫到一半當機」的問題。
-->

---

<div class="page-title"><div class="pt-icon">👀</div><div><h2>看看資料庫裡有什麼</h2><div class="pt-sub">用工具直接看資料表，除錯時很好用</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-4" style="margin-top:10px;">
  <div class="card"><div class="card-icon tint-indigo">🧩</div><h3>VS Code 擴充套件</h3><p>在擴充套件市集搜尋 <b>SQLite Viewer</b>，安裝後直接點 <code>.db</code> 檔案，就能看到每張表。</p></div>
  <div class="card"><div class="card-icon tint-cyan">🖥️</div><h3>DB Browser for SQLite</h3><p>免費的桌面程式，可以瀏覽、搜尋、直接執行 SQL。</p></div>
</div>

<div class="tip-box" style="margin-top:14px;"><div class="tip-icon">⚠️</div><div>用工具<b>看</b>就好，盡量不要直接改資料。改資料要透過 API，才會經過所有的檢查。</div></div>

<!--
【3 分鐘】
課前請助教先確認擴充套件能安裝。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">07</div>
  <h2>SQLAlchemy ORM</h2>
  <div class="sec-sub">用 Python 物件操作資料庫</div>
</div>

<!--
【0 分鐘】
直接進入下一頁。
-->

---

<div class="page-title"><div class="pt-icon">🧩</div><div><h2>ORM 是什麼？</h2><div class="pt-sub">Object-Relational Mapping：把資料表對應到 Python 的 class</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
<div>
<table class="cmp">
  <thead><tr><th>資料庫</th><th>ORM（Python）</th></tr></thead>
  <tbody>
    <tr><td>Table</td><td>class <code>Event</code></td></tr>
    <tr><td>Column</td><td>屬性 <code>event.name</code></td></tr>
    <tr><td>Row</td><td>物件 <code>Event(...)</code></td></tr>
    <tr><td>Foreign Key</td><td><code>event.owner</code> 直接拿到 User</td></tr>
  </tbody>
</table>
</div>
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">同一件事</div></div>

```sql
-- SQL
INSERT INTO events
  (name, date, capacity, owner_id)
VALUES
  ('資料分析講座', '2027-01-24', 10, 1);
```

```python
# ORM
event = Event(name="資料分析講座",
              date="2027-01-24",
              capacity=10, owner_id=1)
db.add(event)
db.commit()
```

</div>
</div>

<!--
【4 分鐘】
SQLAlchemy 是 Python 最常用的 ORM。它會把 Python 的操作翻譯成 SQL。
-->

---

<div class="page-title"><div class="pt-icon">⚖️</div><div><h2>為什麼用 ORM？</h2><div class="pt-sub">好處很多，但你還是要懂 SQL</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:10px;">
  <div class="card" style="border-left:4px solid #10b981;"><h3>✅ 好處</h3><p>· 寫 Python 就好，編輯器會提示欄位名稱<br>· 自動使用參數，避免 SQL Injection<br>· 換資料庫幾乎不用改程式<br>· 搭配 Alembic 管理資料表結構</p></div>
  <div class="card" style="border-left:4px solid #f59e0b;"><h3>⚠️ 要注意</h3><p>· 看不到實際執行的 SQL，效能問題不好查<br>· 複雜的查詢有時用 SQL 更清楚<br>· 出錯時的錯誤訊息還是 SQL 的錯誤</p></div>
</div>

<div class="tip-box" style="margin-top:14px;"><div class="tip-icon">🎯</div><div>這就是第一節先學 SQL 的原因：ORM 出問題時，你要能讀懂它產生的 SQL。</div></div>

<!--
【3 分鐘】
就像有了 AI 還是要能讀懂程式碼，有了 ORM 還是要能讀懂 SQL。
-->

---

<div class="page-title"><div class="pt-icon">🔌</div><div><h2>database.py：連線設定</h2><div class="pt-sub">整個專案共用一份，<code>pip install sqlalchemy</code></div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:4px;align-items:start;grid-template-columns:1.3fr 1fr;">
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">database.py（上半）</div></div>

```python
from sqlalchemy import create_engine, event
from sqlalchemy.orm import DeclarativeBase, sessionmaker

# 換資料庫只要改這一行
DATABASE_URL = "sqlite:///./events.db"

engine = create_engine(
    DATABASE_URL,
    connect_args={"check_same_thread": False})

# SQLite 預設不檢查外鍵，連線時打開
@event.listens_for(engine, "connect")
def enable_foreign_keys(dbapi_connection,
                        connection_record):
    dbapi_connection.execute(
        "PRAGMA foreign_keys = ON")
```

</div>
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">database.py（下半）</div></div>

```python
# 產生 Session 的工廠
SessionLocal = sessionmaker(bind=engine)


# 所有 model 的父類別
class Base(DeclarativeBase):
    pass


# 每個請求一個 Session，用完關閉
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
```

</div>
</div>

<!--
【5 分鐘】
engine：負責和資料庫連線。Session：一次工作階段，用來新增、查詢、commit。
check_same_thread=False：FastAPI 可能在不同的執行緒處理請求，SQLite 預設不允許，所以要關掉這個檢查。
get_db 用 yield：請求開始時建立 Session，請求結束後一定會關閉，即使中間出錯。第 10 單元會用 Depends 使用它。
-->

---

<div class="page-title"><div class="pt-icon">🔍</div><div><h2>用 ORM 查詢</h2><div class="pt-sub">SQLAlchemy 2.0 的寫法：<code>select()</code></div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1.35fr 1fr;">
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">orm_demo.py</div></div>

```python
from sqlalchemy import select
from database import SessionLocal
import models

with SessionLocal() as db:
    stmt = select(models.User).where(
        models.User.username == "xiaoming")
    user = db.scalar(stmt)
    print(user.id, user.username)
    for e in user.events:                   # 一對多
        print(" -", e.name, e.fee)

    event = db.get(models.Event, 3)         # 用主鍵找
    print(event.name, "建立者：", event.owner.username)
```

</div>
<div>
<div class="code-window">
<div class="cw-bar"><div class="cw-title">實際輸出</div></div>
<pre class="out">1 xiaoming
 - Python 入門工作坊 250
 - 資料分析講座 0
校園黑客松 建立者： xiaohua</pre>
</div>
<div class="tip-box" style="margin-top:10px;"><div class="tip-icon">🤖</div><div>AI 常給舊版寫法：<code>db.query(User).filter(...)</code>、<code>declarative_base()</code>。還能用，但已是舊式，先確認 SQLAlchemy 版本。</div></div>
</div>
</div>

<!--
【5 分鐘】
user.events 和 event.owner 是 relationship，下一個單元定義。不用寫 JOIN，SQLAlchemy 會自動查。
印出 select 物件可以看到它產生的 SQL：SELECT events.id, events.name ... FROM events WHERE events.fee 大於 :fee_1 ORDER BY events.date，參數是自動處理的。
我用的版本是 SQLAlchemy 2.1。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">08</div>
  <h2>models.py</h2>
  <div class="sec-sub">用 Python 定義資料表</div>
</div>

<!--
【0 分鐘】
直接進入下一頁。
-->

---

<div class="page-title"><div class="pt-icon">📐</div><div><h2>models.py：定義 schema</h2><div class="pt-sub">每個 class 是一張表，每個屬性是一個欄位</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1.9fr 1fr;">
<div class="code-window sm xs">
<div class="cw-bar"><div class="cw-title">models.py</div></div>

```python
from sqlalchemy import ForeignKey, String
from sqlalchemy.orm import Mapped, mapped_column, relationship
from database import Base
class User(Base):
    __tablename__ = "users"
    id: Mapped[int] = mapped_column(primary_key=True)
    username: Mapped[str] = mapped_column(String(20), unique=True)
    hashed_password: Mapped[str]
    events: Mapped[list["Event"]] = relationship(back_populates="owner")

class Event(Base):
    __tablename__ = "events"
    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column(String(50))
    date: Mapped[str]
    capacity: Mapped[int]
    fee: Mapped[int] = mapped_column(default=0)
    owner_id: Mapped[int] = mapped_column(ForeignKey("users.id"))
    owner: Mapped["User"] = relationship(back_populates="events")
```

</div>
<div>
<table class="cmp mini">
  <thead><tr><th>Python</th><th>資料表</th></tr></thead>
  <tbody>
    <tr><td><code>__tablename__</code></td><td>表格名稱</td></tr>
    <tr><td><code>Mapped[int]</code></td><td>INTEGER NOT NULL</td></tr>
    <tr><td><code>Mapped[str]</code></td><td>VARCHAR NOT NULL</td></tr>
    <tr><td><code>Mapped[str | None]</code></td><td>可以是 NULL</td></tr>
    <tr><td><code>primary_key=True</code></td><td>主鍵</td></tr>
    <tr><td><code>unique=True</code></td><td>UNIQUE</td></tr>
    <tr><td><code>ForeignKey(...)</code></td><td>外鍵</td></tr>
  </tbody>
</table>
</div>
</div>

<!--
【6 分鐘】
和第一節手寫的 CREATE TABLE 對照，是同一份結構。
Mapped[int] 沒有寫 | None，就代表 NOT NULL，和 Pydantic 的寫法很像。
-->

---

<div class="page-title"><div class="pt-icon">🔗</div><div><h2>relationship：不用寫 JOIN</h2><div class="pt-sub">外鍵是資料表裡的編號，relationship 是 Python 裡的捷徑</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
<div>
<table class="cmp">
  <thead><tr><th>寫法</th><th>拿到什麼</th></tr></thead>
  <tbody>
    <tr><td><code>event.owner_id</code></td><td>整數 <code>1</code>（資料表裡真的存的）</td></tr>
    <tr><td><code>event.owner</code></td><td><code>User</code> 物件</td></tr>
    <tr><td><code>user.events</code></td><td>這個人建立的所有 <code>Event</code></td></tr>
  </tbody>
</table>
</div>
<div>
  <ul class="check-list">
    <li><span class="ck">1</span><span>外鍵 <code>owner_id</code> 才是資料表的欄位</span></li>
    <li><span class="ck">2</span><span><code>relationship</code> 不會建立欄位，只是讓你方便存取</span></li>
    <li><span class="ck">3</span><span><code>back_populates</code>：兩邊互相對應，名稱要一致</span></li>
  </ul>
</div>
</div>

<div class="tip-box" style="margin-top:14px;"><div class="tip-icon">🔁</div><div>像 C++ 的指標：owner_id 是位址，owner 是 <code>*ptr</code> 拿到的物件。</div></div>

<!--
【4 分鐘】
用 relationship 很方便，但每次存取都可能多查一次資料庫。迴圈裡大量使用會變慢，這叫 N+1 問題，之後遇到再說明。
-->

---

<div class="page-title"><div class="pt-icon">🧱</div><div><h2>先建立資料表看看</h2><div class="pt-sub"><code>create_all</code>：依照 models.py 建立還不存在的表</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1.3fr 1fr;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">main.py（暫時的寫法）</div></div>

```python
import models
from database import Base, engine

Base.metadata.create_all(bind=engine)
```

</div>
<div>
  <ol class="num-list tight">
    <li><span>執行 <code>fastapi dev main.py</code></span></li>
    <li><span>資料夾多了 <code>events.db</code></span></li>
    <li><span>用 SQLite Viewer 打開，看到 users、events 兩張表</span></li>
  </ol>
</div>
</div>

<div class="tip-box" style="margin-top:14px;"><div class="tip-icon">⚠️</div><div><code>create_all</code> 只會建立<b>不存在</b>的表。之後修改 model，它不會幫你改既有的表，下一個單元用 Alembic 解決。</div></div>

<!--
【4 分鐘】
import models 這行一定要有，Base 才會知道有哪些 model。
-->

---

<div class="page-title"><div class="pt-icon">🪞</div><div><h2>models.py 與 schemas.py</h2><div class="pt-sub">兩個都叫「schema」，但用途不同</div></div></div>
<div class="title-underline"></div>

<table class="cmp" style="margin-top:8px;">
  <thead><tr><th></th><th>models.py（SQLAlchemy）</th><th>schemas.py（Pydantic）</th></tr></thead>
  <tbody>
    <tr><td><b>描述</b></td><td>資料庫裡<b>怎麼存</b></td><td>API <b>收什麼、回什麼</b></td></tr>
    <tr><td><b>例子</b></td><td><code>User</code> 有 <code>hashed_password</code></td><td><code>UserOut</code> 沒有密碼</td></tr>
    <tr><td><b>從哪來</b></td><td>今天新增</td><td>S4、S5 寫在 main.py 的 class，搬過來</td></tr>
  </tbody>
</table>

<div class="code-window sm" style="margin-top:12px;">
<div class="cw-bar"><div class="cw-title">schemas.py（節錄）</div></div>

```python
class EventOut(EventIn):
    model_config = ConfigDict(from_attributes=True)   # 可以直接讀 ORM 物件
    id: int
    owner_id: int
```

</div>

<!--
【3 分鐘】
from_attributes=True：讓 Pydantic 用 event.name 這種屬性的方式讀資料，而不是 event["name"]，這樣 API 就能直接 return ORM 物件。
分開的好處：資料庫多了欄位（例如密碼雜湊），不會不小心從 API 回傳出去。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">09</div>
  <h2>Alembic</h2>
  <div class="sec-sub">資料表結構的版本控制</div>
</div>

<!--
【0 分鐘】
直接進入下一頁。
-->

---

<div class="page-title"><div class="pt-icon">💥</div><div><h2>問題：活動要加上「地點」欄位</h2><div class="pt-sub">在 models.py 加一行，重新啟動……</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">models.py</div></div>

```python
class Event(Base):
    ...
    # 新增的欄位
    location: Mapped[str | None] = mapped_column(
        String(100))
```

</div>
<div class="code-window">
<div class="cw-bar"><div class="cw-title">查詢活動時</div></div>
<pre class="out"><span class="err">sqlite3.OperationalError:
no such column: events.location</span></pre>
</div>
</div>

<div class="grid grid-cols-2 gap-5" style="margin-top:14px;">
  <div class="tip-box"><div class="tip-icon">🤔</div><div>表已經存在，<code>create_all</code> 不會改它。刪掉 <code>events.db</code> 重建？<b>所有資料都沒了。</b></div></div>
  <div class="tip-box"><div class="tip-icon">🔁</div><div>需要像 Git 一樣，記錄資料表結構的<b>每一次修改</b>，並能套用到既有的資料庫。</div></div>
</div>

<!--
【3 分鐘】
這個錯誤是我實際加上欄位後執行得到的。
在開發時刪掉資料庫重建也許可以，但正式上線的網站不可能這樣做。
Migration（遷移）：一次資料表結構的修改。Alembic 是 SQLAlchemy 作者開發的 migration 工具。
-->

---

<div class="page-title"><div class="pt-icon">⚙️</div><div><h2>設定 Alembic</h2><div class="pt-sub">只要做一次，<code>pip install alembic</code></div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
<div>
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">終端機</div></div>

```bash
alembic init alembic
```

</div>
<div class="code-window sm" style="margin-top:10px;">
<div class="cw-bar"><div class="cw-title">alembic.ini：改連線網址</div></div>

```ini
sqlalchemy.url = sqlite:///./events.db
```

</div>
<div class="code-window sm" style="margin-top:10px;">
<div class="cw-bar"><div class="cw-title">alembic/env.py：告訴它有哪些 model</div></div>

```python
import models
from database import Base

target_metadata = Base.metadata
```

</div>
</div>
<div>
  <ul class="check-list">
    <li><span class="ck">1</span><span>刪掉 main.py 的 <code>create_all</code>，從此由 Alembic 建立資料表</span></li>
    <li><span class="ck">2</span><span>刪掉練習時產生的 <code>events.db</code></span></li>
    <li><span class="ck">3</span><span><code>alembic/</code> 資料夾要加進 Git</span></li>
  </ul>
</div>
</div>

<!--
【3 分鐘】
env.py 裡原本有一行 target_metadata = None，換成 Base.metadata。import models 一定要有，否則 Alembic 看不到任何表。
這是第一次設定，所以可以刪掉 events.db。以後就不要再刪了。
-->

---

<div class="page-title"><div class="pt-icon">🔁</div><div><h2>產生並套用 migration</h2><div class="pt-sub">每次修改 models.py，都做這兩步</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1.25fr 1fr;">
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">終端機（實際輸出節錄）</div></div>
<pre class="out" style="font-size:13px;"><span class="dim">$ alembic revision --autogenerate -m "init"</span>
Detected added table 'users'
Detected added table 'events'
&nbsp;
<span class="dim">$ alembic upgrade head</span>
Running upgrade  -&gt; 2c8ff7341fa8
<span class="dim"># 在 models.py 加上 location 之後</span>
<span class="dim">$ alembic revision --autogenerate -m "add location"</span>
Detected added column 'events.location'
<span class="dim">$ alembic upgrade head</span>
Running upgrade 2c8ff7341fa8 -&gt; b742e66f86b2</pre>
</div>
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">alembic/versions/b742e66f86b2_add_location.py</div></div>

```python
def upgrade() -> None:
    op.add_column("events", sa.Column(
        "location", sa.String(length=100),
        nullable=True))

def downgrade() -> None:
    op.drop_column("events", "location")
```

</div>
</div>

<div class="tip-box" style="margin-top:12px;"><div class="tip-icon">✅</div><div>升級後原本的活動<b>都還在</b>，只是多了一個空的 location 欄位。</div></div>

<!--
【4 分鐘】
revision --autogenerate：比較 models.py 和資料庫，自動產生 migration 檔。upgrade head：套用到最新版本。
每個 migration 都有 upgrade 和 downgrade，可以往前也可以退回。
我實際操作過：加欄位後原本的資料都保留，downgrade 也能退回。
-->

---

<div class="page-title"><div class="pt-icon">🥊</div><div><h2>自動產生的 migration 一定要讀過</h2><div class="pt-sub">autogenerate 是「猜」的，猜錯就會弄丟資料</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
<div>
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">把 location 改名為 place，自動產生的結果</div></div>

```python
op.add_column("events",
              sa.Column("place", ...))
# location 欄位連同資料一起消失！
op.drop_column("events", "location")
```

</div>
<table class="cmp mini" style="margin-top:10px;">
  <thead><tr><th>指令</th><th>用途</th></tr></thead>
  <tbody>
    <tr><td><code>alembic current</code></td><td>目前在哪一版</td></tr>
    <tr><td><code>alembic history</code></td><td>所有版本</td></tr>
    <tr><td><code>alembic downgrade -1</code></td><td>退回上一版</td></tr>
  </tbody>
</table>
</div>
<div>
  <ul class="check-list">
    <li><span class="ck">1</span><span>Alembic 分不出「改名」和「刪掉再新增」</span></li>
    <li><span class="ck">2</span><span>改名要手動改成 <code>op.alter_column(..., new_column_name=...)</code></span></li>
    <li><span class="ck">3</span><span>看到 <code>drop</code> 就停下來想：資料會不會不見？</span></li>
  </ul>
  <div class="tip-box" style="margin-top:10px;"><div class="tip-icon">🤖</div><div>遇到資料表錯誤，AI 常建議「刪掉資料庫重建」。開發時可以，<b>有真實資料時絕對不行</b>。</div></div>
</div>
</div>

<!--
【2 分鐘】
左邊是我實際把欄位改名後 autogenerate 產生的內容：先新增 place、再刪除 location，location 裡的資料就沒了。
就像 AI 產生的程式一樣，自動產生的東西都要自己讀過、確認過才能用。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">10</div>
  <h2>FastAPI 整合資料庫</h2>
  <div class="sec-sub">get_db · 改寫 CRUD API</div>
</div>

<!--
【0 分鐘】
直接進入下一頁。
-->

---

<div class="page-title"><div class="pt-icon">📁</div><div><h2>專案結構</h2><div class="pt-sub">程式開始變多，依用途拆成不同檔案</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">event-api/</div></div>

```text
event-api/
├── main.py         API 路由
├── database.py     連線、Session、get_db
├── models.py       資料表（SQLAlchemy）
├── schemas.py      API 格式（Pydantic）
├── alembic/        migration 紀錄
├── alembic.ini
├── events.db       資料庫（不要上傳）
└── requirements.txt
```

</div>
<div>
  <ul class="check-list">
    <li><span class="ck">1</span><span>和專案一的 modules 一樣：<b>每個檔案負責一件事</b></span></li>
    <li><span class="ck">2</span><span><code>.gitignore</code> 加上 <code>events.db</code></span></li>
    <li><span class="ck">3</span><span><code>pip freeze &gt; requirements.txt</code> 記錄 sqlalchemy、alembic</span></li>
  </ul>
<div class="code-window sm" style="margin-top:10px;">
<div class="cw-bar"><div class="cw-title">main.py 新增的 import</div></div>

```python
from sqlalchemy import select
from sqlalchemy.orm import Session
import models, schemas
from database import get_db
```

</div>
</div>
</div>

<!--
【2 分鐘】
-->

---

<div class="page-title"><div class="pt-icon">🔍</div><div><h2>查詢：<code>Depends(get_db)</code></h2><div class="pt-sub">和 S5 的 get_current_user 一樣，用 Depends 取得 Session</div></div></div>
<div class="title-underline"></div>

<div class="code-window sm xs" style="margin-top:4px;">
<div class="cw-bar"><div class="cw-title">main.py</div></div>

```python
def find_event(db: Session, event_id: int) -> models.Event:
    event = db.get(models.Event, event_id)
    if event is None:
        raise HTTPException(status_code=404, detail="找不到這個活動")
    return event

@app.get("/events", response_model=list[schemas.EventOut])
def list_events(keyword: str | None = None, limit: int = 10,
                db: Session = Depends(get_db)):
    stmt = select(models.Event).order_by(models.Event.date)
    if keyword is not None:
        stmt = stmt.where(models.Event.name.contains(keyword))  # LIKE
    return db.scalars(stmt.limit(limit)).all()

@app.get("/events/{event_id}", response_model=schemas.EventOut)
def get_event(event_id: int, db: Session = Depends(get_db)):
    return find_event(db, event_id)
```

</div>

<!--
【5 分鐘】
對照 S4：for 迴圈找 id 變成 db.get；list comprehension 篩選變成 where。結構幾乎一樣，只是資料改從資料庫拿。
-->

---

<div class="page-title"><div class="pt-icon">✏️</div><div><h2>新增與修改</h2><div class="pt-sub">add → commit → refresh</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-4" style="margin-top:6px;align-items:start;">
<div class="code-window sm xs">
<div class="cw-bar"><div class="cw-title">main.py：新增</div></div>

```python
@app.post("/events", status_code=201,
          response_model=schemas.EventOut)
def create_event(
        data: schemas.EventIn,
        db: Session = Depends(get_db),
        user: models.User = Depends(get_current_user)):
    event = models.Event(**data.model_dump(),
                         owner_id=user.id)
    db.add(event)
    db.commit()
    db.refresh(event)   # 拿到資料庫給的 id
    return event
```

</div>
<div class="code-window sm xs">
<div class="cw-bar"><div class="cw-title">main.py：修改</div></div>

```python
@app.put("/events/{event_id}",
         response_model=schemas.EventOut)
def update_event(
        event_id: int, data: schemas.EventIn,
        db: Session = Depends(get_db),
        user: models.User = Depends(get_current_user)):
    event = find_event(db, event_id)
    if event.owner_id != user.id:
        raise HTTPException(
            status_code=403,
            detail="只能修改自己建立的活動")
    for key, value in data.model_dump().items():
        setattr(event, key, value)
    db.commit()
    db.refresh(event)
    return event
```

</div>
</div>

<div class="tip-box" style="margin-top:6px;padding-top:6px;padding-bottom:6px;"><div class="tip-icon">⚠️</div><div>id 由資料庫產生；忘了 <code>commit</code>，API 照樣成功，但資料<b>沒存進去</b>。</div></div>

<!--
【5 分鐘】
忘了 commit 是最常見的錯誤：Session 關閉時，沒 commit 的修改會被丟掉。回傳的資料看起來正確，重新查詢才發現沒存到。
-->

---

<div class="page-title"><div class="pt-icon">🗑️</div><div><h2>刪除，以及帳號存進資料庫</h2><div class="pt-sub">S5 的 users dict 也換成資料表</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-3" style="margin-top:8px;align-items:start;">
<div class="code-window sm xs">
<div class="cw-bar"><div class="cw-title">刪除活動</div></div>

```python
@app.delete("/events/{event_id}", status_code=204)
def delete_event(
        event_id: int,
        db: Session = Depends(get_db),
        user: models.User = Depends(get_current_user)):
    event = find_event(db, event_id)
    if event.owner_id != user.id:
        raise HTTPException(
            status_code=403,
            detail="只能刪除自己建立的活動")
    db.delete(event)
    db.commit()
```

</div>
<div class="code-window sm xs">
<div class="cw-bar"><div class="cw-title">註冊（節錄）</div></div>

```python
stmt = select(models.User).where(
    models.User.username == data.username)
exists = db.scalar(stmt)
if exists:
    raise HTTPException(
        status_code=409, detail="帳號已被使用")
user = models.User(
    username=data.username,
    hashed_password=password_hash.hash(
        data.password))
db.add(user)
db.commit()
db.refresh(user)
return user
```

</div>
</div>

<!--
【5 分鐘】
登入和 get_current_user 也一樣：users.get(username) 改成 db.scalar(select(User).where(...))。get_current_user 要多一個 db 參數。
完整的程式在作業的參考資料裡。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">11</div>
  <h2>CRUD 操作測試</h2>
  <div class="sec-sub">重新啟動後資料還在 · 作業</div>
</div>

<!--
【0 分鐘】
直接進入下一頁。
-->

---

<div class="page-title"><div class="pt-icon">🧪</div><div><h2>測試：最重要的是「重新啟動」</h2><div class="pt-sub">用 Swagger UI 照順序做，每一步都用 SQLite Viewer 對照</div></div></div>
<div class="title-underline"></div>

<table class="cmp" style="margin-top:4px;">
  <thead><tr><th style="width:40px;">#</th><th>操作</th><th>預期結果</th></tr></thead>
  <tbody>
    <tr><td>1</td><td>註冊兩個帳號，同一個帳號再註冊一次</td><td>201、201、409</td></tr>
    <tr><td>2</td><td>登入，新增三個活動</td><td>201，id 為 1、2、3</td></tr>
    <tr><td>3</td><td>修改 1 號的費用；用另一個帳號修改 1 號</td><td>200；403</td></tr>
    <tr><td>4</td><td>刪除 2 號，再刪一次</td><td>204；404</td></tr>
    <tr><td>5</td><td>新增一個活動</td><td>201，id 是 <b>4</b>，不會重複</td></tr>
    <tr><td>6</td><td><b>Ctrl + C 停止伺服器，再重新啟動</b></td><td></td></tr>
    <tr><td>7</td><td>查詢全部活動、用原本的帳號登入</td><td><b>資料都還在</b>，登入成功</td></tr>
  </tbody>
</table>

<!--
【4 分鐘】
這張表的每一步我都實際跑過，結果和預期一致。
第 6 步之後，S4、S5 的版本資料會全部消失；今天的版本資料都還在，這就是今天的目標。
-->

---

<div class="page-title"><div class="pt-icon">📝</div><div><h2>課後作業</h2><div class="pt-sub">把 S5 的活動 API 改成使用資料庫</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
<div>
  <ul class="check-list">
    <li><span class="ck">1</span><span><b>資料庫設計：</b>畫出資料表、欄位、型態、主鍵、外鍵，加上<b>報名表 registrations</b></span></li>
    <li><span class="ck">2</span><span><b>models.py：</b>用 SQLAlchemy 定義所有資料表</span></li>
    <li><span class="ck">3</span><span><b>Alembic：</b>至少兩個 migration（建立資料表、之後新增一個欄位）</span></li>
    <li><span class="ck">4</span><span><b>CRUD：</b>五支活動 API 和帳號 API 都使用資料庫</span></li>
  </ul>
</div>
<div>
  <ul class="check-list">
    <li><span class="ck">5</span><span><b>測試：</b>照上一頁的表測試新增、修改、刪除、查詢</span></li>
    <li><span class="ck">6</span><span><b>重新啟動</b>後資料仍然存在</span></li>
  </ul>
  <div class="tip-box" style="margin-top:10px;"><div class="tip-icon">⭐</div><div><b>加分：</b>做出報名 API：<code>POST /events/{id}/registrations</code>，同一人不能重複報名、額滿不能報名。</div></div>
  <div class="tip-box" style="margin-top:10px;"><div class="tip-icon">🙈</div><div>不要上傳 <code>events.db</code>、<code>.venv</code>、SECRET_KEY。</div></div>
</div>
</div>

<!--
【4 分鐘】
加分題就是專案一的報名邏輯搬到資料庫上：重複報名可以用 UNIQUE(event_id, user_id) 讓資料庫擋。
繳交方式與期限：（請依實際安排補上）
-->

---

<div class="page-title"><div class="pt-icon">✅</div><div><h2>驗收標準</h2><div class="pt-sub">今天結束時，你應該能做到這些</div></div></div>
<div class="title-underline"></div>

<ul class="check-list" style="margin-top:12px;">
  <li><span class="ck">1</span><span>能說明<b>資料表、欄位、主鍵、外鍵</b>，並設計一對多、多對多的資料表</span></li>
  <li><span class="ck">2</span><span>能說明 <b>CRUD</b> 的意義，寫出對應的 SQL，並避免 SQL Injection</span></li>
  <li><span class="ck">3</span><span>能建立 <b>SQLite</b> 資料庫，用 <b>models.py</b> 定義資料表</span></li>
  <li><span class="ck">4</span><span>能用 <b>Alembic</b> 產生並套用 migration，並讀懂它的內容</span></li>
  <li><span class="ck">5</span><span>能用 <b>SQLAlchemy</b> 操作資料，FastAPI 能正常讀取及儲存</span></li>
</ul>

<!--
【2 分鐘】
-->

---
layout: center
class: end-slide
---

<div style="position:relative;z-index:2;">
  <div style="font-size:72px;line-height:1.2;margin-bottom:12px;">🗄️</div>
  <h1 style="font-size:48px;line-height:1.3;">資料留得住，<br>系統才算完成</h1>
  <p style="margin-top:20px;">設計好資料表 · 讓資料庫幫你把關 · 結構變更要有紀錄</p>
</div>

<!--
【0 分鐘】
開放提問。
-->

---
theme: default
title: 專案一：校園活動管理系統維護任務
info: |
  2027 冬季營 專案一
  Software Maintenance Assignment · 7-Day Engineering Task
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
  <div class="cover-badge">🏕️ 2027 冬季營 · 專案一 · 7-Day Engineering Task</div>
  <h1>校園活動管理系統<br>維護任務</h1>
  <div class="cover-sub">AI 可以幫你寫程式，但只有你能為程式負責</div>
  <div class="cover-meta">
    <div class="m-chip">🧑‍💻 接手既有專案</div>
    <div class="m-chip">🐞 找出並修復 Bug</div>
    <div class="m-chip">🥊 質疑 AI</div>
    <div class="m-chip">🧪 設計測試</div>
  </div>
</div>

<!--
【1 分鐘】
這不是一般的課堂作業，而是模擬職場的維護任務：接手一個別人寫的、有問題的專案，在期限內修好並交接。
接下來大約 60 分鐘，說明任務內容、工作方式與驗收標準。
-->

---

<div class="page-title"><div class="pt-icon">🗺️</div><div><h2>今天的說明</h2><div class="pt-sub">聽完之後，你就可以開始第一天的工作</div></div></div>
<div class="title-underline"></div>

<table class="cmp" style="margin-top:8px;">
  <thead><tr><th>單元</th><th>內容</th></tr></thead>
  <tbody>
    <tr><td><b>1　任務情境</b></td><td>你的角色、主管的交辦、為什麼是「維護」</td></tr>
    <tr><td><b>2　系統介紹</b></td><td>功能、專案架構、資料結構、建立環境</td></tr>
    <tr><td><b>3　和 AI 協作</b></td><td>工程師與 vibe coding 的差別、除錯流程、質疑 AI、Debugging Journal</td></tr>
    <tr><td><b>4　測試</b></td><td>測試全過不等於沒有 Bug、pytest、要測什麼</td></tr>
    <tr><td><b>5　規則與時程</b></td><td>7 天時程、QA 回報、修改範圍、Git</td></tr>
    <tr><td><b>6　交付與評分</b></td><td>交付項目、三層驗收、評分比例、口頭驗收</td></tr>
  </tbody>
</table>

<div class="tip-box" style="margin-top:16px;"><div class="tip-icon">📄</div><div>完整內容都在 <code>project/p1/README.md</code>，今天講的是重點，細節以文件為準。</div></div>

<!--
【1 分鐘】
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">01</div>
  <h2>任務情境</h2>
  <div class="sec-sub">你剛加入一間公司，第一個任務來了</div>
</div>

<!--
【0 分鐘】
-->

---

<div class="page-title"><div class="pt-icon">🪪</div><div><h2>你的新身分</h2><div class="pt-sub">Junior Software Engineer（初階軟體工程師）</div></div></div>
<div class="title-underline"></div>

<table class="cmp" style="margin-top:8px;">
  <tbody>
    <tr><td><b>主管交辦</b></td><td>接手一個已經開發完成、但有多項功能錯誤的 Python 專案</td></tr>
    <tr><td><b>工作量</b></td><td>7 個工作日，第四堂課前交付</td></tr>
    <tr><td><b>工作方式</b></td><td>自行安排時間，可以用 AI、查文件、自己研究，但<b>必須對修改結果負責</b></td></tr>
    <tr><td><b>最終交付</b></td><td>可正常執行的專案、修復紀錄、測試報告、技術說明</td></tr>
  </tbody>
</table>

<div class="grid grid-cols-3 gap-4" style="margin-top:16px;">
  <div class="card"><div class="card-icon tint-slate">👋</div><h3>原開發者離職了</h3><p>沒有人可以問，只能自己讀懂程式。</p></div>
  <div class="card"><div class="card-icon tint-rose">🐞</div><h3>QA 回報了問題</h3><p>只描述看到的現象，不會告訴你錯在哪一行。</p></div>
  <div class="card"><div class="card-icon tint-amber">⏰</div><h3>有交付期限</h3><p>要自己排優先順序，中途還會有新的問題。</p></div>
</div>

<!--
【2 分鐘】
這就是真實工作的樣子：大部分工程師的日常不是從零寫新程式，而是維護別人寫的程式。
-->

---

<div class="page-title"><div class="pt-icon">📨</div><div><h2>主管的任務通知</h2><div class="pt-sub">Campus Event Management System</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
  <div>
    <div class="mini-label">請完成以下工作</div>
    <ol class="num-list tight">
      <li><span>閱讀並理解現有專案架構</span></li>
      <li><span>找出系統中存在的功能問題</span></li>
      <li><span>修復影響系統運作的 Bug</span></li>
      <li><span>確認修復後不會影響其他功能</span></li>
      <li><span>補充必要的測試案例</span></li>
      <li><span>整理維護紀錄及交付文件</span></li>
    </ol>
  </div>
  <div>
    <div class="mini-label">重要工作原則</div>
    <ul class="check-list">
      <li><span class="ck">✓</span><span>以維護為主，不需要重新開發</span></li>
      <li><span class="ck">✓</span><span>維持現有架構與函式介面</span></li>
      <li><span class="ck">✓</span><span>可以用 AI 協助，但必須自行驗證</span></li>
      <li><span class="ck">✓</span><span>「程式可以執行」不等於完成</span></li>
      <li><span class="ck">✓</span><span>所有修改都要有測試紀錄</span></li>
    </ul>
  </div>
</div>

<!--
【2 分鐘】
逐條念過「重要工作原則」，後面的評分就是根據這幾條。
-->

---

<div class="page-title"><div class="pt-icon">🎯</div><div><h2>這份作業真正要練的</h2><div class="pt-sub">不是比誰最快讓 AI 把程式改到能跑</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-3 gap-4" style="margin-top:10px;">
  <div class="card"><div class="card-icon tint-indigo">📖</div><h3>讀懂陌生程式</h3><p>看懂參數、回傳值，以及模組之間怎麼互相呼叫。</p></div>
  <div class="card"><div class="card-icon tint-cyan">🔁</div><h3>自己重現問題</h3><p>用具體步驟，讓錯誤穩定地出現。</p></div>
  <div class="card"><div class="card-icon tint-rose">🥊</div><h3>判斷 AI 對不對</h3><p>用規格和測試驗證 AI 的答案，而不是直接貼上。</p></div>
  <div class="card"><div class="card-icon tint-green">🧪</div><h3>設計測試</h3><p>邊界值、異常輸入、操作前後的資料、跨模組。</p></div>
  <div class="card"><div class="card-icon tint-amber">✍️</div><h3>對結果負責</h3><p>每一行修改，都說得出為什麼。</p></div>
  <div class="card"><div class="card-icon tint-slate">🗣️</div><h3>口頭驗收</h3><p>第四堂課隨機指定模組，請你說明執行流程。</p></div>
</div>

<!--
【2 分鐘】
強調：AI 可以用，而且應該用。但口頭驗收時，程式是誰寫的不重要，你看不看得懂才重要。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">02</div>
  <h2>系統介紹</h2>
  <div class="sec-sub">功能 · 架構 · 資料結構 · 建立環境</div>
</div>

<!--
【0 分鐘】
-->

---

<div class="page-title"><div class="pt-icon">🏫</div><div><h2>系統有哪些功能？</h2><div class="pt-sub">主辦單位管理活動，學生報名活動</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-3 gap-4" style="margin-top:10px;">
  <div class="card"><h3>📅 活動管理</h3><p>建立、查詢、搜尋、修改活動；活動編號不可重複</p></div>
  <div class="card"><h3>📝 報名管理</h3><p>報名、取消報名、防止重複報名、檢查資格</p></div>
  <div class="card"><h3>👥 參與者管理</h3><p>建立參與者、查詢報名紀錄、活動參與者名單</p></div>
  <div class="card"><h3>🎟️ 名額管理</h3><p>檢查剩餘名額、報名與取消時更新、防止超額</p></div>
  <div class="card"><h3>💰 費用計算</h3><p>學生 8 折，原價滿 500 元再折 50 元</p></div>
  <div class="card"><h3>📊 統計報表</h3><p>報名人數、剩餘名額、報名率、收入</p></div>
</div>

<div class="tip-box" style="margin-top:14px;"><div class="tip-icon">📏</div><div>每個功能的詳細規則在 README 第 4 節。<b>規格就是驗收標準</b>：程式和規格不一樣時，以規格為準。</div></div>

<!--
【2 分鐘】
提醒學員：修 Bug 之前，先知道「正確」是什麼。很多問題只要把規格讀仔細就能發現。
-->

---

<div class="page-title"><div class="pt-icon">🏗️</div><div><h2>專案架構</h2><div class="pt-sub">一個主程式，七個模組</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1fr 1.1fr;">
  <div class="code-window">
    <div class="cw-bar"><div class="cw-title">campus-event-system/</div></div>
<pre>├─ main.py          文字選單
├─ modules/
│  ├─ validator.py      輸入驗證
│  ├─ event_manager.py  活動
│  ├─ registration.py   報名
│  ├─ participant.py    參與者
│  ├─ capacity.py       名額
│  ├─ pricing.py        費用
│  └─ statistics.py     統計
├─ data/sample_data.py  範例資料
├─ tests/test_basic.py  公開測試
└─ docs/                交付文件範本</pre>
  </div>
  <div>
    <div class="mini-label">誰呼叫誰？</div>
    <table class="cmp mini">
      <tbody>
        <tr><td><code>main.py</code></td><td>→ event_manager、participant、registration、statistics</td></tr>
        <tr><td><code>registration</code></td><td>→ event_manager、participant、capacity、pricing</td></tr>
        <tr><td><code>event_manager</code></td><td>→ validator</td></tr>
        <tr><td><code>participant</code></td><td>→ validator</td></tr>
        <tr><td><code>statistics</code></td><td>→ event_manager</td></tr>
      </tbody>
    </table>
    <div class="tip-box" style="margin-top:12px;"><div class="tip-icon">✏️</div><div><b>第一天的功課：</b>自己畫一次這張圖，追蹤「報名」從 <code>main.py</code> 開始經過哪些函式、改了哪些資料。</div></div>
  </div>
</div>

<!--
【3 分鐘】
跨模組的問題，一定要知道呼叫關係才找得到。這張圖也是口頭驗收最常問的內容。
-->

---

<div class="page-title"><div class="pt-icon">🗃️</div><div><h2>所有資料都在一個 dictionary 裡</h2><div class="pt-sub">就是第三堂課學的 List 與 Dictionary</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1.55fr 1fr;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">db 的結構</div></div>

```python
db = {
    "events": {
        "E001": {"id": "E001", "name": "Python 入門工作坊",
                 "category": "工作坊", "capacity": 30,
                 "remaining": 28, "fee": 300, ...},
    },
    "participants": {
        "P001": {"id": "P001", "name": "王小明",
                 "is_student": True, "events": ["E001"]},
    },
    "registrations": [
        {"event_id": "E001", "participant_id": "P001",
         "amount": 240, "status": "registered"},
    ],
}
```

</div>
  <div>
    <ul class="check-list">
      <li><span class="ck">1</span><span>活動與參與者用 <b>dictionary</b>，以編號為鍵</span></li>
      <li><span class="ck">2</span><span>報名紀錄是 <b>list</b>，取消時把 <code>status</code> 改成 <code>"cancelled"</code></span></li>
      <li><span class="ck">3</span><span>報名時要同時改<b>三個地方</b>：紀錄、參與者的 events、剩餘名額</span></li>
    </ul>
    <div class="tip-box" style="margin-top:12px;"><div class="tip-icon">🔗</div><div>三個地方必須一致。資料「對不起來」，就是跨模組問題的線索。</div></div>
  </div>
</div>

<!--
【3 分鐘】
請學員記住第 3 點。很多問題是某一個地方有改、另一個地方沒改，或改錯了。
-->

---

<div class="page-title"><div class="pt-icon">🛠️</div><div><h2>建立環境，開始工作</h2><div class="pt-sub">用第三堂課學的 venv 與 pip</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">在 campus-event-system 資料夾的終端機</div></div>

```bash
python -m venv .venv
.venv\Scripts\activate       # Windows
pip install -r requirements.txt

python main.py               # 執行系統
python -m pytest             # 執行測試

git init                     # 修改前先存檔
git add .
git commit -m "Initial project inspection"
```

</div>
  <div>
    <div class="code-window">
      <div class="cw-bar"><div class="cw-title">執行測試的結果</div></div>
<pre class="out">tests/test_basic.py .........  [100%]
<b>9 passed</b> in 0.38s</pre>
    </div>
    <div class="tip-box" style="margin-top:12px;"><div class="tip-icon">🤔</div><div>系統能跑，測試全過，<b>但它有很多 Bug</b>。這就是這份作業的起點。</div></div>
  </div>
</div>

<!--
【3 分鐘】
可以現場示範：執行 main.py，選 1 看活動列表，選 9 看統計報表。請學員注意看數字有沒有不合理的地方，但先不要說答案。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">03</div>
  <h2>和 AI 協作的正確方式</h2>
  <div class="sec-sub">工程師 vs vibe coding · 除錯流程 · 質疑 AI</div>
</div>

<!--
【0 分鐘】
-->

---

<div class="page-title"><div class="pt-icon">⚖️</div><div><h2>工程師 vs vibe coding</h2><div class="pt-sub">兩個人都用 AI，結果完全不同</div></div></div>
<div class="title-underline"></div>

<table class="cmp" style="margin-top:8px;">
  <thead><tr><th></th><th>😵 只會 vibe coding</th><th>🧑‍💻 有能力的工程師</th></tr></thead>
  <tbody>
    <tr><td><b>開始</b></td><td>「幫我修好所有 Bug」</td><td>先讀規格、跑程式、重現問題</td></tr>
    <tr><td><b>AI 給答案</b></td><td>直接貼上，能跑就好</td><td>問「為什麼」，對照規格判斷</td></tr>
    <tr><td><b>驗證</b></td><td>執行一次沒出錯</td><td>測邊界、失敗路徑、其他功能</td></tr>
    <tr><td><b>出了新問題</b></td><td>再問一次 AI</td><td>知道是哪裡改壞的</td></tr>
    <tr><td><b>被問「為什麼這樣改」</b></td><td>「AI 說的」</td><td>說得出原因，也知道不這樣改會怎樣</td></tr>
  </tbody>
</table>

<div class="tip-box" style="margin-top:16px;"><div class="tip-icon">💡</div><div>AI 讓寫程式變快了，但<b>判斷程式對不對</b>的能力，只能靠自己練。</div></div>

<!--
【3 分鐘】
vibe coding 指的是只描述想要的結果、讓 AI 生成程式、能跑就接受，而不去理解程式本身。做小玩具沒問題，但維護真正的系統時，看不懂程式就無法判斷修改是否正確。
-->

---

<div class="page-title"><div class="pt-icon">🔁</div><div><h2>每個問題都照這個流程走</h2><div class="pt-sub">AI 出現在中間，不是第一步，也不是最後一步</div></div></div>
<div class="title-underline"></div>

<div class="flow" style="margin-top:18px;">
  <div class="step"><span class="s-icon">🔍</span><div class="s-label">重現</div><div class="s-desc">寫下步驟、預期、實際</div></div>
  <div class="arrow">→</div>
  <div class="step"><span class="s-icon">📖</span><div class="s-label">讀程式</div><div class="s-desc">追蹤呼叫與資料</div></div>
  <div class="arrow">→</div>
  <div class="step"><span class="s-icon">💭</span><div class="s-label">自己猜</div><div class="s-desc">先寫下你的假設</div></div>
  <div class="arrow">→</div>
  <div class="step"><span class="s-icon">🤖</span><div class="s-label">問 AI</div><div class="s-desc">附上規格與輸出</div></div>
</div>
<div class="flow" style="margin-top:14px;">
  <div class="step"><span class="s-icon">🥊</span><div class="s-label">質疑</div><div class="s-desc">找它沒想到的情況</div></div>
  <div class="arrow">→</div>
  <div class="step"><span class="s-icon">🛠️</span><div class="s-label">修改</div><div class="s-desc">只改必要的地方</div></div>
  <div class="arrow">→</div>
  <div class="step"><span class="s-icon">🧪</span><div class="s-label">驗證</div><div class="s-desc">寫測試證明修好</div></div>
  <div class="arrow">→</div>
  <div class="step"><span class="s-icon">🛡️</span><div class="s-label">回歸</div><div class="s-desc">其他功能沒壞</div></div>
</div>

<!--
【3 分鐘】
重點是「自己猜」這一步：先有自己的假設，才有辦法判斷 AI 說的對不對。如果直接問 AI，你只能相信它。
-->

---

<div class="page-title"><div class="pt-icon">🥊</div><div><h2>質疑 AI 的問法</h2><div class="pt-sub">不要只問「對不對」，要問得具體</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-3 gap-4" style="margin-top:10px;">
  <div class="card"><h3>🎯 確認原因</h3><p>「這一行在什麼輸入下會出錯？請舉例。」</p></div>
  <div class="card"><h3>🕸️ 影響範圍</h3><p>「這個函式還被哪裡呼叫？你的修改會影響它們嗎？」</p></div>
  <div class="card"><h3>📏 對照規格</h3><p>「規格是這樣寫的，你的寫法在邊界值時符合嗎？」</p></div>
  <div class="card"><h3>🚧 失敗路徑</h3><p>「如果操作失敗，你的修改還會執行嗎？會改到資料嗎？」</p></div>
  <div class="card"><h3>🧾 要求證據</h3><p>「請給我能證明修好的測試，包含異常情況。」</p></div>
  <div class="card"><h3>🔀 替代方案</h3><p>「修呼叫端和修被呼叫的函式，哪個比較符合原本的設計？」</p></div>
</div>

<div class="tip-box" style="margin-top:14px;"><div class="tip-icon">⚠️</div><div>AI 被質疑時常常立刻道歉改口。<b>改口不代表新答案就對</b>，一樣要執行測試。</div></div>

<!--
【3 分鐘】
這六種問法和第三堂課學的一樣，只是現在要用在一個真正的專案上。
-->

---

<div class="page-title"><div class="pt-icon">📚</div><div><h2>示範：圖書借閱系統</h2><div class="pt-sub">和本專案無關的例子，看質疑怎麼發揮作用</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
  <div class="chat">
    <div class="me"><div class="who">你</div>還書之後，書的庫存沒有增加。書 B01 庫存 2 本，借出後剩 1 本，歸還後還是 1 本。（附上 <code>return_book</code> 的程式）</div>
    <div class="ai"><div class="who">AI</div><code>return_book()</code> 沒有更新庫存，在最後加上 <code>book["stock"] += 1</code> 就可以了。</div>
    <div class="me" v-click><div class="who">你的質疑</div>如果這個人根本沒借過這本書，還書也會讓庫存加 1 嗎？同一本還兩次呢？</div>
  </div>
  <div>
    <div class="card" v-click><h3>✅ 你的決定：部分採用</h3><p>庫存要加 1，但必須先確認有這筆借閱紀錄，否則不修改任何資料。</p></div>
    <ul class="check-list" style="margin-top:12px;" v-click>
      <li><span class="ck">✓</span><span>借 1 本再還 → 庫存恢復 2 本</span></li>
      <li><span class="ck">✓</span><span>沒借過就還 → 失敗，庫存不變</span></li>
      <li><span class="ck">✓</span><span>同一本還兩次 → 第二次失敗</span></li>
    </ul>
  </div>
</div>

<!--
【3 分鐘】
每按一下顯示下一步。AI 的第一個答案修好了正常情況，卻會在異常情況弄壞資料。質疑才是這筆紀錄最有價值的部分。
問學員：如果直接接受 AI 的答案，會出現什麼後果？庫存可能比總數還多。
-->

---

<div class="page-title"><div class="pt-icon">📓</div><div><h2>Debugging Journal</h2><div class="pt-sub">每處理一個問題，就記錄一筆</div></div></div>
<div class="title-underline"></div>

<table class="cmp mini" style="margin-top:8px;">
  <thead><tr><th>項目</th><th>要回答的問題</th></tr></thead>
  <tbody>
    <tr><td><b>Issue ID</b></td><td>我正在處理哪個問題？（QA-002，或自己發現的 SELF-01）</td></tr>
    <tr><td><b>Observation</b></td><td>我觀察到什麼異常？</td></tr>
    <tr><td><b>Reproduction</b></td><td>我如何重現？步驟、輸入、預期結果、實際結果</td></tr>
    <tr><td><b>AI Analysis</b></td><td>AI 認為原因是什麼？</td></tr>
    <tr><td><b>AI Solution</b></td><td>AI 建議怎麼修改？</td></tr>
    <tr><td><b>My Challenge</b></td><td>我對 AI 的解法提出什麼質疑？</td></tr>
    <tr><td><b>My Decision</b></td><td>我是否採用？為什麼？</td></tr>
    <tr><td><b>Verification</b></td><td>我如何證明修復成功？</td></tr>
    <tr><td><b>Regression Test</b></td><td>修改後有沒有影響其他功能？</td></tr>
  </tbody>
</table>

<div class="tip-box" style="margin-top:12px;"><div class="tip-icon">✍️</div><div>範本在 <code>docs/DEBUGGING_JOURNAL.md</code>。請寫<b>真實</b>的過程，包含走錯的路。</div></div>

<!--
【2 分鐘】
My Challenge 與 My Decision 是評分最重的部分。寫「完全採用 AI」也可以，但要說明你怎麼確認它是對的。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">04</div>
  <h2>測試</h2>
  <div class="sec-sub">測試全過 ≠ 沒有 Bug</div>
</div>

<!--
【0 分鐘】
-->

---

<div class="page-title"><div class="pt-icon">🧪</div><div><h2>pytest 入門</h2><div class="pt-sub">名稱以 test_ 開頭的函式，用 assert 檢查結果</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1.3fr 1fr;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">tests/test_regression.py</div></div>

```python
from data.sample_data import new_db
from modules import event_manager


def test_get_unknown_event():
    db = new_db()
    result = event_manager.get_event(db, "E999")
    assert result is None
```

</div>
  <div>
    <ul class="check-list">
      <li><span class="ck">1</span><span>檔名與函式名稱都以 <code>test_</code> 開頭</span></li>
      <li><span class="ck">2</span><span><code>assert 條件</code>：條件不成立，測試就失敗</span></li>
      <li><span class="ck">3</span><span>每個測試建立自己的資料，互不影響</span></li>
      <li><span class="ck">4</span><span><code>python -m pytest</code> 自動找到所有測試</span></li>
    </ul>
    <div class="tip-box" style="margin-top:12px;"><div class="tip-icon">🔁</div><div>就像 C 的 <code>assert()</code>，只是 pytest 會幫你整理哪些通過、哪些失敗。</div></div>
  </div>
</div>

<!--
【3 分鐘】
可以現場示範：寫一個故意失敗的 assert，讓學員看 pytest 的錯誤訊息長什麼樣子。
-->

---

<div class="page-title"><div class="pt-icon">🎯</div><div><h2>要測什麼？</h2><div class="pt-sub">只測正常情況，幾乎找不到 Bug</div></div></div>
<div class="title-underline"></div>

<table class="cmp" style="margin-top:8px;">
  <thead><tr><th>類型</th><th>要問自己的問題</th></tr></thead>
  <tbody>
    <tr><td><b>正常情況</b></td><td>一般的操作結果正確嗎？</td></tr>
    <tr><td><b>邊界值</b></td><td>剛好在臨界點上的數字，結果符合規格嗎？</td></tr>
    <tr><td><b>異常輸入</b></td><td>不存在的編號、空白、重複的資料會被拒絕嗎？</td></tr>
    <tr><td><b>操作前後狀態</b></td><td>失敗的操作，有沒有偷偷改到資料？</td></tr>
    <tr><td><b>跨模組</b></td><td>操作之後，各模組看到的資料一致嗎？</td></tr>
    <tr><td><b>多筆資料</b></td><td>多人、多個活動時，會不會互相影響？</td></tr>
  </tbody>
</table>

<div class="tip-box" style="margin-top:14px;"><div class="tip-icon">🕵️</div><div><b>QA 回報不會列出所有問題。</b>驗收時會依照規格測試，有些問題只有自己設計測試才找得到。</div></div>

<!--
【3 分鐘】
這張表就是找 Bug 的地圖。建議學員第 6 天專門依照規格，逐條設計測試。
-->

---

<div class="page-title"><div class="pt-icon">📸</div><div><h2>小技巧：確認資料沒被改到</h2><div class="pt-sub">用 deepcopy 拍一張「操作前的照片」</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1.3fr 1fr;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">檢查「失敗的操作不修改資料」</div></div>

```python
import copy

def test_failed_operation_changes_nothing():
    db = make_db()                 # 自己準備測試資料
    before = copy.deepcopy(db)     # 操作前的照片

    ok = some_operation(db, ...)   # 一個應該失敗的操作

    assert ok is False
    assert db == before            # 資料完全沒變
```

</div>
  <div>
    <div class="card"><h3>🤔 為什麼要 deepcopy？</h3><p>還記得第三堂課的 <code>b = a</code> 嗎？只寫 <code>before = db</code>，兩個名字指向同一份資料，永遠相等。</p></div>
    <div class="tip-box" style="margin-top:12px;"><div class="tip-icon">💡</div><div>規格中「不修改任何資料」的地方，都可以這樣測。</div></div>
  </div>
</div>

<!--
【2 分鐘】
some_operation 是示意，請學員依照規格找出哪些操作失敗時「不能修改資料」，再套用這個寫法。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">05</div>
  <h2>規則與時程</h2>
  <div class="sec-sub">7 天時程 · QA 回報 · 修改範圍 · Git</div>
</div>

<!--
【0 分鐘】
-->

---

<div class="page-title"><div class="pt-icon">📆</div><div><h2>7 天工作時程</h2><div class="pt-sub">時程是建議，但中途會有新的問題進來</div></div></div>
<div class="title-underline"></div>

<table class="cmp" style="margin-top:8px;">
  <thead><tr><th>時間</th><th>建議工作</th><th>公布的資料</th></tr></thead>
  <tbody>
    <tr><td><b>第 1 天</b></td><td>建立環境、閱讀程式、畫呼叫關係、第一個 Commit</td><td>任務文件、程式、QA 第一批</td></tr>
    <tr><td><b>第 2 天</b></td><td>逐一重現 QA 第一批的問題</td><td></td></tr>
    <tr><td><b>第 3 天</b></td><td>分析原因、開始修復並補上測試</td><td><b>QA 第二批</b></td></tr>
    <tr><td><b>第 4～5 天</b></td><td>重新排優先順序，處理第二批問題</td><td></td></tr>
    <tr><td><b>第 6 天</b></td><td>依規格自己設計測試、回歸測試</td><td></td></tr>
    <tr><td><b>第 7 天</b></td><td>整理文件、最後驗證、交付</td><td></td></tr>
    <tr><td><b>第四堂課</b></td><td>口頭驗收</td><td></td></tr>
  </tbody>
</table>

<!--
【2 分鐘】
QA 第二批會在第 3 天同時公布給所有人，模擬真實工作中「需求不會一次說完」的情況。
-->

---

<div class="page-title"><div class="pt-icon">📋</div><div><h2>怎麼讀 QA 回報？</h2><div class="pt-sub">QA 描述的是使用者看到的現象，不是錯在哪一行</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
  <div class="card">
    <h3>QA-001：活動管理</h3>
    <p>建立新活動時，偶爾會出現新活動的資料把原有活動覆蓋掉的情況。</p>
  </div>
  <ol class="num-list tight">
    <li><span><b>重現：</b>什麼操作、什麼資料會觸發？「偶爾」是什麼條件？</span></li>
    <li><span><b>對照規格：</b>規格說正確的行為是什麼？</span></li>
    <li><span><b>追蹤：</b>這個操作經過哪些函式？</span></li>
    <li><span><b>注意：</b>一個現象可能牽涉多個模組，修好一個之後，現象可能會改變</span></li>
  </ol>
</div>

<div class="tip-box" style="margin-top:14px;"><div class="tip-icon">🔍</div><div>「偶爾」、「部分」、「某些」這些字很重要，它們暗示問題只在<b>特定條件</b>下出現。</div></div>

<!--
【2 分鐘】
用 QA-001 示範讀法，但不要說出原因。請學員把「偶爾」轉換成具體的重現條件。
-->

---

<div class="page-title"><div class="pt-icon">🚧</div><div><h2>修改範圍：這是維護，不是重寫</h2><div class="pt-sub">驗收測試會直接呼叫原本的函式</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:10px;">
  <div class="card">
    <h3>❌ 不可以</h3>
    <p>• 刪除原有功能</p>
    <p style="margin-top:4px;">• 用全新專案取代原始專案</p>
    <p style="margin-top:4px;">• 更改既有函式的<b>名稱與參數</b></p>
    <p style="margin-top:4px;">• 刪除測試或修改預期結果，讓測試通過</p>
  </div>
  <div class="card">
    <h3>✅ 可以</h3>
    <p>• 新增函式、測試、輔助模組</p>
    <p style="margin-top:4px;">• 修正錯誤的程式邏輯</p>
    <p style="margin-top:4px;">• 調整架構，但要寫出原因與影響分析</p>
    <p style="margin-top:4px;">• 用 AI 協助以上所有事情</p>
  </div>
</div>

<div class="tip-box" style="margin-top:16px;"><div class="tip-icon">⚠️</div><div>如果 AI 想把整個模組重寫，請拒絕它。<b>修改量越小，越容易證明沒有改壞別的東西。</b></div></div>

<!--
【2 分鐘】
改了函式名稱或參數，隱藏測試會直接出錯，視為違反工作規則。
-->

---

<div class="page-title"><div class="pt-icon">🌿</div><div><h2>Git：讓修改過程有跡可循</h2><div class="pt-sub">一個 Commit 做一件事</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">✅ 看得出做了什麼</div></div>
<pre class="out">Initial project inspection
Fix duplicate event registration
Fix capacity calculation
Fix pricing discount logic
Add regression tests for cancellation
Final project verification</pre>
</div>
<div class="code-window">
<div class="cw-bar"><div class="cw-title">❌ 看不出做了什麼</div></div>
<pre class="out">update
fix
fix bug
final
final2</pre>
</div>
</div>

<div class="tip-box" style="margin-top:16px;"><div class="tip-icon">💡</div><div>修好一個問題、測試通過，就 Commit 一次。改壞的時候，可以用 <code>git diff</code> 看自己改了什麼，或回到上一個版本。</div></div>

<!--
【2 分鐘】
指令和第二堂課一樣：git add、git commit。不要求每天 Commit，但不要所有修改只有一個 Commit。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">06</div>
  <h2>交付與評分</h2>
  <div class="sec-sub">交付項目 · 三層驗收 · 評分比例</div>
</div>

<!--
【0 分鐘】
-->

---

<div class="page-title"><div class="pt-icon">📦</div><div><h2>交付項目</h2><div class="pt-sub">不只是程式碼，還有給下一位工程師的交接</div></div></div>
<div class="title-underline"></div>

<table class="cmp" style="margin-top:8px;">
  <thead><tr><th>項目</th><th>位置</th><th>內容</th></tr></thead>
  <tbody>
    <tr><td><b>Source Code</b></td><td>整個專案</td><td>修復後可執行的完整專案</td></tr>
    <tr><td><b>Bug Report</b></td><td><code>docs/BUG_REPORT.md</code></td><td>問題、重現方式、原因、修改位置</td></tr>
    <tr><td><b>Debugging Journal</b></td><td><code>docs/DEBUGGING_JOURNAL.md</code></td><td>每個問題的 AI 協作與判斷過程</td></tr>
    <tr><td><b>Test Report</b></td><td><code>docs/TEST_REPORT.md</code></td><td>測試案例與執行結果</td></tr>
    <tr><td><b>Git History</b></td><td>Git 紀錄</td><td>合理的 Commit 紀錄</td></tr>
    <tr><td><b>Technical Summary</b></td><td><code>docs/TECHNICAL_SUMMARY.md</code></td><td>修復摘要、尚未解決的問題、建議</td></tr>
  </tbody>
</table>

<div class="tip-box" style="margin-top:14px;"><div class="tip-icon">📮</div><div>四份文件都有範本。繳交方式與截止時間依老師公布。</div></div>

<!--
【2 分鐘】
說明繳交方式（請依實際安排補充，例如 GitHub 私人儲存庫並邀請老師，或壓縮檔上傳）。
-->

---

<div class="page-title"><div class="pt-icon">✅</div><div><h2>三層驗收</h2><div class="pt-sub">就算 AI 寫了所有程式，你仍然必須看得懂</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-3 gap-4" style="margin-top:10px;">
  <div class="card"><h3>1️⃣ 公開測試</h3><p><code>tests/test_basic.py</code> 必須全部通過，而且不能被修改。</p></div>
  <div class="card"><h3>2️⃣ 隱藏測試</h3><p>老師用另一組測試，依照 README 第 4 節的規格檢查你的程式。</p></div>
  <div class="card"><h3>3️⃣ 口頭驗收</h3><p>第四堂課隨機指定一個模組，請你說明執行流程與修改原因。</p></div>
</div>

<div class="mini-label" style="margin-top:18px;">口頭驗收可能會問</div>
<ul class="check-list">
  <li><span class="ck">?</span><span>從選單按下「報名」到完成，經過哪些函式？改了哪些資料？</span></li>
  <li><span class="ck">?</span><span>這個 Bug 為什麼會發生？你為什麼選擇這樣修？</span></li>
  <li><span class="ck">?</span><span>如果把這一行改回去，哪一個測試會失敗？AI 給過你錯誤的建議嗎？</span></li>
</ul>

<!--
【3 分鐘】
口頭驗收每人 3～5 分鐘。答不出自己修改的原因時，該項修復不算數。
-->

---

<div class="page-title"><div class="pt-icon">🏅</div><div><h2>評分比例</h2><div class="pt-sub">配分最高的，是「質疑 AI 及獨立判斷」</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1.2fr 1fr;">
  <table class="cmp">
    <thead><tr><th>評分項目</th><th>配分</th></tr></thead>
    <tbody>
      <tr><td>Bug 找尋及問題分析</td><td>15%</td></tr>
      <tr><td>AI 協作與提問品質</td><td>15%</td></tr>
      <tr><td><b>質疑 AI 及獨立判斷</b></td><td><b>25%</b></td></tr>
      <tr><td>程式修復正確性</td><td>20%</td></tr>
      <tr><td>測試設計與驗證</td><td>15%</td></tr>
      <tr><td>Git 紀錄與交付文件</td><td>10%</td></tr>
    </tbody>
  </table>
  <div>
    <div class="card"><h3>🥊 25% 看什麼？</h3><p>Journal 裡有沒有具體的質疑，並用測試證明；有沒有發現 AI 說錯的地方。</p></div>
    <div class="tip-box" style="margin-top:12px;"><div class="tip-icon">💡</div><div>AI 說錯時你有沒有發現，比 AI 說對時你有沒有照做更重要。</div></div>
  </div>
</div>

<!--
【2 分鐘】
每個建議都「完全採用」、My Challenge 空白的 Journal，這一項會很低分。
-->

---

<div class="page-title"><div class="pt-icon">🚀</div><div><h2>今天回家就做這些</h2><div class="pt-sub">第 1 天的工作清單</div></div></div>
<div class="title-underline"></div>

<ul class="check-list" style="margin-top:10px;">
  <li><span class="ck">1</span><span>讀完 <code>README.md</code>，特別是第 4 節的系統規格</span></li>
  <li><span class="ck">2</span><span>建立 venv、安裝 pytest、執行 <code>main.py</code> 與測試</span></li>
  <li><span class="ck">3</span><span><code>git init</code>，完成第一個 Commit</span></li>
  <li><span class="ck">4</span><span>每個選項都操作一次，記下看起來不合理的地方</span></li>
  <li><span class="ck">5</span><span>畫出模組呼叫關係，追蹤「報名」的完整流程</span></li>
  <li><span class="ck">6</span><span>讀 QA 第一批，先試著重現，<b>還不要急著修</b></span></li>
</ul>

<!--
【2 分鐘】
提醒：第一天最重要的是「看懂」，不是「修好」。看懂之後，修 Bug 會快很多。
-->

---
layout: center
class: end-slide
---

<div style="position:relative;z-index:2;">
  <div style="font-size:72px;line-height:1.2;margin-bottom:12px;">🧑‍💻</div>
  <h1 style="font-size:48px;line-height:1.3;">你是工程師，<br>不是 AI 的操作員</h1>
  <p style="margin-top:20px;">讀得懂 · 問得好 · 敢質疑 · 證明得出來</p>
</div>

<!--
【1 分鐘】
開放提問。提醒 QA 第二批會在第 3 天公布。
-->

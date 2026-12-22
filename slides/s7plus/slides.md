---
theme: default
title: FastAPI + Jinja2 打造完整網頁
info: |
  2027 冬季營 S7+
  補充課程：伺服器端渲染、Jinja2 模板、Bootstrap 5，銜接 S8 的 Vue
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
  <div class="cover-badge">🏕️ 2027 冬季營 · S7+ 補充課程 · 前後端銜接</div>
  <h1>FastAPI + Jinja2<br>打造完整網頁</h1>
  <div class="cover-sub">只用 Python，也能做出有畫面、有表單、有互動的網站</div>
  <div class="cover-meta">
    <div class="m-chip">🧱 伺服器端渲染</div>
    <div class="m-chip">🧩 Jinja2 模板</div>
    <div class="m-chip">🎨 Bootstrap 5</div>
    <div class="m-chip">⚡ 一點點 JavaScript</div>
  </div>
</div>

<!--
【1 分鐘】
這是一堂一小時的補充課程，放在 S7 和 S8 之間。
S4 到 S6 的 FastAPI 只回傳 JSON，畫面要靠別人來做。今天讓 FastAPI 自己把整個網頁做出來。
做完之後，學生會親身感受到這種做法哪裡方便、哪裡開始吃力，S8 學 Vue 時就知道它在解決什麼問題。
-->

---

<div class="page-title"><div class="pt-icon">🗺️</div><div><h2>今日課程地圖</h2><div class="pt-sub">一小時：觀念 → 語法 → 動手做 → 為什麼還要學 Vue</div></div></div>
<div class="title-underline"></div>

<table class="cmp dense xs" style="margin-top:4px;">
  <thead><tr><th>單元</th><th>內容</th><th>🤖 AI 協作</th><th style="width:56px;">分鐘</th></tr></thead>
  <tbody>
    <tr><td><b>開場</b></td><td>封面、課程地圖</td><td></td><td>2</td></tr>
    <tr><td><b>1　網頁是誰組出來的</b></td><td>伺服器端渲染 vs 瀏覽器端渲染</td><td></td><td>6</td></tr>
    <tr><td><b>2　Jinja2 模板引擎</b></td><td>三種符號、篩選器、for、if、模板繼承</td><td></td><td>11</td></tr>
    <tr><td><b>3　動手做活動網站</b></td><td>列表、詳細、表單、靜態檔、JavaScript</td><td>AI 給的舊寫法</td><td>32</td></tr>
    <tr><td><b>4　為什麼還要學 Vue</b></td><td>伺服器端渲染的極限、兩種做法比較</td><td></td><td>7</td></tr>
    <tr><td><b>回顧</b></td><td>今天學到什麼、S8 預告</td><td></td><td>2</td></tr>
  </tbody>
</table>

<div class="tip-box" style="margin-top:14px;"><div class="tip-icon">📦</div><div>不用安裝新東西：S4 裝的 <code>fastapi[standard]</code> 已經包含 <b>Jinja2</b> 和處理表單的 <b>python-multipart</b>。</div></div>

<!--
【1 分鐘】
今天的程式從零開始，但活動資料的欄位和 S4 到 S6 一樣，學生會覺得很熟悉。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">01</div>
  <h2>網頁是誰組出來的？</h2>
  <div class="sec-sub">伺服器端渲染 · 瀏覽器端渲染</div>
</div>

<!--
【0 分鐘】
直接進入下一頁。
-->

---

<div class="page-title"><div class="pt-icon">🧱</div><div><h2>同一個活動列表，兩種做法</h2><div class="pt-sub">差別在於：<b>把資料塞進 HTML</b> 這件事，在哪裡發生</div></div></div>
<div class="title-underline"></div>

<div class="mini-label" style="margin-top:6px;">① 伺服器端渲染（SSR）：今天要做的</div>
<div class="arch" style="margin-top:6px;">
  <div class="box front"><div class="bi">🖥️</div><div class="bt">瀏覽器</div><div class="bd">收到就直接顯示</div></div>
  <div class="ar">要網頁<br><span class="big">⇄</span><br>完整 HTML</div>
  <div class="box back"><div class="bi">🐍</div><div class="bt">FastAPI + Jinja2</div><div class="bd">查資料 → 套進模板<br>→ 組成完整 HTML</div></div>
  <div class="ar">查詢<br><span class="big">⇄</span></div>
  <div class="box db"><div class="bi">🗄️</div><div class="bt">資料</div><div class="bd">list 或資料庫</div></div>
</div>

<div class="mini-label" style="margin-top:14px;">② 瀏覽器端渲染（CSR）：S8、S9 的 Vue</div>
<div class="arch" style="margin-top:6px;">
  <div class="box front"><div class="bi">🖥️</div><div class="bt">瀏覽器</div><div class="bd">執行 JavaScript<br>自己把 JSON 變成畫面</div></div>
  <div class="ar">要資料<br><span class="big">⇄</span><br>JSON</div>
  <div class="box back"><div class="bi">🐍</div><div class="bt">FastAPI</div><div class="bd">只回傳 JSON<br>（S4～S6 做的）</div></div>
  <div class="ar">查詢<br><span class="big">⇄</span></div>
  <div class="box db"><div class="bi">🗄️</div><div class="bt">資料</div><div class="bd">list 或資料庫</div></div>
</div>

<!--
【3 分鐘】
SSR 是 Server-Side Rendering，CSR 是 Client-Side Rendering。Rendering 在這裡的意思是：把資料變成 HTML。
比喻：SSR 像餐廳把菜煮好端上桌；CSR 像火鍋店，端上來的是食材，客人在桌上自己煮。
兩種都是正確的做法，各有適合的情境，第 4 單元會比較。
-->

---

<div class="page-title"><div class="pt-icon">🔍</div><div><h2>按 Ctrl + U 看原始碼，差別一目了然</h2><div class="pt-sub">「檢視網頁原始碼」看到的，就是伺服器真正送來的東西</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">今天的網站（SSR）</div></div>

```html
<h1 class="h3 mb-3">
  活動列表 <span class="badge">1</span>
</h1>
...
<div class="card-body">
  <h2 class="h5">
    <a href="/events/2">AI 應用講座</a>
  </h2>
  <span class="badge">免費</span>
```

</div>
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">S9 的 Vue 網站（CSR）</div></div>

```html
<body>
  <div id="app"></div>
  <script type="module"
          src="/src/main.js"></script>
</body>
```

</div>
</div>

<div class="grid grid-cols-2 gap-5" style="margin-top:12px;">
  <div class="tip-box"><div class="tip-icon">🍱</div><div>資料<b>已經在 HTML 裡</b>。關掉 JavaScript 也看得到內容。</div></div>
  <div class="tip-box"><div class="tip-icon">🥬</div><div>只有一個空的 <code>div</code>。內容是 JavaScript 跑起來之後才放進去的。</div></div>
</div>

<!--
【3 分鐘】
左邊是今天網站搜尋 AI 時，伺服器實際送出的 HTML，節錄重點並把 class 縮短；右邊是 S9 前端專案的 index.html。
可以現場示範：在兩個網站分別按 Ctrl+U。Vue 網站的原始碼只有空的 app，內容都在 main.js 載入之後才出現。
這也是搜尋引擎比較容易讀懂 SSR 網站的原因，第 4 單元會提到。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">02</div>
  <h2>Jinja2 模板引擎</h2>
  <div class="sec-sub">模板 + 資料 = HTML</div>
</div>

<!--
【0 分鐘】
直接進入下一頁。
-->

---

<div class="page-title"><div class="pt-icon">🧩</div><div><h2>模板引擎是什麼？你早就用過了</h2><div class="pt-sub">先寫好「格式」，留好空位，執行時再把資料填進去</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-3 gap-4" style="margin-top:8px;align-items:start;">
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">C 的 printf</div></div>

```c
printf("%s：%d 元", name, fee);
```

</div>
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">Python 的 f-string</div></div>

```python
f"{name}：{fee} 元"
```

</div>
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">Jinja2 模板</div></div>

```html
<p>{{ name }}：{{ fee }} 元</p>
```

</div>
</div>

<div class="flow" style="margin-top:18px;">
  <div class="step"><span class="s-icon">📄</span><div class="s-label">模板 index.html</div><div class="s-desc">HTML ＋ 空位</div></div>
  <div class="arrow">＋</div>
  <div class="step"><span class="s-icon">📦</span><div class="s-label">資料</div><div class="s-desc">Python 的 dict、list</div></div>
  <div class="arrow">→</div>
  <div class="step"><span class="s-icon">⚙️</span><div class="s-label">Jinja2 渲染</div></div>
  <div class="arrow">→</div>
  <div class="step"><span class="s-icon">🌐</span><div class="s-label">完整的 HTML</div><div class="s-desc">送給瀏覽器</div></div>
</div>

<div class="tip-box" style="margin-top:16px;"><div class="tip-icon">🤔</div><div>為什麼不直接用 f-string 組 HTML？整頁 HTML 寫在 Python 字串裡很難維護，而且<b>不會自動跳脫危險字元</b>（第 3 單元的資安頁會看到）。</div></div>

<!--
【2 分鐘】
三個寫法的概念完全一樣：%s、大括號、雙大括號都是「空位」。
Jinja2 是 Python 最常用的模板引擎，Flask 內建使用它，Django 的模板語法也和它很像，學一次到處用。
-->

---

<div class="page-title"><div class="pt-icon">🔣</div><div><h2>Jinja2 只有三種符號</h2><div class="pt-sub">其他都是普通的 HTML</div></div></div>
<div class="title-underline"></div>

<div class="jinja-sym" style="margin-top:10px;">
  <div class="card"><div class="card-icon tint-indigo">🖨️</div><h3><code v-pre>{{ ... }}</code></h3><p><b>印出</b>一個值<br><code v-pre>{{ event.name }}</code></p></div>
  <div class="card"><div class="card-icon tint-green">🔁</div><h3><code v-pre>{% ... %}</code></h3><p><b>控制流程</b>：for、if、block<br><code v-pre>{% if event.fee == 0 %}</code></p></div>
  <div class="card"><div class="card-icon tint-amber">💬</div><h3><code v-pre>{# ... #}</code></h3><p><b>註解</b>，不會出現在送出的 HTML<br><code v-pre>{# 之後要加分頁 #}</code></p></div>
</div>

<table class="cmp mini" style="margin-top:16px;">
  <thead><tr><th>篩選器（filter）</th><th>寫法</th><th>結果</th></tr></thead>
  <tbody>
    <tr><td>算長度，像 Python 的 <code>len()</code></td><td><code v-pre>{{ events|length }}</code></td><td>3</td></tr>
    <tr><td>轉大寫</td><td><code v-pre>{{ "ai"|upper }}</code></td><td>AI</td></tr>
    <tr><td>沒有值時給預設值</td><td><code v-pre>{{ q|default("全部") }}</code></td><td>全部</td></tr>
  </tbody>
</table>

<!--
【3 分鐘】
篩選器用直線符號串接，意思是「把左邊的值交給右邊處理」，跟 Linux 的管線很像，S10 會再看到。
點號的小提醒：模板裡寫 event.name，event 是 dict 也可以用。Jinja2 會先找屬性，找不到再找 dict 的鍵，所以不用寫成 event 方括號 name。
-->

---

<div class="page-title"><div class="pt-icon">🔁</div><div><h2>for 和 if：寫在 HTML 裡的流程控制</h2><div class="pt-sub">和 Python 幾乎一樣，差在<b>要寫 end 收尾</b>，因為 HTML 沒有縮排規則</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1.25fr 1fr;">
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">templates/index.html（節錄）</div></div>

```html
{% for e in events %}
  <h2>{{ e.name }}</h2>
  {% if e.fee == 0 %}
    <span class="badge">免費</span>
  {% else %}
    <span class="badge">NT$ {{ e.fee }}</span>
  {% endif %}
{% else %}
  <p>找不到符合的活動。</p>
{% endfor %}
```

</div>
<div>
<table class="cmp mini">
  <thead><tr><th>Jinja2</th><th>對照</th></tr></thead>
  <tbody>
    <tr><td><code v-pre>{% for e in events %}</code></td><td>Python 的 <code>for e in events:</code></td></tr>
    <tr><td><code v-pre>{% endfor %}</code></td><td>C++ 的 <code>}</code></td></tr>
    <tr><td><code v-pre>{% if %} {% else %} {% endif %}</code></td><td>和 Python 一樣，也有 <code>elif</code></td></tr>
    <tr><td>for 裡面的 <code v-pre>{% else %}</code></td><td>list 是<b>空的</b>時候顯示</td></tr>
  </tbody>
</table>
<div class="fun-fact" style="margin-top:12px;"><div class="ff-icon">💡</div><div>for 搭配 else 很實用：搜尋不到東西時，不必另外寫 if 判斷 list 是不是空的。</div></div>
</div>
</div>

<!--
【3 分鐘】
請學生注意：Python 用縮排決定範圍，但 HTML 的縮排沒有意義，所以 Jinja2 需要 endfor、endif 標出結束的位置，很像 C++ 的右大括號。
迴圈裡還可以用 loop.index 拿到第幾圈，從 1 開始。
-->

---

<div class="page-title"><div class="pt-icon">🧬</div><div><h2>模板繼承：導覽列只寫一次</h2><div class="pt-sub">每一頁都有的部分放在 base.html，各頁只寫自己不一樣的地方</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">templates/base.html：父模板（節錄）</div></div>

```html
<title>
  {% block title %}校園活動{% endblock %}
</title>
...
<nav class="navbar bg-primary">導覽列</nav>
<main class="container py-4">
  {% block content %}{% endblock %}
</main>
```

</div>
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">templates/index.html：子模板</div></div>

```html
{% extends "base.html" %}

{% block title %}活動列表{% endblock %}

{% block content %}
<h1>活動列表</h1>
...
{% endblock %}
```

</div>
</div>

<div class="grid grid-cols-2 gap-5" style="margin-top:12px;">
  <div class="tip-box"><div class="tip-icon">🕳️</div><div><code v-pre>{% block %}</code> 是父模板挖的<b>洞</b>；子模板用同名的 block <b>填洞</b>，沒填的就用父模板寫的預設內容。</div></div>
  <div class="tip-box"><div class="tip-icon">🧑‍💻</div><div>C++ 對照：像<b>繼承類別、覆寫虛擬函式</b>。base.html 是父類別，每個 block 是一個可以被覆寫的函式。</div></div>
</div>

<!--
【3 分鐘】
沒有模板繼承的話，每一頁都要複製一份導覽列，改一個連結要改好幾個檔案。這跟 S6 提過的「同一份資料只存一次」是同一個道理。
extends 必須寫在子模板的第一行。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">03</div>
  <h2>動手做活動網站</h2>
  <div class="sec-sub">列表 · 詳細 · 新增表單 · 刪除 · 按喜歡</div>
</div>

<!--
【0 分鐘】
直接進入下一頁。
-->

---

<div class="page-title"><div class="pt-icon">📁</div><div><h2>專案結構</h2><div class="pt-sub">Python 放外面，HTML 放 templates，CSS 和 JS 放 static</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1fr 1.15fr;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">event-site/</div></div>
<pre class="out" style="margin:0;padding:12px 18px;line-height:1.55;font-size:13px;">event-site/
├── main.py            <span class="dim"># FastAPI 程式</span>
├── templates/         <span class="dim"># Jinja2 模板</span>
│   ├── base.html
│   ├── index.html     <span class="dim"># 列表</span>
│   ├── detail.html    <span class="dim"># 詳細</span>
│   ├── new.html       <span class="dim"># 新增表單</span>
│   └── 404.html
└── static/            <span class="dim"># 直接送出的檔案</span>
    ├── css/site.css
    └── js/site.js</pre>
</div>
<div>
<table class="cmp mini">
  <thead><tr><th>網址</th><th>做什麼</th><th>回傳</th></tr></thead>
  <tbody>
    <tr><td><span class="tag get">GET</span> <code>/</code></td><td>活動列表、搜尋</td><td>HTML</td></tr>
    <tr><td><span class="tag get">GET</span> <code>/events/1</code></td><td>活動詳細</td><td>HTML</td></tr>
    <tr><td><span class="tag get">GET</span> <code>/events/new</code></td><td>新增表單</td><td>HTML</td></tr>
    <tr><td><span class="tag post">POST</span> <code>/events/new</code></td><td>送出表單</td><td>轉址</td></tr>
    <tr><td><span class="tag post">POST</span> <code>/events/1/delete</code></td><td>刪除</td><td>轉址</td></tr>
    <tr><td><span class="tag post">POST</span> <code>/api/events/1/like</code></td><td>按喜歡</td><td>JSON</td></tr>
  </tbody>
</table>
<div class="tip-box" style="margin-top:10px;"><div class="tip-icon">▶️</div><div>啟動方式和 S4 一樣：<code>fastapi dev main.py</code>，打開 <code>http://127.0.0.1:8000</code></div></div>
</div>
</div>

<!--
【2 分鐘】
和 S4 的 API 比較：這次大部分網址回傳的是整頁 HTML，只有最後一支按喜歡回傳 JSON，給 JavaScript 用。
刪除為什麼用 POST 不用 DELETE？下一頁之後會解釋：HTML 的 form 只會送 GET 和 POST。
templates 和 static 這兩個資料夾名稱是慣例，FastAPI、Flask、Django 都這樣命名。
-->

---

<div class="page-title"><div class="pt-icon">🐍</div><div><h2>main.py：設定模板和靜態檔</h2><div class="pt-sub">回傳 <code>TemplateResponse</code>，而不是 dict</div></div></div>
<div class="title-underline"></div>

<div class="code-window sm xs" style="margin-top:6px;">
<div class="cw-bar"><div class="cw-title">main.py（開頭與列表頁）</div></div>

```python
from fastapi import FastAPI, Form, HTTPException, Request
from fastapi.responses import HTMLResponse, JSONResponse, RedirectResponse
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates
app = FastAPI()
app.mount("/static", StaticFiles(directory="static"), name="static")  # ① 靜態檔
templates = Jinja2Templates(directory="templates")                    # ② 模板資料夾

events = [
    {"id": 1, "name": "Python 入門工作坊", "date": "2027-01-20", "fee": 300, "likes": 0},
    ...   # 共三筆：Python 入門工作坊、AI 應用講座、校園黑客松
]

@app.get("/", response_class=HTMLResponse)
def index(request: Request, q: str = ""):
    shown = [e for e in events if q.lower() in e["name"].lower()]
    return templates.TemplateResponse(                               # ③ 套模板
        request, "index.html", {"events": shown, "q": q}
    )
```

</div>

<!--
【3 分鐘】
三個重點。
第一，mount 讓 static 資料夾裡的檔案可以用 /static/ 開頭的網址直接下載，name 是給 url_for 用的名字。
第二，Jinja2Templates 告訴 FastAPI 模板放在哪個資料夾。
第三，TemplateResponse 的三個參數：request、模板檔名、要給模板的資料。dict 的鍵就是模板裡可以用的變數名稱，所以模板裡才能寫 events 和 q。
q 是 S4 學過的 Query Parameter，用來做搜尋。資料先用 list 存，讓今天專心在畫面；練習會說怎麼換成 S6 的資料庫。
-->

---

<div class="page-title"><div class="pt-icon">🏠</div><div><h2>base.html：引入 Bootstrap 5 和自己的檔案</h2><div class="pt-sub"><code>url_for</code> 產生 static 檔案的網址；自己的 CSS 放在 Bootstrap <b>後面</b>，才能蓋過它</div></div></div>
<div class="title-underline"></div>

<div class="code-window sm xs" style="margin-top:6px;">
<div class="cw-bar"><div class="cw-title">templates/base.html（省略 DOCTYPE、meta）</div></div>

```html
<head>
  <title>{% block title %}校園活動{% endblock %}</title>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.9/dist/css/bootstrap.min.css">
  <link rel="stylesheet" href="{{ url_for('static', path='css/site.css') }}">
</head>
<body>
  <nav class="navbar bg-primary" data-bs-theme="dark">
    <div class="container">
      <a class="navbar-brand" href="/">🏕️ 校園活動</a>
      <a class="btn btn-light btn-sm" href="/events/new">＋ 新增活動</a>
    </div>
  </nav>
  <main class="container py-4">
    {% block content %}{% endblock %}
  </main>
  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.9/dist/js/bootstrap.bundle.min.js"></script>
  <script src="{{ url_for('static', path='js/site.js') }}"></script>
</body>
```

</div>


<!--
【2 分鐘】
Bootstrap 5 從 CDN 載入，就是 S2+ 學過的寫法；版本 5.3.9 是目前最新的 5 版。
投影片省略了 DOCTYPE、html 標籤和兩行 meta，寫法和 S2 一樣。
url_for 那一行實際產生的網址是 http 冒號 127.0.0.1:8000/static/css/site.css，可以按 Ctrl+U 確認。
url_for 的 static 就是上一頁 mount 時取的 name。用 url_for 而不是手寫網址，以後網站搬到子路徑時不用一個一個改。
data-bs-theme dark 讓導覽列裡的文字變成淺色，是 Bootstrap 5.3 的顏色模式。
-->

---

<div class="page-title"><div class="pt-icon">📋</div><div><h2>index.html：活動列表</h2><div class="pt-sub">Bootstrap 的格線和卡片，加上 Jinja2 的 for 和 if</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-4" style="margin-top:6px;align-items:start;grid-template-columns:0.85fr 1.25fr;">
<div>
<div class="code-window sm xs">
<div class="cw-bar"><div class="cw-title">templates/index.html（上半）</div></div>

```html
{% extends "base.html" %}
{% block title %}活動列表{% endblock %}
{% block content %}
<h1 class="h3 mb-3">
  活動列表
  <span class="badge text-bg-secondary">
    {{ events|length }}</span>
</h1>
<form class="mb-3" method="get" action="/">
  <input class="form-control" name="q"
         value="{{ q }}"
         placeholder="搜尋活動名稱">
</form>
```

</div>
<div class="tip-box" style="margin-top:10px;"><div class="tip-icon">🧱</div><div><code>row</code>、<code>col-md-4</code>：Bootstrap 格線，寬螢幕一列三張卡片，手機自動變成一張一列。</div></div>
</div>
<div class="code-window sm xs">
<div class="cw-bar"><div class="cw-title">templates/index.html（下半，節錄）</div></div>

```html
<div class="row g-3">
  {% for e in events %}
  <div class="col-md-4">
    <div class="card event-card h-100">
      <div class="card-body">
        <h2 class="h5">
          <a class="stretched-link" href="/events/{{ e.id }}">
            {{ e.name }}
          </a>
        </h2>
        <p class="text-body-secondary mb-2">📅 {{ e.date }}</p>
        ...（免費、費用標籤：第 9 頁的 if）
      </div>
    </div>
  </div>
  ...（for 的 else：第 9 頁）
  {% endfor %}
</div>
{% endblock %}
```

</div>
</div>

<!--
【2 分鐘】
下半部省略的兩段，就是第 9 頁看過的 if 和 for else，完整檔案裡都有。
stretched-link 是 Bootstrap 的 class，讓整張卡片都可以點。
-->

---

<div class="page-title"><div class="pt-icon">🖼️</div><div><h2>執行結果：活動列表</h2><div class="pt-sub">打開 http://127.0.0.1:8000 的實際畫面</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1.35fr 1fr;">
  <img src="/images/s7plus/list-hover.png" class="shot" alt="活動列表頁面，滑鼠移到第一張卡片時卡片浮起">
  <div>
    <div class="tip-box"><div class="tip-icon">🔍</div><div>搜尋框是 <code>method="get"</code> 的表單：按 Enter 會前往 <code>/?q=AI</code>，伺服器重新組一頁只有 AI 活動的 HTML。<b>不用寫 JavaScript。</b></div></div>
    <div class="tip-box" style="margin-top:10px;"><div class="tip-icon">✨</div><div>滑鼠移到卡片上會浮起來：這是自己寫的 <code>static/css/site.css</code>，蓋在 Bootstrap 上面。</div></div>
    <div class="tip-box" style="margin-top:10px;"><div class="tip-icon">🔢</div><div>標題旁的 <b>3</b> 是 <code v-pre>{{ events|length }}</code> 算出來的。</div></div>
  </div>
</div>

<!--
【1 分鐘】
圖是實際執行的畫面，滑鼠停在第一張卡片上。
site.css 只有一段：卡片滑鼠移上去時往上浮 4px、加陰影。
請學生搜尋 AI，觀察網址列變成問號 q 等於 AI，數字徽章變成 1。
-->

---

<div class="page-title"><div class="pt-icon">📄</div><div><h2>詳細頁：用網址裡的 id 找活動</h2><div class="pt-sub">S4 學過的 Path Parameter，這次回傳的是一整頁 HTML</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-4" style="margin-top:6px;align-items:start;grid-template-columns:1.45fr 1fr;">
<div class="code-window sm xs">
<div class="cw-bar"><div class="cw-title">main.py</div></div>

```python
def find_event(event_id: int):
    for e in events:
        if e["id"] == event_id:
            return e
    raise HTTPException(
        status_code=404, detail="找不到這個活動"
    )

@app.get("/events/{event_id}", response_class=HTMLResponse)
def detail(request: Request, event_id: int):
    event = find_event(event_id)
    return templates.TemplateResponse(
        request, "detail.html", {"event": event}
    )
```

</div>
<div>
<div class="code-window sm xs">
<div class="cw-bar"><div class="cw-title">templates/detail.html（節錄）</div></div>

```html
<h1 class="h3 my-3">{{ event.name }}</h1>
<ul class="list-group mb-3">
  <li class="list-group-item">
    📅 日期：{{ event.date }}</li>
  ...
</ul>
```

</div>
<div class="tip-box" style="margin-top:10px;"><div class="tip-icon">🤔</div><div>找不到時 <code>raise</code> 了 404，那使用者會看到什麼？下一頁。</div></div>
</div>
</div>

<!--
【1 分鐘】
find_event 網頁和 API 都會用到，找不到時丟出 HTTPException，和 S4 一樣。
-->

---

<div class="page-title"><div class="pt-icon">🧭</div><div><h2>404 頁面：不要對使用者噴 JSON</h2><div class="pt-sub">網頁給人看，回一頁像樣的說明；API 給程式看，才回 JSON</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1.2fr 1fr;">
<div class="code-window sm xs">
<div class="cw-bar"><div class="cw-title">main.py</div></div>

```python
# 404：網頁回 404.html，API 回 JSON
@app.exception_handler(404)
async def not_found(request: Request, exc: HTTPException):
    if request.url.path.startswith("/api/"):
        return JSONResponse(
            {"detail": "找不到這個活動"}, status_code=404
        )
    return templates.TemplateResponse(
        request, "404.html", {}, status_code=404
    )
```

</div>
<div>
  <img src="/images/s7plus/404.png" class="shot" alt="打開 /events/99 時顯示的找不到頁面">
  <div class="tip-box" style="margin-top:10px;"><div class="tip-icon">🙅</div><div>沒有這段的話，打開 <code>/events/99</code> 只會看到一行 <code>{"detail":"找不到這個活動"}</code>。</div></div>
</div>
</div>

<!--
【2 分鐘】
右圖是實際打開 events 99 的畫面，404.html 也是繼承 base.html，所以導覽列還在，使用者可以點回列表。
exception_handler 404 會接住兩種 404：raise HTTPException 404，以及根本沒有這個網址的時候，這兩種都實際測過。
網頁和 API 共用同一個 find_event，所以用網址開頭判斷：api 開頭的給 JavaScript，回 JSON；其他的給人看，回一頁 HTML。
S8 也會強調同一件事：錯誤要用設計過的頁面呈現，不要把後端的原始訊息直接顯示給使用者。
-->

---

<div class="page-title"><div class="pt-icon">📝</div><div><h2>新增活動：HTML 表單送到 FastAPI</h2><div class="pt-sub">表單資料用 <code>Form()</code> 接收，不是 S4 的 JSON Body</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-4" style="margin-top:6px;align-items:start;grid-template-columns:0.8fr 1.3fr;">
<div class="code-window sm xs">
<div class="cw-bar"><div class="cw-title">templates/new.html（簡化）</div></div>

```html
<form method="post" action="/events/new">
  <input name="name" required>
  <input name="date" type="date"
         value="{{ date }}" required>
  <input name="fee" type="number"
         min="0" value="{{ fee or 0 }}">
  <button>新增</button>
</form>
```

</div>
<div class="code-window sm xs">
<div class="cw-bar"><div class="cw-title">main.py</div></div>

```python
@app.post("/events/new")
def create_event(
    request: Request,
    name: str = Form(),      # 對應 input 的 name="name"
    date: str = Form(),
    fee: int = Form(0),
):
    name = name.strip()
    if not name:
        ...                  # 下一頁：重新顯示表單
    new_id = max((e["id"] for e in events), default=0) + 1
    events.append({"id": new_id, "name": name,
                   "date": date, "fee": fee, "likes": 0})
    return RedirectResponse(f"/events/{new_id}", status_code=303)
```

</div>
</div>

<table class="cmp mini" style="margin-top:8px;">
  <thead><tr><th></th><th>S4：JavaScript 送 JSON</th><th>今天：HTML 表單</th></tr></thead>
  <tbody>
    <tr><td>送出的格式</td><td><code>{"name": "..."}</code></td><td><code>name=...&amp;date=...&amp;fee=...</code></td></tr>
    <tr><td>可用的 Method</td><td>GET、POST、PUT、DELETE</td><td><b>只有 GET、POST</b>，所以刪除也用 POST</td></tr>
  </tbody>
</table>

<!--
【3 分鐘】
左邊的 HTML 拿掉了 Bootstrap 的 class 和 label，完整版在 new.html。
FastAPI 接收：S4 用 Pydantic 模型接 JSON；表單用 Form，參數名稱要對應 input 的 name。
表單的格式和 S5 登入時用的一樣，都是表單格式，FastAPI 需要 python-multipart 才能讀，fastapi standard 已經裝好了。
新 id 用最大值加一，而不是 S4 的 len 加一：刪除過活動之後，len 加一會和現有的 id 重複，這是 S4 的 AI 挑戰。
費用欄位空白送出時，FastAPI 會使用預設值 0，這點有實際測過。
-->

---

<div class="page-title"><div class="pt-icon">↩️</div><div><h2>送出之後為什麼要轉址？</h2><div class="pt-sub">Post / Redirect / Get：POST 成功後，叫瀏覽器改去 GET 另一頁</div></div></div>
<div class="title-underline"></div>

<div class="flow" style="margin-top:12px;">
  <div class="step"><span class="s-icon">📝</span><div class="s-label">POST /events/new</div><div class="s-desc">新增一筆活動</div></div>
  <div class="arrow">→</div>
  <div class="step"><span class="s-icon">↩️</span><div class="s-label">303 See Other</div><div class="s-desc">Location: /events/4</div></div>
  <div class="arrow">→</div>
  <div class="step"><span class="s-icon">📄</span><div class="s-label">GET /events/4</div><div class="s-desc">顯示新活動</div></div>
</div>

<div class="code-window sm" style="margin-top:14px;">
<div class="cw-bar"><div class="cw-title">uvicorn 的紀錄（實際執行）</div></div>
<pre class="out" style="margin:0;padding:10px 16px;">"POST /events/new HTTP/1.1" <span class="ok">303 See Other</span>
"GET /events/4 HTTP/1.1" <span class="ok">200 OK</span></pre>
</div>
<div class="grid grid-cols-2 gap-4" style="margin-top:12px;">
  <div class="tip-box"><div class="tip-icon">💥</div><div>如果 POST 之後直接回傳一頁 HTML：按 <b>F5 重新整理</b>，瀏覽器會再送一次 POST，<b>同一個活動被新增兩次</b>。</div></div>
  <div class="tip-box"><div class="tip-icon">✅</div><div>轉址之後，網址列是 <code>/events/4</code>，重新整理只會重新讀取這一頁。</div></div>
</div>

<!--
【2 分鐘】
這個模式叫 PRG：Post、Redirect、Get。網路上購物結帳也是這樣做，否則重新整理就會重複下單。
303 的意思是「請用 GET 去看另一個網址」。如果用 307，瀏覽器會用 POST 再送一次，又回到原本的問題。
可以現場示範：故意改成直接回傳頁面，按 F5，瀏覽器會跳出「確認重新提交表單」的提示。
-->

---

<div class="page-title"><div class="pt-icon">⚠️</div><div><h2>驗證失敗：帶著錯誤訊息重新顯示表單</h2><div class="pt-sub">HTML 的 required 擋得住空白，擋不住「全部都是空格」</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-4" style="margin-top:6px;align-items:start;grid-template-columns:1.1fr 1fr;">
<div>
<div class="code-window sm xs">
<div class="cw-bar"><div class="cw-title">main.py：create_event 裡的檢查</div></div>

```python
name = name.strip()
if not name:
    return templates.TemplateResponse(
        request, "new.html",
        {"error": "活動名稱不能空白", "date": date, "fee": fee},
        status_code=400,
    )
```

</div>
<div class="code-window sm xs" style="margin-top:10px;">
<div class="cw-bar"><div class="cw-title">templates/new.html</div></div>

```html
{% if error %}
<div class="alert alert-danger">{{ error }}</div>
{% endif %}
```

</div>
</div>
<div>
  <img src="/images/s7plus/new-error.png" class="shot" alt="活動名稱只輸入空格送出後，表單上方出現紅色錯誤訊息，日期和費用保留">
  <div class="tip-box" style="margin-top:10px;"><div class="tip-icon">🙂</div><div>日期和費用<b>保留下來</b>，使用者不用全部重打。</div></div>
</div>
</div>

<!--
【2 分鐘】
右圖是實際操作：活動名稱只打空格，日期選 2027-01-24、費用填 50，送出後的畫面。
重點和 S4 一樣：前端的檢查只是方便使用者，真正的把關一定在後端。有人可以不透過網頁，直接送 POST 給伺服器。
-->

---

<div class="page-title"><div class="pt-icon">⚡</div><div><h2>static：刪除前先確認</h2><div class="pt-sub">Jinja2 把活動名稱寫進 <code>data-confirm</code>，按下刪除時 JavaScript 用 <code>dataset</code> 讀出來</div></div></div>
<div class="title-underline"></div>

<div class="code-window sm xs" style="margin-top:6px;">
<div class="cw-bar"><div class="cw-title">templates/detail.html（刪除按鈕）</div></div>

```html
<form class="d-inline" method="post"
      action="/events/{{ event.id }}/delete"
      data-confirm="確定要刪除「{{ event.name }}」嗎？">
  <button class="btn btn-danger">刪除</button>
</form>
```

</div>
<div class="code-window sm xs" style="margin-top:10px;">
<div class="cw-bar"><div class="cw-title">static/js/site.js（上半）</div></div>

```js
// 刪除前先確認
const forms = document.querySelectorAll('form[data-confirm]')
forms.forEach((form) => {
  form.addEventListener('submit', (event) => {
    if (!confirm(form.dataset.confirm)) {
      event.preventDefault()   // 按取消：不送出表單
    }
  })
})
```

</div>


<!--
【1 分鐘】
分工原則：HTML 由伺服器組好，JavaScript 只負責頁面上的小互動。
這裡用到 S2 學過的 querySelectorAll、addEventListener。
data- 開頭的屬性是給 JavaScript 用的資料，伺服器先用 Jinja2 把活動名稱寫進去，JavaScript 再用 dataset 讀出來。
實際測過：瀏覽器跳出確定要刪除 Python 入門工作坊 嗎，按取消，網址還停在 events 1，沒有刪除。
-->

---

<div class="page-title"><div class="pt-icon">❤️</div><div><h2>static：按喜歡，不重新載入整頁</h2><div class="pt-sub">JavaScript 呼叫 JSON API，只更新一個數字</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-4" style="margin-top:6px;align-items:start;grid-template-columns:1.35fr 1fr;">
<div>
<div class="code-window sm xs">
<div class="cw-bar"><div class="cw-title">static/js/site.js（下半）</div></div>

```js
// 按喜歡：呼叫 JSON API，只更新數字，不重新載入整頁
const likeBtn = document.querySelector('#like-btn')
if (likeBtn) {
  likeBtn.addEventListener('click', async () => {
    const id = likeBtn.dataset.id
    const res = await fetch(`/api/events/${id}/like`, {
      method: 'POST',
    })
    const data = await res.json()
    const count = document.querySelector('#like-count')
    count.textContent = data.likes
  })
}
```

</div>
  <img src="/images/s7plus/detail.png" class="shot" style="margin-top:8px;height:100px;width:auto;" alt="活動詳細頁，喜歡按鈕顯示 3">
</div>
<div>
<div class="code-window sm xs">
<div class="cw-bar"><div class="cw-title">templates/detail.html（喜歡按鈕）</div></div>

```html
<button class="btn btn-outline-danger"
        id="like-btn"
        data-id="{{ event.id }}">
  ❤️ 喜歡
  <span id="like-count">{{ event.likes }}</span>
</button>
```

</div>
<div class="code-window sm xs" style="margin-top:10px;">
<div class="cw-bar"><div class="cw-title">main.py：JSON API</div></div>

```python
@app.post("/api/events/{event_id}/like")
def like(event_id: int):
    event = find_event(event_id)
    event["likes"] += 1
    return {"likes": event["likes"]}
```

</div>
</div>
</div>

<!--
【2 分鐘】
左下的圖是實際點了三次喜歡之後的畫面，整頁沒有重新載入，只有數字變了。
fetch 呼叫 API 在 S9 會用 Axios 再學一次，觀念一樣。
注意喜歡數字的初始值是 Jinja2 寫的，之後的變化是 JavaScript 改的，第 4 單元會說這為什麼是個隱憂。
-->

---

<div class="page-title"><div class="pt-icon">🛡️</div><div><h2>資安：有人把活動名稱取成程式碼</h2><div class="pt-sub">S7 談過的攻擊，在這裡真的會發生</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1fr 1fr;">
<div>
  <div class="mini-label">新增一筆活動，名稱是：</div>
  <div class="code-window sm"><pre class="out" style="margin:0;padding:10px 16px;">&lt;script&gt;alert('hi')&lt;/script&gt;</pre></div>
  <img src="/images/s7plus/xss.png" class="shot" style="margin-top:10px;" alt="活動名稱原樣顯示成文字，沒有執行">
</div>
<div>
  <div class="mini-label">Jinja2 實際送出的 HTML</div>
  <div class="code-window sm"><pre class="out" style="margin:0;padding:10px 16px;white-space:pre-wrap;">&lt;h1 class="h3 my-3"&gt;<span class="ok">&amp;lt;script&amp;gt;</span>alert(<span class="ok">&amp;#39;</span>hi<span class="ok">&amp;#39;</span>)<span class="ok">&amp;lt;/script&amp;gt;</span>&lt;/h1&gt;</pre></div>
  <div class="tip-box" style="margin-top:10px;"><div class="tip-icon">✅</div><div><b>自動跳脫（autoescape）</b>：<code>&lt;</code> 變成 <code>&amp;lt;</code>，瀏覽器只會把它當成文字顯示，不會執行。</div></div>
  <div class="tip-box" style="margin-top:10px;"><div class="tip-icon">🚫</div><div><code v-pre>{{ e.name|safe }}</code> 會關掉保護。<b>使用者輸入的內容，永遠不要加 safe。</b></div></div>
</div>
</div>

<!--
【2 分鐘】
這叫 XSS，跨站腳本攻擊：壞人把 JavaScript 存進網站，其他人打開頁面時就會執行，可以偷走 Cookie 或 Token。
實際測試結果：瀏覽器沒有跳出 alert，名稱原樣顯示成文字。
這就是不用 f-string 組 HTML 的原因：f-string 不會跳脫，Jinja2Templates 預設會。
AI 有時候為了「讓 HTML 正常顯示」建議加 safe，看到要問清楚：這個內容是誰輸入的？
-->

---

<div class="page-title"><div class="pt-icon">🤖</div><div><h2>AI 挑戰：AI 給的舊寫法</h2><div class="pt-sub">網路上和 AI 的訓練資料裡，有大量舊版教學</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">AI 寫的</div></div>

```python
return templates.TemplateResponse(
    "index.html",
    {"request": request, "events": events},
)
```

<pre class="out" style="margin:0;padding:8px 16px;border-top:1px solid #334155;white-space:pre-wrap;"><span class="err">TypeError: unhashable type: 'dict'</span></pre>
</div>
<div>
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">現在的寫法</div></div>

```python
return templates.TemplateResponse(
    request, "index.html",
    {"events": events},
)
```

</div>
<div class="chat" style="margin-top:10px;">
  <div class="me"><div class="who">你</div>我用的是 Starlette 1.11。請根據<b>目前的官方文件</b>說明 TemplateResponse 的參數順序，並解釋這個錯誤訊息是怎麼來的。</div>
</div>
</div>
</div>

<div class="tip-box" style="margin-top:12px;"><div class="tip-icon">🔍</div><div>錯誤訊息看不懂時，先查<b>版本</b>：<code>pip show starlette</code>，再對照官方文件。錯誤訊息常常沒有直接說出真正的原因。</div></div>

<!--
【2 分鐘】
錯誤訊息是實際執行的結果，使用 Starlette 1.11.2。
舊版把模板名稱放第一個、request 塞在 dict 裡；新版規定 request 是第一個參數。舊寫法在新版裡，模板名稱被當成 request，dict 被當成模板名稱，Jinja2 拿 dict 去查快取時就出現 unhashable 的錯誤。
這種錯誤訊息完全沒提到參數順序，只能靠讀文件、讀函式定義找出原因，這就是不能只靠 AI 的例子。
可以示範在 VS Code 按住 Ctrl 點 TemplateResponse，直接看函式定義的參數。
-->

---

<div class="page-title"><div class="pt-icon">✍️</div><div><h2>練習：自己動手改</h2><div class="pt-sub">先自己寫，卡住再問 AI，而且只問「方向」，不要整段要答案</div></div></div>
<div class="title-underline"></div>

<ul class="check-list" style="margin-top:8px;">
  <li><span class="ck">1</span><span><b>熱門標籤</b>：列表頁的卡片顯示 ❤️ 喜歡數；喜歡數大於等於 3 的活動，名稱旁加上 <span style="background:#fee2e2;color:#b91c1c;border-radius:6px;padding:0 6px;">🔥 熱門</span>。<span class="dim">（只改 index.html）</span></span></li>
  <li><span class="ck">2</span><span><b>新增「地點」欄位</b>：表單多一個輸入框，詳細頁顯示地點。<span class="dim">（要改 new.html、main.py、detail.html 三個地方）</span></span></li>
  <li><span class="ck">3</span><span><b>刪除後的提示</b>：刪除後轉回列表時，網址帶上 <code>?deleted=1</code>，列表頁顯示一行 Bootstrap 的 <code>alert-success</code>。</span></li>
  <li><span class="ck">⭐</span><span><b>挑戰：接上 S6 的資料庫</b>：把 <code>events</code> list 換成 SQLAlchemy，<code>find_event</code> 改用 <code>db.get(models.Event, event_id)</code>。模板完全不用改。</span></li>
</ul>

<div class="tip-box" style="margin-top:14px;"><div class="tip-icon">🧪</div><div>每做完一題，用瀏覽器實際操作一次，再按 <b>Ctrl + U</b> 看看伺服器送出的 HTML 是不是你想的那樣。</div></div>

<!--
【5 分鐘】
課堂上至少完成第 1 題，其他回家做。
第 1 題提示：在卡片的 for 迴圈裡，用 if e.likes 大於等於 3 判斷，再印出一個 badge。
第 2 題提示：main.py 的 create_event 多一個 Form 參數，append 的 dict 多一個鍵；舊的三筆資料也要補上地點，不然詳細頁會是空白。
第 3 題提示：RedirectResponse 的網址改成斜線問號 deleted 等於 1，index 多接一個 Query Parameter。
挑戰題就是 S6 的 get_db 和 Depends，模板不用改，是因為模板只認得 e.name 這種寫法，ORM 物件也有 name 屬性。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">04</div>
  <h2>為什麼還要學 Vue？</h2>
  <div class="sec-sub">伺服器端渲染的極限</div>
</div>

<!--
【0 分鐘】
直接進入下一頁。
-->

---

<div class="page-title"><div class="pt-icon">🧗</div><div><h2>互動一多，SSR 開始吃力</h2><div class="pt-sub">想像老師要求：「報名人數、喜歡數、留言，都要即時更新，不能整頁重新載入」</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-3 gap-4" style="margin-top:10px;">
  <div class="card"><div class="card-icon tint-rose">🔄</div><h3>每個動作都整頁重載</h3><p>新增、刪除、搜尋都要伺服器重組整頁 HTML，畫面會閃一下，捲動位置也會跑掉。</p></div>
  <div class="card"><div class="card-icon tint-amber">🪢</div><h3>同一份資料寫兩次</h3><p>喜歡數的畫面：第一次由 <b>Jinja2</b> 產生，按讚後由 <b>JavaScript</b> 改。兩邊的寫法要一直保持一致。</p></div>
  <div class="card"><div class="card-icon tint-indigo">🍝</div><h3>JavaScript 越長越亂</h3><p>功能一多，site.js 裡全是 <code>querySelector</code>、<code>textContent</code>，改一個 id 就壞掉好幾個地方。</p></div>
</div>

<div class="fun-fact" style="margin-top:16px;"><div class="ff-icon">💡</div><div>Vue 的解法：<b>資料變了，畫面自動跟著變</b>（響應式）。畫面只寫一次，在瀏覽器裡組；伺服器只負責給 JSON。這就是 S8 要學的。</div></div>

<!--
【4 分鐘】
請學生回想剛剛的 site.js：只是一個按讚，就要選按鈕、選數字、呼叫 API、手動改 textContent。
如果列表頁也要能直接按讚，同一段邏輯要再寫一份，還要用 for 迴圈幫每張卡片加監聽。
Vue 讓你只要改資料，例如 event.likes 加 1，所有顯示這個數字的地方都會自動更新。
-->

---

<div class="page-title"><div class="pt-icon">⚖️</div><div><h2>兩種做法比一比</h2><div class="pt-sub">不是誰取代誰，而是看網站需要什麼</div></div></div>
<div class="title-underline"></div>

<table class="cmp dense xs" style="margin-top:6px;">
  <thead><tr><th></th><th>FastAPI + Jinja2（SSR）</th><th>Vue + FastAPI API（CSR）</th></tr></thead>
  <tbody>
    <tr><td>HTML 在哪裡組</td><td>伺服器</td><td>瀏覽器</td></tr>
    <tr><td>專案數量</td><td><b>一個</b> Python 專案</td><td>前端、後端<b>兩個</b>專案</td></tr>
    <tr><td>需要學的</td><td>Python、HTML、一點 JS</td><td>再加上 Node.js、npm、Vue</td></tr>
    <tr><td>第一次打開</td><td><b>快</b>，內容直接在 HTML 裡</td><td>要先下載、執行 JS 才看得到</td></tr>
    <tr><td>搜尋引擎（SEO）</td><td><b>容易</b>讀到內容</td><td>比較麻煩</td></tr>
    <tr><td>操作中的互動</td><td>常常整頁重載</td><td><b>流暢</b>，只更新變動的部分</td></tr>
    <tr><td>手機 App 能共用後端嗎</td><td>不行，回傳的是 HTML</td><td><b>可以</b>，同一套 JSON API</td></tr>
  </tbody>
</table>

<div class="grid grid-cols-2 gap-4" style="margin-top:12px;">
  <div class="tip-box"><div class="tip-icon">🏛️</div><div><b>SSR 很適合</b>：後台管理頁、部落格、公司形象網站、內容為主的網站。<b>Django</b>、<b>Flask</b> 用的就是今天這套觀念。</div></div>
  <div class="tip-box"><div class="tip-icon">🔀</div><div><b>兩者結合</b>：Nuxt（Vue）、Next.js（React）先在伺服器組好 HTML，再交給瀏覽器的框架接手互動。</div></div>
</div>

<!--
【3 分鐘】
這個表沒有標準答案，重點是讓學生知道：選技術要看需求。
很多公司的網站其實是混合的：首頁和文章用 SSR，會員中心這種互動多的頁面用 Vue 或 React。
Django 的模板語法和 Jinja2 幾乎一樣，今天學的語法換到 Django 也能用。
Nuxt、Next.js 是進階內容，知道名字即可。
-->

---

<div class="page-title"><div class="pt-icon">🎒</div><div><h2>今日回顧</h2><div class="pt-sub">下一堂 S8：Vue 3 前端框架</div></div></div>
<div class="title-underline"></div>

<ul class="check-list" style="margin-top:8px;">
  <li><span class="ck">✓</span><span><b>SSR</b>：伺服器把資料套進模板，送出完整 HTML；<b>CSR</b>：瀏覽器拿 JSON 自己組畫面。</span></li>
  <li><span class="ck">✓</span><span>Jinja2 三種符號：<code v-pre>{{ }}</code> 印出、<code v-pre>{% %}</code> 控制、<code v-pre>{# #}</code> 註解；用 <code>extends</code> 和 <code>block</code> 共用版面。</span></li>
  <li><span class="ck">✓</span><span>HTML 表單用 <code>Form()</code> 接收；POST 成功後用 <b>303 轉址</b>，避免重新整理時重複送出。</span></li>
  <li><span class="ck">✓</span><span>Jinja2 會<b>自動跳脫</b>，擋下 XSS；使用者輸入的內容不要加 <code>safe</code>。</span></li>
  <li><span class="ck">✓</span><span>互動越多，SSR 越吃力 → 這就是 Vue 存在的理由。</span></li>
</ul>

<div class="fun-fact" style="margin-top:12px;"><div class="ff-icon">🔮</div><div>S8 預告：同樣的列表、詳細、新增頁面，下一堂用 Vue 再做一次。</div></div>

<!--
【2 分鐘】
回顧沒列出的一點：錯誤頁面要設計過，不要把 JSON 丟給使用者看，S8 會再強調。
可以請學生把今天的 event-site 留著，S8 做完 Vue 版本後並排比較程式碼。
-->

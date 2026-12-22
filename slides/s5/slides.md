---
theme: default
title: HTTP 進階與會員登入
info: |
  2027 冬季營 S5
  第五堂課：Header、Cookie、localStorage、登入登出與 JWT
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
  <div class="cover-badge">🏕️ 2027 冬季營 · 第五堂課 · 後端開發</div>
  <h1>HTTP 進階<br>與會員登入</h1>
  <div class="cover-sub">看懂一個請求的每一個部分，做出安全的登入、登出</div>
  <div class="cover-meta">
    <div class="m-chip">📨 Header · Body</div>
    <div class="m-chip">🍪 Cookie · localStorage</div>
    <div class="m-chip">🔐 登入登出</div>
    <div class="m-chip">🎫 JWT</div>
  </div>
</div>

<!--
【1 分鐘】
上一堂課做出了活動管理 API，但任何人都能新增、刪除活動。
今天要解決兩件事：第一，完整看懂一個 HTTP 請求和回應的每個部分；第二，做出會員登入，讓只有登入的人能修改資料。
這些是之後做任何網站都會用到的基礎。
-->

---

<div class="page-title"><div class="pt-icon">🗺️</div><div><h2>今日課程地圖</h2><div class="pt-sub">第一節：看懂 HTTP 的每個部分　第二節：做出會員登入</div></div></div>
<div class="title-underline"></div>

<table class="cmp dense" style="margin-top:4px;">
  <thead><tr><th>單元</th><th>內容</th><th>🤖 AI 協作</th><th style="width:56px;">分鐘</th></tr></thead>
  <tbody>
    <tr><td><b>1　HTTP 的完整樣貌</b></td><td>請求與回應的每個部分、F12 觀察</td><td>請 AI 解讀一個真實請求</td><td>17</td></tr>
    <tr><td><b>2　Header</b></td><td>常見 Header、在 FastAPI 讀取與設定</td><td></td><td>15</td></tr>
    <tr><td><b>3　Request Body 格式</b></td><td>JSON、表單、檔案上傳</td><td></td><td>15</td></tr>
    <tr><td><b>4　Response 與文件</b></td><td>隱藏欄位、請求與回應範例</td><td>AI 產生的範例要實際驗證</td><td>15</td></tr>
    <tr><td><b>5　Cookie 與瀏覽器儲存</b></td><td>Set-Cookie、屬性、localStorage</td><td></td><td>20</td></tr>
    <tr class="rest"><td>休息</td><td></td><td></td><td>10</td></tr>
    <tr><td><b>6　登入的觀念</b></td><td>認證與授權、Session 與 Token</td><td></td><td>15</td></tr>
    <tr><td><b>7　密碼儲存</b></td><td>雜湊、不能存明碼</td><td>挑戰 AI：用 MD5 可以嗎？</td><td>10</td></tr>
    <tr><td><b>8　JWT</b></td><td>結構、簽章、到期時間、金鑰</td><td>AI 常把秘密放進 Token</td><td>20</td></tr>
    <tr><td><b>9　實作登入 API</b></td><td>註冊、登入、保護 API、Postman</td><td></td><td>35</td></tr>
    <tr><td><b>10　前端與登出</b></td><td>fetch、Token 存哪裡、登出、CORS</td><td>AI 常用 <code>*</code> 解決 CORS</td><td>20</td></tr>
  </tbody>
</table>

<!--
【2 分鐘】
今天的程式接續 S4 的活動管理 API。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">01</div>
  <h2>HTTP 的完整樣貌</h2>
  <div class="sec-sub">請求 · 回應 · 用 F12 觀察</div>
</div>

<!--
【0 分鐘】
直接進入下一頁。
-->

---

<div class="page-title"><div class="pt-icon">📨</div><div><h2>一個請求，其實有四個部分</h2><div class="pt-sub">HTTP 傳的就是一段文字，格式是固定的</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1.25fr 1fr;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">登入請求的原始內容</div></div>

```http
POST /auth/login HTTP/1.1
Host: 127.0.0.1:8000
Content-Type: application/x-www-form-urlencoded
Content-Length: 36

username=xiaoming&password=secret123
```

</div>
<div>
<table class="cmp mini">
  <thead><tr><th>部分</th><th>內容</th></tr></thead>
  <tbody>
    <tr><td><b>1. 請求行</b></td><td>Method、路徑、HTTP 版本</td></tr>
    <tr><td><b>2. Header</b></td><td>一行一個「名稱: 值」，描述這個請求</td></tr>
    <tr><td><b>3. 空行</b></td><td>告訴對方：Header 到此結束</td></tr>
    <tr><td><b>4. Body</b></td><td>要送出的資料（GET 通常沒有）</td></tr>
  </tbody>
</table>
<div class="tip-box" style="margin-top:10px;"><div class="tip-icon">🔁</div><div>S4 學的 Path、Query 在第 1 部分；JSON 在第 4 部分；今天補上第 2 部分。</div></div>
</div>
</div>

<!--
【5 分鐘】
HTTP 是純文字的協定，瀏覽器、fetch、Swagger UI 送出的最後都是這樣一段文字。
Content-Length 是 Body 的位元組數，這裡剛好 36 個字元。
問學生：密碼直接寫在 Body 裡，被別人看到怎麼辦？答案是 HTTPS 會把整段加密，S1 講過。所以登入一定要用 HTTPS。
-->

---

<div class="page-title"><div class="pt-icon">📬</div><div><h2>回應也是同樣的結構</h2><div class="pt-sub">狀態行 ＋ Header ＋ 空行 ＋ Body</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1.25fr 1fr;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">伺服器實際回傳的內容</div></div>
<pre class="out">HTTP/1.1 200 OK
date: Mon, 21 Dec 2026 07:54:13 GMT
server: uvicorn
content-length: 18
content-type: application/json
x-app-version: 1.0
&nbsp;
{"message":"pong"}</pre>
</div>
<div>
<table class="cmp mini">
  <thead><tr><th>部分</th><th>內容</th></tr></thead>
  <tbody>
    <tr><td><b>狀態行</b></td><td>版本、狀態碼、說明</td></tr>
    <tr><td><b>Header</b></td><td>回應的類型、長度、Cookie……</td></tr>
    <tr><td><b>Body</b></td><td>真正的資料（JSON）</td></tr>
  </tbody>
</table>
<div class="tip-box" style="margin-top:10px;"><div class="tip-icon">🧩</div><div>前端判斷結果的順序：先看<b>狀態碼</b>，再看 <b>Content-Type</b>，最後才讀 <b>Body</b>。</div></div>
</div>
</div>

<!--
【4 分鐘】
這是今天範例程式實際的回應，用 curl -i 看到的。最後一行 x-app-version 是我們自己加的 Header，第 2 單元會教。
Header 名稱大小寫不分，Content-Type 和 content-type 是一樣的。
-->

---

<div class="page-title"><div class="pt-icon">🔍</div><div><h2>用 F12 觀察真實的請求</h2><div class="pt-sub">開發者工具的 Network 分頁，是前後端工程師最常用的工具</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
<div>
  <ol class="num-list tight">
    <li><span>啟動 S4 的活動 API，打開 <code>/docs</code></span></li>
    <li><span>按 <b>F12</b> → <b>Network</b>（網路）分頁</span></li>
    <li><span>在 Swagger UI 執行 <code>POST /events</code></span></li>
    <li><span>點清單中的 <code>events</code> 那一列</span></li>
  </ol>
</div>
<div>
<table class="cmp mini">
  <thead><tr><th>F12 分頁</th><th>看到什麼</th></tr></thead>
  <tbody>
    <tr><td><b>Headers</b></td><td>請求行、狀態碼、雙方的 Header</td></tr>
    <tr><td><b>Payload</b></td><td>請求的 Body、Query 參數</td></tr>
    <tr><td><b>Preview</b></td><td>整理過的回應內容</td></tr>
    <tr><td><b>Response</b></td><td>回應 Body 的原始文字</td></tr>
  </tbody>
</table>
</div>
</div>

<div class="tip-box" style="margin-top:14px;"><div class="tip-icon">✍️</div><div><b>練習：</b>在 Headers 分頁找出：請求的 <code>Content-Type</code> 是什麼？回應的狀態碼是多少？Payload 裡是你送出的 JSON 嗎？</div></div>

<!--
【5 分鐘】
請學生實際操作。前端呼叫 API 出錯時，第一步就是打開 Network 看請求長什麼樣子、回應是什麼，而不是直接問 AI。
-->

---

<div class="page-title"><div class="pt-icon">🤖</div><div><h2>練習：請 AI 解讀一個真實請求</h2><div class="pt-sub">把 F12 看到的內容給 AI，讓它逐行解釋，你再對照驗證</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
<div class="chat">
  <div class="me"><div class="who">你</div>這是我在 F12 Network 看到的請求 Header（貼上）。請逐行說明每個 Header 的用途，哪些是瀏覽器自動加的、哪些是程式設定的？</div>
</div>
<div>
  <div class="mini-label">驗證 AI 的說法</div>
  <ul class="check-list">
    <li><span class="ck">1</span><span>挑一個它說「瀏覽器自動加的」，換一個瀏覽器看還在不在</span></li>
    <li><span class="ck">2</span><span>它說某個 Header 很重要？到 MDN 查證</span></li>
  </ul>
  <div class="tip-box" style="margin-top:10px;"><div class="tip-icon">🔒</div><div>貼上前先檢查：<b>不要貼出 Cookie、Authorization</b> 這類登入資訊。</div></div>
</div>
</div>

<!--
【3 分鐘】
這是今天的第一個隱私提醒：Cookie 和 Authorization Header 裡是登入憑證，貼給 AI 或貼到網路上，等於把帳號借給別人。
MDN（developer.mozilla.org）是查 HTTP 和前端技術最可靠的文件。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">02</div>
  <h2>Header</h2>
  <div class="sec-sub">常見 Header · 讀取 · 設定</div>
</div>

<!--
【0 分鐘】
直接進入下一頁。
-->

---

<div class="page-title"><div class="pt-icon">📋</div><div><h2>常見的 Request Header</h2><div class="pt-sub">描述「我是誰、我送了什麼、我想要什麼」</div></div></div>
<div class="title-underline"></div>

<table class="cmp" style="margin-top:8px;">
  <thead><tr><th style="width:190px;">Header</th><th>用途</th><th>例子</th></tr></thead>
  <tbody>
    <tr><td><code>Content-Type</code></td><td>Body 是什麼格式</td><td><code>application/json</code></td></tr>
    <tr><td><code>Accept</code></td><td>希望收到什麼格式</td><td><code>application/json</code></td></tr>
    <tr><td><code>Authorization</code></td><td><b>登入憑證</b>（今天的重點）</td><td><code>Bearer eyJhbGciOi...</code></td></tr>
    <tr><td><code>Cookie</code></td><td>瀏覽器自動帶上的 Cookie</td><td><code>visits=2</code></td></tr>
    <tr><td><code>User-Agent</code></td><td>用什麼瀏覽器、作業系統</td><td><code>Mozilla/5.0 ...</code></td></tr>
    <tr><td><code>Accept-Language</code></td><td>偏好的語言</td><td><code>zh-TW</code></td></tr>
    <tr><td><code>Origin</code></td><td>請求來自哪個網站（第 10 單元 CORS）</td><td><code>http://127.0.0.1:5500</code></td></tr>
  </tbody>
</table>

<!--
【4 分鐘】
Body 是資料本身，Header 是「關於這個請求的資訊」。
Authorization 和 Cookie 是今天第二節的主角，現在先有印象。
User-Agent 是用戶端自己說的，可以隨便改，所以不能拿來當安全判斷的依據。
-->

---

<div class="page-title"><div class="pt-icon">📤</div><div><h2>常見的 Response Header</h2><div class="pt-sub">描述「我回了什麼、你該怎麼處理」</div></div></div>
<div class="title-underline"></div>

<table class="cmp" style="margin-top:8px;">
  <thead><tr><th style="width:250px;">Header</th><th>用途</th></tr></thead>
  <tbody>
    <tr><td><code>Content-Type</code></td><td>回應 Body 的格式</td></tr>
    <tr><td><code>Set-Cookie</code></td><td>請瀏覽器存一個 Cookie（第 5 單元）</td></tr>
    <tr><td><code>WWW-Authenticate</code></td><td>回應 401 時，告訴對方要用什麼方式登入</td></tr>
    <tr><td><code>Access-Control-Allow-Origin</code></td><td>允許哪個網站讀取這個回應（CORS）</td></tr>
    <tr><td><code>Cache-Control</code></td><td>可不可以快取、快取多久</td></tr>
    <tr><td><code>X-...</code></td><td>自訂的 Header，例如 <code>X-App-Version</code></td></tr>
  </tbody>
</table>

<!--
【3 分鐘】
Set-Cookie、WWW-Authenticate、Access-Control-Allow-Origin 今天都會實際看到。
-->

---

<div class="page-title"><div class="pt-icon">🧲</div><div><h2>在 FastAPI 讀取與設定 Header</h2><div class="pt-sub">讀取用 <code>Header()</code>，設定用 <code>Response</code></div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1.75fr 1fr;">
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">main.py</div></div>

```python
from fastapi import Header, Response

@app.get("/whoami")
def whoami(
    user_agent: str | None = Header(default=None),
    accept_language: str | None = Header(default=None),
):
    return {"user_agent": user_agent,
            "accept_language": accept_language}

@app.get("/ping")
def ping(response: Response):
    response.headers["X-App-Version"] = "1.0"
    return {"message": "pong"}
```

</div>
<div>
<div class="code-window">
<div class="cw-bar"><div class="cw-title">GET /whoami 的回應</div></div>
<pre class="out">{"user_agent": "Mozilla/5.0 ...",
 "accept_language": "zh-TW"}</pre>
</div>
<div class="tip-box" style="margin-top:10px;"><div class="tip-icon">🔤</div><div>Header 名稱有 <code>-</code>，Python 變數不能用，所以 <code>user_agent</code> 會自動對應 <code>User-Agent</code>。</div></div>
</div>
</div>

<!--
【4 分鐘】
參數加上 Header()，FastAPI 就知道要從 Header 讀，而不是從 Query。
設定回應 Header：在參數加一個 Response，再修改它的 headers。這兩支我實際跑過，結果就是右邊和上一單元看到的 x-app-version。
-->

---

<div class="page-title"><div class="pt-icon">✍️</div><div><h2>練習：觀察你的 Header</h2><div class="pt-sub">同一支 API，不同的用戶端送出的 Header 不一樣</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-3 gap-4" style="margin-top:10px;">
  <div class="card"><div class="card-icon tint-indigo">🌐</div><h3>1. 用瀏覽器</h3><p>直接打開 <code>/whoami</code>，看看你的 User-Agent。</p></div>
  <div class="card"><div class="card-icon tint-cyan">📖</div><h3>2. 用 Swagger UI</h3><p>執行同一支 API，結果一樣嗎？在 F12 找到它送出的 Header。</p></div>
  <div class="card"><div class="card-icon tint-green">⌨️</div><h3>3. 用 curl</h3><p><code>curl.exe -i 127.0.0.1:8000/ping</code><br>找到 <code>x-app-version</code>。</p></div>
</div>

<div class="tip-box" style="margin-top:16px;"><div class="tip-icon">🎯</div><div><code>-i</code> 會連同回應的 Header 一起印出來。Windows PowerShell 請打 <code>curl.exe</code>，因為 <code>curl</code> 會被當成另一個指令。</div></div>

<!--
【4 分鐘】
curl 的 User-Agent 會是 curl/版本，和瀏覽器不同。這證明了 Header 是用戶端自己決定的。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">03</div>
  <h2>Request Body 格式</h2>
  <div class="sec-sub">JSON · 表單 · 檔案上傳</div>
</div>

<!--
【0 分鐘】
直接進入下一頁。
-->

---

<div class="page-title"><div class="pt-icon">📦</div><div><h2>三種常見的 Body 格式</h2><div class="pt-sub">由 <code>Content-Type</code> Header 告訴伺服器是哪一種</div></div></div>
<div class="title-underline"></div>

<table class="cmp" style="margin-top:8px;">
  <thead><tr><th>格式</th><th>Content-Type</th><th>長相</th><th>常見用途</th></tr></thead>
  <tbody>
    <tr><td><b>JSON</b></td><td><code>application/json</code></td><td><code>{"name": "小明"}</code></td><td>前端用 fetch 呼叫 API（S4）</td></tr>
    <tr><td><b>表單</b></td><td><code>application/x-www-form-urlencoded</code></td><td><code>name=小明&amp;age=16</code></td><td>HTML 表單、<b>OAuth2 登入</b></td></tr>
    <tr><td><b>檔案上傳</b></td><td><code>multipart/form-data</code></td><td>分成好幾段，每段一個欄位或檔案</td><td>上傳大頭貼、附件</td></tr>
  </tbody>
</table>

<div class="tip-box" style="margin-top:14px;"><div class="tip-icon">🔁</div><div>表單格式和 Query 長得一樣，只是放在 Body 裡。今天的登入 API 會用表單格式，這是 OAuth2 規範的寫法，Swagger UI 的登入按鈕也是這樣送。</div></div>

<!--
【4 分鐘】
同樣的資料可以用不同格式送，伺服器靠 Content-Type 判斷要怎麼讀。如果 Content-Type 和實際內容不符，伺服器會讀不到資料。
-->

---

<div class="page-title"><div class="pt-icon">📝</div><div><h2>接收表單：<code>Form()</code></h2><div class="pt-sub">就像 Header()，告訴 FastAPI「這個參數從表單讀」</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">main.py</div></div>

```python
from fastapi import Form


@app.post("/feedback")
def feedback(name: str = Form(),
             message: str = Form()):
    return {"name": name, "message": message}
```

</div>
<div>
<table class="cmp mini">
  <thead><tr><th>送出的 Body</th><th>結果</th></tr></thead>
  <tbody>
    <tr><td>表單 <code>name=小明&amp;message=很好玩</code></td><td><b>200</b></td></tr>
    <tr><td>JSON <code>{"name": "小明", ...}</code></td><td><b>422</b>：找不到欄位</td></tr>
  </tbody>
</table>
<div class="tip-box" style="margin-top:10px;"><div class="tip-icon">⚠️</div><div>格式送錯，伺服器會說「欄位不存在」，但其實欄位都有送。看到這種錯誤，先檢查 <b>Content-Type</b>。</div></div>
</div>
</div>

<!--
【4 分鐘】
這兩個結果都是實際測試的。用 JSON 送給接收表單的 API，會得到 422 Field required，訊息會讓人以為漏送欄位，這是很常見的除錯陷阱。
表單和檔案需要 python-multipart 套件，fastapi[standard] 已經包含。
-->

---

<div class="page-title"><div class="pt-icon">📎</div><div><h2>檔案上傳：<code>UploadFile</code></h2><div class="pt-sub">Swagger UI 會自動出現「選擇檔案」按鈕</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1.3fr 1fr;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">main.py</div></div>

```python
from fastapi import UploadFile


@app.post("/upload")
async def upload(file: UploadFile):
    content = await file.read()
    return {"filename": file.filename,
            "content_type": file.content_type,
            "size": len(content)}
```

</div>
<div>
<div class="code-window">
<div class="cw-bar"><div class="cw-title">上傳 photo.png 的回應</div></div>
<pre class="out">{"filename": "photo.png",
 "content_type": "image/png",
 "size": 8}</pre>
</div>
<div class="tip-box" style="margin-top:10px;"><div class="tip-icon">🛡️</div><div>檔名和類型都是用戶端說的，<b>不能相信</b>。真正上線要限制大小、檢查內容。</div></div>
</div>
</div>

<!--
【4 分鐘】
async 和 await：讀檔案需要等待，先知道這樣寫就好，之後的課程再詳細說明。
安全提醒：有人可能把程式檔改名成 photo.png 上傳。上線時要限制檔案大小、檢查真實內容、不要用用戶給的檔名存檔。
-->

---

<div class="page-title"><div class="pt-icon">🧭</div><div><h2>小結：資料可以放在哪裡？</h2><div class="pt-sub">設計 API 時，每一個資料都要決定放在哪</div></div></div>
<div class="title-underline"></div>

<table class="cmp" style="margin-top:8px;">
  <thead><tr><th>位置</th><th>FastAPI 寫法</th><th>適合放什麼</th></tr></thead>
  <tbody>
    <tr><td><b>Path</b></td><td><code>/events/{event_id}</code></td><td>指定哪一筆資源</td></tr>
    <tr><td><b>Query</b></td><td><code>keyword: str | None = None</code></td><td>篩選、搜尋、分頁</td></tr>
    <tr><td><b>Header</b></td><td><code>Header()</code></td><td>關於請求的資訊、<b>登入憑證</b></td></tr>
    <tr><td><b>Cookie</b></td><td><code>Cookie()</code></td><td>瀏覽器自動帶的資料</td></tr>
    <tr><td><b>Body</b></td><td>Pydantic、<code>Form()</code>、<code>UploadFile</code></td><td>要新增、修改的資料內容</td></tr>
  </tbody>
</table>

<div class="tip-box" style="margin-top:14px;"><div class="tip-icon">🚫</div><div>密碼、Token <b>不要放在網址</b>（Path、Query）：網址會被記錄在瀏覽器歷史、伺服器紀錄裡。</div></div>

<!--
【3 分鐘】
這張表也是作業規格書要寫清楚的：每支 API 的每個資料，放在哪個位置。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">04</div>
  <h2>Response 與文件</h2>
  <div class="sec-sub">隱藏欄位 · 請求範例 · 回應範例</div>
</div>

<!--
【0 分鐘】
直接進入下一頁。
-->

---

<div class="page-title"><div class="pt-icon">🙈</div><div><h2>回應不該包含的資料</h2><div class="pt-sub">用 <code>response_model</code> 決定「哪些欄位可以回傳」</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1.6fr 1fr;">
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">main.py</div></div>

```python
class UserIn(BaseModel):       # 註冊時送來的
    username: str = Field(min_length=3, max_length=20)
    password: str = Field(min_length=8)

class UserOut(BaseModel):      # 回傳給用戶端的
    username: str

@app.post("/auth/register", response_model=UserOut,
          status_code=201)
def register(data: UserIn):
    ...
    return users[data.username]  # 裡面有密碼雜湊
```

</div>
<div>
<div class="code-window">
<div class="cw-bar"><div class="cw-title">回應 201</div></div>
<pre class="out">{"username": "xiaoming"}</pre>
</div>
<div class="tip-box" style="margin-top:10px;"><div class="tip-icon">🎯</div><div>就算函式回傳了整筆資料，<code>response_model</code> 也只會送出 <code>UserOut</code> 有的欄位。</div></div>
</div>
</div>

<!--
【5 分鐘】
函式回傳的 dict 裡有 hashed_password，但實際回應只有 username，這是我測試的結果。
這就是為什麼 S4 把 EventIn 和 Event 分開：輸入、輸出用不同的格式，才能控制什麼資料可以出去。
真實案例：很多資料外洩，都是 API 把不該回傳的欄位（密碼雜湊、電話、地址）一起送出去，只是前端沒顯示而已。用 F12 一看就全部看到了。
-->

---

<div class="page-title"><div class="pt-icon">📑</div><div><h2>在文件中加上範例</h2><div class="pt-sub">Swagger UI 會顯示請求範例和每個狀態碼的回應範例</div></div></div>
<div class="title-underline"></div>

<div class="code-window sm" style="margin-top:4px;">
<div class="cw-bar"><div class="cw-title">main.py</div></div>

```python
class EventIn(BaseModel):
    name: str = Field(min_length=1, max_length=50)
    ...
    model_config = {"json_schema_extra": {"examples": [           # 請求範例
        {"name": "網頁設計工作坊", "date": "2027-01-22", "capacity": 20, "fee": 500}]}}


@app.post("/events", response_model=Event, status_code=201,
          responses={401: {"description": "沒有登入或 Token 無效",          # 錯誤的回應範例
                           "content": {"application/json": {"example": {"detail": "請先登入"}}}}})
def create_event(data: EventIn, user: dict = Depends(get_current_user)):
    ...
```

</div>

<div class="grid grid-cols-2 gap-5" style="margin-top:12px;">
  <div class="tip-box"><div class="tip-icon">✅</div><div>成功的回應格式，FastAPI 會從 <code>response_model</code> 自動產生。</div></div>
  <div class="tip-box"><div class="tip-icon">📝</div><div>錯誤的回應要自己寫在 <code>responses</code>，文件才會完整。</div></div>
</div>

<!--
【4 分鐘】
Depends(get_current_user) 是第 9 單元的內容，先忽略。
重點：文件是給別人看的。看到 401 的範例，前端工程師就知道沒登入時會收到什麼，要怎麼處理。
-->

---

<div class="page-title"><div class="pt-icon">🧾</div><div><h2>一份完整的 API 說明，要有這些</h2><div class="pt-sub">S4 的規格書再加上 Header 和登入需求</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1fr 1.45fr;">
<div>
  <ul class="check-list">
    <li><span class="ck">1</span><span><b>Method 與網址</b>、用途</span></li>
    <li><span class="ck">2</span><span><b>需不需要登入</b></span></li>
    <li><span class="ck">3</span><span><b>Request Header</b></span></li>
    <li><span class="ck">4</span><span><b>參數</b>：Path、Query</span></li>
    <li><span class="ck">5</span><span><b>Request Body</b>：格式、欄位、範例</span></li>
    <li><span class="ck">6</span><span><b>Response</b>：每個狀態碼與範例</span></li>
  </ul>
</div>
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">新增活動（節錄）</div></div>
<pre class="out">POST /events　　需要登入 ✅
Request Header
  Content-Type: application/json
  Authorization: Bearer &lt;token&gt;
&nbsp;
Request Body
  {"name": "...", "date": "...", "capacity": 20}
&nbsp;
Response
  201 {"id": 2, ..., "owner": "xiaoming"}
  401 {"detail": "Not authenticated"}
  422 {"detail": [...]}</pre>
</div>
</div>

<!--
【3 分鐘】
這就是今天作業規格書的格式：每支 API 都要寫出 Header、Body、Response 範例。
右邊的 401 訊息是實際收到的：沒有帶 Token 時，FastAPI 回的是英文的 Not authenticated。
-->

---

<div class="page-title"><div class="pt-icon">🤖</div><div><h2>AI 產生的範例，要實際送一次</h2><div class="pt-sub">AI 很擅長寫「看起來很對」的文件</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
<div class="chat">
  <div class="me"><div class="who">你</div>這是我的 POST /events（附上程式）。請幫我寫出每個狀態碼的回應範例。</div>
  <div class="ai"><div class="who">AI</div>401：<code>{"error": "Unauthorized"}</code><br>404：<code>{"detail": "Event not found"}</code></div>
</div>
<div>
  <div class="mini-label">你來檢查</div>
  <ul class="check-list">
    <li><span class="ck">?</span><span>401 的格式是 <code>error</code> 還是 <code>detail</code>？</span></li>
    <li><span class="ck">?</span><span>新增活動有可能回 404 嗎？</span></li>
    <li><span class="ck">?</span><span>它漏了哪一個狀態碼？</span></li>
  </ul>
  <div class="tip-box" style="margin-top:10px;"><div class="tip-icon">🎯</div><div>AI 寫的是「一般 API 常見的樣子」，不是<b>你的</b> API。範例要從 Swagger UI 實際複製。</div></div>
</div>
</div>

<!--
【3 分鐘】
答案：FastAPI 的錯誤格式是 detail；新增活動不會有 404；漏了 422。
這是 S4 作業規則「回應範例要實際複製」的原因。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">05</div>
  <h2>Cookie 與瀏覽器儲存</h2>
  <div class="sec-sub">Set-Cookie · Cookie 屬性 · localStorage</div>
  <div v-click style="margin-top:28px;display:inline-block;background:rgba(255,255,255,0.16);border:1px solid rgba(255,255,255,0.35);border-radius:14px;padding:10px 22px;font-size:20px;">🍪 同學：「老師，Cookie 可以吃嗎？」<br><span style="font-size:16px;opacity:.85;">（不能吃，但網站很愛吃：每次請求都會把它一起帶過去）</span></div>
</div>

<!--
【0 分鐘】
先問大家：Cookie 翻成中文是餅乾，網站的 Cookie 可以吃嗎？按一下揭曉。
冷知識：這個名字來自早期程式設計師說的 magic cookie，指「拿著它就能證明身分的一小段資料」，1994 年網景（Netscape）的工程師把這個詞用在瀏覽器上。
-->

---

<div class="page-title"><div class="pt-icon">🍪</div><div><h2>HTTP 不記得你是誰</h2><div class="pt-sub">S4 學過：每次請求都獨立。那網站怎麼記得你登入了？</div></div></div>
<div class="title-underline"></div>

<div class="flow" style="margin-top:18px;">
  <div class="step"><span class="s-icon">🙋</span><div class="s-label">第一次請求</div><div class="s-desc">瀏覽器 → 伺服器</div></div>
  <div class="arrow">→</div>
  <div class="step"><span class="s-icon">🏷️</span><div class="s-label">Set-Cookie</div><div class="s-desc">伺服器：請記住這個</div></div>
  <div class="arrow">→</div>
  <div class="step"><span class="s-icon">💾</span><div class="s-label">瀏覽器存起來</div><div class="s-desc">依網站分開保存</div></div>
  <div class="arrow">→</div>
  <div class="step"><span class="s-icon">🔁</span><div class="s-label">之後每次請求</div><div class="s-desc">自動帶上 Cookie</div></div>
</div>

<div class="grid grid-cols-2 gap-5" style="margin-top:18px;">
  <div class="tip-box"><div class="tip-icon">🎟️</div><div>就像遊樂園的手環：入園時戴上，之後每個設施看手環就知道你買過票。</div></div>
  <div class="tip-box"><div class="tip-icon">🌐</div><div>Cookie 是<b>伺服器請瀏覽器存</b>的，而且瀏覽器會<b>自動</b>帶回去，前端程式不用處理。</div></div>
</div>

<!--
【3 分鐘】
Cookie 解決的就是「無狀態」的問題。S1 提過 Cookie，今天看它實際的 Header。
重點是「自動」：這是它方便的地方，也是第 10 單元 CSRF 風險的來源。
-->

---

<div class="page-title"><div class="pt-icon">🔢</div><div><h2>實作：拜訪次數計數器</h2><div class="pt-sub">讀取用 <code>Cookie()</code>，寫入用 <code>response.set_cookie()</code></div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1.7fr 1fr;">
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">main.py</div></div>

```python
from fastapi import Cookie, Response


@app.get("/visit")
def visit(response: Response,
          visits: int = Cookie(default=0)):
    visits += 1
    response.set_cookie("visits", str(visits),
                        max_age=3600, httponly=True,
                        samesite="lax")
    return {"visits": visits}
```

</div>
<div class="code-window">
<div class="cw-bar"><div class="cw-title">第二次請求的回應 Header</div></div>
<pre class="out">set-cookie: visits=2;
  HttpOnly; Max-Age=3600;
  Path=/; SameSite=lax</pre>
</div>
</div>

<div class="tip-box" style="margin-top:12px;"><div class="tip-icon">✍️</div><div><b>練習：</b>瀏覽器打開 <code>/visit</code>，重新整理幾次。再到 F12 → <b>Application</b> → <b>Cookies</b> 找到它，把值改成 100 再重新整理，會發生什麼事？</div></div>

<!--
【3 分鐘】
練習的答案：會變成 101。這證明 Cookie 存在使用者的電腦上，使用者可以任意修改。
所以 Cookie 裡不能直接放「我是管理員」這種資料，伺服器必須能驗證內容沒被改過，這就是之後 JWT 簽章要解決的問題。
-->

---

<div class="page-title"><div class="pt-icon">⚙️</div><div><h2>Cookie 的屬性</h2><div class="pt-sub">設定 Cookie 時，這些屬性決定它安不安全</div></div></div>
<div class="title-underline"></div>

<table class="cmp" style="margin-top:8px;">
  <thead><tr><th style="width:150px;">屬性</th><th>作用</th><th>登入用的 Cookie 建議</th></tr></thead>
  <tbody>
    <tr><td><code>HttpOnly</code></td><td>JavaScript <b>讀不到</b>這個 Cookie</td><td>✅ 一定要</td></tr>
    <tr><td><code>Secure</code></td><td>只在 HTTPS 連線時才送出</td><td>✅ 一定要</td></tr>
    <tr><td><code>SameSite</code></td><td>從其他網站發出的請求，要不要帶上</td><td>✅ <code>Lax</code> 或 <code>Strict</code></td></tr>
    <tr><td><code>Max-Age</code></td><td>幾秒後過期；沒設定則關閉瀏覽器就刪除</td><td>和登入有效時間一致</td></tr>
    <tr><td><code>Path</code></td><td>哪些路徑會帶上這個 Cookie</td><td>通常是 <code>/</code></td></tr>
  </tbody>
</table>

<div class="tip-box" style="margin-top:14px;"><div class="tip-icon">🛡️</div><div><b>HttpOnly</b> 防的是 XSS：就算網站被插入惡意 JavaScript，也偷不到登入 Cookie。</div></div>

<!--
【5 分鐘】
XSS：攻擊者想辦法讓你的網頁執行他的 JavaScript，例如在留言板留下一段程式。如果登入憑證能被 JavaScript 讀到，就會被偷走。
SameSite：防 CSRF。CSRF 是在別的網站偷偷對你的網站發請求，因為 Cookie 會自動帶上，伺服器以為是你本人。Lax 會擋掉大部分這類請求。
這兩個名詞第 10 單元會再出現。
-->

---

<div class="page-title"><div class="pt-icon">🗄️</div><div><h2>瀏覽器的三種儲存空間</h2><div class="pt-sub">都存在使用者的電腦上，差別在「誰能讀」和「什麼時候送出」</div></div></div>
<div class="title-underline"></div>

<table class="cmp" style="margin-top:8px;">
  <thead><tr><th></th><th>Cookie</th><th>localStorage</th><th>sessionStorage</th></tr></thead>
  <tbody>
    <tr><td><b>誰寫入</b></td><td>伺服器（Set-Cookie）或 JS</td><td>JavaScript</td><td>JavaScript</td></tr>
    <tr><td><b>自動送給伺服器</b></td><td>✅ 每次請求</td><td>❌ 要自己放進 Header</td><td>❌</td></tr>
    <tr><td><b>JS 讀得到</b></td><td>設了 HttpOnly 就讀不到</td><td>✅</td><td>✅</td></tr>
    <tr><td><b>保存多久</b></td><td>依 Max-Age</td><td>永久，直到刪除</td><td>關閉分頁就刪除</td></tr>
    <tr><td><b>大小</b></td><td>約 4 KB</td><td>約 5 MB</td><td>約 5 MB</td></tr>
  </tbody>
</table>

<div class="code-window" style="margin-top:12px;">

```js
localStorage.setItem("theme", "dark");     // 存
localStorage.getItem("theme");             // 讀 → "dark"
localStorage.removeItem("theme");          // 刪
```

</div>

<!--
【5 分鐘】
S2 做過深色模式，如果用 localStorage 記住使用者的選擇，下次打開就會維持深色。
三種都存在使用者電腦上，使用者都能看到、修改。差別是「誰能讀」和「會不會自動送出」，這決定了登入憑證要放哪裡，第 10 單元再比較。
可以請學生在 F12 → Application 看看常用網站的 localStorage 裡存了什麼。
-->

---

<div class="page-title"><div class="pt-icon">🦹</div><div><h2>Cookie 安全、localStorage 不安全？</h2><div class="pt-sub">為什麼常說 HttpOnly Cookie 比較安全：假設網站被插入了一段惡意 JavaScript（XSS）</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">❌ Token 放在 localStorage</div></div>

```js
// 惡意程式只要一行就讀得到
localStorage.getItem("token");
// → "eyJhbGciOi..."，可以整個帶走
```

</div>
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">✅ Token 放在 HttpOnly Cookie</div></div>

```js
// JavaScript 根本看不到它
document.cookie;
// → ""（HttpOnly 的 Cookie 不會出現）
```

</div>
</div>

<div class="grid grid-cols-2 gap-5" style="margin-top:12px;">
  <div class="tip-box"><div class="tip-icon">🔓</div><div><b>localStorage：</b>同一個網頁上的<b>任何 JS</b> 都能讀，包括被插入的惡意程式和有問題的第三方套件。Token 被帶走後，壞人在自己的電腦上就能冒用你。</div></div>
  <div class="tip-box"><div class="tip-icon">🔒</div><div><b>HttpOnly Cookie：</b>只有瀏覽器自己會在請求時帶上，JS 拿不走。但它<b>不是自動安全</b>：還要加 <code>Secure</code>、<code>SameSite</code> 防 CSRF。</div></div>
</div>

<!--
【4 分鐘】
重點是「偷得走」和「偷不走」的差別：XSS 發生時，localStorage 的 Token 可以被整個帶走，壞人之後在自己的電腦上想用多久就用多久（直到過期）；HttpOnly Cookie 帶不走，壞人只能趁你開著頁面時，借你的瀏覽器發請求，傷害範圍比較小。
所以真正的根本是防止 XSS。不管存哪裡，網站被插入惡意程式都是大問題。
這頁和第 10 單元「Token 要存在哪裡？」是同一件事，到時候會再比較一次。
-->

---
layout: center
class: break-slide
---

<div class="break-icon">☕</div>
<h1>休息 10 分鐘</h1>
<p>接下來：做出會員登入</p>

<!--
【10 分鐘】
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">06</div>
  <h2>登入的觀念</h2>
  <div class="sec-sub">認證與授權 · Session 與 Token</div>
</div>

<!--
【0 分鐘】
直接進入下一頁。
-->

---

<div class="page-title"><div class="pt-icon">🪪</div><div><h2>認證與授權：401 與 403</h2><div class="pt-sub">兩個很像但不一樣的問題</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:10px;">
  <div class="card"><div class="card-icon tint-indigo">🪪</div><h3>認證 Authentication</h3><p><b>你是誰？</b><br>用帳號密碼證明身分，就像出示學生證。</p><p style="margin-top:8px;">失敗：<b>401 Unauthorized</b><br>「你還沒登入，或登入憑證無效」</p></div>
  <div class="card"><div class="card-icon tint-rose">🚪</div><h3>授權 Authorization</h3><p><b>你可以做什麼？</b><br>確認身分後，檢查你有沒有權限，就像學生證能不能進教師休息室。</p><p style="margin-top:8px;">失敗：<b>403 Forbidden</b><br>「我知道你是誰，但你不能做這件事」</p></div>
</div>

<div class="tip-box" style="margin-top:14px;"><div class="tip-icon">🎯</div><div>今天的活動 API：沒登入就新增活動 → <b>401</b>；登入了但要刪除<b>別人</b>建立的活動 → <b>403</b>。</div></div>

<!--
【4 分鐘】
401 的英文名稱叫 Unauthorized，但它的意思其實是「未認證」，這是 HTTP 歷史上的命名錯誤，大家記意思就好。
-->

---

<div class="page-title"><div class="pt-icon">⚖️</div><div><h2>記住登入狀態的兩種做法</h2><div class="pt-sub">差別在「登入資料存在哪裡」</div></div></div>
<div class="title-underline"></div>

<table class="cmp" style="margin-top:8px;">
  <thead><tr><th style="width:130px;"></th><th>Session（伺服器記）</th><th>Token（用戶端帶）</th></tr></thead>
  <tbody>
    <tr><td><b>登入後</b></td><td>伺服器存一筆「誰登入了」，給你一個編號</td><td>伺服器發一張<b>有簽名的通行證</b>給你</td></tr>
    <tr><td><b>之後的請求</b></td><td>帶著編號，伺服器查表</td><td>帶著通行證，伺服器驗證簽名</td></tr>
    <tr><td><b>比喻</b></td><td>寄物櫃的號碼牌</td><td>蓋了官方印章的證件</td></tr>
    <tr><td><b>登出</b></td><td>伺服器刪掉那一筆，立即失效</td><td>通行證到期前都有效（較難撤銷）</td></tr>
    <tr><td><b>多台伺服器</b></td><td>要共用同一份 Session 資料</td><td>每台都能自己驗證</td></tr>
    <tr><td><b>常見格式</b></td><td>Session ID 放在 Cookie</td><td><b>JWT</b>，放在 Header 或 Cookie</td></tr>
  </tbody>
</table>

<!--
【6 分鐘】
兩種都很常見，沒有絕對的好壞。今天實作 Token（JWT），因為它適合 API，也適合手機 App；而且 FastAPI 和 Swagger UI 對它的支援最完整。
最重要的差別是登出：Session 刪掉就失效；Token 發出去就收不回來，只能等它過期。第 10 單元會談怎麼處理。
-->

---

<div class="page-title"><div class="pt-icon">🔄</div><div><h2>今天要做的登入流程</h2><div class="pt-sub">先看全貌，接下來三個單元一塊一塊完成</div></div></div>
<div class="title-underline"></div>

<div class="flow" style="margin-top:16px;">
  <div class="step"><span class="s-icon">📝</span><div class="s-label">1. 註冊</div><div class="s-desc">存帳號與<br>密碼雜湊</div></div>
  <div class="arrow">→</div>
  <div class="step"><span class="s-icon">🔑</span><div class="s-label">2. 登入</div><div class="s-desc">驗證密碼<br>發出 JWT</div></div>
  <div class="arrow">→</div>
  <div class="step"><span class="s-icon">💾</span><div class="s-label">3. 前端保存</div><div class="s-desc">localStorage<br>或 Cookie</div></div>
  <div class="arrow">→</div>
  <div class="step"><span class="s-icon">📨</span><div class="s-label">4. 帶著 Token</div><div class="s-desc">Authorization<br>Header</div></div>
  <div class="arrow">→</div>
  <div class="step"><span class="s-icon">✅</span><div class="s-label">5. 驗證</div><div class="s-desc">有效才執行<br>否則 401</div></div>
</div>

<table class="cmp mini" style="margin-top:16px;">
  <thead><tr><th>步驟</th><th>單元</th></tr></thead>
  <tbody>
    <tr><td>1 註冊：密碼怎麼存</td><td>7　密碼儲存</td></tr>
    <tr><td>2、5 發出與驗證 Token</td><td>8　JWT、9　實作登入 API</td></tr>
    <tr><td>3、4 前端保存、帶上 Token、登出</td><td>10　前端與登出</td></tr>
  </tbody>
</table>

<!--
【5 分鐘】
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">07</div>
  <h2>密碼儲存</h2>
  <div class="sec-sub">雜湊 · 不能存明碼</div>
</div>

<!--
【0 分鐘】
直接進入下一頁。
-->

---

<div class="page-title"><div class="pt-icon">🔒</div><div><h2>密碼絕對不能直接存</h2><div class="pt-sub">資料庫總有一天可能外洩，要讓外洩的人也拿不到密碼</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
<div>
<table class="cmp mini">
  <thead><tr><th>存法</th><th>資料庫外洩時</th></tr></thead>
  <tbody>
    <tr><td>❌ 明碼 <code>secret123</code></td><td>直接看到密碼</td></tr>
    <tr><td>❌ 加密</td><td>金鑰一起被偷，就能解回來</td></tr>
    <tr><td>✅ <b>雜湊</b></td><td>只能用猜的，一個一個試</td></tr>
  </tbody>
</table>
<div class="tip-box" style="margin-top:12px;"><div class="tip-icon">🧮</div><div><b>雜湊（Hash）</b>：把資料變成一串固定長度的亂碼，<b>無法反推</b>回原本的內容。</div></div>
</div>
<div class="flow" style="flex-direction:column;align-items:stretch;gap:6px;">
  <div class="step"><span class="s-icon">📝</span><div class="s-label">註冊</div><div class="s-desc">密碼 → 雜湊 → 存雜湊</div></div>
  <div class="step"><span class="s-icon">🔑</span><div class="s-label">登入</div><div class="s-desc">輸入的密碼 → 雜湊 → 和存的比對</div></div>
</div>
</div>

<!--
【4 分鐘】
很多人重複使用密碼，你的網站外洩，使用者的其他帳號也會被盜。所以保護密碼是對使用者的責任。
加密和雜湊的差別：加密可以解回來，雜湊不行。伺服器根本不需要知道原本的密碼，只要能比對就好。
-->

---

<div class="page-title"><div class="pt-icon">🧂</div><div><h2>用 pwdlib 處理密碼</h2><div class="pt-sub">FastAPI 官方文件使用的套件，預設演算法是 Argon2</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1.3fr 1fr;">
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">main.py</div></div>

```python
# pip install "pwdlib[argon2]"
from pwdlib import PasswordHash

password_hash = PasswordHash.recommended()

# 註冊：存雜湊
hashed = password_hash.hash("secret123")

# 登入：比對
password_hash.verify("secret123", hashed)   # True
password_hash.verify("wrong", hashed)       # False
```

</div>
<div>
<div class="code-window">
<div class="cw-bar"><div class="cw-title">存進資料的雜湊（節錄）</div></div>
<pre class="out">$argon2id$v=19$m=65536,
t=3,p=4$4iHGZ1BCV...</pre>
</div>
<div class="tip-box" style="margin-top:10px;"><div class="tip-icon">🎲</div><div>同一個密碼，每次雜湊的結果都<b>不一樣</b>（加了隨機的「鹽」），所以要用 <code>verify</code> 比對，不能用 <code>==</code>。</div></div>
</div>
</div>

<!--
【4 分鐘】
雜湊結果的開頭記錄了演算法和參數，verify 會自動讀取。
鹽（salt）：每個密碼加上不同的隨機值再雜湊，兩個人用同樣密碼，雜湊也不同，攻擊者就不能用一張預先算好的表一次破解所有人。
請學生試試：同一個密碼 hash 兩次，比較結果。
-->

---

<div class="page-title"><div class="pt-icon">🥊</div><div><h2>挑戰 AI：用 MD5 或 SHA-256 可以嗎？</h2><div class="pt-sub">AI 常給出「有雜湊、但不夠安全」的寫法</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1.25fr 1fr;">
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">AI 常見的寫法</div></div>

```python
import hashlib

hashed = hashlib.sha256(password.encode()).hexdigest()
```

</div>
<div>
  <ul class="check-list">
    <li><span class="ck">✗</span><span><b>太快</b>：一般電腦每秒能算非常多次，猜密碼也很快</span></li>
    <li><span class="ck">✗</span><span><b>沒有鹽</b>：一樣的密碼，雜湊一樣</span></li>
    <li><span class="ck">✓</span><span>密碼要用<b>刻意算得慢</b>的演算法：Argon2、bcrypt</span></li>
  </ul>
</div>
</div>

<div class="tip-box" style="margin-top:14px;"><div class="tip-icon">🤖</div><div><b>練習：</b>請 AI 寫註冊功能，看它用什麼雜湊。如果是 SHA-256，問它「這適合存密碼嗎？」，再追問「為什麼密碼雜湊要刻意算得慢？」</div></div>

<!--
【2 分鐘】
SHA-256 本身是好的雜湊演算法，適合檢查檔案有沒有被改過，但不適合存密碼，因為它設計得很快。
這是「程式能動，但不安全」的典型例子，測試不會發現，只能靠知識判斷。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">08</div>
  <h2>JWT</h2>
  <div class="sec-sub">結構 · 簽章 · 到期時間 · 金鑰</div>
</div>

<!--
【0 分鐘】
直接進入下一頁。
-->

---

<div class="page-title"><div class="pt-icon">🎫</div><div><h2>JWT 長什麼樣子？</h2><div class="pt-sub">JSON Web Token：用兩個點分成三段</div></div></div>
<div class="title-underline"></div>

<div class="code-window" style="margin-top:4px;">
<div class="cw-bar"><div class="cw-title">登入後實際拿到的 Token</div></div>
<pre class="out" style="word-break:break-all;white-space:pre-wrap;"><span style="color:#fca5a5;">eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9</span>.<span style="color:#c4b5fd;">eyJzdWIiOiJ4aWFvbWluZyIsImV4cCI6MTc5Nzg0MTQxNH0</span>.<span style="color:#67e8f9;">JGX-LHKilt3CdZX7Gd9py8zl9QVUYN7o-gM-7g-b-LM</span></pre>
</div>

<div class="grid grid-cols-3 gap-4" style="margin-top:14px;">
  <div class="card" style="border-top:4px solid #f87171;"><h3>Header</h3><p><code>{"alg":"HS256","typ":"JWT"}</code><br>用什麼演算法簽名</p></div>
  <div class="card" style="border-top:4px solid #a78bfa;"><h3>Payload</h3><p><code>{"sub":"xiaoming",</code><br><code>"exp":1797841414}</code><br>這張 Token 是誰的、什麼時候過期</p></div>
  <div class="card" style="border-top:4px solid #22d3ee;"><h3>Signature</h3><p>用<b>伺服器的秘密金鑰</b>對前兩段簽名，證明內容沒被改過</p></div>
</div>

<!--
【5 分鐘】
這是今天範例程式實際發出的 Token，前兩段解開就是下面卡片的內容。
sub 是 subject，代表這張 Token 屬於誰；exp 是到期時間，用的是 1970 年起算的秒數。
-->

---

<div class="page-title"><div class="pt-icon">👀</div><div><h2>Payload 任何人都看得到</h2><div class="pt-sub">前兩段只是 Base64 編碼，<b>不是加密</b></div></div></div>
<div class="title-underline"></div>

<div class="code-window" style="margin-top:4px;">
<div class="cw-bar"><div class="cw-title">任何人都能解開（瀏覽器 Console）</div></div>

```js
atob("eyJzdWIiOiJ4aWFvbWluZyIsImV4cCI6MTc5Nzg0MTQxNH0")
```

<pre class="out"><span class="dim">結果</span>
'{"sub":"xiaoming","exp":1797841414}'</pre>
</div>

<div class="grid grid-cols-2 gap-5" style="margin-top:12px;">
  <div class="card" style="border-left:4px solid #e11d48;"><h3>❌ 不能放進 Payload</h3><p>密碼、身分證字號、電話、地址……任何秘密</p></div>
  <div class="card" style="border-left:4px solid #10b981;"><h3>✅ 可以放</h3><p>使用者 id 或帳號、到期時間、角色（例如 admin）</p></div>
</div>

<div class="tip-box" style="margin-top:12px;"><div class="tip-icon">🤖</div><div><b>AI 陷阱：</b>請 AI 寫登入，它有時會把 email、甚至密碼放進 Payload。看到 <code>jwt.encode</code>，一定要檢查放了什麼。</div></div>

<!--
【4 分鐘】
請學生在瀏覽器按 F12 打開 Console，貼上這行執行，親眼看到 Payload 被解開。
Base64 只是把資料轉成網址安全的文字，任何人都能轉回來。JWT 的保護是「不能改」，不是「看不到」。
-->

---

<div class="page-title"><div class="pt-icon">✍️</div><div><h2>簽章：改了內容就會被發現</h2><div class="pt-sub">把 Payload 的 xiaoming 改成 admin，會怎樣？</div></div></div>
<div class="title-underline"></div>

<div class="flow" style="margin-top:14px;">
  <div class="step"><span class="s-icon">😈</span><div class="s-label">竄改 Payload</div><div class="s-desc">sub 改成 admin<br>重新 Base64</div></div>
  <div class="arrow">→</div>
  <div class="step"><span class="s-icon">🔏</span><div class="s-label">簽章還是舊的</div><div class="s-desc">沒有金鑰<br>算不出新簽章</div></div>
  <div class="arrow">→</div>
  <div class="step"><span class="s-icon">🧮</span><div class="s-label">伺服器重新計算</div><div class="s-desc">用金鑰算一次<br>和簽章比對</div></div>
  <div class="arrow">→</div>
  <div class="step"><span class="s-icon">🚫</span><div class="s-label">不一致</div><div class="s-desc">401 請先登入</div></div>
</div>

<div class="grid grid-cols-2 gap-5" style="margin-top:16px;">
  <div class="tip-box"><div class="tip-icon">🔑</div><div>簽章的安全性<b>完全取決於金鑰</b>。金鑰外洩，任何人都能做出合法的 Token。</div></div>
  <div class="tip-box"><div class="tip-icon">⏰</div><div>Payload 的 <code>exp</code> 過了，驗證也會失敗。Token 被偷，最多只能用到過期為止。</div></div>
</div>

<!--
【4 分鐘】
我實際做過這兩個測試：竄改 Payload 的 Token 和已過期的 Token，都回傳 401。
這也回答了 Cookie 那頁的問題：用戶端可以改任何東西，但改了 JWT 就會被發現。
-->

---

<div class="page-title"><div class="pt-icon">🛠️</div><div><h2>用 PyJWT 產生與驗證</h2><div class="pt-sub">FastAPI 官方文件使用的套件</div></div></div>
<div class="title-underline"></div>

<div class="code-window sm" style="margin-top:4px;">
<div class="cw-bar"><div class="cw-title">main.py</div></div>

```python
import os
from datetime import datetime, timedelta, timezone
import jwt                                  # pip install pyjwt
from jwt.exceptions import InvalidTokenError

SECRET_KEY = os.environ["SECRET_KEY"]      # 從環境變數讀，不寫在程式裡
ALGORITHM = "HS256"
TOKEN_MINUTES = 30

def create_access_token(username: str) -> str:
    expire = datetime.now(timezone.utc) + timedelta(minutes=TOKEN_MINUTES)
    payload = {"sub": username, "exp": expire}
    return jwt.encode(payload, SECRET_KEY, algorithm=ALGORITHM)

# 驗證：簽章不對或已過期，會丟出 InvalidTokenError
payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
```

</div>

<!--
【4 分鐘】
jwt.decode 會同時檢查簽章和 exp，任何一個不對就丟出例外。
algorithms 要明確指定：曾經有函式庫的漏洞是攻擊者把 alg 改成 none，讓伺服器跳過簽章驗證。
-->

---

<div class="page-title"><div class="pt-icon">🗝️</div><div><h2>SECRET_KEY 怎麼產生、怎麼保管</h2><div class="pt-sub">這是整個登入系統最重要的秘密</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1.35fr 1fr;">
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">終端機</div></div>

```bash
# 產生一組隨機金鑰
python -c "import secrets; print(secrets.token_hex(32))"

# 設定環境變數（Windows PowerShell）
$env:SECRET_KEY = "剛剛產生的金鑰"
# 設定環境變數（macOS）
export SECRET_KEY="剛剛產生的金鑰"

fastapi dev main.py
```

</div>
<div>
  <ul class="check-list">
    <li><span class="ck">✗</span><span>寫死在程式裡：<code>SECRET_KEY = "secret"</code></span></li>
    <li><span class="ck">✗</span><span>上傳到 GitHub（S2 提醒過）</span></li>
    <li><span class="ck">✓</span><span>用 <code>secrets</code> 產生，<b>至少 32 bytes</b></span></li>
    <li><span class="ck">✓</span><span>放在環境變數，每個環境各自一組</span></li>
  </ul>
  <div class="tip-box" style="margin-top:10px;"><div class="tip-icon">🤖</div><div>AI 的範例常寫 <code>"your-secret-key"</code>。照抄上線，等於把金鑰公開。</div></div>
</div>
</div>

<!--
【3 分鐘】
PyJWT 對太短的金鑰會發出警告，我用短金鑰測試時就看到 InsecureKeyLengthWarning。
環境變數只在這個終端機有效，關掉要重新設定。之後的課程會介紹 .env 檔案，記得把它加進 .gitignore。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">09</div>
  <h2>實作登入 API</h2>
  <div class="sec-sub">註冊 · 登入 · 保護 API · Postman</div>
</div>

<!--
【0 分鐘】
直接進入下一頁。
-->

---

<div class="page-title"><div class="pt-icon">📋</div><div><h2>帳號 API 一覽</h2><div class="pt-sub">加在 S4 的活動管理 API 上</div></div></div>
<div class="title-underline"></div>

<table class="cmp" style="margin-top:8px;">
  <thead><tr><th>Method</th><th>Endpoint</th><th>Body 格式</th><th>需要登入</th><th>成功</th></tr></thead>
  <tbody>
    <tr><td>POST</td><td><code>/auth/register</code></td><td>JSON</td><td>❌</td><td>201 ＋ 帳號</td></tr>
    <tr><td>POST</td><td><code>/auth/login</code></td><td><b>表單</b></td><td>❌</td><td>200 ＋ Token</td></tr>
    <tr><td>GET</td><td><code>/auth/me</code></td><td>無</td><td>✅</td><td>200 ＋ 目前的使用者</td></tr>
    <tr><td>GET</td><td><code>/events</code></td><td>無</td><td>❌</td><td>200</td></tr>
    <tr><td>POST</td><td><code>/events</code></td><td>JSON</td><td>✅</td><td>201，記錄建立者</td></tr>
    <tr><td>DELETE</td><td><code>/events/{id}</code></td><td>無</td><td>✅ 只能刪自己的</td><td>204</td></tr>
  </tbody>
</table>

<div class="tip-box" style="margin-top:12px;"><div class="tip-icon">📦</div><div>先安裝：<code>pip install pyjwt "pwdlib[argon2]"</code>，再更新 <code>requirements.txt</code>。</div></div>

<!--
【2 分鐘】
查詢活動不用登入，新增和刪除才需要，這是一般網站常見的設計。
-->

---

<div class="page-title"><div class="pt-icon">📝</div><div><h2>註冊</h2><div class="pt-sub">檢查帳號是否重複，存雜湊，不回傳密碼</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1.75fr 1fr;">
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">main.py</div></div>

```python
users = {}    # 帳號 -> 使用者資料

@app.post("/auth/register", response_model=UserOut,
          status_code=201)
def register(data: UserIn):
    if data.username in users:
        raise HTTPException(status_code=409,
                            detail="帳號已被使用")
    users[data.username] = {
        "username": data.username,
        "hashed_password": password_hash.hash(data.password),
    }
    return users[data.username]
```

</div>
<div>
<table class="cmp mini">
  <thead><tr><th>情況</th><th>回應</th></tr></thead>
  <tbody>
    <tr><td>成功</td><td><b>201</b> <code>{"username": "xiaoming"}</code></td></tr>
    <tr><td>帳號重複</td><td><b>409</b> 帳號已被使用</td></tr>
    <tr><td>帳號太短、密碼少於 8 字</td><td><b>422</b></td></tr>
  </tbody>
</table>
<div class="tip-box" style="margin-top:10px;"><div class="tip-icon">🆕</div><div><b>409 Conflict</b>：和現有的資料衝突。</div></div>
</div>
</div>

<!--
【4 分鐘】
UserIn、UserOut 在第 4 單元看過。三種回應都實際測過。
資料存在 dict 裡，和 S4 的 list 一樣，重新啟動就會消失，之後換成資料庫。
-->

---

<div class="page-title"><div class="pt-icon">🔑</div><div><h2>登入：驗證密碼，發出 Token</h2><div class="pt-sub">用 OAuth2 規範的表單格式接收帳號密碼</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1.45fr 1fr;">
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">main.py</div></div>

```python
from fastapi import Depends
from fastapi.security import OAuth2PasswordRequestForm

@app.post("/auth/login", response_model=Token)
def login(form: OAuth2PasswordRequestForm = Depends()):
    user = users.get(form.username)
    if user is None or not password_hash.verify(
            form.password, user["hashed_password"]):
        raise HTTPException(status_code=401,
                            detail="帳號或密碼錯誤")
    token = create_access_token(user["username"])
    return {"access_token": token, "token_type": "bearer"}
```

</div>
<div>
<div class="code-window">
<div class="cw-bar"><div class="cw-title">回應 200</div></div>
<pre class="out">{"access_token": "eyJhbGciOi...",
 "token_type": "bearer"}</pre>
</div>
<div class="tip-box" style="margin-top:10px;"><div class="tip-icon">🕵️</div><div>帳號不存在、密碼錯誤，都回<b>同一句話</b>。分開說，等於告訴壞人哪些帳號存在。</div></div>
</div>
</div>

<!--
【4 分鐘】
OAuth2PasswordRequestForm 會從表單讀出 username 和 password，這就是第 3 單元說「登入用表單格式」的原因。用 JSON 送會得到 422，我測試過。
Token 是 Pydantic model，兩個欄位：access_token 和 token_type，是 OAuth2 規範的回應格式。
-->

---

<div class="page-title"><div class="pt-icon">🛡️</div><div><h2>保護 API：<code>Depends(get_current_user)</code></h2><div class="pt-sub">oauth2_scheme 從 Authorization: Bearer 讀出 Token；每支要保護的 API 加上一個參數</div></div></div>
<div class="title-underline"></div>

<div class="code-window sm" style="margin-top:4px;">
<div class="cw-bar"><div class="cw-title">main.py</div></div>

```python
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/auth/login")
def get_current_user(token: str = Depends(oauth2_scheme)):
    error = HTTPException(status_code=401, detail="請先登入",
                          headers={"WWW-Authenticate": "Bearer"})
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
    except InvalidTokenError:
        raise error
    user = users.get(payload.get("sub"))
    if user is None:
        raise error
    return user

@app.get("/auth/me", response_model=UserOut)
def me(user: dict = Depends(get_current_user)):   # 加上這個參數就需要登入
    return user
```

</div>

<!--
【5 分鐘】
Depends 叫做依賴注入：執行 API 之前，FastAPI 會先呼叫 get_current_user，把結果當成參數傳進來。如果它丟出 401，API 本身根本不會執行。
流程：oauth2_scheme 從 Authorization Header 取出 Token → decode 驗證簽章和到期時間 → 用 sub 找到使用者。
沒帶 Token 時，oauth2_scheme 會直接回 401 Not authenticated；Token 無效時回我們寫的「請先登入」。
-->

---

<div class="page-title"><div class="pt-icon">🚧</div><div><h2>保護活動 API：401 與 403</h2><div class="pt-sub">新增要登入；刪除還要檢查是不是建立者</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1.45fr 1fr;">
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">main.py</div></div>

```python
@app.post("/events", response_model=Event, status_code=201)
def create_event(data: EventIn,
                 user: dict = Depends(get_current_user)):
    global next_id
    event = {"id": next_id, **data.model_dump(),
             "owner": user["username"]}
    ...

@app.delete("/events/{event_id}", status_code=204)
def delete_event(event_id: int,
                 user: dict = Depends(get_current_user)):
    event = find_event(event_id)
    if event["owner"] != user["username"]:
        raise HTTPException(status_code=403,
                            detail="只能刪除自己建立的活動")
    events.remove(event)
```

</div>
<div>
<table class="cmp mini">
  <thead><tr><th>情況</th><th>結果</th></tr></thead>
  <tbody>
    <tr><td>沒帶 Token 新增</td><td><b>401</b></td></tr>
    <tr><td>帶 Token 新增</td><td><b>201</b>，owner 是自己</td></tr>
    <tr><td>刪除別人的活動</td><td><b>403</b></td></tr>
    <tr><td>刪除自己的活動</td><td><b>204</b></td></tr>
    <tr><td>竄改或過期的 Token</td><td><b>401</b></td></tr>
  </tbody>
</table>
</div>
</div>

<!--
【3 分鐘】
右邊每一列都實際測過。Event 的回應格式多了 owner 欄位。
owner 由伺服器從 Token 取得，不是讓用戶端自己填，否則任何人都能冒充建立者。
-->

---

<div class="page-title"><div class="pt-icon">🔓</div><div><h2>在 Swagger UI 登入測試</h2><div class="pt-sub">有了 OAuth2PasswordBearer，右上角會出現 Authorize 按鈕</div></div></div>
<div class="title-underline"></div>

<div class="flow" style="margin-top:16px;">
  <div class="step"><span class="s-icon">📝</span><div class="s-label">註冊</div><div class="s-desc">POST /auth/register</div></div>
  <div class="arrow">→</div>
  <div class="step"><span class="s-icon">🔓</span><div class="s-label">Authorize</div><div class="s-desc">輸入帳號密碼</div></div>
  <div class="arrow">→</div>
  <div class="step"><span class="s-icon">🔒</span><div class="s-label">鎖頭變成鎖上</div><div class="s-desc">之後自動帶 Token</div></div>
  <div class="arrow">→</div>
  <div class="step"><span class="s-icon">🧪</span><div class="s-label">測試</div><div class="s-desc">GET /auth/me</div></div>
</div>

<div class="tip-box" style="margin-top:16px;"><div class="tip-icon">✍️</div><div><b>練習：</b>註冊兩個帳號 A、B。用 A 新增活動，登出後改用 B 登入，試著刪除 A 的活動。在 F12 找到請求裡的 <code>Authorization</code> Header。</div></div>

<!--
【2 分鐘】
API 旁邊有鎖頭圖示的，就是需要登入的 API。
-->

---

<div class="page-title"><div class="pt-icon">📮</div><div><h2>Postman：API 測試的專業工具</h2><div class="pt-sub">Swagger UI 很方便，但真正的開發工作會用更完整的工具</div></div></div>
<div class="title-underline"></div>

<table class="cmp" style="margin-top:6px;">
  <thead><tr><th></th><th>瀏覽器網址列</th><th>Swagger UI</th><th>curl</th><th>Postman</th></tr></thead>
  <tbody>
    <tr><td><b>能送的 Method</b></td><td>只有 GET</td><td>全部</td><td>全部</td><td>全部</td></tr>
    <tr><td><b>自訂 Header、Cookie</b></td><td>❌</td><td>有限</td><td>✅ 要背參數</td><td>✅ 用表格填</td></tr>
    <tr><td><b>存起來重複使用</b></td><td>❌</td><td>❌ 重新整理就沒了</td><td>存成腳本</td><td>✅ Collection</td></tr>
    <tr><td><b>切換本機／正式環境</b></td><td>❌</td><td>❌</td><td>手動改網址</td><td>✅ Environment</td></tr>
    <tr><td><b>自動檢查結果</b></td><td>❌</td><td>❌</td><td>自己寫判斷</td><td>✅ 測試腳本</td></tr>
    <tr><td><b>測別人的 API</b></td><td>只能 GET</td><td>❌ 要對方有提供</td><td>✅</td><td>✅</td></tr>
  </tbody>
</table>

<div class="tip-box" style="margin-top:12px;"><div class="tip-icon">💡</div><div><b>Swagger UI</b> 是 FastAPI 附送的「說明書加試用品」；<b>Postman</b> 是你自己的「工具箱」，任何 API 都能測，還能把測試存下來。</div></div>

<!--
【3 分鐘】
Postman 是一個 API 用戶端（API Client）：它不是瀏覽器，也不是後端，而是專門用來「送請求、看回應」的程式，有桌面版和網頁版。
到 postman.com 下載桌面版。不登入也能用精簡版（資料只存在自己電腦）；登入後才能使用 Collection、Environment 等完整功能。
-->

---

<div class="page-title"><div class="pt-icon">🧭</div><div><h2>Postman 畫面導覽</h2><div class="pt-sub">上半部是請求，下半部是回應：和 S5 第一單元講的四個部分完全對應</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:6px;align-items:start;grid-template-columns:1.45fr 1fr;">
<div class="pm" v-pre>
  <div class="pm-top"><span>活動管理 API › 登入</span><span class="pm-env">本機 ▾</span></div>
  <div class="pm-req"><span class="pm-method post">POST</span><span class="pm-url"><span class="var">{{baseUrl}}</span>/auth/login</span><span class="pm-send">Send</span></div>
  <div class="pm-tabs"><span>Params</span><span>Authorization</span><span>Headers</span><span class="on">Body</span><span>Scripts</span></div>
  <div class="pm-kv"><span class="k">○ x-www-form-urlencoded</span><span></span><span class="k">username</span><span>xiaoming</span><span class="k">password</span><span>••••••••</span></div>
  <div class="pm-resp"><span>Body · Cookies · Headers · Test Results</span><span class="st">200 OK</span></div>
  <pre class="pm-json">{
  "access_token": "eyJhbGciOi...",
  "token_type": "bearer"
}</pre>
</div>
<table class="cmp mini">
  <thead><tr><th>區域</th><th>用途</th></tr></thead>
  <tbody>
    <tr><td><b>Method＋網址</b></td><td>選 POST，填網址</td></tr>
    <tr><td><b>Authorization</b></td><td>選 Bearer Token，自動加 Header</td></tr>
    <tr><td><b>Headers</b></td><td>自己加任何 Header</td></tr>
    <tr><td><b>Body</b></td><td>JSON 選 raw；表單選 x-www-form-urlencoded；檔案選 form-data</td></tr>
    <tr><td><b>Scripts</b></td><td>送出前、收到後自動執行的 JS</td></tr>
    <tr><td><b>回應</b></td><td>狀態碼、時間、Body、Cookies、Headers</td></tr>
  </tbody>
</table>
</div>

<!--
【3 分鐘】
左邊是示意畫面，實際版面會隨 Postman 版本略有不同。
Body 的三種選項，正好對應第 3 單元的三種格式：JSON、表單、檔案上傳。
登入 API 要選 x-www-form-urlencoded，因為 OAuth2PasswordRequestForm 收的是表單；選成 raw JSON 會得到 422，和 Swagger UI 的情況一樣。
-->

---

<div class="page-title"><div class="pt-icon">🌍</div><div><h2>Environment：同一份請求，換個環境就能用</h2><div class="pt-sub">用變數取代寫死的網址和 Token</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:6px;align-items:start;" v-pre>
<div>
<table class="cmp mini">
  <thead><tr><th>變數</th><th>環境：本機</th><th>環境：正式機</th></tr></thead>
  <tbody>
    <tr><td><code>baseUrl</code></td><td><code>http://127.0.0.1:8000</code></td><td><code>https://你的網域</code></td></tr>
    <tr><td><code>token</code></td><td>登入後自動存入</td><td>登入後自動存入</td></tr>
  </tbody>
</table>
<div class="mini-label" style="margin-top:14px;">請求裡用兩個大括號引用</div>
<div class="code-window">
<div class="cw-bar"><div class="cw-title">網址</div></div>
<pre class="out">GET {{baseUrl}}/events
GET {{baseUrl}}/auth/me</pre>
</div>
</div>
<div>
  <ul class="check-list">
    <li><span class="ck">1</span><span>右上角下拉選單切換環境，<b>所有請求一起換</b></span></li>
    <li><span class="ck">2</span><span>不用在每個請求裡複製貼上 Token</span></li>
    <li><span class="ck">3</span><span>網址改了，只要改一個地方</span></li>
  </ul>
  <div class="tip-box" style="margin-top:12px;"><div class="tip-icon">🔁</div><div>就像 C/C++ 的 <code>#define BASE_URL</code>：值寫在一個地方，到處引用。S10 部署時的環境變數也是同一個概念。</div></div>
</div>
</div>

<!--
【3 分鐘】
Postman 的變數有好幾層：Global、Collection、Environment。今天只用 Environment 就夠了。
變數也可以放在 Header 和 Body 裡，寫法都是兩個大括號包住變數名稱。
-->

---

<div class="page-title"><div class="pt-icon">🤖</div><div><h2>實作：登入後自動存 Token</h2><div class="pt-sub">在登入請求的 Scripts → Post-response 寫三行 JavaScript</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:4px;align-items:start;grid-template-columns:1.25fr 1fr;">
<div>
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">POST /auth/login → Scripts → Post-response</div></div>

```js
const data = pm.response.json();
pm.environment.set("token", data.access_token);

pm.test("登入成功", () => {
    pm.response.to.have.status(200);
});
```

</div>
<div class="code-window sm" style="margin-top:8px;" v-pre>
<div class="cw-bar"><div class="cw-title">GET /auth/me → Authorization</div></div>
<pre class="out">Auth Type：Bearer Token
Token：    {{token}}
<span class="dim">實際送出：Authorization: Bearer eyJhbGciOi...</span></pre>
</div>
</div>
<div>
  <ol class="num-list tight">
    <li><span>選好「本機」環境，送出 <b>POST /auth/login</b></span></li>
    <li><span>腳本把 <code>access_token</code> 存進變數 <code>token</code></span></li>
    <li><span>送出 <b>GET /auth/me</b>，自動帶上 Token</span></li>
    <li><span>Token 過期了？重新登入一次就好</span></li>
  </ol>
  <table class="cmp mini" style="margin-top:10px;">
    <thead><tr><th>情況</th><th>回應</th></tr></thead>
    <tbody>
      <tr><td>有 Token</td><td><b>200</b> <code>{"username": "xiaoming"}</code></td></tr>
      <tr><td>沒選 Bearer Token</td><td><b>401</b> Not authenticated</td></tr>
    </tbody>
  </table>
</div>
</div>

<!--
【5 分鐘】
pm 是 Postman 提供的物件：pm.response.json() 把回應的 Body 轉成物件，pm.environment.set 把值存進目前的環境，pm.test 定義一個測試，結果會出現在 Test Results 分頁。
舊版 Postman 把這裡叫做 Tests 分頁，網路上的舊教學也會寫 postman.setEnvironmentVariable，那是已經淘汰的寫法，看到 AI 給這個寫法要知道它過時了。
小技巧：在 Collection 層級設定 Authorization 為 Bearer Token，底下每個請求選 Inherit auth from parent，就不用每個請求都設定一次。
練習：用同樣的方式測 POST /events（Body 選 raw → JSON）和 DELETE，確認 401、403、204 都和 Swagger UI 測到的一樣。
-->

---

<div class="page-title"><div class="pt-icon">🗂️</div><div><h2>Collection 與 Cookie</h2><div class="pt-sub">把請求存成一份「可以執行的 API 文件」</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:6px;align-items:start;">
<div>
  <div class="mini-label">📁 Collection：一個專案一個資料夾</div>
  <ul class="check-list">
    <li><span class="ck">1</span><span>依照功能分資料夾：帳號、活動</span></li>
    <li><span class="ck">2</span><span><b>Run collection</b>：照順序執行全部請求，一次看完所有測試結果</span></li>
    <li><span class="ck">3</span><span><b>匯出成 JSON 檔</b>，放進專案的 Git，組員匯入就能測</span></li>
    <li><span class="ck">4</span><span><b>History</b>：送過的請求都有紀錄，可以找回來</span></li>
  </ul>
</div>
<div>
  <div class="mini-label">🍪 Cookie：和瀏覽器一樣自動處理</div>
  <ul class="check-list">
    <li><span class="ck">1</span><span>收到 <code>Set-Cookie</code>，Postman 會自動保存</span></li>
    <li><span class="ck">2</span><span>下次請求同一個網站，自動帶上 Cookie</span></li>
    <li><span class="ck">3</span><span>回應的 <b>Cookies</b> 分頁看收到什麼；網址列下方的 <b>Cookies</b> 可以查看、修改、刪除</span></li>
  </ul>
  <div class="tip-box" style="margin-top:10px;"><div class="tip-icon">✍️</div><div><b>練習：</b>用 Postman 呼叫第 5 單元的 <code>/visit</code> 三次，再把 Cookie 改成 100，看看結果。</div></div>
</div>
</div>

<!--
【3 分鐘】
Collection 加上測試腳本，就是一份「會自己檢查的 API 規格書」，和 S4 作業的 API_SPEC.md 互相搭配：規格書寫給人看，Collection 讓機器執行。
Cookie 練習的結果和瀏覽器一樣，會變成 101，再次證明 Cookie 是用戶端可以任意修改的。
-->

---

<div class="page-title"><div class="pt-icon">🧰</div><div><h2>其他選擇與安全提醒</h2><div class="pt-sub">工具很多，觀念都一樣：Method、網址、Header、Body</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:6px;align-items:start;grid-template-columns:1.15fr 1fr;">
<table class="cmp mini">
  <thead><tr><th>工具</th><th>特色</th></tr></thead>
  <tbody>
    <tr><td><b>Postman</b></td><td>功能最完整、教學最多，團隊協作需登入</td></tr>
    <tr><td><b>Insomnia</b></td><td>介面簡潔，和 Postman 類似</td></tr>
    <tr><td><b>Bruno</b></td><td>開源、離線，請求存成文字檔，適合放進 Git</td></tr>
    <tr><td><b>Hoppscotch</b></td><td>開源，打開網頁就能用</td></tr>
    <tr><td><b>Thunder Client</b></td><td>VS Code 擴充功能，不用離開編輯器</td></tr>
    <tr><td><b>REST Client</b></td><td>VS Code 擴充功能，把請求寫在 <code>.http</code> 檔</td></tr>
  </tbody>
</table>
<div>
  <div class="tip-box"><div class="tip-icon">☁️</div><div><b>登入 Postman 後，Collection 和環境變數會同步到 Postman 的雲端。</b></div></div>
  <ul class="check-list" style="margin-top:10px;">
    <li><span class="ck">1</span><span>不要把正式環境的密碼、<code>SECRET_KEY</code> 放進共用的 Workspace</span></li>
    <li><span class="ck">2</span><span>敏感的值只填在 <b>Current value</b>（只存在自己電腦），不要填 Initial value（會分享給組員）</span></li>
    <li><span class="ck">3</span><span>Workspace 不要設成 <b>Public</b>，曾有不少公司的金鑰因此外流</span></li>
  </ul>
</div>
</div>

<!--
【3 分鐘】
介紹這麼多工具，是要讓學生知道：工具只是介面，背後都是同一套 HTTP。學會 S5 第一單元的四個部分，換哪個工具都能上手。
資安研究人員多次發現公開的 Postman Workspace 裡有真實的 API 金鑰和密碼，這和 S2 提醒的「GitHub 公開儲存庫不要放個人資料」是同一件事。
Postman 免費方案的人數與功能限制常調整（第三方資料指出 2026 年起免費方案只限 1 人），團隊要用之前請到官方價格頁確認。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">10</div>
  <h2>前端與登出</h2>
  <div class="sec-sub">fetch · Token 存哪裡 · 登出 · CORS</div>
</div>

<!--
【0 分鐘】
直接進入下一頁。
-->

---

<div class="page-title"><div class="pt-icon">💻</div><div><h2>前端：登入並保存 Token</h2><div class="pt-sub">用 S2 學過的 JavaScript 呼叫 API</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1.6fr 1fr;">
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">login.js</div></div>

```js
const API = "http://127.0.0.1:8000";

async function login(username, password) {
  const res = await fetch(`${API}/auth/login`, {
    method: "POST",
    // 表單格式
    body: new URLSearchParams({ username, password }),
  });
  if (!res.ok) {
    alert("帳號或密碼錯誤");
    return;
  }
  const data = await res.json();
  localStorage.setItem("token", data.access_token);
}
```

</div>
<div>
  <ul class="check-list">
    <li><span class="ck">1</span><span><code>URLSearchParams</code> 會自動設定表單的 Content-Type</span></li>
    <li><span class="ck">2</span><span>先看 <code>res.ok</code>（狀態碼 200～299）再讀 Body</span></li>
    <li><span class="ck">3</span><span>Token 存進 localStorage，重新整理也不會消失</span></li>
  </ul>
</div>
</div>

<!--
【4 分鐘】
這段 fetch 我實際對範例 API 執行過，登入成功拿到 access_token。
async 和 await：網路請求需要等待，先照這樣寫。
-->

---

<div class="page-title"><div class="pt-icon">📨</div><div><h2>前端：帶著 Token 呼叫 API</h2><div class="pt-sub">每次都要自己放進 Authorization Header</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1.6fr 1fr;">
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">events.js</div></div>

```js
async function createEvent(event) {
  const token = localStorage.getItem("token");
  const res = await fetch(`${API}/events`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`,
    },
    body: JSON.stringify(event),
  });
  if (res.status === 401) {          // Token 過期或無效
    localStorage.removeItem("token");
    return alert("請重新登入");
  }
  return await res.json();
}
```

</div>
<div>
  <div class="tip-box"><div class="tip-icon">🧩</div><div>Header、Body、狀態碼，今天學的三個部分都在這裡。</div></div>
  <div class="tip-box" style="margin-top:10px;"><div class="tip-icon">⏰</div><div>收到 401 代表 Token 過期或無效，要清掉並請使用者重新登入。</div></div>
</div>
</div>

<!--
【3 分鐘】
這段也實際執行過：帶 Token 新增活動得到 201，不帶 Token 得到 401。
Bearer 後面有一個空格，常常漏掉。
-->

---

<div class="page-title"><div class="pt-icon">⚖️</div><div><h2>Token 要存在哪裡？</h2><div class="pt-sub">兩種做法都很常見，各有要防的攻擊</div></div></div>
<div class="title-underline"></div>

<table class="cmp" style="margin-top:8px;">
  <thead><tr><th style="width:120px;"></th><th>localStorage ＋ Authorization Header</th><th>HttpOnly Cookie</th></tr></thead>
  <tbody>
    <tr><td><b>寫法</b></td><td>前端自己存、自己放進 Header</td><td>伺服器 <code>set_cookie</code>，瀏覽器自動帶</td></tr>
    <tr><td><b>JS 讀得到</b></td><td>✅ 讀得到</td><td>❌ 讀不到</td></tr>
    <tr><td><b>主要風險</b></td><td><b>XSS</b>：惡意 JS 可以偷走 Token</td><td><b>CSRF</b>：別的網站利用自動帶上的 Cookie</td></tr>
    <tr><td><b>防護</b></td><td>防止 XSS、Token 有效時間短</td><td><code>SameSite</code>、CSRF Token</td></tr>
    <tr><td><b>適合</b></td><td>手機 App、給其他程式用的 API</td><td>一般網站</td></tr>
  </tbody>
</table>

<div class="tip-box" style="margin-top:12px;"><div class="tip-icon">🎯</div><div>沒有「絕對安全」的選擇。重要的是<b>知道你選的方式要防什麼</b>。今天的作業用 localStorage，概念最清楚。</div></div>

<!--
【4 分鐘】
Cookie 版本的登入：伺服器 response.set_cookie("access_token", token, httponly=True, secure=True, samesite="lax")。我實際測試的 Set-Cookie 是 access_token=eyJ...; HttpOnly; Max-Age=1800; Path=/; SameSite=lax; Secure。
用 Cookie 時，前端 fetch 要加 credentials: "include"，CORS 也要設定 allow_credentials=True，而且不能用星號。
-->

---

<div class="page-title"><div class="pt-icon">🚪</div><div><h2>登出</h2><div class="pt-sub">JWT 發出去就收不回來，登出其實是「丟掉通行證」</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
<div>
<div class="code-window">
<div class="cw-bar"><div class="cw-title">localStorage 版：前端刪掉</div></div>

```js
function logout() {
  localStorage.removeItem("token");
}
```

</div>
<div class="code-window" style="margin-top:10px;">
<div class="cw-bar"><div class="cw-title">Cookie 版：伺服器刪掉</div></div>

```python
@app.post("/auth/logout")
def logout(response: Response):
    response.delete_cookie("access_token")
    return {"message": "已登出"}
```

</div>
</div>
<div>
  <div class="card" style="border-left:4px solid #f59e0b;"><h3>⚠️ Token 本身還有效</h3><p>如果 Token 在登出前被偷了，到期之前別人還能用。</p></div>
  <div class="mini-label" style="margin-top:12px;">實務上的做法</div>
  <ul class="check-list">
    <li><span class="ck">1</span><span>Access Token 有效時間<b>短</b>（15～30 分鐘）</span></li>
    <li><span class="ck">2</span><span>搭配 Refresh Token 換新的</span></li>
    <li><span class="ck">3</span><span>需要立即失效時，伺服器記錄黑名單</span></li>
  </ul>
</div>
</div>

<!--
【3 分鐘】
delete_cookie 的原理：送一個 Max-Age=0 的 Set-Cookie，瀏覽器就會刪掉。實際回應是 access_token=""; Max-Age=0。
Refresh Token 和黑名單是進階內容，今天知道有這些方法就好。這是 Token 和 Session 最大的取捨。
-->

---

<div class="page-title"><div class="pt-icon">🚧</div><div><h2>CORS：前端呼叫 API 被擋下</h2><div class="pt-sub">網頁在 5500、API 在 8000，對瀏覽器來說是不同網站</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1.5fr 1fr;">
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">main.py（允許 5500 的網頁呼叫）</div></div>

```python
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://127.0.0.1:5500"],
    allow_methods=["*"],
    allow_headers=["*"],
)
```

</div>
<div>
<table class="cmp mini">
  <thead><tr><th>請求來自</th><th>結果</th></tr></thead>
  <tbody>
    <tr><td><code>127.0.0.1:5500</code></td><td>✅ 允許</td></tr>
    <tr><td>其他網站</td><td>❌ 瀏覽器擋下</td></tr>
  </tbody>
</table>
<div class="tip-box" style="margin-top:10px;"><div class="tip-icon">🤖</div><div>看到 CORS 錯誤，AI 常叫你改成 <code>allow_origins=["*"]</code>：允許<b>所有網站</b>呼叫，問題是解決了，安全也沒了。</div></div>
</div>
</div>

<!--
【3 分鐘】
CORS 是瀏覽器的保護機制：網頁只能呼叫同一個網站的 API，除非 API 明確允許。用 curl 或 Swagger UI 測試不會遇到，因為 Swagger UI 和 API 在同一個網站，curl 不是瀏覽器。
我測試過：從 5500 送出的預檢請求得到 200 和 access-control-allow-origin；從其他網站得到 400。
5500 是 VS Code Live Server 常用的埠號，依實際使用的調整。
-->

---

<div class="page-title"><div class="pt-icon">📝</div><div><h2>課後作業：為活動 API 加上會員系統</h2><div class="pt-sub">延續 S4 的 <code>event-api</code> 與 <code>API_SPEC.md</code></div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
<div>
  <div class="mini-label">一、程式</div>
  <ul class="check-list">
    <li><span class="ck">1</span><span>註冊、登入、<code>/auth/me</code></span></li>
    <li><span class="ck">2</span><span>新增、修改、刪除活動需要登入</span></li>
    <li><span class="ck">3</span><span>只有建立者能修改、刪除（403）</span></li>
    <li><span class="ck">4</span><span>密碼用 pwdlib，SECRET_KEY 從環境變數讀</span></li>
  </ul>
  <div class="tip-box" style="margin-top:10px;"><div class="tip-icon">⭐</div><div><b>加分：</b>做一個登入頁，用 fetch 登入、把 Token 存進 localStorage，並能登出。</div></div>
</div>
<div>
  <div class="mini-label">二、更新規格書：每支 API 都要有</div>
  <ul class="check-list">
    <li><span class="ck">1</span><span>需不需要登入</span></li>
    <li><span class="ck">2</span><span><b>Request Header</b>（Content-Type、Authorization）</span></li>
    <li><span class="ck">3</span><span><b>Request Body</b>：格式、欄位與範例</span></li>
    <li><span class="ck">4</span><span><b>Response 範例</b>：包含 401、403、409</span></li>
  </ul>
  <div class="tip-box" style="margin-top:10px;"><div class="tip-icon">🔒</div><div>規格書的範例 Token 請用 <code>eyJhbGciOi...</code> 這種節錄，<b>不要貼出完整的 Token</b>。</div></div>
</div>
</div>

<!--
【2 分鐘】
繳交方式與期限：（請依實際安排補上）
提醒：不要把 SECRET_KEY 和 .venv 上傳。
-->

---

<div class="page-title"><div class="pt-icon">✅</div><div><h2>驗收標準</h2><div class="pt-sub">今天結束時，你應該能做到這些</div></div></div>
<div class="title-underline"></div>

<ul class="check-list" style="margin-top:12px;">
  <li><span class="ck">1</span><span>能說出 HTTP 請求與回應的<b>四個部分</b>，並用 F12 找到它們</span></li>
  <li><span class="ck">2</span><span>能讀取、設定 <b>Header 與 Cookie</b>，接收 JSON、表單與檔案，並說明 Cookie 與 localStorage 的差別</span></li>
  <li><span class="ck">3</span><span>能說明為什麼密碼要用<b>雜湊</b>，而且不能用 SHA-256</span></li>
  <li><span class="ck">4</span><span>能說出 <b>JWT</b> 的三個部分，以及為什麼 Payload 不能放秘密</span></li>
  <li><span class="ck">5</span><span>能做出註冊、登入、登出，並分辨 <b>401 與 403</b></span></li>
  <li><span class="ck">6</span><span>能寫出包含 Header、Body、Response 範例的完整 API 規格</span></li>
</ul>

<!--
【1 分鐘】
-->

---
layout: center
class: end-slide
---

<div style="position:relative;z-index:2;">
  <div style="font-size:72px;line-height:1.2;margin-bottom:12px;">🔐</div>
  <h1 style="font-size:48px;line-height:1.3;">能動的程式，<br>不一定安全</h1>
  <p style="margin-top:20px;">密碼要雜湊 · 金鑰不外流 · Token 會過期 · 權限要檢查</p>
</div>

<!--
【0 分鐘】
開放提問。
-->

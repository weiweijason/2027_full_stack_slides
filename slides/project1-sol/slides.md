---
theme: default
title: 專案一檢討：校園活動管理系統
info: |
  2027 冬季營 專案一檢討
  12 個 Bug 的原因、修正與 AI 陷阱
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
  <div class="cover-badge">🏕️ 2027 冬季營 · 第四堂課 · 專案一檢討</div>
  <h1>校園活動管理系統<br>維護任務檢討</h1>
  <div class="cover-sub">每個 Bug 錯在哪、怎麼修、AI 在哪裡容易帶錯路</div>
  <div class="cover-meta">
    <div class="m-chip">🐞 12 個 Bug</div>
    <div class="m-chip">🔍 原因與修正</div>
    <div class="m-chip">🤖 AI 陷阱</div>
    <div class="m-chip">🧪 回歸測試</div>
  </div>
</div>

<!--
【1 分鐘】
今天前一個小時檢討專案一，接著兩小時進入 FastAPI。
檢討的重點不是公布答案，而是看每個 Bug「為什麼會錯」、「怎麼證明修好了」，以及 AI 在哪裡最容易給出看似正確、其實錯的修法。
-->

---

<div class="page-title"><div class="pt-icon">🗺️</div><div><h2>檢討流程（60 分鐘）</h2><div class="pt-sub">依照 Bug 的類型分組，由淺到深</div></div></div>
<div class="title-underline"></div>

<table class="cmp" style="margin-top:8px;">
  <thead><tr><th>單元</th><th>內容</th><th style="width:70px;">分鐘</th></tr></thead>
  <tbody>
    <tr><td><b>1　任務回顧</b></td><td>大家找到幾個？12 個 Bug 全覽</td><td>10</td></tr>
    <tr><td><b>2　單一函式</b></td><td>B01、B03、B07、B09：讀懂一個函式就能修</td><td>10</td></tr>
    <tr><td><b>3　資料結構與邊界</b></td><td>B02、B04、B06、B08：dict、迴圈、邊界值</td><td>10</td></tr>
    <tr><td><b>4　跨模組與整合</b></td><td>B05、B10、B11、B12：要追著資料走過好幾個檔案</td><td>10</td></tr>
    <tr><td><b>5　AI 陷阱與測試</b></td><td>AI 常見錯誤修法、好的回歸測試、Journal 範例</td><td>12</td></tr>
    <tr><td><b>6　收尾</b></td><td>評分重點、口頭驗收、銜接今天的 API</td><td>8</td></tr>
  </tbody>
</table>

<div class="tip-box" style="margin-top:14px;"><div class="tip-icon">🙋</div><div>看到自己修過的 Bug 時，想一想：<b>如果把那一行改回去，哪一個測試會失敗？</b>答不出來，代表還沒有真的證明修好了。</div></div>

<!--
【1 分鐘】
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">01</div>
  <h2>任務回顧</h2>
  <div class="sec-sub">大家找到幾個 · 12 個 Bug 全覽</div>
</div>

<!--
【0 分鐘】
直接進入下一頁。
-->

---

<div class="page-title"><div class="pt-icon">🙋</div><div><h2>先舉手：你找到幾個？</h2><div class="pt-sub">QA 回報了 9 個，但系統裡總共有 12 個</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-3 gap-4" style="margin-top:10px;">
  <div class="card"><div class="card-icon tint-green">📋</div><h3>QA 有回報：9 個</h3><p>照著回報單重現、追到程式碼，就找得到。這是基本分。</p></div>
  <div class="card"><div class="card-icon tint-amber">🔎</div><h3>沒有回報：3 個</h3><p>B06、B08、B12 要<b>拿規格對照程式</b>，自己設計測試才會發現。</p></div>
  <div class="card"><div class="card-icon tint-rose">🧩</div><h3>會互相遮住</h3><p>修好 B07 之後，B06 才會浮出來。「修好一個，冒出另一個」是維護工作的日常。</p></div>
</div>

<div class="grid grid-cols-2 gap-5" style="margin-top:16px;">
  <div class="tip-box"><div class="tip-icon">💬</div><div><b>討論 1：</b>你最先找到的是哪一個？是看 QA、讀程式，還是 AI 告訴你的？</div></div>
  <div class="tip-box"><div class="tip-icon">💬</div><div><b>討論 2：</b>你花最久的是哪一個？卡住的原因是什麼？</div></div>
</div>

<!--
【5 分鐘】
請學生舉手：找到 9 個以上的、找到 10 個以上的、12 個全部找到的。
挑兩三位學生分享討論題。如果有人說「AI 一次就幫我找到全部」，追問他怎麼確認 AI 找到的是對的，這是今天後面要談的重點。
-->

---

<div class="page-title"><div class="pt-icon">🐞</div><div><h2>12 個 Bug 全覽</h2><div class="pt-sub">每個 Bug 的正確修改都只有 1～5 行</div></div></div>
<div class="title-underline"></div>

<table class="cmp dense xs" style="margin-top:0;">
  <thead><tr><th style="width:52px;">ID</th><th>模組 / 函式</th><th>錯在哪</th><th style="width:118px;">QA</th></tr></thead>
  <tbody>
    <tr><td><b>B01</b></td><td><code>validator.is_valid_text</code></td><td>只擋 <code>""</code>，全是空白也會通過</td><td>QA-008</td></tr>
    <tr><td><b>B02</b></td><td><code>event_manager.event_exists</code></td><td>用 <code>.values()</code> 找鍵，永遠找不到</td><td>QA-001</td></tr>
    <tr><td><b>B03</b></td><td><code>event_manager.find_events</code></td><td><code>and</code> 寫成 <code>or</code></td><td>QA-007</td></tr>
    <tr><td><b>B04</b></td><td><code>registration.is_registered</code></td><td>迴圈裡 <code>else: return False</code></td><td>QA-002</td></tr>
    <tr><td><b>B05</b></td><td><code>registration.cancel</code></td><td>沒比對活動；找不到也照樣修改資料</td><td>QA-005</td></tr>
    <tr><td><b>B06</b></td><td><code>capacity.has_space</code></td><td><code>&gt;= 0</code> 應為 <code>&gt; 0</code></td><td>未回報</td></tr>
    <tr><td><b>B07</b></td><td><code>capacity.update_remaining</code></td><td><code>- change</code> 應為 <code>+ change</code></td><td>QA-003、005</td></tr>
    <tr><td><b>B08</b></td><td><code>pricing.is_eligible_for_discount</code></td><td><code>&gt; 500</code> 應為 <code>&gt;= 500</code></td><td>未回報</td></tr>
    <tr><td><b>B09</b></td><td><code>pricing.calculate_fee</code></td><td>滿額折扣用原價重算，蓋掉 8 折</td><td>QA-004</td></tr>
    <tr><td><b>B10</b></td><td><code>participant.get_registration_history</code></td><td>拿 <code>event_id</code> 比對參與者</td><td>QA-009</td></tr>
    <tr><td><b>B11</b></td><td><code>statistics.total_income</code></td><td>沒有排除已取消的報名</td><td>QA-006</td></tr>
    <tr><td><b>B12</b></td><td><code>main.handle_create_participant</code></td><td>把字串 <code>"n"</code> 當成 <code>is_student</code></td><td>未回報</td></tr>
  </tbody>
</table>

<!--
【3 分鐘】
快速掃過，不逐一解釋，後面會分組講。
強調最後一句：每個 Bug 的正確修改都只有 1 到 5 行。如果你的修改改了幾十行，通常代表 AI 重寫了整個函式，這在維護工作中是風險，也是評分會看的地方。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">02</div>
  <h2>單一函式的 Bug</h2>
  <div class="sec-sub">B01 · B03 · B07 · B09</div>
</div>

<!--
【1 分鐘】
這一組只要讀懂一個函式就能修，但每個都有 AI 容易帶錯路的地方。
-->

---

<div class="page-title"><div class="pt-icon">🔤</div><div><h2>B01 空白名稱、B03 搜尋條件</h2><div class="pt-sub">都只差一個字，但要先知道「規格怎麼說」</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1fr 1.35fr;">
<div>
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">B01　validator.py</div></div>

```python
def is_valid_text(value):
    # ❌ return value != ""
    return value.strip() != ""
```

</div>
<div class="tip-box" style="margin-top:10px;"><div class="tip-icon">🤖</div><div><b>AI 陷阱：</b>在 <code>create_participant</code> 裡另外加 <code>strip()</code>。只修好一個呼叫端，<code>create_event</code> 仍然收空白名稱。</div></div>
</div>
<div>
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">B03　event_manager.find_events</div></div>

```python
match_keyword = (keyword is None
                 or keyword in event["name"])
match_category = (category is None
                  or event["category"] == category)
# ❌ if match_keyword or match_category:
if match_keyword and match_category:
    results.append(event)
```

</div>
<div class="tip-box" style="margin-top:10px;"><div class="tip-icon">❓</div><div>只給關鍵字時，<code>match_category</code> 是什麼？為什麼用 <code>or</code> 會回傳全部活動？</div></div>
</div>
</div>

<!--
【2 分鐘】
B01：修驗證函式本身，而不是在每個呼叫的地方補檢查。問學生：這個函式被哪些地方呼叫？用 VS Code 的「尋找所有參考」就能看到。
B03：category 是 None 時，match_category 永遠是 True。用 or 的話，任何一個是 True 整體就是 True，所以全部活動都被選出來。
-->

---

<div class="page-title"><div class="pt-icon">🔢</div><div><h2>B07 名額更新方向相反</h2><div class="pt-sub">最經典的 AI 陷阱：修了「呼叫的地方」，而不是「被呼叫的函式」</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1.45fr 1fr;">
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">capacity.py</div></div>

```python
def update_remaining(event, change):
    """change 是剩餘名額的變化量：
    - 有人報名：change = -1
    - 有人取消：change = +1
    """
    # ❌ new_remaining = event["remaining"] - change
    new_remaining = event["remaining"] + change
    if (new_remaining < 0
            or new_remaining > event["capacity"]):
        return False
    event["remaining"] = new_remaining
    return True
```

</div>
<div>
  <div class="card" style="border-left:4px solid #e11d48;"><h3>🤖 AI 常給的修法</h3><p>在 <code>register</code> 改成呼叫 <code>update_remaining(event, 1)</code>，<code>cancel</code> 改成 <code>-1</code>。<br>畫面上的名額也會變對。</p></div>
  <div class="card" style="margin-top:10px;border-left:4px solid #10b981;"><h3>✅ 為什麼不行</h3><p>函式說明寫明「報名時 change = -1」。改呼叫端等於違反規格，下一個照說明呼叫的人就會出錯。</p></div>
</div>
</div>

<!--
【3 分鐘】
這是整份作業最重要的一個觀念：兩邊都改得「動」，但只有一邊符合原本的設計。判斷依據是函式的說明，也就是這個函式和其他人的約定。
隱藏測試 test_b07_update_remaining_contract 直接呼叫 update_remaining(event, -1)，改呼叫端的同學這題會失敗。
問學生：你怎麼判斷要修哪一邊？答案：看說明（規格），而不是看哪邊比較好改。
-->

---

<div class="page-title"><div class="pt-icon">💰</div><div><h2>B09 費用計算：逐行追蹤 price</h2><div class="pt-sub">學生報名 600 元的校園黑客松，應繳多少？</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1.1fr 1fr;">
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">pricing.calculate_fee</div></div>

```python
price = event["fee"]
if participant["is_student"]:
    price = price * STUDENT_RATE
if is_eligible_for_discount(event["fee"]):
    # ❌ price = event["fee"] - DISCOUNT_AMOUNT
    price = price - DISCOUNT_AMOUNT
return max(round(price), 0)
```

</div>
<div>
<table class="cmp">
  <thead><tr><th>步驟</th><th>修正前</th><th>修正後</th></tr></thead>
  <tbody>
    <tr><td>原價</td><td>600</td><td>600</td></tr>
    <tr><td>學生 8 折</td><td>480</td><td>480</td></tr>
    <tr><td>滿額折 50</td><td><b>600 − 50 = 550</b></td><td><b>480 − 50 = 430</b></td></tr>
  </tbody>
</table>
<div class="tip-box" style="margin-top:12px;"><div class="tip-icon">🤖</div><div><b>AI 陷阱：</b>改成「先折 50 再打 8 折」＝ 440。結果也有打折，但違反規格的套用順序。</div></div>
</div>
</div>

<!--
【4 分鐘】
請一位學生逐行說出 price 的變化，這也是口頭驗收的題目。
300 元的活動沒達到滿額門檻，不會走到出錯的那一行，所以 QA 只說「某些」學生的費用不對。這是讀 QA 回報的技巧：「某些」通常代表有條件才會觸發。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">03</div>
  <h2>資料結構與邊界</h2>
  <div class="sec-sub">B02 · B04 · B06 · B08</div>
</div>

<!--
【1 分鐘】
這一組考的是對 Python 資料結構的理解，以及邊界值。
-->

---

<div class="page-title"><div class="pt-icon">🗂️</div><div><h2>B02 <code>in</code> 用在 dict 上找的是「鍵」</h2><div class="pt-sub">重複編號會蓋掉原本的活動</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1.35fr 1fr;">
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">event_manager.py</div></div>

```python
def event_exists(db, event_id):
    # ❌ return event_id in db["events"].values()
    return event_id in db["events"]
```

```python
events = {"E001": {"name": "Python 入門工作坊"}}
"E001" in events           # True：比對鍵
"E001" in events.values()  # False：比對值
```

</div>
<div>
<table class="cmp">
  <thead><tr><th>Python</th><th>C++ 對照</th></tr></thead>
  <tbody>
    <tr><td><code>key in d</code></td><td><code>m.count(key)</code></td></tr>
    <tr><td><code>d.values()</code></td><td>走訪每個 <code>pair.second</code></td></tr>
  </tbody>
</table>
<div class="tip-box" style="margin-top:12px;"><div class="tip-icon">🧩</div><div><b>連帶影響：</b>活動被覆蓋後，舊的報名紀錄還指著 E001，統計會顯示「新活動」已經有人報名。</div></div>
</div>
</div>

<!--
【2 分鐘】
.values() 回傳的是每個活動的 dict，拿字串 E001 去比對 dict，永遠不會相等，所以 event_exists 永遠回傳 False，create_event 就一直覆蓋。
AI 陷阱：在 create_event 裡另外寫一次檢查，留下錯誤的 event_exists 不管。
-->

---

<div class="page-title"><div class="pt-icon">🔁</div><div><h2>B04 迴圈只跑了一次</h2><div class="pt-sub">為什麼 QA 說「部分學生」重複報名會被擋下？</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1.5fr 1fr;">
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">registration.is_registered</div></div>

```python
for record in db["registrations"]:
    if (record["event_id"] == event_id
            and record["participant_id"] == participant_id
            and record["status"] == "registered"):
        return True
    else:              # ❌ 刪掉這兩行
        return False
return False           # ✅ 全部看完都沒找到，才回傳 False
```

</div>
<div>
<table class="cmp mini">
  <thead><tr><th>紀錄順序</th><th>修正前檢查到？</th></tr></thead>
  <tbody>
    <tr><td>第 1 筆</td><td>✅</td></tr>
    <tr><td>第 2 筆之後</td><td>❌ 已經 return 了</td></tr>
  </tbody>
</table>
</div>
</div>

<div class="tip-box" style="margin-top:14px;"><div class="tip-icon">🎯</div><div>第一筆紀錄不符合就直接 <code>return False</code>，後面的紀錄<b>根本沒檢查</b>。只有剛好是第一筆的 P001 會被擋下，所以是「部分」學生。AI 常改用 <code>any(...)</code> 重寫：答案對，但你要能說出原本錯在哪。</div></div>

<!--
【3 分鐘】
問學生：原本的迴圈最多執行幾次？答案是一次，因為不管 if 成不成立都會 return。
這個錯誤在 C/C++ 也一樣常見。重點是 return 的位置，「全部看完都沒找到」才能回傳 False。
-->

---

<div class="page-title"><div class="pt-icon">📏</div><div><h2>B06、B08 邊界值：QA 沒有回報的 Bug</h2><div class="pt-sub">只有拿規格對照、自己測「剛好等於」的情況才找得到</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
<div>
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">B06　capacity.has_space</div></div>

```python
# ❌ return event["remaining"] >= 0
return event["remaining"] > 0
```

</div>
<div class="tip-box" style="margin-top:10px;"><div class="tip-icon">🧩</div><div><b>被 B07 遮住：</b>B07 讓名額永遠不會減少，活動永遠不會滿，所以看不出 B06。修好 B07 後，最後一個名額才會超賣。</div></div>
</div>
<div>
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">B08　pricing.is_eligible_for_discount</div></div>

```python
# 規格：原價滿 500 元（含 500 元）折 50
# ❌ return fee > DISCOUNT_THRESHOLD
return fee >= DISCOUNT_THRESHOLD
```

</div>
<table class="cmp mini" style="margin-top:10px;">
  <thead><tr><th>非學生報名 500 元</th><th>應繳</th></tr></thead>
  <tbody><tr><td>修正前</td><td>500</td></tr><tr><td>修正後（依規格）</td><td>450</td></tr></tbody>
</table>
</div>
</div>

<!--
【4 分鐘】
這兩個 Bug 沒有出現在 QA 回報裡。找到的同學，通常是真的拿 README 的規格表，一列一列設計測試，特別是「剛好等於」的邊界：名額剩 1、剛好 500 元。
B06 的重現：E005 名額 1，P001 報名成功後，P002 再報名仍然成功。前提是 B07 已經修好。
這就是 S3 學過的「挑戰 AI：找出邊界錯誤」，在真實專案中的樣子。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">04</div>
  <h2>跨模組與整合</h2>
  <div class="sec-sub">B05 · B10 · B11 · B12</div>
</div>

<!--
【1 分鐘】
這一組最難，要追著資料走過好幾個檔案，只看一個函式是看不出來的。
-->

---

<div class="page-title"><div class="pt-icon">↩️</div><div><h2>B05 取消報名：失敗時不能改到任何資料</h2><div class="pt-sub">兩個問題：沒比對活動、找不到紀錄也照樣修改</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1.45fr 1fr;">
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">✅ registration.cancel（修正後）</div></div>

```python
target = None
for record in db["registrations"]:
    if (record["event_id"] == event_id
            and record["participant_id"] == participant_id
            and record["status"] == "registered"):
        target = record
        break
if target is None:
    return False          # 找不到：什麼都不改

target["status"] = "cancelled"
participant.remove_event(person, event_id)
capacity.update_remaining(event, 1)
return True
```

</div>
<div>
  <div class="card" style="border-left:4px solid #e11d48;"><h3>🤖 AI 陷阱 1</h3><p>只補上 <code>event_id</code> 的比對，忘了「找不到時不能修改資料」，名額還是會被加回來。</p></div>
  <div class="card" style="margin-top:10px;border-left:4px solid #e11d48;"><h3>🤖 AI 陷阱 2</h3><p>找不到時呼叫 <code>update_remaining(event, -1)</code> 把名額「抵銷」回去。能動，但很難維護。</p></div>
</div>
</div>

<!--
【3 分鐘】
重現：P001 報名 E001 和 E003，取消 E003，結果被取消的是 E001。另外，對沒有報名的活動取消，竟然回傳成功，還改到名額和參與者資料。
報名會改三個地方：報名紀錄、參與者的活動清單、剩餘名額。取消時也要改這三個地方，失敗時三個都不能動。
問學生：取消失敗時，哪些資料不能被改到？你的測試怎麼證明？下一個單元會示範。
-->

---

<div class="page-title"><div class="pt-icon">📊</div><div><h2>B10 報名紀錄、B11 收入統計</h2><div class="pt-sub">欄位對錯了、篩選條件漏了</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
<div>
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">B10　participant.get_registration_history</div></div>

```python
# ❌ record["event_id"] == participant_id
if (record["participant_id"] == participant_id
        and record["status"] == "registered"):
```

</div>
<div class="tip-box" style="margin-top:10px;"><div class="tip-icon">🤖</div><div>AI 常改成直接回傳 <code>participant["events"]</code>。內容看似相同，但偏離「以報名紀錄為準」的設計，B05 沒修好時兩邊還會不一致。</div></div>
</div>
<div>
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">B11　statistics.total_income</div></div>

```python
for record in db["registrations"]:
    if record["status"] != "registered":
        continue          # 漏了這兩行
    ...
```

</div>
<div class="tip-box" style="margin-top:10px;"><div class="tip-icon">❓</div><div>為什麼取消時只改 <code>status</code>，不直接刪除紀錄？這個設計對統計有什麼影響？</div></div>
</div>
</div>

<!--
【3 分鐘】
B10：拿活動編號去比對參與者編號，永遠不會相等，所以報名紀錄永遠是空的。
B11：取消報名不刪紀錄，叫做軟刪除，好處是保留歷史紀錄。代價是：每個用到報名紀錄的地方，都要記得排除已取消的。統計收入時漏了，取消的人也被算進去。
-->

---

<div class="page-title"><div class="pt-icon">🔀</div><div><h2>B12 <code>"n"</code> 是真還是假？</h2><div class="pt-sub">單元測試全過，只有從選單操作才會出錯</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1.3fr 1fr;">
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">main.handle_create_participant（提示文字已簡化）</div></div>

```python
# ❌ 修正前：is_student 是字串 "y" 或 "n"
is_student = input("學生？(y/n)").strip().lower()

# ✅ 修正後：is_student 是 True 或 False
answer = input("學生？(y/n)").strip().lower()
is_student = answer == "y"
```

```python
bool("y")   # True
bool("n")   # True ← 非空字串都是 True
bool("")    # False
```

</div>
<div>
  <div class="card" style="border-left:4px solid #e11d48;"><h3>🤖 AI 陷阱</h3><p><code>bool(is_student)</code>：<code>bool("n")</code> 還是 True。<br>在 <code>create_participant</code> 拒絕字串：選單從此建不了參與者。</p></div>
  <div class="tip-box" style="margin-top:10px;"><div class="tip-icon">🔁</div><div>就像 C 的「非 0 即為真」，Python 的<b>非空字串</b>也是真。</div></div>
</div>
</div>

<!--
【3 分鐘】
重現：選單 4 新增參與者，是否為學生輸入 n，再用這個人報名 300 元的 E001，結果應繳 240，應該是 300。
模組的測試都用 True 和 False 建立參與者，所以全部通過。只有透過選單建立的人才會出錯，這就是「整合」才會出現的 Bug。
找到這個 Bug 的同學，代表他不只看 QA，而是從使用者的操作一路追到資料。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">05</div>
  <h2>AI 陷阱與測試</h2>
  <div class="sec-sub">AI 常見的錯誤修法 · 回歸測試 · Debugging Journal</div>
</div>

<!--
【1 分鐘】
把剛剛散在各個 Bug 的 AI 陷阱整理起來。
-->

---

<div class="page-title"><div class="pt-icon">🤖</div><div><h2>AI 最常見的四種錯誤修法</h2><div class="pt-sub">每一種都「看起來能動」，所以更需要你來把關</div></div></div>
<div class="title-underline"></div>

<table class="cmp" style="margin-top:8px;">
  <thead><tr><th style="width:200px;">錯誤修法</th><th>例子</th><th>怎麼識破</th></tr></thead>
  <tbody>
    <tr><td><b>修呼叫端，不修函式</b></td><td>B01 在呼叫處補檢查、B07 改呼叫的正負號</td><td>讀函式說明：它答應別人的是什麼？</td></tr>
    <tr><td><b>症狀抵銷</b></td><td>B05 找不到紀錄時，再把名額扣回去</td><td>問：失敗時資料應該被碰到嗎？</td></tr>
    <tr><td><b>修了但沒修對</b></td><td>B12 改成 <code>bool(is_student)</code>、B09 調換折扣順序</td><td>自己用規格的數字算一次、跑一次</td></tr>
    <tr><td><b>整個重寫</b></td><td>把函式改寫成另一種寫法，順便改了介面</td><td>看 <code>git diff</code>：改動是不是遠超過 5 行？</td></tr>
  </tbody>
</table>

<div class="tip-box" style="margin-top:14px;"><div class="tip-icon">🥊</div><div>共通的解法：<b>先拿規格問 AI「你的修法符合這一條嗎？」</b>，再用測試證明。AI 被追問時常會改口，所以最後的依據是測試結果，不是 AI 的回答。</div></div>

<!--
【4 分鐘】
請學生分享：Journal 裡有沒有記錄到 AI 犯了這四種錯之一？你是怎麼發現的？
-->

---

<div class="page-title"><div class="pt-icon">🧪</div><div><h2>好的回歸測試：證明「什麼都沒改到」</h2><div class="pt-sub">以 B05 為例：取消一個沒有報名的活動</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1.6fr 1fr;">
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">tests/test_registration.py</div></div>

```python
import copy
from data.sample_data import load_sample_data
from modules import registration


def test_cancel_without_registration_changes_nothing():
    db = load_sample_data()
    before = copy.deepcopy(db)       # 先完整備份

    assert registration.cancel(db, "E003", "P002") is False
    assert db == before              # 一個值都不能變
```

</div>
<div>
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">兩個版本的結果</div></div>
<pre class="out"><span class="dim">修正前（作業原始版本）</span>
<span class="err">1 failed</span>
<span class="dim">修正後</span>
<span class="ok">1 passed</span></pre>
</div>
<ul class="check-list" style="margin-top:10px;">
  <li><span class="ck">✓</span><span>測<b>失敗路徑</b>，不只成功的情況</span></li>
  <li><span class="ck">✓</span><span>在<b>修改前</b>會失敗，修改後會通過</span></li>
</ul>
</div>
</div>

<!--
【4 分鐘】
這個測試我實際在作業原始版本跑過，會失敗；在修好的版本會通過。這才是「回歸測試」：它證明了 Bug 存在，也證明修好了，之後如果有人改壞，它會再次失敗。
為什麼要 deepcopy？如果只寫 before = db，兩個名字指向同一份資料，就像 S3 講的 C++ 參考，永遠相等，測試就失去意義。
問學生：你的測試在修改前會失敗嗎？如果修改前就會通過，它什麼也沒證明。
-->

---

<div class="page-title"><div class="pt-icon">📓</div><div><h2>Debugging Journal：弱 vs 強</h2><div class="pt-sub">以 B07 為例，差別在 My Challenge 和 Verification</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
  <div class="card" style="border-left:4px solid #e11d48;">
    <h3>❌ 弱</h3>
    <p><b>AI Solution：</b>把 register 改成傳 1。<br><b>My Challenge：</b>無。<br><b>My Decision：</b>採用。<br><b>Verification：</b>名額看起來正常了。</p>
  </div>
  <div class="card" style="border-left:4px solid #10b981;">
    <h3>✅ 強</h3>
    <p><b>AI Solution：</b>把 register 改成傳 1。<br><b>My Challenge：</b>函式說明寫報名時 change = -1，AI 的修法違反這條。追問後 AI 承認應該改 <code>update_remaining</code>。<br><b>My Decision：</b>不採用，改成 <code>+ change</code>。<br><b>Verification：</b>新增測試 <code>update_remaining(event, -1)</code> 後剩餘減 1，修改前失敗、修改後通過。</p>
  </div>
</div>

<!--
【3 分鐘】
「質疑 AI 及獨立判斷」佔 25%，是比重最高的項目。看的是你有沒有拿規格或測試去檢查 AI 的答案，而不是你有沒有用 AI。
不採用 AI 的建議並不扣分，反而是加分，只要你說得出理由並且證明。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">06</div>
  <h2>收尾</h2>
  <div class="sec-sub">評分重點 · 口頭驗收 · 銜接今天的 API</div>
</div>

<!--
【0 分鐘】
直接進入下一頁。
-->

---

<div class="page-title"><div class="pt-icon">🎤</div><div><h2>評分重點與口頭驗收</h2><div class="pt-sub">每個人 3～5 分鐘，隨機指定一個模組</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
<div>
<table class="cmp mini">
  <thead><tr><th>項目</th><th>配分</th></tr></thead>
  <tbody>
    <tr><td>Bug 找尋及問題分析</td><td>15%</td></tr>
    <tr><td>AI 協作與提問品質</td><td>15%</td></tr>
    <tr><td><b>質疑 AI 及獨立判斷</b></td><td><b>25%</b></td></tr>
    <tr><td>程式修復正確性</td><td>20%</td></tr>
    <tr><td>測試設計與驗證</td><td>15%</td></tr>
    <tr><td>Git 紀錄與交付文件</td><td>10%</td></tr>
  </tbody>
</table>
</div>
<div>
  <div class="mini-label">口頭驗收會問的問題</div>
  <ul class="check-list">
    <li><span class="ck">1</span><span>從選單按下「報名」到完成，經過哪些函式？改了哪三個地方？</span></li>
    <li><span class="ck">2</span><span>你修的某個 Bug，把那一行改回去，哪個測試會失敗？</span></li>
    <li><span class="ck">3</span><span>AI 給過你錯誤的建議嗎？你怎麼發現的？</span></li>
  </ul>
  <div class="tip-box" style="margin-top:10px;"><div class="tip-icon">⚠️</div><div>答不出自己修改的原因，該 Bug 的修復與質疑 AI 分數會酌予扣分。</div></div>
</div>
</div>

<!--
【4 分鐘】
說明口頭驗收的時間與方式（例如本堂課下課後、或下一堂課前段，依實際安排）。
提醒：這些問題沒有標準答案要背，只要你真的讀懂了自己修的程式，就答得出來。
-->

---

<div class="page-title"><div class="pt-icon">🔌</div><div><h2>接下來：把活動系統變成 API</h2><div class="pt-sub">專案一的程式只能在終端機用選單操作，網頁和 App 都用不了</div></div></div>
<div class="title-underline"></div>

<div class="flow" style="margin-top:20px;">
  <div class="step"><span class="s-icon">⌨️</span><div class="s-label">專案一</div><div class="s-desc">終端機選單</div></div>
  <div class="arrow">→</div>
  <div class="step"><span class="s-icon">🔌</span><div class="s-label">今天</div><div class="s-desc">FastAPI 提供 API</div></div>
  <div class="arrow">→</div>
  <div class="step"><span class="s-icon">🌐</span><div class="s-label">之後</div><div class="s-desc">網頁、App 都能用</div></div>
</div>

<div class="tip-box" style="margin-top:20px;"><div class="tip-icon">🧠</div><div>今天在專案一練到的能力，到了 API 一樣用得到：<b>讀規格、想邊界、測失敗路徑、不全盤接受 AI 的答案</b>。今天的作業就是由你來寫一份 API 規格。</div></div>

<!--
【3 分鐘】
休息一下，接著進入今天的新內容 FastAPI。
-->

---
layout: center
class: end-slide
---

<div style="position:relative;z-index:2;">
  <div style="font-size:72px;line-height:1.2;margin-bottom:12px;">🧪</div>
  <h1 style="font-size:48px;line-height:1.3;">修好了，<br>要能證明</h1>
  <p style="margin-top:20px;">讀懂規格 · 找出原因 · 小範圍修改 · 用測試證明</p>
</div>

<!--
【1 分鐘】
開放提問。
-->

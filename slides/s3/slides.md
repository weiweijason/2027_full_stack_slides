---
theme: default
title: Python 程式設計基礎與 AI 協作
info: |
  2027 冬季營 S3
  第三堂課：Python 程式設計基礎與 AI 協作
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
  <div class="cover-badge">🏕️ 2027 冬季營 · 第三堂課 · 後端開發起步</div>
  <h1>Python 程式設計基礎<br>與 AI 協作</h1>
  <div class="cover-sub">從 C/C++ 到 Python：用對照的方式快速上手，也學會跟 AI 一起寫</div>
  <div class="cover-meta">
    <div class="m-chip">🐍 Python</div>
    <div class="m-chip">🔁 C/C++ 對照</div>
    <div class="m-chip">🤖 AI 協作</div>
    <div class="m-chip">🗂️ 資料管理程式</div>
  </div>
</div>

<!--
【1 分鐘】
前兩堂課做的是網頁的前端。從今天開始進入後端，後端最常用的語言之一就是 Python。
大家已經會 C 和 C++，程式邏輯都學過了，今天用對照的方式，把時間花在 Python 不一樣的地方。
今天還有一位新幫手：AI 程式助手。重點不是讓 AI 代替我們寫，而是學會怎麼問、怎麼檢查、怎麼挑戰它。
-->

---

<div class="page-title"><div class="pt-icon">🗺️</div><div><h2>今日課程地圖</h2><div class="pt-sub">你已經會 C/C++：重點放在「哪裡不一樣」，每個單元都有一個 🤖 AI 協作練習</div></div></div>
<div class="title-underline"></div>

<table class="cmp dense" style="margin-top:8px;">
  <thead><tr><th>單元</th><th>Python 內容</th><th>🤖 AI 協作技巧</th><th>時間</th></tr></thead>
  <tbody>
    <tr><td><b>1　認識 Python</b></td><td>和 C/C++ 的差異、執行方式</td><td>認識 AI 助手、三個原則</td><td>15</td></tr>
    <tr><td><b>2　變數與型態</b></td><td>動態型態、基本資料型態</td><td>問出好問題：說出你的背景</td><td>15</td></tr>
    <tr><td><b>3　運算與字串</b></td><td>除法的差異、字串、f-string</td><td>先猜再問：看懂錯誤訊息</td><td>20</td></tr>
    <tr><td><b>4　條件判斷</b></td><td>if / elif / else、and / or</td><td>挑戰 AI：找出邊界錯誤</td><td>20</td></tr>
    <tr><td><b>5　迴圈</b></td><td>for-in、range、while</td><td>請 AI 翻譯 C++ 程式</td><td>15</td></tr>
    <tr class="rest"><td>休息</td><td></td><td></td><td>10</td></tr>
    <tr><td><b>6　List 與 Dictionary</b></td><td>像 vector 與 unordered_map</td><td>請 AI 產生測試資料</td><td>20</td></tr>
    <tr><td><b>7　Function 函式</b></td><td>不用寫型態的函式、傳參考</td><td>AI 寫、你審查</td><td>20</td></tr>
    <tr><td><b>8　模組與套件</b></td><td>import 與 #include、第三方套件</td><td>查證：AI 會捏造套件</td><td>15</td></tr>
    <tr><td><b>9　venv 與 pip</b></td><td>虛擬環境、安裝套件</td><td>對照官方文件</td><td>15</td></tr>
    <tr><td><b>10　綜合練習</b></td><td>活動資料管理程式</td><td>和 AI 一步一步完成</td><td>15</td></tr>
  </tbody>
</table>

<!--
【2 分鐘】
時間單位是分鐘。說明今天的節奏：先學語法、自己動手寫，再用 AI 練習一個協作技巧。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">01</div>
  <h2>認識 Python</h2>
  <div class="sec-sub">Python 是什麼 · 執行方式 · AI 程式助手</div>
</div>

<!--
【0 分鐘】
直接進入下一頁。
-->

---

<div class="page-title"><div class="pt-icon">🐍</div><div><h2>Python 是什麼？</h2><div class="pt-sub">你已經會 C/C++，今天的重點是「哪裡不一樣」</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1fr 1.05fr;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">同一件事，兩種語言</div></div>

```cpp
// C++
#include <iostream>
using namespace std;

int main() {
    string name = "小明";
    cout << "你好，" << name << endl;
}
```

```python
# Python
name = "小明"
print(f"你好，{name}")
```

</div>
  <table class="cmp mini">
    <thead><tr><th></th><th>C/C++</th><th>Python</th></tr></thead>
    <tbody>
      <tr><td><b>執行</b></td><td>先編譯成執行檔</td><td>直譯器直接執行</td></tr>
      <tr><td><b>型態</b></td><td>宣告時決定 <code>int x;</code></td><td>執行時才決定 <code>x = 1</code></td></tr>
      <tr><td><b>區塊</b></td><td>大括號 <code>{ }</code></td><td><b>縮排</b></td></tr>
      <tr><td><b>每行結尾</b></td><td><code>;</code></td><td>不用</td></tr>
      <tr><td><b>進入點</b></td><td><code>main()</code></td><td>從第一行往下執行</td></tr>
      <tr><td><b>記憶體</b></td><td>自己管理</td><td>自動回收</td></tr>
      <tr><td><b>速度</b></td><td>快</td><td>較慢，但寫得快</td></tr>
    </tbody>
  </table>
</div>

<!--
【3 分鐘】
學員已經會 C 和 C++，今天不從零教起，而是用對照的方式，把時間花在 Python 不一樣的地方。
演算法競賽、遊戲引擎常用 C/C++；網站後端、資料分析、AI 常用 Python。學會第二種語言，比學第一種快很多。
Python 本身就是用 C 寫成的（CPython），很多套件底層也是 C/C++，所以兩者常常一起使用。
-->

---

<div class="page-title"><div class="pt-icon">▶️</div><div><h2>Python 的執行方式</h2><div class="pt-sub">不用編譯，直接交給直譯器執行</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
  <div>
    <ol class="num-list tight">
      <li><span>建立資料夾 <code>python-day3</code>，用 VS Code 開啟</span></li>
      <li><span>新增檔案 <code>hello.py</code></span></li>
      <li><span>按 <b>Ctrl + `</b> 打開終端機</span></li>
      <li><span>輸入右邊的指令執行</span></li>
    </ol>
    <table class="cmp mini" style="margin-top:12px;">
      <tbody>
        <tr><td><b>Windows</b></td><td><code>python</code> 或 <code>py</code></td></tr>
        <tr><td><b>macOS</b></td><td><code>python3</code></td></tr>
      </tbody>
    </table>
  </div>
<div class="code-window">
<div class="cw-bar"><div class="cw-title">終端機</div></div>

```bash
# C++：先編譯，再執行
g++ hello.cpp -o hello
./hello

# Python：一個指令直接執行
python --version
python hello.py
```

</div>
</div>

<div class="tip-box" style="margin-top:14px;"><div class="tip-icon">⚠️</div><div>沒有編譯這一步，代表<b>錯誤要執行到那一行才會發現</b>。C++ 編譯時就會擋下的型態錯誤，Python 要靠你測試。</div></div>

<!--
【3 分鐘】
課前請學員先安裝 Python 3 與 VS Code 的 Python 擴充套件，安裝後可以按右上角的 ▶ 直接執行。
若顯示找不到 python，Windows 可改打 py，macOS 改打 python3。
另外示範互動模式：只輸入 python 會進入 >>> 提示符號，可以一行一行試，輸入 exit() 離開。這是 C++ 沒有的，很適合快速實驗。
-->

---

<div class="page-title"><div class="pt-icon">👋</div><div><h2>第一支 Python 程式</h2><div class="pt-sub">print 就像 cout，input 就像 getline</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">hello.py</div></div>

```python
# 井字號開頭是註解，就像 C 的 //
print("Hello, Python!")

name = input("你叫什麼名字？")
print("你好，" + name)
```

</div>
<div class="code-window">
<div class="cw-bar"><div class="cw-title">執行結果</div></div>
<pre class="out"><span class="dim">$ python hello.py</span>
Hello, Python!
你叫什麼名字？小明
你好，小明</pre>
</div>
</div>

<table class="cmp mini" style="margin-top:14px;">
  <thead><tr><th>C++</th><th>Python</th><th>差異</th></tr></thead>
  <tbody>
    <tr><td><code>cout &lt;&lt; x &lt;&lt; endl;</code></td><td><code>print(x)</code></td><td>自動換行</td></tr>
    <tr><td><code>getline(cin, s);</code></td><td><code>s = input("提示")</code></td><td>可以順便顯示提示文字，讀到的<b>一定是字串</b></td></tr>
  </tbody>
</table>

<div class="tip-box" style="margin-top:12px;"><div class="tip-icon">✍️</div><div><b>動手做：</b>輸入左邊的程式並執行，把問題改成「你最喜歡什麼食物？」</div></div>

<!--
【2 分鐘】
程式由上往下一行一行執行，不需要 main 函式。input 會停下來等使用者輸入，按 Enter 後才繼續。
-->

---

<div class="page-title"><div class="pt-icon">🤖</div><div><h2>今天的 AI 程式助手</h2><div class="pt-sub">三種常見工具，用法大同小異</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-3 gap-4" style="margin-top:10px;">
  <div class="card"><div class="card-icon tint-slate">🐙</div><h3>GitHub Copilot</h3><p>內建在 VS Code，用上一堂課的 GitHub 帳號登入。可以聊天，也會在打字時自動建議程式碼。</p></div>
  <div class="card"><div class="card-icon tint-amber">✳️</div><h3>Claude</h3><p>Anthropic 的 AI 助手，擅長解釋與長篇推理。另有在終端機工作的 Claude Code。</p></div>
  <div class="card"><div class="card-icon tint-green">🧑‍💻</div><h3>Codex</h3><p>OpenAI 的程式助手，可以在 ChatGPT、終端機或編輯器中使用。</p></div>
</div>

<div class="tip-box" style="margin-top:16px;"><div class="tip-icon">🧭</div><div>今天以 <b>VS Code 裡的 Copilot 聊天視窗</b>示範。換成其他工具，今天學的提問與檢查技巧一樣適用。</div></div>

<!--
【2 分鐘】
各服務有年齡限制，請依學員年齡選擇：GitHub 與 Copilot 需年滿 13 歲；Claude 需年滿 18 歲；ChatGPT（Codex）未滿 18 歲需家長同意。建議以 Copilot 為主。
Copilot 有免費方案，有次數上限；通過 GitHub 學生認證可免費使用進階方案。
打開方式：VS Code 側邊欄的聊天圖示。各工具介面常改版，以實際畫面為準。
建議前半堂先關閉自動補全，讓學員自己打字，避免還沒學會就被建議帶著走。
-->

---

<div class="page-title"><div class="pt-icon">🧑‍✈️</div><div><h2>和 AI 協作的三個原則</h2><div class="pt-sub">AI 是副駕駛，方向盤在你手上</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-3 gap-4" style="margin-top:10px;">
  <div class="card"><div class="card-icon tint-indigo">🙋</div><h3>1. 你要負責</h3><p>交出去的程式就是你的程式。每一行都要能說出它在做什麼，看不懂就不要用。</p></div>
  <div class="card"><div class="card-icon tint-cyan">🧪</div><h3>2. 一定要驗證</h3><p>AI 會說錯，而且說得很有自信。<b>執行看看</b>才是最終答案。</p></div>
  <div class="card"><div class="card-icon tint-rose">🔒</div><h3>3. 保護隱私</h3><p>不要貼上密碼、金鑰、身分證字號、地址或別人的個人資料。</p></div>
</div>

<div class="tip-box" style="margin-top:16px;"><div class="tip-icon">📏</div><div><b>今天的規則：</b>AI 可以<b>解釋、出題、檢查、提示</b>，但練習的程式請<b>自己打</b>。學會了，之後才知道 AI 寫得對不對。</div></div>

<!--
【2 分鐘】
用開車比喻：導航會建議路線，但它也可能帶你開進死巷，開車的人要看路。
提醒作業也一樣：可以用 AI 幫忙，但要看得懂、說得出來。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">02</div>
  <h2>變數與資料型態</h2>
  <div class="sec-sub">變數 · int · float · str · bool · 型態轉換</div>
</div>

<!--
【1 分鐘】
程式最基本的事：把資料存起來，之後拿來用。
-->

---

<div class="page-title"><div class="pt-icon">📦</div><div><h2>變數：不用宣告型態</h2><div class="pt-sub">C++ 的變數是盒子，Python 的變數是貼在資料上的標籤</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">variables.py</div></div>

```python
# C++：int age = 15;
age = 15
age = age + 1
age += 1          # 可以
# age++           # 錯誤：Python 沒有 ++

age = "十七歲"     # 可以！換成字串
print(age)        # 十七歲
```

</div>
  <div>
    <div class="grid grid-cols-2 gap-3">
      <div class="card"><h3>📦 C/C++</h3><p><code>int age</code> 是一個固定大小的盒子，只能放整數。</p></div>
      <div class="card"><h3>🏷️ Python</h3><p><code>age</code> 是標籤，可以改貼到任何型態的資料上。</p></div>
    </div>
    <div class="tip-box" style="margin-top:12px;"><div class="tip-icon">📏</div><div>命名規則和 C 一樣：英文、數字、底線，不能用數字開頭，大小寫不同。Python 習慣用 <code>snake_case</code>，例如 <code>total_price</code>。</div></div>
  </div>
</div>

<!--
【4 分鐘】
這叫「動態型態」：型態跟著資料走，不是跟著變數。方便，但也代表編譯器不會幫你擋下型態錯誤。
可以補充：Python 也能寫型態提示 age: int = 15，給人和工具看，執行時不會強制檢查。
-->

---

<div class="page-title"><div class="pt-icon">🔢</div><div><h2>基本資料型態</h2><div class="pt-sub">和 C/C++ 很像，但有幾個重要差異</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1.15fr 1fr;">
  <table class="cmp mini">
    <thead><tr><th>Python</th><th>C/C++ 對應</th><th>差異</th></tr></thead>
    <tbody>
      <tr><td><code>int</code></td><td><code>int</code>、<code>long long</code></td><td><b>沒有上限，不會溢位</b></td></tr>
      <tr><td><code>float</code></td><td><code>double</code></td><td>精度相同，沒有 float/double 之分</td></tr>
      <tr><td><code>str</code></td><td><code>std::string</code></td><td>沒有 <code>char</code>，一個字也是字串；單雙引號都可以</td></tr>
      <tr><td><code>bool</code></td><td><code>bool</code></td><td><code>True</code>、<code>False</code> 開頭大寫</td></tr>
      <tr><td><code>None</code></td><td><code>nullptr</code></td><td>代表「沒有值」</td></tr>
    </tbody>
  </table>
<div class="code-window">
<div class="cw-bar"><div class="cw-title">types.py</div></div>

```python
print(type(15))       # int
print(type("a"))      # str，不是 char
print(2 ** 100)       # 不會溢位
# 1267650600228229401496703205376
print(0.1 + 0.2)      # 和 double 一樣
# 0.30000000000000004
```

</div>
</div>

<div class="tip-box" style="margin-top:14px;"><div class="tip-icon">⚠️</div><div><code>15</code> 是數字，<code>"15"</code> 是字串。用 <code>type()</code> 隨時查看資料的型態。</div></div>

<!--
【4 分鐘】
type(15) 實際印出的是 class 'int'，投影片簡寫為 int。
C++ 的 int 最大約 21 億，超過就溢位；Python 的 int 會自動變大，競賽寫大數運算很方便，代價是比較慢。
問學員：電話號碼要存成 int 還是 str？答案是 str，因為開頭的 0 不能消失，也不會拿來做加減。
-->

---

<div class="page-title"><div class="pt-icon">🔄</div><div><h2>型態轉換</h2><div class="pt-sub">input() 讀到的一定是字串，要計算就先轉換</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">convert.py</div></div>

```python
age = input("你幾歲？")   # 輸入 15
print(type(age))          # str

age = int(age)            # 轉成整數
print(age + 1)            # 16
```

</div>
  <table class="cmp">
    <thead><tr><th>Python</th><th>C++ 對應</th></tr></thead>
    <tbody>
      <tr><td><code>int("15")</code></td><td><code>stoi("15")</code></td></tr>
      <tr><td><code>float("1.5")</code></td><td><code>stod("1.5")</code></td></tr>
      <tr><td><code>str(15)</code></td><td><code>to_string(15)</code></td></tr>
      <tr><td><code>int(3.9)</code> → <code>3</code></td><td><code>(int)3.9</code></td></tr>
    </tbody>
  </table>
</div>

<div class="tip-box" style="margin-top:16px;"><div class="tip-icon">💥</div><div>Python <b>不會自動轉換</b>字串和數字：<code>"15" + 1</code> 直接出錯，不像 C 會把字元當數字算。<code>int("abc")</code> 也會出錯。</div></div>

<!--
【3 分鐘】
在 C 裡 '1' + 1 會得到 '2' 的字元碼，Python 不允許這種混用，這是好事。
下一個單元會看到這種錯誤的錯誤訊息。
-->

---

<div class="page-title"><div class="pt-icon">💬</div><div><h2>🤖 AI 協作：問出好問題</h2><div class="pt-sub">告訴 AI 你會什麼，它就能用你懂的方式解釋</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
  <div>
    <div class="grid grid-cols-2 gap-3">
      <div class="card"><h3>👤 背景</h3><p>我會 C/C++，剛學 Python</p></div>
      <div class="card"><h3>🎯 目標</h3><p>我想知道…／我想做到…</p></div>
      <div class="card"><h3>🚧 限制</h3><p>只用今天學過的語法</p></div>
      <div class="card"><h3>📋 格式</h3><p>用 C++ 對照，再舉一個例子</p></div>
    </div>
  </div>
  <div class="chat">
    <div class="me"><div class="who">❌ 太模糊</div>Python 變數怎麼用</div>
    <div class="me"><div class="who">✅ 清楚</div>我會 C++，剛學 Python。請用 C++ 對照，解釋為什麼 Python 的變數不用宣告型態，並說明這樣有什麼缺點。請簡短回答。</div>
  </div>
</div>

<div class="tip-box" style="margin-top:14px;"><div class="tip-icon">✍️</div><div><b>練習：</b>用四個要素問 AI「為什麼 Python 的 <code>int</code> 不會溢位？」再用 <code>2 ** 100</code> 驗證它說的對不對。</div></div>

<!--
【3 分鐘】
重點：說出自己的背景是最有效的提問技巧之一。同一個問題，對初學者和對會 C++ 的人，好的解釋方式完全不同。
請兩三位學員念出自己的問題和 AI 的回答。提醒原則 2：AI 的解釋要用程式驗證。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">03</div>
  <h2>數學運算與字串操作</h2>
  <div class="sec-sub">運算子 · 字串方法 · f-string · 錯誤訊息</div>
</div>

<!--
【1 分鐘】
-->

---

<div class="page-title"><div class="pt-icon">➗</div><div><h2>數學運算</h2><div class="pt-sub">大部分和 C 一樣，但除法要特別小心</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1.2fr 1fr;">
  <table class="cmp">
    <thead><tr><th>運算</th><th>Python</th><th>C/C++</th></tr></thead>
    <tbody>
      <tr><td><code>7 / 2</code></td><td><code>3.5</code> 一律小數</td><td><code>3</code></td></tr>
      <tr><td><code>7 // 2</code></td><td><code>3</code> 整數除法</td><td>沒有這個符號</td></tr>
      <tr><td><code>-7 // 2</code></td><td><code>-4</code> 往下取整</td><td><code>-7 / 2</code> 是 <code>-3</code></td></tr>
      <tr><td><code>-7 % 2</code></td><td><code>1</code></td><td><code>-1</code></td></tr>
      <tr><td><code>2 ** 10</code></td><td><code>1024</code></td><td><code>pow(2, 10)</code></td></tr>
      <tr><td><code>i += 1</code></td><td>可以</td><td>Python 沒有 <code>i++</code></td></tr>
    </tbody>
  </table>
<div class="code-window">
<div class="cw-bar"><div class="cw-title">math_demo.py</div></div>

```python
price = 120
count = 3
total = price * count
print(total)             # 360

print(total / count)     # 120.0
print(total // count)    # 120
print(round(10 / 3, 2))  # 3.33
```

</div>
</div>

<div class="tip-box" style="margin-top:14px;"><div class="tip-icon">⚠️</div><div>把 C 程式改寫成 Python 時最常出錯的地方：<b>要整數就用 <code>//</code></b>，而且負數的 <code>//</code>、<code>%</code> 結果和 C 不同。</div></div>

<!--
【4 分鐘】
Python 的 // 是往負無限大取整（floor），C 是往 0 截斷，所以負數結果不同；% 的結果則跟著除數的正負號。
120 / 3 也會得到 120.0，是小數。需要整數時用 // 或 int()。
-->

---

<div class="page-title"><div class="pt-icon">🔤</div><div><h2>字串操作</h2><div class="pt-sub">像 std::string，但多了負數索引和切片</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1fr 1.1fr;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">string_demo.py</div></div>

```python
word = "Python"

print(word + "!")      # Python!
print(word * 2)        # PythonPython
print(len(word))       # 6
print(word[0])         # P
print(word[-1])        # n
print(word[:2])        # Py
print(word.upper())    # PYTHON
print(" hi ".strip())  # hi
```

</div>
  <div>
    <table class="cmp mini">
      <thead><tr><th>Python</th><th>C++ 對應</th></tr></thead>
      <tbody>
        <tr><td><code>len(s)</code></td><td><code>s.size()</code></td></tr>
        <tr><td><code>s[0]</code></td><td><code>s[0]</code>，但取到的是字串</td></tr>
        <tr><td><code>s[-1]</code> 最後一個字</td><td><code>s.back()</code></td></tr>
        <tr><td><code>s[:2]</code> 前 2 個字</td><td><code>s.substr(0, 2)</code></td></tr>
        <tr><td><code>s * 2</code> 重複</td><td>要自己寫迴圈</td></tr>
        <tr><td><code>s.upper()</code></td><td>對每個字元 <code>toupper</code></td></tr>
        <tr><td><code>s.strip()</code></td><td>沒有內建</td></tr>
      </tbody>
    </table>
    <div class="tip-box" style="margin-top:12px;"><div class="tip-icon">🔒</div><div>Python 字串<b>不能修改</b>：<code>word[0] = "J"</code> 會出錯，要建立新字串。</div></div>
  </div>
</div>

<!--
【4 分鐘】
.strip() 很實用：使用者輸入常常不小心多打空白。
字串不可修改（immutable），像 C++ 的 const string。要改就產生新字串，例如 "J" + word[1:]。
-->

---

<div class="page-title"><div class="pt-icon">🧵</div><div><h2>f-string：Python 的 printf</h2><div class="pt-sub">字串前面加 f，變數寫在大括號裡</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1.4fr 1fr;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">fstring.py</div></div>

```python
name = "小明"
total = 120 * 3
avg = 87.456

# C：printf("%s要付 %d 元\n", name, total);
print(f"{name}要付 {total} 元")
# C：printf("%.2f\n", avg);
print(f"{avg:.2f}")
# C：printf("%5d|\n", total);
print(f"{total:5d}|")
```

</div>
<div class="code-window">
<div class="cw-bar"><div class="cw-title">執行結果</div></div>
<pre class="out">小明要付 360 元
87.46
  360|</pre>
</div>
</div>

<div class="tip-box" style="margin-top:16px;"><div class="tip-icon">🔁</div><div>冒號後面的格式碼和 printf 幾乎一樣：<code>:.2f</code> 小數兩位、<code>:5d</code> 寬度 5。不用對應參數順序，也不用加換行。</div></div>

<!--
【3 分鐘】
大括號裡也可以放運算式，例如 f"{120 * 3}"。之後的輸出一律建議用 f-string。
補充：print 可以一次印多個值，print(a, b) 中間自動加空白；print(x, end="") 可以不換行。
-->

---

<div class="page-title"><div class="pt-icon">🚨</div><div><h2>看懂錯誤訊息</h2><div class="pt-sub">紅字不可怕，它在告訴你哪裡出錯</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">age.py</div></div>

```python
age = input("你幾歲？")
print(age + 1)
```

</div>
<div class="code-window">
<div class="cw-bar"><div class="cw-title">執行結果</div></div>
<pre class="out">Traceback (most recent call last):
  File "age.py", line <b>2</b>, in &lt;module&gt;
<span class="err">TypeError: can only concatenate str
(not "int") to str</span></pre>
</div>
</div>

<div class="grid grid-cols-3 gap-4" style="margin-top:16px;">
  <div class="card"><h3>1. 先看最後一行</h3><p>錯誤種類和原因：<code>TypeError</code> 型態錯誤</p></div>
  <div class="card"><h3>2. 再找行號</h3><p><code>line 2</code>，問題在第 2 行</p></div>
  <div class="card"><h3>3. 回到程式碼</h3><p>字串 <code>age</code> 不能和數字 <code>1</code> 相加</p></div>
</div>

<div class="tip-box" style="margin-top:14px;"><div class="tip-icon">⚠️</div><div>這種錯誤在 C++ <b>編譯時</b>就會被擋下；Python 要<b>執行到那一行</b>才發現，所以每個分支都要測到。</div></div>

<!--
【3 分鐘】
常見錯誤：SyntaxError 語法寫錯、NameError 名稱打錯或還沒定義、TypeError 型態不對、IndentationError 縮排錯誤、ValueError 值不對（例如 int("abc")）。
-->

---

<div class="page-title"><div class="pt-icon">🔍</div><div><h2>🤖 AI 協作：先猜再問</h2><div class="pt-sub">自己先想，再請 AI 確認，學得最快</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
  <ol class="num-list tight">
    <li><span><b>自己猜：</b>看錯誤訊息，寫下你覺得錯在哪裡</span></li>
    <li><span><b>貼給 AI：</b>貼上<b>程式碼和完整錯誤訊息</b>，加上你的猜測</span></li>
    <li><span><b>要求只給提示：</b>請它先不要直接給答案</span></li>
    <li><span><b>自己修好</b>，執行確認</span></li>
  </ol>
  <div class="chat">
    <div class="me"><div class="who">你</div>這段程式在第 2 行出現 TypeError（附上程式與錯誤訊息）。我猜是 age 是字串，對嗎？請只給我提示，不要直接給答案。</div>
    <div class="ai"><div class="who">AI</div>你猜對了方向！想想看：要把字串變成整數，可以用哪個函式？</div>
  </div>
</div>

<div class="tip-box" style="margin-top:14px;"><div class="tip-icon">✍️</div><div><b>練習：</b>用這個方法修好 <code>age.py</code>，讓它印出「明年你就 16 歲了」。</div></div>

<!--
【5 分鐘】
重點：只貼「出錯了」，AI 只能猜；貼上程式碼和完整錯誤訊息，它才看得到問題。
要求「只給提示」可以避免被直接餵答案，這是用 AI 學習最有效的方式。
參考答案：print(f"明年你就 {int(age) + 1} 歲了")
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">04</div>
  <h2>條件判斷</h2>
  <div class="sec-sub">if · elif · else · 比較運算 · and / or / not</div>
</div>

<!--
【1 分鐘】
讓程式根據情況做不同的事。
-->

---

<div class="page-title"><div class="pt-icon">🔀</div><div><h2>if / elif / else</h2><div class="pt-sub">C：if (x &gt; 0) { … } else if … → Python：if x &gt; 0: … elif …</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1.1fr 1fr;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">weather.py</div></div>

```python
temp = int(input("今天幾度？"))

if temp >= 30:
    print("好熱，記得喝水")
elif temp >= 20:
    print("天氣舒服")
else:
    print("有點冷，穿外套")

print("祝你有美好的一天")
```

</div>
  <div>
    <ul class="check-list">
      <li><span class="ck">1</span><span>由上往下檢查，<b>第一個成立</b>的區塊會執行，其他跳過</span></li>
      <li><span class="ck">2</span><span><code>elif</code> 就是 C 的 <code>else if</code></span></li>
      <li><span class="ck">3</span><span>條件<b>不用小括號</b>，後面要加<b>冒號</b> <code>:</code></span></li>
      <li><span class="ck">4</span><span>用<b>縮排</b>取代大括號 <code>{ }</code></span></li>
    </ul>
  </div>
</div>

<!--
【4 分鐘】
請學員輸入 35、25、10 各執行一次。問：輸入 30 會印出什麼？只會印「好熱」，因為第一個成立後就不會再檢查。
-->

---

<div class="page-title"><div class="pt-icon">⚖️</div><div><h2>比較與邏輯運算</h2><div class="pt-sub">比較符號和 C 一樣，邏輯運算改用英文單字</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
  <table class="cmp">
    <thead><tr><th>Python</th><th>C/C++</th></tr></thead>
    <tbody>
      <tr><td><code>== != &gt; &lt; &gt;= &lt;=</code></td><td>相同</td></tr>
      <tr><td><code>and</code></td><td><code>&amp;&amp;</code></td></tr>
      <tr><td><code>or</code></td><td><code>||</code></td></tr>
      <tr><td><code>not</code></td><td><code>!</code></td></tr>
      <tr><td><code>True</code> / <code>False</code></td><td><code>true</code> / <code>false</code></td></tr>
      <tr><td><code>0 &lt;= x &lt;= 100</code></td><td><code>0 &lt;= x &amp;&amp; x &lt;= 100</code></td></tr>
    </tbody>
  </table>
<div class="code-window">
<div class="cw-bar"><div class="cw-title">ticket.py</div></div>

```python
age = 15
is_student = True

if age < 12 or age >= 65:
    print("優待票")
elif is_student and 12 <= age < 18:
    print("學生票")
else:
    print("全票")
```

</div>
</div>

<div class="tip-box" style="margin-top:14px;"><div class="tip-icon">⚠️</div><div>連續比較 <code>0 &lt;= x &lt;= 100</code> 在 Python 是對的；在 C 會先算出 0 或 1 再比較，永遠成立。另外 <code>if x = 5:</code> 在 Python 是語法錯誤，不會像 C 一樣默默通過。</div></div>

<!--
【3 分鐘】
連續比較是 Python 好用的地方，但反過來把這種寫法帶回 C 會出 bug，提醒學員注意。
-->

---

<div class="page-title"><div class="pt-icon">↔️</div><div><h2>縮排很重要</h2><div class="pt-sub">在 C 裡縮排只是好看；在 Python，縮排就是大括號</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">✅ 正確：兩行都在 if 裡</div></div>

```python
if score >= 60:
    print("及格")
    print("恭喜！")
```

</div>
<div class="code-window">
<div class="cw-bar"><div class="cw-title">❌ 第三行沒縮排，一定會印出</div></div>

```python
if score >= 60:
    print("及格")
print("恭喜！")
```

</div>
</div>

<div class="tip-box" style="margin-top:16px;"><div class="tip-icon">⌨️</div><div>統一用 <b>4 個空白</b>縮排，在 VS Code 按 <b>Tab</b> 就會自動插入。縮排不一致會出現 <code>IndentationError</code>。</div></div>

<!--
【2 分鐘】
右邊的情況就像 C 寫 if (score >= 60) 後面沒加大括號，只有第一行屬於 if。Python 用縮排直接表達，看起來就是實際的結構。
右邊的程式不會出錯，但結果不對：不及格也會印「恭喜！」。這種「能跑但錯」的 bug 最難發現。
-->

---

<div class="page-title"><div class="pt-icon">🥊</div><div><h2>🤖 挑戰 AI：這段程式對嗎？</h2><div class="pt-sub">AI 寫的成績程式，能跑，但不一定對</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
  <div>
    <div class="card"><h3>📋 需求</h3><p>90 分以上 A、80 分以上 B、60 分以上 C，其他不及格。</p></div>
<div class="code-window" style="margin-top:12px;">
<div class="cw-bar"><div class="cw-title">AI 給的程式</div></div>

```python
score = int(input("分數："))
if score > 90:
    print("A")
elif score > 80:
    print("B")
elif score > 60:
    print("C")
else:
    print("不及格")
```

</div>
  </div>
  <div>
    <table class="cmp mini">
      <thead><tr><th>輸入</th><th>應該是</th><th>實際</th></tr></thead>
      <tbody>
        <tr><td><code>95</code></td><td>A</td><td>？</td></tr>
        <tr><td><code>90</code></td><td>A</td><td>？</td></tr>
        <tr><td><code>60</code></td><td>C</td><td>？</td></tr>
        <tr><td><code>150</code></td><td>？</td><td>？</td></tr>
      </tbody>
    </table>
    <div class="tip-box" style="margin-top:12px;" v-click><div class="tip-icon">🎯</div><div>90 印出 B、60 印出不及格：<b>邊界值</b>寫錯了，<code>&gt;</code> 要改成 <code>&gt;=</code>。150 分也該提示「分數不合理」。</div></div>
  </div>
</div>

<!--
【5 分鐘】
請學員把程式打進去，用表格的輸入逐一測試，填寫實際結果，再按一下顯示答案。
重點：只測 95 這種「正常」的數字會覺得沒問題。要測剛好在邊界上的值，以及不合理的輸入。
接著讓學員把發現回報給 AI：「90 分應該是 A，但你的程式印出 B，請修正，並處理 0 到 100 以外的分數」，再測一次 AI 修正後的版本。
-->

---

<div class="page-title"><div class="pt-icon">🧰</div><div><h2>挑戰 AI 的常用問法</h2><div class="pt-sub">不要只問「對不對」，要問得具體</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-4" style="margin-top:10px;">
  <div class="card"><h3>🧪 要求測試</h3><p>「請列出 5 組測試輸入，包含<b>邊界值</b>和不合理的值。」</p></div>
  <div class="card"><h3>🪞 指出矛盾</h3><p>「你說 90 分是 A，但我執行後印出 B，為什麼？」</p></div>
  <div class="card"><h3>❓ 追問原因</h3><p>「這裡為什麼用 <code>&gt;</code> 而不是 <code>&gt;=</code>？」</p></div>
  <div class="card"><h3>🔁 要求更簡單</h3><p>「有沒有初學者比較看得懂的寫法？」</p></div>
</div>

<div class="tip-box" style="margin-top:16px;"><div class="tip-icon">⚠️</div><div>AI 有時會為了附和你而改錯。被你質疑時它立刻道歉並修改，也要<b>再執行一次</b>確認。</div></div>

<!--
【5 分鐘】
示範：故意對 AI 說錯誤的話，例如「60 分應該是不及格吧？」，看它會不會順著你改。讓學員知道 AI 不是裁判，執行結果才是。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">05</div>
  <h2>迴圈</h2>
  <div class="sec-sub">for · range · while · break · continue</div>
</div>

<!--
【1 分鐘】
讓程式重複做同一件事。
-->

---

<div class="page-title"><div class="pt-icon">🔁</div><div><h2>for 迴圈</h2><div class="pt-sub">Python 的 for 是 C++11 的範圍 for，用 range() 產生數字</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">for_demo.py</div></div>

```python
# C++：for (int i = 0; i < 5; i++)
for i in range(5):
    print(i)              # 0 1 2 3 4

# C++：for (int i = 10; i > 0; i -= 2)
for i in range(10, 0, -2):
    print(i)              # 10 8 6 4 2

# C++11：for (char ch : s)
for ch in "Hi!":
    print(ch)
```

</div>
  <div>
    <table class="cmp">
      <thead><tr><th>寫法</th><th>產生的數字</th></tr></thead>
      <tbody>
        <tr><td><code>range(5)</code></td><td>0、1、2、3、4</td></tr>
        <tr><td><code>range(1, 6)</code></td><td>1、2、3、4、5</td></tr>
        <tr><td><code>range(0, 10, 2)</code></td><td>0、2、4、6、8</td></tr>
      </tbody>
    </table>
    <div class="tip-box" style="margin-top:14px;"><div class="tip-icon">💡</div><div><code>range(起點, 終點, 間隔)</code> 不包含終點，就像 C 的 <code>i &lt; 終點</code>。</div></div>
  </div>
</div>

<!--
【5 分鐘】
C 的三段式 for 在 Python 不存在，都改用 for ... in。
補充：1 加到 100 可以寫成 sum(range(1, 101))，結果是 5050。
-->

---

<div class="page-title"><div class="pt-icon">♾️</div><div><h2>while 迴圈</h2><div class="pt-sub">和 C 一樣：條件成立就一直重複</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">guess.py</div></div>

```python
secret = 7
guess = 0

while guess != secret:
    guess = int(input("猜 1～10："))
    if guess > secret:
        print("太大了")
    elif guess < secret:
        print("太小了")

print("答對了！")
```

</div>
  <div>
    <table class="cmp mini">
      <thead><tr><th>C/C++</th><th>Python</th></tr></thead>
      <tbody>
        <tr><td><code>while (x) { }</code></td><td><code>while x:</code></td></tr>
        <tr><td><code>break</code>、<code>continue</code></td><td>相同</td></tr>
        <tr><td><code>do { } while (x);</code></td><td>沒有，改用 <code>while True</code> + <code>break</code></td></tr>
      </tbody>
    </table>
    <div class="tip-box" style="margin-top:14px;"><div class="tip-icon">🛑</div><div><b>無窮迴圈：</b>在終端機按 <b>Ctrl + C</b> 強制結束。</div></div>
  </div>
</div>

<!--
【4 分鐘】
請學員執行猜數字。問：如果忘了在迴圈裡重新 input，會發生什麼事？會無限印出「太小了」，示範 Ctrl + C 停止。
-->

---

<div class="page-title"><div class="pt-icon">🔁</div><div><h2>🤖 AI 協作：請 AI 翻譯 C++ 程式</h2><div class="pt-sub">逐字翻譯能跑，但不一定是好的 Python</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
  <div>
<div class="code-window">
<div class="cw-bar"><div class="cw-title">odd_sum.cpp：加總奇數</div></div>

```cpp
int nums[] = {3, 8, 5, 12, 7};
int total = 0;
for (int i = 0; i < 5; i++) {
    if (nums[i] % 2 == 0) continue;
    total += nums[i];
}
cout << total << endl;   // 15
```

</div>
    <ol class="num-list tight" style="margin-top:12px;">
      <li><span>請 AI 翻譯成 Python，<b>執行</b>確認也是 15</span></li>
      <li><span>追問：「這是 Pythonic 的寫法嗎？不要用 <code>range(len(...))</code>」</span></li>
      <li><span>比較兩個版本，說出差在哪裡</span></li>
    </ol>
  </div>
  <div>
<div class="code-window" v-click>
<div class="cw-bar"><div class="cw-title">Pythonic 的寫法</div></div>

```python
nums = [3, 8, 5, 12, 7]
total = 0
for n in nums:
    if n % 2 == 0:
        continue
    total += n
print(total)   # 15
```

</div>
    <div class="tip-box" style="margin-top:12px;" v-click><div class="tip-icon">🎯</div><div>逐字翻譯常留下 C 的習慣：用索引走訪、寫死長度 5。Python 直接走訪元素，長度變了也不用改。</div></div>
  </div>
</div>

<!--
【5 分鐘】
AI 第一次翻譯常會寫成 for i in range(len(nums))，能跑但不是慣用寫法。學會追問「有沒有更 Pythonic 的寫法」。
進階：sum(n for n in nums if n % 2 == 1) 一行就能完成，但初學階段先求看得懂。
提醒：翻譯後一定要用同樣的輸入比對兩個版本的輸出。做完後進入休息。
-->

---
layout: center
class: break-slide
---

<div class="break-icon">☕</div>
<h1>休息 10 分鐘</h1>
<p>接下來：用 List 和 Dictionary 管理資料</p>

<!--
【10 分鐘】
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">06</div>
  <h2>List 與 Dictionary</h2>
  <div class="sec-sub">清單 · 字典 · 用資料結構整理資料</div>
</div>

<!--
【1 分鐘】
一個變數只能存一個值；要存一整份活動清單，就需要資料結構。
-->

---

<div class="page-title"><div class="pt-icon">📋</div><div><h2>List：像 vector 的清單</h2><div class="pt-sub">用中括號，長度可以變，編號從 0 開始</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1.1fr 1fr;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">list_demo.py</div></div>

```python
foods = ["拉麵", "壽司", "披薩"]

foods.append("咖哩")   # 加到最後
foods[1] = "炒飯"      # 修改第 1 項
foods.remove("披薩")   # 依內容刪除
del foods[0]          # 依編號刪除

print(foods)          # ['炒飯', '咖哩']

for food in foods:
    print(f"我喜歡{food}")
```

</div>
  <table class="cmp mini">
    <thead><tr><th>動作</th><th>Python</th><th>C++ vector</th></tr></thead>
    <tbody>
      <tr><td>新增</td><td><code>.append(x)</code></td><td><code>.push_back(x)</code></td></tr>
      <tr><td>查看</td><td><code>a[i]</code></td><td><code>a[i]</code></td></tr>
      <tr><td>修改</td><td><code>a[i] = x</code></td><td><code>a[i] = x</code></td></tr>
      <tr><td>刪除</td><td><code>.remove(x)</code>、<code>del a[i]</code>、<code>.pop(i)</code></td><td><code>.erase(…)</code></td></tr>
      <tr><td>數量</td><td><code>len(a)</code></td><td><code>.size()</code></td></tr>
      <tr><td>是否存在</td><td><code>x in a</code></td><td><code>find(…)</code></td></tr>
    </tbody>
  </table>
</div>

<!--
【3 分鐘】
新增、查看、修改、刪除正好對應第一堂課的 CRUD。今天的實作就是用這四個動作管理活動。
和 vector 不同：同一個 list 可以放不同型態的資料，例如 [1, "a", True]，但實務上通常放同一種。
-->


---

<div class="page-title"><div class="pt-icon">🪤</div><div><h2>C/C++ 背景要注意的兩件事</h2><div class="pt-sub">變數是參考，而且有邊界檢查</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">trap.py</div></div>

```python
a = [1, 2, 3]
b = a            # 不是複製！
b.append(4)
print(a)         # [1, 2, 3, 4]

c = a.copy()     # 這才是複製
c.append(5)
print(a)         # [1, 2, 3, 4]

print(a[10])     # IndexError
```

</div>
  <div>
    <div class="card"><h3>🔗 b = a 不會複製</h3><p>像 C++ 的參考 <code>auto&amp; b = a;</code>：兩個名字指向<b>同一個</b> list。C++ 的 <code>vector b = a;</code> 會複製，Python 不會。</p></div>
    <div class="card" style="margin-top:12px;"><h3>🛡️ 超出範圍會報錯</h3><p>C 陣列越界是未定義行為，可能讀到亂碼；Python 直接拋出 <code>IndexError</code>，比較好除錯。</p></div>
  </div>
</div>

<!--
【2 分鐘】
這是 C/C++ 背景最容易踩的坑。下一個單元的函式也一樣：把 list 傳進函式並修改，外面的 list 也會跟著變。
-->

---

<div class="page-title"><div class="pt-icon">📖</div><div><h2>Dictionary：像 unordered_map</h2><div class="pt-sub">用大括號，每一筆是「鍵: 值」</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">dict_demo.py</div></div>

```python
event = {
    "name": "冬季營",
    "date": "2027-01-20",
    "people": 30,
}

print(event["name"])      # 冬季營
event["people"] = 32      # 修改
event["place"] = "台北"   # 新增
del event["date"]         # 刪除

for key, value in event.items():
    print(key, value)
```

</div>
  <div>
    <table class="cmp mini">
      <thead><tr><th></th><th>List</th><th>Dictionary</th></tr></thead>
      <tbody>
        <tr><td>C++ 類似</td><td><code>vector</code></td><td><code>unordered_map</code></td></tr>
        <tr><td>符號</td><td><code>[ ]</code></td><td><code>{ }</code></td></tr>
        <tr><td>找資料</td><td>用編號 <code>[0]</code></td><td>用鍵 <code>["name"]</code></td></tr>
        <tr><td>適合</td><td>同一類的很多筆</td><td>一筆資料的各個欄位</td></tr>
      </tbody>
    </table>
    <div class="tip-box" style="margin-top:14px;"><div class="tip-icon">⚠️</div><div>查不存在的鍵會出現 <code>KeyError</code>，不像 C++ 的 <code>map[key]</code> 會自動新增。安全的查法：<code>event.get("place")</code>。</div></div>
  </div>
</div>

<!--
【4 分鐘】
值可以是不同型態，所以 dictionary 常被當成 C 的 struct 使用。長得也很像第一堂課的 JSON，後端常用 Dictionary 處理 API 資料。
event.get 找不到時回傳 None，也可以給預設值 event.get("place", "未定")。
-->

---

<div class="page-title"><div class="pt-icon">🗂️</div><div><h2>List 裡放 Dictionary</h2><div class="pt-sub">最常見的資料格式：很多筆資料，每筆有好幾個欄位</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1.5fr 1fr;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">events.py</div></div>

```python
events = [
    {"name": "迎新", "date": "01-20"},
    {"name": "爬山", "date": "01-21"},
]

events.append({"name": "成果發表", "date": "01-24"})

for i, e in enumerate(events, start=1):
    print(f"{i}. {e['name']}（{e['date']}）")
```

</div>
<div class="code-window">
<div class="cw-bar"><div class="cw-title">執行結果</div></div>
<pre class="out">1. 迎新（01-20）
2. 爬山（01-21）
3. 成果發表（01-24）</pre>
</div>
</div>

<div class="tip-box" style="margin-top:16px;"><div class="tip-icon">💡</div><div>就像 C++ 的 <code>vector&lt;Event&gt;</code>，每個 dictionary 就是一個 struct。<code>enumerate()</code> 同時取得「第幾筆」和「資料」。f-string 外面用雙引號，裡面的鍵就用單引號 <code>e['name']</code>。</div></div>

<!--
【5 分鐘】
這就是今天活動管理程式的資料格式。events[1]["name"] 會是什麼？爬山。
-->

---

<div class="page-title"><div class="pt-icon">🧪</div><div><h2>🤖 AI 協作：請 AI 產生測試資料</h2><div class="pt-sub">AI 很擅長做「假資料」，但格式要你檢查</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
  <div class="chat">
    <div class="me"><div class="who">你</div>請用 Python 產生一個 list，裡面有 5 個活動的 dictionary。每個都要有 <code>name</code>、<code>date</code>、<code>place</code> 三個鍵，日期格式是 YYYY-MM-DD。只要給我程式碼。</div>
  </div>
  <div>
    <ul class="check-list">
      <li><span class="ck">✓</span><span>是不是剛好 5 筆？</span></li>
      <li><span class="ck">✓</span><span>每一筆的<b>鍵名稱都一樣</b>嗎？</span></li>
      <li><span class="ck">✓</span><span>日期格式正確，而且是真的日期嗎？</span></li>
      <li><span class="ck">✓</span><span>貼進 VS Code 能執行嗎？</span></li>
    </ul>
  </div>
</div>

<div class="tip-box" style="margin-top:14px;"><div class="tip-icon">✍️</div><div><b>練習：</b>把 AI 產生的資料貼進程式，用 for 迴圈印出「日期 地點：活動名稱」，再用 <code>.append()</code> 自己加一筆。</div></div>

<!--
【5 分鐘】
常見問題：AI 偶爾會出現 2 月 30 日這種不存在的日期，或某一筆把 place 寫成 location。讓學員養成檢查格式的習慣。
提醒原則 3：測試資料用假的就好，不要放真實的個人資料。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">07</div>
  <h2>Function 函式</h2>
  <div class="sec-sub">def · 參數 · return · 為什麼要用函式</div>
</div>

<!--
【1 分鐘】
-->

---

<div class="page-title"><div class="pt-icon">🧩</div><div><h2>定義與呼叫函式</h2><div class="pt-sub">C：int add(int a, int b) → Python：def add(a, b)</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1.1fr 1fr;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">func_demo.py</div></div>

```python
# 定義：還不會執行
def greet(name):
    print(f"你好，{name}！")

# 呼叫：這時才執行
greet("小明")
greet("小美")

# 有回傳值的函式
def add(a, b):
    return a + b

result = add(3, 5)
print(result)   # 8
```

</div>
  <table class="cmp mini">
    <thead><tr><th>部分</th><th>說明</th></tr></thead>
    <tbody>
      <tr><td><code>def</code></td><td>定義函式，取代 C 的回傳型態</td></tr>
      <tr><td><code>(name)</code></td><td>參數<b>不用寫型態</b></td></tr>
      <tr><td><code>return</code></td><td>可以回傳任何型態</td></tr>
      <tr><td>沒有 <code>return</code></td><td>回傳 <code>None</code>，就像 <code>void</code></td></tr>
      <tr><td>呼叫前</td><td>要先定義，不需要宣告原型</td></tr>
    </tbody>
  </table>
</div>

<!--
【4 分鐘】
print 和 return 的差別：print 只是顯示在畫面上；return 把結果交還給呼叫的地方，可以存進變數繼續使用。
沒有寫 return 的函式會回傳 None。
-->

---

<div class="page-title"><div class="pt-icon">🎛️</div><div><h2>參數與預設值</h2><div class="pt-sub">同一個函式，傳入不同的值，得到不同的結果</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">price.py</div></div>

```python
def total_price(price, count=1, discount=1.0):
    return round(price * count * discount)

print(total_price(100))           # 100
print(total_price(100, 3))        # 300
print(total_price(100, 3, 0.9))   # 270
print(total_price(100, discount=0.8))  # 80
```

</div>
  <div>
    <ul class="check-list">
      <li><span class="ck">1</span><span><code>count=1</code> 是預設值，沒傳就用 1</span></li>
      <li><span class="ck">2</span><span>依順序傳入，或用<b>名稱=值</b>指定</span></li>
      <li><span class="ck">3</span><span>函式裡建立的變數，外面用不到</span></li>
      <li><span class="ck">4</span><span>傳 <b>list、dict</b> 進去修改，外面也會變（像 C++ 傳參考）；<code>int</code>、<code>str</code> 不會</span></li>
    </ul>
  </div>
</div>

<!--
【3 分鐘】
預設值的規則和 C++ 一樣，要放在參數的最後面。
第 4 點呼應 List 單元的 b = a：Python 傳的是物件的參考。int 和 str 不能修改，所以函式裡改了也只是指向新的值。
第 3 點是「區域變數」的概念，不用深入，知道函式裡的變數是它自己的即可。
-->

---

<div class="page-title"><div class="pt-icon">🏗️</div><div><h2>為什麼要用函式？</h2><div class="pt-sub">程式越寫越長，就要開始整理</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-3 gap-4" style="margin-top:10px;">
  <div class="card"><div class="card-icon tint-indigo">♻️</div><h3>重複使用</h3><p>寫一次，到處呼叫。要修改時只改一個地方。</p></div>
  <div class="card"><div class="card-icon tint-cyan">📚</div><h3>好讀</h3><p>看到 <code>add_event()</code> 就知道在做什麼，不用讀每一行。</p></div>
  <div class="card"><div class="card-icon tint-green">🧪</div><h3>好測試</h3><p>一次只檢查一個小功能，出錯時容易找到問題。</p></div>
</div>

<div class="tip-box" style="margin-top:16px;"><div class="tip-icon">🤖</div><div>這也是和 AI 協作的關鍵：<b>一次請 AI 寫一個小函式</b>，比一次要整個程式更容易檢查。</div></div>

<!--
【2 分鐘】
-->

---

<div class="page-title"><div class="pt-icon">🧐</div><div><h2>🤖 AI 寫、你審查</h2><div class="pt-sub">把自己當成老師，批改 AI 的作業</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
  <div>
    <div class="chat">
      <div class="me"><div class="who">你</div>請寫一個 Python 函式 <code>average(scores)</code>，傳入分數的 list，回傳平均分數。</div>
    </div>
<div class="code-window" style="margin-top:12px;">
<div class="cw-bar"><div class="cw-title">AI 可能給你的程式</div></div>

```python
def average(scores):
    return sum(scores) / len(scores)
```

</div>
  </div>
  <div>
    <div class="mini-label">審查清單</div>
    <ul class="check-list">
      <li><span class="ck">1</span><span><b>看得懂嗎？</b><code>sum()</code> 是什麼，自己查證</span></li>
      <li><span class="ck">2</span><span><b>符合需求嗎？</b>名稱、參數、回傳值</span></li>
      <li><span class="ck">3</span><span><b>測正常值：</b><code>average([80, 90])</code></span></li>
      <li><span class="ck">4</span><span><b>測特殊值：</b><code>average([])</code> 會怎樣？</span></li>
    </ul>
    <div class="tip-box" style="margin-top:10px;" v-click><div class="tip-icon">🎯</div><div>空的 list 會出現 <code>ZeroDivisionError</code>，因為除以 0。請 AI 改成「沒有分數時回傳 0」。</div></div>
  </div>
</div>

<!--
【4 分鐘】
請學員實際向 AI 要這個函式，AI 給的版本可能不同，用審查清單檢查即可。
重點：AI 寫的程式通常能處理「正常情況」，特殊情況要靠你想到。
-->

---

<div class="page-title"><div class="pt-icon">✍️</div><div><h2>練習：寫出三個函式</h2><div class="pt-sub">自己寫，寫完再請 AI 審查</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
  <ol class="num-list tight">
    <li><span><code>is_even(n)</code>：偶數回傳 <code>True</code>，奇數回傳 <code>False</code></span></li>
    <li><span><code>bmi(weight, height)</code>：回傳 BMI，四捨五入到小數 1 位（身高單位是公尺）</span></li>
    <li><span><code>count_long(words)</code>：回傳 list 裡超過 3 個字的詞有幾個</span></li>
  </ol>
<div class="code-window" v-click>
<div class="cw-bar"><div class="cw-title">參考答案</div></div>

```python
def is_even(n):
    return n % 2 == 0

def bmi(weight, height):
    return round(weight / height ** 2, 1)

def count_long(words):
    count = 0
    for w in words:
        if len(w) > 3:
            count += 1
    return count
```

</div>
</div>

<div class="tip-box" style="margin-top:14px;"><div class="tip-icon">🤖</div><div><b>請 AI 審查的問法：</b>「這是我寫的函式，請指出錯誤或可以改進的地方，但<b>不要直接重寫</b>。」</div></div>

<!--
【6 分鐘】
先讓學員自己寫，按一下顯示參考答案。完成的學員再請 AI 審查，看看 AI 提出哪些建議，討論是否合理。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">08</div>
  <h2>模組與套件</h2>
  <div class="sec-sub">import · 標準函式庫 · 自己的模組 · 第三方套件</div>
</div>

<!--
【1 分鐘】
不用每個功能都自己寫，別人寫好的程式可以直接拿來用。
-->

---

<div class="page-title"><div class="pt-icon">📥</div><div><h2>import：使用別人寫好的程式</h2><div class="pt-sub">像 #include，但模組名稱會變成命名空間</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">modules_demo.py</div></div>

```python
import random
from datetime import date

print(random.randint(1, 10))   # 1～10 隨機整數
print(random.choice(["剪刀", "石頭", "布"]))

print(date.today())            # 今天日期
```

</div>
  <table class="cmp mini">
    <thead><tr><th>內建模組</th><th>用途</th></tr></thead>
    <tbody>
      <tr><td><code>random</code></td><td>隨機數字、隨機挑選</td></tr>
      <tr><td><code>datetime</code></td><td>日期與時間</td></tr>
      <tr><td><code>math</code></td><td>數學函式，例如開根號</td></tr>
      <tr><td><code>json</code></td><td>讀寫 JSON 資料</td></tr>
      <tr><td><code>os</code></td><td>操作檔案和資料夾</td></tr>
    </tbody>
  </table>
</div>

<div class="tip-box" style="margin-top:14px;"><div class="tip-icon">🔁</div><div><code>import random</code> ≈ <code>#include</code>，用 <code>random.randint()</code> 就像 <code>std::sort()</code>；<code>from … import …</code> 就像 <code>using</code>。</div></div>

<div class="tip-box" style="margin-top:10px;"><div class="tip-icon">🎲</div><div>把猜數字的 <code>secret = 7</code> 改成 <code>random.randint(1, 10)</code>，每次的答案就不一樣了。</div></div>

<!--
【5 分鐘】
import random 之後要寫 random.randint；from datetime import date 則可以直接寫 date。
-->

---

<div class="page-title"><div class="pt-icon">🗃️</div><div><h2>自己的模組</h2><div class="pt-sub">每個 .py 檔都是一個模組，不需要 .h 標頭檔</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">tools.py</div></div>

```python
def is_even(n):
    return n % 2 == 0
```

</div>
<div class="code-window">
<div class="cw-bar"><div class="cw-title">main.py（放在同一個資料夾）</div></div>

```python
from tools import is_even

print(is_even(4))   # True
```

</div>
</div>

<div class="tip-box" style="margin-top:16px;"><div class="tip-icon">⚠️</div><div>檔名不要和內建模組相同，例如不要把自己的檔案取名為 <code>random.py</code>，否則 import 時會拿到你的檔案。</div></div>

<!--
【4 分鐘】
和 C 把程式拆成 .h 與 .c 不同，Python 不需要標頭檔，也不用另外編譯、連結。
程式變大時，把相關的函式放在同一個檔案，就像把衣服分類放進不同抽屜。
-->

---

<div class="page-title"><div class="pt-icon">🕵️</div><div><h2>🤖 查證：AI 會捏造套件</h2><div class="pt-sub">內建模組之外，還有幾十萬個第三方套件放在 PyPI</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
  <div>
    <div class="card"><h3>⚠️ 會發生什麼事？</h3><p>AI 有時會推薦<b>根本不存在</b>的套件名稱。有心人會搶先用這些名稱上傳<b>惡意套件</b>，等人安裝。</p></div>
    <div class="card" style="margin-top:12px;"><h3>📦 PyPI</h3><p><code>pypi.org</code> 是 Python 的官方套件庫，<code>pip</code> 就是從這裡下載。</p></div>
  </div>
  <div>
    <div class="mini-label">安裝前先查證</div>
    <ul class="check-list">
      <li><span class="ck">1</span><span>到 <code>pypi.org</code> 搜尋，名稱<b>一字不差</b></span></li>
      <li><span class="ck">2</span><span>看最近更新時間和說明是否完整</span></li>
      <li><span class="ck">3</span><span>有官方網站或 GitHub 原始碼</span></li>
      <li><span class="ck">4</span><span>不確定時問老師，或選大家常用的套件</span></li>
    </ul>
  </div>
</div>

<div class="tip-box" style="margin-top:14px;"><div class="tip-icon">✍️</div><div><b>練習：</b>問 AI「Python 用來發送 HTTP 請求最常用的套件是什麼？」然後到 PyPI 查證它說的套件。</div></div>

<!--
【5 分鐘】
這種攻擊有人稱為「套件名稱搶註」。拼錯一個字也可能裝到惡意套件，例如把 requests 打錯。
練習的答案通常是 requests，請學員在 PyPI 確認名稱、說明與原始碼連結。下一個單元會實際安裝它。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">09</div>
  <h2>虛擬環境 venv 與 pip</h2>
  <div class="sec-sub">每個專案一個獨立的工具箱</div>
</div>

<!--
【1 分鐘】
-->

---

<div class="page-title"><div class="pt-icon">🧳</div><div><h2>為什麼需要虛擬環境？</h2><div class="pt-sub">不同專案需要的套件版本可能不同</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:10px;">
  <div class="card"><h3>❌ 全部裝在電腦上</h3><p>專案 A 需要套件 1.0 版，專案 B 需要 2.0 版，只能裝一個，總有一個會壞。</p></div>
  <div class="card"><h3>✅ 每個專案一個 venv</h3><p>每個專案有自己的資料夾 <code>.venv</code>，裝在裡面的套件互不影響。</p></div>
</div>

<div class="flow" style="margin-top:20px;">
  <div class="step"><span class="s-icon">🏗️</span><div class="s-label">建立</div><div class="s-desc">python -m venv .venv</div></div>
  <div class="arrow">→</div>
  <div class="step"><span class="s-icon">🔌</span><div class="s-label">啟用</div><div class="s-desc">進入這個環境</div></div>
  <div class="arrow">→</div>
  <div class="step"><span class="s-icon">📦</span><div class="s-label">安裝</div><div class="s-desc">pip install 套件</div></div>
  <div class="arrow">→</div>
  <div class="step"><span class="s-icon">📝</span><div class="s-label">記錄</div><div class="s-desc">requirements.txt</div></div>
</div>

<div class="tip-box" style="margin-top:16px;"><div class="tip-icon">🔁</div><div>在 C/C++ 要自己下載函式庫、設定 include 路徑和連結；Python 用 <code>pip install</code> 一行安裝，venv 讓每個專案各自保存一份。</div></div>

<!--
【3 分鐘】
比喻：每個專案有自己的工具箱，不會拿錯別人的工具。
-->

---

<div class="page-title"><div class="pt-icon">⌨️</div><div><h2>建立、啟用與安裝</h2><div class="pt-sub">在專案資料夾的終端機執行</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">終端機</div></div>

```bash
# 1. 建立（macOS 用 python3）
python -m venv .venv

# 2. 啟用：Windows
.venv\Scripts\activate
# 2. 啟用：macOS
source .venv/bin/activate

# 3. 安裝套件
pip install requests

# 4. 記錄用到的套件
pip freeze > requirements.txt
```

</div>
  <div>
    <ul class="check-list">
      <li><span class="ck">✓</span><span>啟用後，終端機前面會出現 <code>(.venv)</code></span></li>
      <li><span class="ck">✓</span><span><code>deactivate</code> 離開虛擬環境</span></li>
      <li><span class="ck">✓</span><span>別人拿到專案：<code>pip install -r requirements.txt</code></span></li>
      <li><span class="ck">✓</span><span><code>.venv</code> 不要上傳 GitHub，寫進 <code>.gitignore</code></span></li>
    </ul>
  </div>
</div>

<!--
【5 分鐘】
Windows PowerShell 若出現「已停用指令碼執行」，可以先執行 Set-ExecutionPolicy -Scope CurrentUser RemoteSigned，或在 VS Code 終端機改用命令提示字元。
VS Code 通常會跳出「偵測到新環境，是否使用」，選是即可。
安裝 requests 後可以示範：import requests，抓取一個公開 API 的 JSON。
-->

---

<div class="page-title"><div class="pt-icon">📚</div><div><h2>🤖 AI 協作：對照官方文件</h2><div class="pt-sub">AI 的知識可能過時，指令也可能不適合你的電腦</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
  <div class="chat">
    <div class="me"><div class="who">你</div>我用 <b>Windows</b>，在 <b>VS Code 的 PowerShell</b> 終端機。請告訴我啟用 venv 的指令，並附上 Python 官方文件的出處。</div>
    <div class="ai"><div class="who">AI</div>…請參考 docs.python.org 的 venv 說明…</div>
  </div>
  <ul class="check-list">
    <li><span class="ck">1</span><span><b>說清楚環境：</b>作業系統、終端機、Python 版本</span></li>
    <li><span class="ck">2</span><span><b>要求出處，並且點開確認：</b>官方文件（docs.python.org）優先</span></li>
    <li><span class="ck">3</span><span><b>不懂的指令不要執行</b>，特別是刪除檔案或修改系統設定的</span></li>
  </ul>
</div>

<div class="tip-box" style="margin-top:14px;"><div class="tip-icon">✍️</div><div><b>練習：</b>在 <code>python-day3</code> 建立並啟用 venv，安裝 <code>requests</code>，再用 <code>pip list</code> 確認。</div></div>

<!--
【6 分鐘】
AI 可能給出不存在的網址當出處，所以一定要點開確認。
同一個問題，Windows 和 macOS 的答案不同，沒說清楚環境，AI 只能猜。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">10</div>
  <h2>綜合練習：活動資料管理程式</h2>
  <div class="sec-sub">新增 · 查看 · 修改 · 刪除 · 和 AI 一步一步完成</div>
</div>

<!--
【1 分鐘】
把今天學的全部組合起來。
-->

---

<div class="page-title"><div class="pt-icon">🗂️</div><div><h2>要做什麼？</h2><div class="pt-sub">在終端機操作的活動管理程式</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">執行畫面</div></div>
<pre class="out">=== 活動管理 ===
1.新增 2.查看 3.修改 4.刪除 0.離開
請選擇：1
活動名稱：迎新
日期：2027-01-20
已新增：迎新
請選擇：2
1. 迎新（2027-01-20）</pre>
</div>
  <div>
    <table class="cmp mini">
      <thead><tr><th>今天學的</th><th>用在哪裡</th></tr></thead>
      <tbody>
        <tr><td>List、Dictionary</td><td>儲存所有活動</td></tr>
        <tr><td>Function</td><td>每個功能一個函式</td></tr>
        <tr><td>while 迴圈</td><td>重複顯示選單</td></tr>
        <tr><td>if / elif</td><td>依選擇執行功能</td></tr>
        <tr><td>input、f-string</td><td>輸入與輸出</td></tr>
      </tbody>
    </table>
    <div class="tip-box" style="margin-top:12px;"><div class="tip-icon">🧭</div><div><b>和 AI 協作的流程：</b>先規劃 → 一次一個函式 → 執行 → 審查 → 挑戰</div></div>
  </div>
</div>

<!--
【2 分鐘】
說明協作流程：不要一句「幫我寫活動管理程式」就叫 AI 全部寫完。先自己拆成小函式，一次做一個，每做完一個就執行測試。
-->

---

<div class="page-title"><div class="pt-icon">🦴</div><div><h2>程式骨架（1）：資料與功能</h2><div class="pt-sub">每個功能一個函式，還沒寫的先用 pass 佔位</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1.35fr 1fr;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">events_app.py（上半）</div></div>

```python
events = []

def add_event():
    name = input("活動名稱：").strip()
    date = input("日期：").strip()
    events.append({"name": name, "date": date})
    print(f"已新增：{name}")

def list_events():
    if len(events) == 0:
        print("目前沒有活動")
        return
    for i, e in enumerate(events, start=1):
        print(f"{i}. {e['name']}（{e['date']}）")
```

</div>
  <div>
    <ul class="check-list">
      <li><span class="ck">1</span><span><code>events</code> 是 list，每個活動是一個 dictionary</span></li>
      <li><span class="ck">2</span><span><code>.strip()</code> 去掉不小心多打的空白</span></li>
      <li><span class="ck">3</span><span><code>return</code> 提早結束函式</span></li>
    </ul>
<div class="code-window" style="margin-top:12px;">
<div class="cw-bar"><div class="cw-title">還沒寫的功能，先用 pass 佔位</div></div>

```python
def update_event():
    pass   # TODO：練習 1

def delete_event():
    pass   # TODO：練習 2
```

</div>
  </div>
</div>

<!--
【2 分鐘】
請學員把上半與下一頁的下半打完並執行，先確認新增和查看能正常運作。
-->

---

<div class="page-title"><div class="pt-icon">🦴</div><div><h2>程式骨架（2）：主選單</h2><div class="pt-sub">用 while 重複顯示選單，用 if / elif 決定要做什麼</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1.35fr 1fr;">
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">events_app.py（下半）</div></div>

```python
while True:
    print("\n=== 活動管理 ===")
    print("1.新增 2.查看 3.修改 4.刪除 0.離開")
    choice = input("請選擇：")
    if choice == "1":
        add_event()
    elif choice == "2":
        list_events()
    elif choice == "3":
        update_event()
    elif choice == "4":
        delete_event()
    elif choice == "0":
        break
    else:
        print("請輸入 0～4")
```

</div>
  <div>
    <ul class="check-list">
      <li><span class="ck">1</span><span><code>while True</code> 會一直重複，直到 <code>break</code></span></li>
      <li><span class="ck">2</span><span><code>input()</code> 讀到的是字串，所以比對 <code>"1"</code> 而不是 <code>1</code></span></li>
      <li><span class="ck">3</span><span><code>\n</code> 是換行符號</span></li>
    </ul>
    <div class="tip-box" style="margin-top:12px;"><div class="tip-icon">🤖</div><div>看不懂哪一行，就用「逐行解釋」的問法問 AI。</div></div>
  </div>
</div>

<!--
【1 分鐘】
主選單只負責「分派工作」，真正的功能都在函式裡，這樣每個函式都可以單獨測試。
-->

---

<div class="page-title"><div class="pt-icon">⏱️</div><div><h2>動手做：補完修改與刪除</h2><div class="pt-sub">7 分鐘，可以請 AI 給提示，但程式自己寫</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
  <div>
    <ol class="num-list tight">
      <li><span><b>修改：</b>先列出活動，輸入編號，再輸入新名稱與日期</span></li>
      <li><span><b>刪除：</b>先列出活動，輸入編號後刪除</span></li>
      <li><span><b>挑戰：</b>輸入 <code>0</code>、<code>99</code>、<code>abc</code> 時不能當掉</span></li>
    </ol>
    <div class="tip-box" style="margin-top:12px;"><div class="tip-icon">💡</div><div>使用者看到的編號從 1 開始，list 從 0 開始，記得 <b>減 1</b>。<code>events.pop(i)</code> 可以刪除第 i 筆。</div></div>
  </div>
  <div>
    <div class="mini-label">🤖 和 AI 協作的流程</div>
    <ol class="num-list tight">
      <li><span><b>規劃：</b>先用中文寫下步驟，請 AI 檢查有沒有漏掉</span></li>
      <li><span><b>一次一個：</b>先完成修改，測試過再做刪除</span></li>
      <li><span><b>卡關：</b>貼上程式與錯誤訊息，要求「只給提示」</span></li>
      <li><span><b>挑戰：</b>請 AI 列出會讓程式當掉的輸入，逐一測試</span></li>
    </ol>
  </div>
</div>

<!--
【7 分鐘】
講師與助教巡堂。重點不是速度，而是每一步都有執行測試。
-->

---

<div class="page-title"><div class="pt-icon">🔑</div><div><h2>參考答案</h2><div class="pt-sub">寫法不只一種，能正確處理各種輸入就是好答案</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">選擇編號（修改和刪除共用）</div></div>

```python
def pick_index():
    list_events()
    num = input("請輸入編號：")
    if not num.isdigit():
        print("請輸入數字")
        return None
    i = int(num) - 1
    if 0 <= i < len(events):
        return i
    print("編號不正確")
    return None
```

</div>
<div class="code-window">
<div class="cw-bar"><div class="cw-title">修改與刪除</div></div>

```python
def update_event():
    i = pick_index()
    if i is not None:
        e = events[i]
        e["name"] = input("新名稱：").strip()
        e["date"] = input("新日期：").strip()
        print("已修改")

def delete_event():
    i = pick_index()
    if i is not None:
        removed = events.pop(i)
        print(f"已刪除：{removed['name']}")
```

</div>
</div>

<!--
【1 分鐘】
.isdigit() 檢查字串是不是全由數字組成，避免 int("abc") 出錯。修改和刪除都要選編號，所以抽成共用的函式 pick_index。
pop(i) 會刪除並回傳那一筆，所以可以印出被刪除的活動名稱。
-->

---

<div class="page-title"><div class="pt-icon">📝</div><div><h2>作業：簡易資料管理程式</h2><div class="pt-sub">下一堂課前完成</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
  <div>
    <ol class="num-list tight">
      <li><span>自選主題：書單、待辦事項、零用錢、收藏卡片…</span></li>
      <li><span>用 List 與 Dictionary 儲存，至少有<b>新增、查看、刪除</b></span></li>
      <li><span>每個功能寫成函式，用選單操作</span></li>
      <li><span>在程式最上方用註解寫：<b>哪些地方用了 AI、問了什麼、你修改了什麼</b></span></li>
    </ol>
  </div>
  <div class="card">
    <h3>✅ 驗收標準</h3>
    <p>• 理解變數及資料型態</p>
    <p style="margin-top:4px;">• 會使用條件判斷與迴圈</p>
    <p style="margin-top:4px;">• 能建立及呼叫 Function</p>
    <p style="margin-top:4px;">• 能用 List、Dictionary 管理資料</p>
    <p style="margin-top:4px;">• 能執行自己的程式，並<b>解釋每一行</b></p>
  </div>
</div>

<div class="tip-box" style="margin-top:14px;"><div class="tip-icon">⭐</div><div><b>加分挑戰：</b>加上「修改」與「搜尋」功能；用 <code>json</code> 模組把資料存檔；或把以前寫過的 C++ 程式改寫成 Python，比較兩者的寫法。</div></div>

<!--
【1 分鐘】
說明繳交方式與期限（請依實際安排補充）。
強調可以使用 AI，但要誠實記錄，而且每一行都要說得出來。下堂課會抽幾位學員解釋自己的程式。
-->

---
layout: center
class: end-slide
---

<div style="position:relative;z-index:2;">
  <div style="font-size:72px;line-height:1.2;margin-bottom:12px;">🐍</div>
  <h1>你已經會寫 Python 了！</h1>
  <p style="margin-top:20px;">AI 是副駕駛：問清楚、要驗證、敢挑戰</p>
</div>

<!--
【0 分鐘】
下課前提醒作業，下一堂課會用 Python 寫出第一個後端程式。
-->

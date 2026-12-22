---
theme: default
title: Linux、Docker 與網站部署
info: |
  2027 冬季營 S10
  第十堂課：Ubuntu 基本操作、SSH、Docker、Docker Compose、Nginx Reverse Proxy、正式部署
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
  <div class="cover-badge">🏕️ 2027 冬季營 · 第十堂課 · 伺服器與部署</div>
  <h1>Linux、Docker<br>與網站部署</h1>
  <div class="cover-sub">讓全世界都連得到你的網站</div>
  <div class="cover-meta">
    <div class="m-chip">🐧 Ubuntu · SSH</div>
    <div class="m-chip">🐳 Docker · Compose</div>
    <div class="m-chip">🔀 Nginx Reverse Proxy</div>
    <div class="m-chip">🌍 正式上線</div>
  </div>
</div>

<!--
【1 分鐘】
最後一堂課。S9 的網站只有自己電腦連得到，今天把它搬到雲端的 Ubuntu VM，讓同學用手機也能打開。
這堂課內容很多，排成 3.5 小時；第三節的實際部署可以視進度延後完成。
-->

---

<div class="page-title"><div class="pt-icon">🗺️</div><div><h2>今日課程地圖</h2><div class="pt-sub">三節課：Linux 基礎 → Docker → 實際部署（共 3.5 小時）</div></div></div>
<div class="title-underline"></div>

<table class="cmp dense xs" style="margin-top:4px;">
  <thead><tr><th>節</th><th>單元</th><th>🤖 AI 協作</th><th style="width:56px;">分鐘</th></tr></thead>
  <tbody>
    <tr><td><b>一、Linux</b></td><td>1 Linux 與 Windows · 2 SSH · 3 目錄與檔案 · 4 使用者與權限 · 5 Process、Port、服務 · 6 apt</td><td>AI 叫你 chmod 777</td><td>55</td></tr>
    <tr class="rest"><td>休息</td><td></td><td></td><td>10</td></tr>
    <tr><td><b>二、Docker</b></td><td>7 Docker 的用途 · 8 Image 與 Container · 9 Dockerfile · 10 Docker Compose · 11 啟動、停止與 Log</td><td>AI 給的舊版寫法</td><td>60</td></tr>
    <tr class="rest"><td>休息</td><td></td><td></td><td>10</td></tr>
    <tr><td><b>三、部署</b></td><td>12 網路觀念 · 13 Reverse Proxy 與 Nginx · 14 防火牆 · 15 設定 Nginx · 16 正式部署 · 17 外部測試 · 作業</td><td>把 Log 給 AI 看</td><td>75</td></tr>
  </tbody>
</table>

<div class="tip-box" style="margin-top:12px;"><div class="tip-icon">🧰</div><div>課前準備：每人一台 <b>Ubuntu VM</b>（公有 IP、帳號、登入方式），以及 S9 完成的 <b>event-app</b> 已推上 GitHub。</div></div>

<!--
【2 分鐘】
節奏建議：第一、二節照時間走，第三節每個人的 VM 狀況不同，最容易卡關；沒完成的部分可以延到課後或下次見面再完成。
請確認 VM 的帳號、IP、登入方式（密碼或金鑰）已經發給學生。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">01</div>
  <h2>Linux 與 Windows</h2>
  <div class="sec-sub">為什麼伺服器大多跑 Linux</div>
</div>

<!--
【0 分鐘】
第一節：Linux 基礎操作。
-->

---

<div class="page-title"><div class="pt-icon">🐧</div><div><h2>伺服器的世界是 Linux 的天下</h2><div class="pt-sub">你每天用的網站，背後大多是 Linux</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-3 gap-4" style="margin-top:10px;">
  <div class="card"><div class="card-icon tint-green">💸</div><h3>免費、開放原始碼</h3><p>不用授權費，一次開 100 台伺服器也不用多付錢。</p></div>
  <div class="card"><div class="card-icon tint-indigo">🪶</div><h3>不需要桌面</h3><p>伺服器沒人坐在前面，省下畫面的資源，全部拿來跑程式。</p></div>
  <div class="card"><div class="card-icon tint-amber">🐳</div><h3>工具都在這裡</h3><p>Docker、Nginx、資料庫，原生就是為 Linux 設計的。</p></div>
</div>

<div class="fun-fact" style="margin-top:14px;"><div class="ff-icon">📚</div><div>Linux 是 1991 年芬蘭大學生 Linus Torvalds 寫的作業系統核心。<b>Ubuntu</b> 是以 Linux 為核心、最常見的發行版之一。他後來還寫了 <b>Git</b>（S2 用過）。</div></div>

<!--
【3 分鐘】
Android 手機的核心也是 Linux，所以學生其實天天在用。
今天的 VM 是 Ubuntu Server，沒有桌面，只有黑色的終端機。
-->

---

<div class="page-title"><div class="pt-icon">🔀</div><div><h2>從 Windows 搬到 Linux，要注意的差異</h2><div class="pt-sub">大部分觀念一樣，細節常常讓人卡住</div></div></div>
<div class="title-underline"></div>

<table class="cmp" style="margin-top:8px;">
  <thead><tr><th></th><th>Windows</th><th>Linux（Ubuntu）</th></tr></thead>
  <tbody>
    <tr><td><b>路徑</b></td><td><code>C:\Users\amy\event-app</code></td><td><code>/home/amy/event-app</code></td></tr>
    <tr><td><b>大小寫</b></td><td><code>App.vue</code> 和 <code>app.vue</code> 是同一個檔案</td><td><b>是兩個不同的檔案</b></td></tr>
    <tr><td><b>管理員</b></td><td>以系統管理員身分執行</td><td><code>sudo</code></td></tr>
    <tr><td><b>安裝軟體</b></td><td>下載安裝檔，一直按下一步</td><td><code>apt install</code> 一行指令</td></tr>
    <tr><td><b>操作方式</b></td><td>主要用滑鼠</td><td>伺服器只有<b>終端機</b></td></tr>
  </tbody>
</table>

<div class="tip-box" style="margin-top:12px;"><div class="tip-icon">⚠️</div><div>大小寫最常害人：在 Windows 寫 <code>import NavBar from './navbar.vue'</code> 能跑，搬到 Linux 就找不到檔案。</div></div>

<!--
【3 分鐘】
大小寫的例子很真實：Windows 檔案系統不分大小寫，所以錯字不會被發現；Docker 容器裡是 Linux，npm run build 會直接失敗。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">02</div>
  <h2>SSH 遠端連線</h2>
  <div class="sec-sub">在自己的電腦，操作遠方的伺服器</div>
</div>

<!--
【0 分鐘】
直接進入下一頁。
-->

---

<div class="page-title"><div class="pt-icon">🔐</div><div><h2>用 SSH 連上你的 VM</h2><div class="pt-sub">S7 學過：SSH 用 Port 22，全程加密</div></div></div>
<div class="title-underline"></div>

<div class="code-window" style="margin-top:6px;">
<div class="cw-bar"><div class="cw-title">自己電腦的終端機（Windows 也內建 ssh）</div></div>
<pre class="out" style="font-size:14px;"><span class="dim">$</span> ssh student@203.0.113.10
The authenticity of host '203.0.113.10 (203.0.113.10)' can't be established.
ED25519 key fingerprint is SHA256:<span class="dim">（一串亂碼）</span>
Are you sure you want to continue connecting (yes/no/[fingerprint])? <span class="ok">yes</span>
&nbsp;
<span class="ok">student@event-vm:~$</span> <span class="dim"># 成功！現在打的指令都在 VM 上執行</span>
<span class="ok">student@event-vm:~$</span> exit</pre>
</div>

<div class="grid grid-cols-2 gap-4" style="margin-top:12px;">
  <div class="tip-box"><div class="tip-icon">🪪</div><div>第一次連線會問指紋：這是在確認<b>你連到的真的是你的伺服器</b>（S7 的非對稱加密）。</div></div>
  <div class="tip-box"><div class="tip-icon">👀</div><div>看提示字元判斷自己在哪：<code>student@event-vm</code> 是 VM，不是自己的電腦。</div></div>
</div>

<!--
【4 分鐘】
203.0.113.10 是文件專用的範例 IP，請換成自己 VM 的公有 IP；student 換成自己的帳號。
最常見的錯誤：在 VM 上又打了一次 ssh，或忘了自己在哪台機器上就下指令。
-->

---

<div class="page-title"><div class="pt-icon">🗝️</div><div><h2>金鑰登入：比密碼更安全</h2><div class="pt-sub">公鑰放伺服器，私鑰留在自己電腦</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:6px;align-items:start;grid-template-columns:1.2fr 1fr;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">自己電腦：產生一對金鑰</div></div>
<pre class="out"><span class="dim">$</span> ssh-keygen -t ed25519
<span class="dim">（一直按 Enter 用預設值）</span>
&nbsp;
<span class="dim">產生兩個檔案：</span>
~/.ssh/id_ed25519      <span class="err">私鑰：絕對不能給別人</span>
~/.ssh/id_ed25519.pub  <span class="ok">公鑰：可以公開</span></pre>
</div>
<div>
  <ul class="check-list">
    <li><span class="ck">1</span><span>把 <b>.pub</b> 的內容交給 VM（雲端平台的設定頁，或 VM 的 <code>~/.ssh/authorized_keys</code>）</span></li>
    <li><span class="ck">2</span><span>之後 <code>ssh student@IP</code> 不用再打密碼</span></li>
    <li><span class="ck">3</span><span>私鑰不要上傳 GitHub、不要貼給 AI</span></li>
  </ul>
</div>
</div>

<!--
【4 分鐘】
公鑰像開著的掛鎖（S7 的比喻）：你把鎖發給伺服器，只有手上有鑰匙（私鑰）的人能打開。
上傳公鑰的方式依 VM 平台而不同，請依課程使用的平台補充操作畫面。
-->

---

<div class="page-title"><div class="pt-icon">💻</div><div><h2>VS Code Remote-SSH</h2><div class="pt-sub">用熟悉的 VS Code，直接編輯 VM 上的檔案</div></div></div>
<div class="title-underline"></div>

<ul class="check-list" style="margin-top:10px;">
  <li><span class="ck">1</span><span>安裝擴充套件 <b>Remote - SSH</b></span></li>
  <li><span class="ck">2</span><span>左下角綠色按鈕 → Connect to Host → 輸入 <code>student@203.0.113.10</code></span></li>
  <li><span class="ck">3</span><span>開啟資料夾、編輯檔案、開終端機，<b>全部發生在 VM 上</b></span></li>
</ul>

<div class="tip-box" style="margin-top:12px;"><div class="tip-icon">🎯</div><div>今天的指令還是要會打：伺服器出問題時，常常只有一個終端機可以用。</div></div>

<!--
【2 分鐘】
如果 VM 記憶體很小（例如 1 GB），Remote-SSH 會在 VM 上跑一個伺服器程式，可能讓 VM 變慢，那就只用終端機。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">03</div>
  <h2>Linux 目錄及檔案管理</h2>
  <div class="sec-sub">沒有檔案總管，用指令走路</div>
</div>

<!--
【0 分鐘】
直接進入下一頁。
-->

---

<div class="page-title"><div class="pt-icon">🌳</div><div><h2>Linux 的目錄結構</h2><div class="pt-sub">全部從根目錄 <code>/</code> 開始，沒有 C 槽、D 槽</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:6px;align-items:start;grid-template-columns:1fr 1.2fr;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">常用的目錄</div></div>
<pre class="out">/
├── <span class="ok">home/</span>
│   └── student/   <span class="dim">你的家（~）</span>
├── <span class="ok">etc/</span>           <span class="dim">設定檔</span>
│   └── nginx/
├── <span class="ok">var/</span>
│   └── log/       <span class="dim">紀錄檔</span>
├── usr/           <span class="dim">安裝的程式</span>
└── tmp/           <span class="dim">暫存，重開機會清掉</span></pre>
</div>
<div>
  <table class="cmp mini">
    <thead><tr><th>符號</th><th>意思</th></tr></thead>
    <tbody>
      <tr><td><code>/</code></td><td>根目錄，所有東西的起點</td></tr>
      <tr><td><code>~</code></td><td>自己的家，<code>/home/student</code></td></tr>
      <tr><td><code>.</code></td><td>目前所在的資料夾</td></tr>
      <tr><td><code>..</code></td><td>上一層資料夾</td></tr>
    </tbody>
  </table>
  <div class="tip-box" style="margin-top:10px;"><div class="tip-icon">💡</div><div>今天會用到：專案放 <code>~/event-app</code>，Nginx 設定在 <code>/etc/nginx</code>，Log 在 <code>/var/log</code>。</div></div>
</div>
</div>

<!--
【3 分鐘】
/ 開頭是「絕對路徑」，從根目錄算起；不是 / 開頭的是「相對路徑」，從目前位置算起。和 S2 的 HTML 圖片路徑是同一個觀念。
-->

---

<div class="page-title"><div class="pt-icon">🚶</div><div><h2>走路與看東西</h2><div class="pt-sub">最常打的六個指令</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:6px;align-items:start;grid-template-columns:1.15fr 1fr;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">終端機</div></div>
<pre class="out" style="font-size:14px;"><span class="dim">$</span> pwd                  <span class="dim"># 我在哪</span>
/home/student
<span class="dim">$</span> ls -la               <span class="dim"># 列出全部（含隱藏檔）</span>
<span class="dim">$</span> cd event-app         <span class="dim"># 進入資料夾</span>
<span class="dim">$</span> cd ..                <span class="dim"># 回上一層</span>
<span class="dim">$</span> cat compose.yaml     <span class="dim"># 印出整個檔案</span>
<span class="dim">$</span> tail -f app.log      <span class="dim"># 持續看檔案最後幾行</span></pre>
</div>
<div>
  <ul class="check-list">
    <li><span class="ck">1</span><span><code>.</code> 開頭的檔案是<b>隱藏檔</b>，例如 <code>.env</code>：要加 <code>-a</code> 才看得到</span></li>
    <li><span class="ck">2</span><span>按 <b>Tab</b> 自動補完檔名，打錯字的機會少很多</span></li>
    <li><span class="ck">3</span><span><code>tail -f</code> 按 <b>Ctrl + C</b> 離開</span></li>
  </ul>
</div>
</div>

<!--
【4 分鐘】
實測：只打 ls -l 看不到 .env，加了 -a 才出現。這也是為什麼 git 的 .gitignore、Vite 的 .env 在檔案總管裡常常「不見」。
Tab 補完請學生一定要練，按兩下 Tab 會列出所有可能。
-->

---

<div class="page-title"><div class="pt-icon">📁</div><div><h2>建立、複製、移動、刪除</h2><div class="pt-sub">Linux 沒有資源回收筒</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:6px;align-items:start;grid-template-columns:1.15fr 1fr;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">終端機</div></div>
<pre class="out" style="font-size:14px;"><span class="dim">$</span> mkdir -p backup/2027      <span class="dim"># 建立資料夾（含中間層）</span>
<span class="dim">$</span> touch notes.txt           <span class="dim"># 建立空檔案</span>
<span class="dim">$</span> cp .env backup/           <span class="dim"># 複製</span>
<span class="dim">$</span> cp -r frontend backup/    <span class="dim"># 複製整個資料夾</span>
<span class="dim">$</span> mv notes.txt todo.txt     <span class="dim"># 移動，也用來改名</span>
<span class="dim">$</span> rm todo.txt               <span class="dim"># 刪除檔案</span>
<span class="dim">$</span> rm -r backup              <span class="dim"># 刪除整個資料夾</span></pre>
</div>
<div>
  <div class="tip-box"><div class="tip-icon">🚨</div><div><code>rm</code> 刪掉就<b>救不回來</b>。按 Enter 之前，再看一次路徑。</div></div>
  <div class="tip-box" style="margin-top:10px;"><div class="tip-icon">💀</div><div>網路上的玩笑指令 <code>sudo rm -rf /</code>：用最高權限刪除整台電腦。看到任何人（包括 AI）叫你打 <code>rm -rf</code>，先停下來想。</div></div>
</div>
</div>

<!--
【2 分鐘】
-r 是 recursive（遞迴），處理資料夾和裡面的所有東西；-f 是 force，不問直接刪。
-->

---

<div class="page-title"><div class="pt-icon">📝</div><div><h2>vim：伺服器上的編輯器</h2><div class="pt-sub">幾乎每台 Linux 都有；關鍵是分清楚現在在哪個<b>模式</b></div></div></div>
<div class="title-underline"></div>

<div class="flow" style="margin-top:8px;">
  <div class="step"><span class="s-icon">⌨️</span><div class="s-label">插入模式</div><div class="s-desc">左下角出現 -- INSERT --，可以打字</div></div>
  <div class="arrow" style="font-size:16px;line-height:1.5;text-align:center;">← 按 i<br>按 Esc →</div>
  <div class="step"><span class="s-icon">🧭</span><div class="s-label">一般模式</div><div class="s-desc">剛打開時在這裡；移動、刪除、復原</div></div>
  <div class="arrow" style="font-size:16px;line-height:1.5;text-align:center;">按 : →<br>← 按 Esc</div>
  <div class="step"><span class="s-icon">💬</span><div class="s-label">命令列模式</div><div class="s-desc">左下角出現 :，存檔、離開</div></div>
</div>

<div class="grid gap-4" style="margin-top:10px;align-items:start;grid-template-columns:1fr 1.15fr;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">改 .env 的完整流程</div></div>
<pre class="out" style="font-size:13px;"><span class="dim">$</span> vim .env
<span class="dim">1.</span> 按 <span class="ok">i</span>         <span class="dim">進入插入模式</span>
<span class="dim">2.</span> 修改內容
<span class="dim">3.</span> 按 <span class="ok">Esc</span>       <span class="dim">回到一般模式</span>
<span class="dim">4.</span> 打 <span class="ok">:wq</span> Enter <span class="dim">存檔並離開</span></pre>
</div>
<table class="cmp mini">
  <thead><tr><th>按鍵（一般模式）</th><th>功能</th></tr></thead>
  <tbody>
    <tr><td><code>:w</code> / <code>:q</code> / <code>:wq</code></td><td>存檔 / 離開 / 存檔並離開</td></tr>
    <tr><td><code>:q!</code></td><td><b>不存檔</b>，強制離開（改壞了就用它）</td></tr>
    <tr><td><code>/nginx</code></td><td>搜尋 nginx，按 <code>n</code> 找下一個</td></tr>
    <tr><td><code>dd</code> / <code>u</code></td><td>刪除整行 / 復原</td></tr>
  </tbody>
</table>
</div>

<div class="fun-fact" style="margin-top:10px;"><div class="ff-icon">😂</div><div>工程師笑話：「我用 vim 兩年了，因為我一直不知道怎麼離開。」現在你知道了：<b>先按 Esc，再打 <code>:q</code></b>。</div></div>

<!--
【3 分鐘】
最常見的狀況：一打開就直接打字，結果字母被當成指令，畫面亂跳。先按 Esc 回到一般模式，再打 :q! 不存檔離開，重來一次。
左下角有 -- INSERT -- 才是在打字的狀態。
課後想多練習：在 VM 上輸入 vimtutor，有內建的互動教學（約 30 分鐘）。
時間：這頁從 2 分鐘增加為 3 分鐘，「建立、複製、移動、刪除」那頁從 3 分鐘改為 2 分鐘，第 3 單元總時間不變。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">04</div>
  <h2>使用者、權限及檔案擁有者</h2>
  <div class="sec-sub">誰可以讀、誰可以改、誰可以執行</div>
</div>

<!--
【0 分鐘】
直接進入下一頁。
-->

---

<div class="page-title"><div class="pt-icon">👑</div><div><h2>root 與 sudo</h2><div class="pt-sub">root 是最高權限的帳號，什麼都能做，也什麼都能弄壞</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:6px;align-items:start;grid-template-columns:1.15fr 1fr;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">終端機</div></div>
<pre class="out" style="font-size:14px;"><span class="dim">$</span> whoami
student
<span class="dim">$</span> apt install nginx
<span class="err">E: Could not open lock file ...</span>
<span class="err">   (13: Permission denied)</span>
<span class="dim">$</span> sudo apt install nginx
[sudo] password for student:
<span class="ok">（開始安裝）</span></pre>
</div>
<div>
  <ul class="check-list">
    <li><span class="ck">1</span><span>平常用一般帳號，需要時才加 <code>sudo</code>（借用 root 權限做<b>這一件事</b>）</span></li>
    <li><span class="ck">2</span><span>打密碼時畫面<b>不會出現任何字</b>，正常，打完按 Enter</span></li>
    <li><span class="ck">3</span><span>安裝軟體、改 <code>/etc</code> 的設定、管理服務，都需要 sudo</span></li>
  </ul>
</div>
</div>

<!--
【3 分鐘】
sudo = superuser do。像學校的鑰匙：平常不帶在身上，要開器材室時才去借，用完歸還。
Permission denied 那行是節錄，實際訊息會包含檔案路徑。
-->

---

<div class="page-title"><div class="pt-icon">🔍</div><div><h2>看懂 ls -l</h2><div class="pt-sub">每個檔案都有：擁有者、群組，以及三組權限</div></div></div>
<div class="title-underline"></div>

<div class="code-window" style="margin-top:6px;">
<div class="cw-bar"><div class="cw-title">終端機</div></div>
<pre class="out" style="font-size:15px;"><span class="dim">$</span> ls -la event-app
-<span class="ok">rw-</span><span class="err">r--</span>r--  1  student  student    18  Jan 20 09:31  .env
-<span class="ok">rwx</span><span class="err">r-x</span>r-x  1  student  student   120  Jan 20 09:31  deploy.sh
d<span class="ok">rwx</span><span class="err">r-x</span>r-x  2  student  student  4096  Jan 20 09:31  backend</pre>
</div>

<table class="cmp mini" style="margin-top:10px;">
  <thead><tr><th>位置</th><th>對象</th><th>r 讀 = 4</th><th>w 寫 = 2</th><th>x 執行 = 1</th></tr></thead>
  <tbody>
    <tr><td>第 1 組 <span style="color:#16a34a;">■</span></td><td>擁有者（student）</td><td>✅</td><td>✅</td><td>依檔案</td></tr>
    <tr><td>第 2 組 <span style="color:#e11d48;">■</span></td><td>同群組的人</td><td>✅</td><td></td><td>依檔案</td></tr>
    <tr><td>第 3 組</td><td>其他所有人</td><td>✅</td><td></td><td>依檔案</td></tr>
  </tbody>
</table>

<!--
【3 分鐘】
最前面的 - 是一般檔案，d 是資料夾。
問題：上面的 .env 有 SECRET_KEY，但「其他所有人」都能讀，這樣好嗎？下一頁修正。
這三行是在 Ubuntu 實際列出的格式，日期和大小依實際檔案而不同。
-->

---

<div class="page-title"><div class="pt-icon">🔧</div><div><h2>chmod、chown：修改權限與擁有者</h2><div class="pt-sub">三個數字，分別給擁有者、群組、其他人</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:6px;align-items:start;grid-template-columns:1.15fr 1fr;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">終端機</div></div>
<pre class="out" style="font-size:14px;"><span class="dim">$</span> chmod 600 .env        <span class="dim"># 只有自己能讀寫</span>
<span class="dim">$</span> chmod +x deploy.sh    <span class="dim"># 加上執行權限</span>
<span class="dim">$</span> sudo chown student:student app.log
<span class="dim">$</span> ls -l .env
-rw------- 1 student student 18 Jan 20 09:31 .env</pre>
</div>
<div>
  <table class="cmp mini">
    <thead><tr><th>數字</th><th>意思</th><th>常用在</th></tr></thead>
    <tbody>
      <tr><td><code>600</code></td><td>自己讀寫，別人不行</td><td>.env、私鑰</td></tr>
      <tr><td><code>644</code></td><td>自己讀寫，別人只能讀</td><td>一般檔案</td></tr>
      <tr><td><code>755</code></td><td>自己全部，別人讀和執行</td><td>資料夾、程式</td></tr>
    </tbody>
  </table>
  <div class="tip-box" style="margin-top:10px;"><div class="tip-icon">🧮</div><div>6 = 4 + 2（讀 + 寫）；7 = 4 + 2 + 1。就是 C 語言學過的<b>位元</b>。</div></div>
</div>
</div>

<!--
【2 分鐘】
SSH 私鑰的權限如果太寬，ssh 會拒絕使用並出現 UNPROTECTED PRIVATE KEY FILE 的警告，就是要你改成 600。
-->

---

<div class="page-title"><div class="pt-icon">🤖</div><div><h2>AI 挑戰：「改成 777 就可以了」</h2><div class="pt-sub">遇到 Permission denied，AI 常給的解法</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">AI 的建議</div></div>
<pre class="out" style="font-size:14px;"><span class="dim">$</span> sudo chmod -R 777 ~/event-app</pre>
</div>
<div class="chat">
  <div class="me"><div class="who">你</div>777 代表什麼？這樣 .env 的 SECRET_KEY 誰都能讀嗎？請先告訴我是哪個程序、用哪個使用者在讀哪個檔案，再給最小權限的做法。</div>
</div>
</div>

<div class="tip-box" style="margin-top:12px;"><div class="tip-icon">🔍</div><div>777 = 所有人都能讀、寫、執行。問題是解決了，<b>安全也一起不見了</b>。和 S5 的 <code>allow_origins=["*"]</code> 是同一種偷懶。</div></div>

<!--
【1 分鐘】
權限問題的正確思路：誰（哪個使用者）要對哪個檔案做什麼事，只給剛好需要的權限。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">05</div>
  <h2>Process、Port、服務管理</h2>
  <div class="sec-sub">伺服器上正在跑什麼</div>
</div>

<!--
【0 分鐘】
直接進入下一頁。
-->

---

<div class="page-title"><div class="pt-icon">⚙️</div><div><h2>Process：正在執行的程式</h2><div class="pt-sub">就像 Windows 的工作管理員</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:6px;align-items:start;grid-template-columns:1.25fr 1fr;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">終端機</div></div>
<pre class="out" style="font-size:13px;"><span class="dim">$</span> ps aux | grep uvicorn
student  4321  0.8  2.1 ... uvicorn main:app
&nbsp;
<span class="dim">$</span> top                  <span class="dim"># 即時看 CPU、記憶體，按 q 離開</span>
<span class="dim">$</span> kill 4321            <span class="dim"># 請編號 4321 的程式結束</span>
<span class="dim">$</span> kill -9 4321         <span class="dim"># 強制結束（最後手段）</span></pre>
</div>
<div>
  <ul class="check-list">
    <li><span class="ck">1</span><span>每個 process 有一個編號：<b>PID</b></span></li>
    <li><span class="ck">2</span><span><code>|</code>（pipe）：把前一個指令的輸出交給下一個，<code>grep</code> 只留下有關鍵字的行</span></li>
    <li><span class="ck">3</span><span>網站變慢？先 <code>top</code> 看是誰在吃資源</span></li>
  </ul>
</div>
</div>

<!--
【3 分鐘】
ps 的輸出欄位很多，這裡只留下帳號、PID 和指令。PID 每次都不一樣。
-->

---

<div class="page-title"><div class="pt-icon">🚪</div><div><h2>誰在用這個 Port？</h2><div class="pt-sub">「Address already in use」的時候就要查</div></div></div>
<div class="title-underline"></div>

<div class="code-window" style="margin-top:6px;">
<div class="cw-bar"><div class="cw-title">終端機（部署完成後的樣子，節錄）</div></div>
<pre class="out" style="font-size:13px;"><span class="dim">$</span> sudo ss -tlnp
State   Local Address:Port   Process
LISTEN  0.0.0.0:22           users:(("sshd",...))
LISTEN  0.0.0.0:80           users:(("nginx",...))
LISTEN  127.0.0.1:8000       users:(("docker-proxy",...))
LISTEN  127.0.0.1:8080       users:(("docker-proxy",...))</pre>
</div>

<div class="grid grid-cols-2 gap-4" style="margin-top:10px;">
  <div class="tip-box"><div class="tip-icon">🌐</div><div><code>0.0.0.0</code>：所有網路介面都在聽，<b>外面連得到</b>（如果防火牆放行）。</div></div>
  <div class="tip-box"><div class="tip-icon">🏠</div><div><code>127.0.0.1</code>：只有<b>這台機器自己</b>連得到。第 14 單元會用到這個差別。</div></div>
</div>

<!--
【3 分鐘】
-t TCP、-l 正在監聽、-n 顯示數字、-p 顯示程式（要 sudo 才看得到全部）。
這是部署完成後的預期樣子（欄位有刪減），可以在第三節結束時讓學生自己對照。
-->

---

<div class="page-title"><div class="pt-icon">🛎️</div><div><h2>systemctl：管理服務</h2><div class="pt-sub">服務 = 開機自動執行、在背景一直跑的程式，例如 Nginx、SSH</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:6px;align-items:start;grid-template-columns:1.2fr 1fr;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">終端機</div></div>
<pre class="out" style="font-size:14px;"><span class="dim">$</span> systemctl status nginx    <span class="dim"># 看狀態</span>
<span class="ok">● nginx.service - A high performance web server</span>
     Active: <span class="ok">active (running)</span>
&nbsp;
<span class="dim">$</span> sudo systemctl restart nginx   <span class="dim"># 重新啟動</span>
<span class="dim">$</span> sudo systemctl reload nginx    <span class="dim"># 重新讀設定</span>
<span class="dim">$</span> sudo systemctl enable docker   <span class="dim"># 開機自動啟動</span>
<span class="dim">$</span> sudo journalctl -u nginx -n 50 <span class="dim"># 看最近 50 行 Log</span></pre>
</div>
<div>
  <div class="tip-box"><div class="tip-icon">🔄</div><div><code>reload</code> 只重新讀設定，不中斷連線；<code>restart</code> 是整個關掉再開。改了 Nginx 設定用 reload 就好。</div></div>
  <div class="tip-box" style="margin-top:10px;"><div class="tip-icon">📜</div><div>服務起不來？第一件事：<code>status</code> 和 <code>journalctl</code> 看 Log。</div></div>
</div>
</div>

<!--
【3 分鐘】
status 的輸出很長，這裡節錄最重要的兩行。按 q 離開。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">06</div>
  <h2>apt 套件管理</h2>
  <div class="sec-sub">Linux 的 App Store</div>
</div>

<!--
【0 分鐘】
直接進入下一頁。
-->

---

<div class="page-title"><div class="pt-icon">📦</div><div><h2>apt：一行指令安裝軟體</h2><div class="pt-sub">和 npm、pip 是同一個概念，只是管的是整個系統</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:6px;align-items:start;grid-template-columns:1.2fr 1fr;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">終端機</div></div>
<pre class="out" style="font-size:14px;"><span class="dim">$</span> sudo apt update          <span class="dim"># 更新「商品目錄」</span>
<span class="dim">$</span> sudo apt upgrade         <span class="dim"># 把已安裝的軟體升級</span>
<span class="dim">$</span> sudo apt install nginx   <span class="dim"># 安裝</span>
<span class="dim">$</span> sudo apt remove nginx    <span class="dim"># 移除</span></pre>
</div>
<table class="cmp mini">
  <thead><tr><th>工具</th><th>管什麼</th></tr></thead>
  <tbody>
    <tr><td><code>apt</code></td><td>整台 Ubuntu 的軟體</td></tr>
    <tr><td><code>pip</code>（S3）</td><td>Python 套件</td></tr>
    <tr><td><code>npm</code>（S8）</td><td>JavaScript 套件</td></tr>
  </tbody>
</table>
</div>

<div class="tip-box" style="margin-top:12px;"><div class="tip-icon">⚠️</div><div><code>apt update</code> 不會安裝或升級任何東西，只是更新清單。新 VM 第一件事：先 update，再 install。</div></div>

<!--
【3 分鐘】
upgrade 有時候會問要不要繼續，輸入 Y。課堂上可以先只做 update，upgrade 回家再做，避免花太多時間。
-->

---

<div class="page-title"><div class="pt-icon">🐳</div><div><h2>實作：在 VM 安裝 Docker</h2><div class="pt-sub">用 Ubuntu 自己提供的套件，最簡單</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:6px;align-items:start;grid-template-columns:1.3fr 1fr;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">VM 的終端機</div></div>
<pre class="out" style="font-size:13px;"><span class="dim">$</span> sudo apt update
<span class="dim">$</span> sudo apt install -y docker.io docker-compose-v2
&nbsp;
<span class="dim"># 讓自己不用每次都打 sudo docker</span>
<span class="dim">$</span> sudo usermod -aG docker $USER
<span class="dim">$</span> exit    <span class="dim"># 登出再 ssh 連回來，才會生效</span>
&nbsp;
<span class="dim">$</span> docker run hello-world
<span class="ok">Hello from Docker!</span>
<span class="dim">$</span> docker compose version</pre>
</div>
<div>
  <ul class="check-list">
    <li><span class="ck">1</span><span><code>-y</code>：安裝途中的問題都自動回答 yes</span></li>
    <li><span class="ck">2</span><span>看到 <b>Hello from Docker!</b> 就代表成功</span></li>
  </ul>
  <div class="tip-box" style="margin-top:10px;"><div class="tip-icon">📖</div><div>Docker 官方文件另有一種安裝方式，版本比較新。課堂用 Ubuntu 套件，步驟比較少。</div></div>
</div>
</div>

<!--
【3 分鐘】
docker 群組等同 root 權限，只加給自己的帳號。
如果 docker-compose-v2 找不到套件，請確認 Ubuntu 版本（22.04 以上），或改用 Docker 官方文件的安裝步驟。
這一頁的指令我沒有在 VM 上實際執行過，請課前在課程使用的 VM 先跑一次。
-->

---
layout: center
class: end-slide
---

<div style="position:relative;z-index:2;">
  <div style="font-size:72px;line-height:1.2;margin-bottom:12px;">☕</div>
  <h1 style="font-size:48px;line-height:1.3;">休息 10 分鐘</h1>
  <p style="margin-top:20px;">回來之後：把網站裝進貨櫃</p>
</div>

<!--
【10 分鐘】
休息時間請學生確認 docker run hello-world 成功，沒成功的同學請助教協助。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">07</div>
  <h2>Docker 的用途與運作原理</h2>
  <div class="sec-sub">第二節：把程式和環境打包在一起</div>
</div>

<!--
【0 分鐘】
第二節：Docker 基礎。
-->

---

<div class="page-title"><div class="pt-icon">😩</div><div><h2>「在我電腦明明可以跑！」</h2><div class="pt-sub">程式搬到另一台電腦，常常就壞了</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;">
  <div class="card"><div class="card-icon tint-rose">💻</div><h3>你的電腦</h3><p>Windows、Python 3.13、Node 24、裝過一堆套件，<b>剛好</b>都對。</p></div>
  <div class="card"><div class="card-icon tint-indigo">🖥️</div><h3>伺服器</h3><p>Ubuntu、Python 3.10、沒有 Node、少了 python-multipart……<b>從頭再裝一次</b>。</p></div>
</div>

<div class="tip-box" style="margin-top:14px;"><div class="tip-icon">🐳</div><div>Docker 的做法：把<b>程式＋執行環境</b>一起打包成一個「貨櫃」。在哪台電腦打開，裡面都一模一樣。</div></div>

<!--
【3 分鐘】
貨櫃的比喻：以前每種貨物要用不同方式搬運；標準化的貨櫃出現後，船、火車、卡車都能直接搬，不用管裡面裝什麼。Docker 的 logo 就是載著貨櫃的鯨魚。
-->

---

<div class="page-title"><div class="pt-icon">⚖️</div><div><h2>容器 vs 虛擬機</h2><div class="pt-sub">都能隔離環境，但容器輕很多</div></div></div>
<div class="title-underline"></div>

<table class="cmp" style="margin-top:8px;">
  <thead><tr><th></th><th>虛擬機（VM）</th><th>容器（Container）</th></tr></thead>
  <tbody>
    <tr><td><b>裡面有</b></td><td>完整的作業系統</td><td>只有程式和需要的套件，共用主機的 Linux 核心</td></tr>
    <tr><td><b>大小</b></td><td>動輒數 GB</td><td>常見幾十到幾百 MB</td></tr>
    <tr><td><b>啟動</b></td><td>要開機，數十秒以上</td><td>通常一兩秒</td></tr>
    <tr><td><b>今天的例子</b></td><td>你的 Ubuntu VM</td><td>VM 裡的前端、後端兩個容器</td></tr>
  </tbody>
</table>

<div class="tip-box" style="margin-top:12px;"><div class="tip-icon">🏢</div><div>比喻：VM 是一棟一棟的<b>獨棟房子</b>，各有地基和水電；容器是同一棟大樓裡的<b>套房</b>，共用地基和管線，但門是分開的。</div></div>

<!--
【3 分鐘】
今天兩種都會用到：雲端平台給你一台 VM，我們在 VM 裡面跑容器。
數字是一般情況的量級，不同映像檔差很多。
-->

---

<div class="page-title"><div class="pt-icon">🔁</div><div><h2>Docker 的三個名詞</h2><div class="pt-sub">食譜 → 調理包 → 煮好的那一份</div></div></div>
<div class="title-underline"></div>

<div class="arch" style="margin-top:18px;">
  <div class="box"><div class="bi">📜</div><div class="bt">Dockerfile</div><div class="bd">文字檔：一步一步<br>寫出怎麼建立環境</div></div>
  <div class="ar">docker build<br><span class="big">→</span></div>
  <div class="box"><div class="bi">📦</div><div class="bt">Image（映像檔）</div><div class="bd">打包好的環境＋程式<br>唯讀，可以分享</div></div>
  <div class="ar">docker run<br><span class="big">→</span></div>
  <div class="box"><div class="bi">🏃</div><div class="bt">Container（容器）</div><div class="bd">Image 跑起來的樣子<br>可以同時跑很多個</div></div>
</div>

<div class="tip-box" style="margin-top:20px;"><div class="tip-icon">🏪</div><div><b>Docker Hub</b>：公開的 Image 商店。<code>python</code>、<code>node</code>、<code>nginx</code> 都可以直接下載來當基底。</div></div>

<!--
【2 分鐘】
這張圖是今天第二節的主線：先寫 Dockerfile，build 出 Image，再 run 成 Container。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">08</div>
  <h2>Image 與 Container</h2>
  <div class="sec-sub">C++ 的 class 和 object</div>
</div>

<!--
【0 分鐘】
直接進入下一頁。
-->

---

<div class="page-title"><div class="pt-icon">🧬</div><div><h2>Image 是 class，Container 是 object</h2><div class="pt-sub">學過 C++ 的你，已經懂一半了</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
<div class="code-window sm">
<div class="cw-bar"><div class="cw-title">C++</div></div>

```cpp
class Nginx { ... };   // 設計圖

Nginx web1;            // 實體 1
Nginx web2;            // 實體 2
```

</div>
<div class="code-window">
<div class="cw-bar"><div class="cw-title">Docker</div></div>
<pre class="out" style="font-size:14px;"><span class="dim"># Image：設計圖</span>
<span class="dim">$</span> docker pull nginx
&nbsp;
<span class="dim"># Container：實體</span>
<span class="dim">$</span> docker run -d --name web1 nginx
<span class="dim">$</span> docker run -d --name web2 nginx</pre>
</div>
</div>

<div class="grid grid-cols-2 gap-4" style="margin-top:12px;">
  <div class="tip-box"><div class="tip-icon">🔒</div><div>Image <b>不會被改到</b>：容器裡做的修改，只存在那個容器裡。</div></div>
  <div class="tip-box"><div class="tip-icon">♻️</div><div>容器壞了？刪掉，用同一個 Image <b>再生一個</b>，乾乾淨淨。</div></div>
</div>

<!--
【4 分鐘】
這個類比很貼切：同一個 class 可以建立很多 object，各自有自己的資料，互不影響；Image 也可以跑出很多個容器。
-->

---

<div class="page-title"><div class="pt-icon">🚀</div><div><h2>實作：跑一個 Nginx 容器</h2><div class="pt-sub">一行指令就有一個網頁伺服器</div></div></div>
<div class="title-underline"></div>

<div class="code-window" style="margin-top:6px;">
<div class="cw-bar"><div class="cw-title">VM 的終端機</div></div>
<pre class="out" style="font-size:13px;"><span class="dim">$</span> docker run -d -p 8080:80 --name web nginx
<span class="dim">$</span> docker ps
CONTAINER ID   IMAGE   STATUS         PORTS                  NAMES
3f2a1b9c8d7e   nginx   Up 5 seconds   0.0.0.0:8080-&gt;80/tcp   web
<span class="dim">$</span> curl -s localhost:8080 | grep title
&lt;title&gt;<span class="ok">Welcome to nginx!</span>&lt;/title&gt;
<span class="dim">$</span> docker rm -f web      <span class="dim"># 測試完刪掉</span></pre>
</div>

<div class="grid grid-cols-3 gap-3" style="margin-top:10px;">
  <div class="tip-box"><div class="tip-icon">🌙</div><div><code>-d</code>：在背景執行</div></div>
  <div class="tip-box"><div class="tip-icon">🚪</div><div><code>-p 8080:80</code>：<b>主機的 8080</b> 接到<b>容器的 80</b></div></div>
  <div class="tip-box"><div class="tip-icon">🏷️</div><div><code>--name</code>：取名字，之後好操作</div></div>
</div>

<!--
【4 分鐘】
docker ps 的欄位有刪減（省略了 COMMAND、CREATED），ID 每次都不同。
Port 對應很重要：容器有自己的網路，不寫 -p，外面就連不進去。冒號左邊是主機，右邊是容器。
-->

---

<div class="page-title"><div class="pt-icon">💨</div><div><h2>注意：容器刪掉，裡面的資料也沒了</h2><div class="pt-sub">對資料庫來說，這是大問題</div></div></div>
<div class="title-underline"></div>

<div class="flow" style="margin-top:14px;">
  <div class="step"><span class="s-icon">🏃</span><div class="s-label">後端容器</div><div class="s-desc">events.db 存在容器裡</div></div>
  <div class="arrow">→</div>
  <div class="step"><span class="s-icon">🔄</span><div class="s-label">改了程式，重建容器</div><div class="s-desc">舊容器被刪除</div></div>
  <div class="arrow">→</div>
  <div class="step"><span class="s-icon">😱</span><div class="s-label">所有活動和帳號消失</div><div class="s-desc">新容器的資料庫是空的</div></div>
</div>

<div class="tip-box" style="margin-top:16px;"><div class="tip-icon">💾</div><div>解法：<b>Volume</b>（資料卷）。把資料存在容器<b>外面</b>，容器換了也還在。第 10 單元設定。</div></div>

<!--
【2 分鐘】
S6 花了很多力氣讓資料「重新啟動後還在」，搬進容器之後要再處理一次。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">09</div>
  <h2>Dockerfile 建立</h2>
  <div class="sec-sub">為後端和前端各寫一份食譜</div>
</div>

<!--
【0 分鐘】
直接進入下一頁。
-->

---

<div class="page-title"><div class="pt-icon">📁</div><div><h2>部署用的專案結構</h2><div class="pt-sub">S9 的兩個資料夾，各加一個 Dockerfile，外面再加一個 compose.yaml</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:6px;align-items:start;grid-template-columns:1fr 1fr;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">event-app/</div></div>
<pre class="out" style="font-size:14px;">event-app/
├── <span class="ok">compose.yaml</span>     <span class="dim">（新）</span>
├── <span class="ok">.env</span>             <span class="dim">（新）SECRET_KEY</span>
├── backend/
│   ├── <span class="ok">Dockerfile</span>     <span class="dim">（新）</span>
│   ├── <span class="ok">requirements.txt</span>
│   ├── main.py ...
│   └── alembic/
└── frontend/
    ├── <span class="ok">Dockerfile</span>     <span class="dim">（新）</span>
    ├── <span class="ok">nginx.conf</span>     <span class="dim">（新）</span>
    └── src/ ...</pre>
</div>
<div>
  <ul class="check-list">
    <li><span class="ck">1</span><span><code>requirements.txt</code>：S3 學過，用 <code>pip freeze</code> 產生或自己列出</span></li>
    <li><span class="ck">2</span><span><code>.env</code> 放秘密，<b>不要</b>推上 GitHub（加進 .gitignore）</span></li>
  </ul>
</div>
</div>

<!--
【2 分鐘】
參考專案的 requirements.txt 列了 fastapi、uvicorn、sqlalchemy、alembic、pyjwt、pwdlib[argon2]、python-multipart，並固定版本。
-->

---

<div class="page-title"><div class="pt-icon">🐍</div><div><h2>後端 Dockerfile</h2><div class="pt-sub">每一行都是一個步驟，由上往下執行</div></div></div>
<div class="title-underline"></div>

<div class="code-window sm xs" style="margin-top:6px;">
<div class="cw-bar"><div class="cw-title">backend/Dockerfile</div></div>

```dockerfile
# 基底：已經裝好 Python 3.13 的精簡版 Linux
FROM python:3.13-slim
WORKDIR /app

# 先複製套件清單並安裝（RUN：建立 Image 時執行）
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# 再複製程式碼
COPY . .
EXPOSE 8000

# CMD：容器啟動時執行，先更新資料表再啟動 API
CMD ["sh", "-c", "alembic upgrade head && uvicorn main:app --host 0.0.0.0 --port 8000 --root-path /api"]
```

</div>

<div class="grid grid-cols-2 gap-4" style="margin-top:8px;">
  <div class="tip-box"><div class="tip-icon">🌐</div><div><code>--host 0.0.0.0</code>：容器外面才連得進來（預設 127.0.0.1 只有容器自己）。</div></div>
  <div class="tip-box"><div class="tip-icon">🛣️</div><div><code>--root-path /api</code>：告訴 FastAPI 它在 <code>/api</code> 底下，Swagger 才開得起來。</div></div>
</div>

<!--
【5 分鐘】
逐行說明：FROM 從哪個 Image 開始；WORKDIR 之後都在 /app 裡做（像 cd）；COPY 從電腦複製檔案進去；RUN 建立 Image 時執行；CMD 容器啟動時執行。
RUN 和 CMD 的差別最容易搞混：RUN 是做調理包時就做好的事（裝套件），CMD 是每次加熱時做的事（啟動伺服器）。
alembic upgrade head 放在啟動時執行，資料庫是空的就建表，已經是最新的就什麼都不做。
-->

---

<div class="page-title"><div class="pt-icon">🧱</div><div><h2>為什麼先 COPY requirements.txt？</h2><div class="pt-sub">每一行指令都是一層，沒變的層會直接重用</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:6px;align-items:start;grid-template-columns:1.1fr 1fr;">
<table class="cmp mini">
  <thead><tr><th>只改了 main.py，重新 build</th><th>結果</th></tr></thead>
  <tbody>
    <tr><td><code>FROM python:3.13-slim</code></td><td>✅ 重用</td></tr>
    <tr><td><code>COPY requirements.txt .</code></td><td>✅ 重用（沒變）</td></tr>
    <tr><td><code>RUN pip install ...</code></td><td>✅ 重用，<b>省下好幾分鐘</b></td></tr>
    <tr><td><code>COPY . .</code></td><td>🔄 重做（main.py 變了）</td></tr>
  </tbody>
</table>
<div>
<div class="code-window sm xs">
<div class="cw-bar"><div class="cw-title">backend/.dockerignore</div></div>

```text
.venv
__pycache__
*.db
.env
```

</div>
<div class="tip-box" style="margin-top:10px;"><div class="tip-icon">🙈</div><div>像 .gitignore：這些<b>不要</b>複製進 Image。尤其 <code>.env</code> 和資料庫。</div></div>
</div>
</div>

<!--
【3 分鐘】
如果寫成先 COPY . . 再 pip install，每改一行程式，pip install 就要整個重跑。
.venv 是 Windows 或 Mac 上建立的虛擬環境，放進 Linux 容器也不能用，而且很大。
-->

---

<div class="page-title"><div class="pt-icon">🖼️</div><div><h2>前端 Dockerfile：兩個階段</h2><div class="pt-sub">用 Node 建置，用 Nginx 送出；最後的 Image 不需要 Node</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-4" style="margin-top:6px;align-items:start;grid-template-columns:1.2fr 1fr;">
<div class="code-window sm xs">
<div class="cw-bar"><div class="cw-title">frontend/Dockerfile</div></div>

```dockerfile
# 第一階段：用 Node.js 把 Vue 建置成 HTML、JS、CSS
FROM node:24-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# 第二階段：只留下建置好的檔案，交給 Nginx
FROM nginx:alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
```

</div>
<div>
<div class="code-window sm xs">
<div class="cw-bar"><div class="cw-title">frontend/nginx.conf</div></div>

```nginx
server {
    listen 80;
    root /usr/share/nginx/html;

    location / {
        # 找不到檔案就回 index.html
        try_files $uri $uri/ /index.html;
    }
}
```

</div>
<div class="tip-box" style="margin-top:8px;"><div class="tip-icon">🧭</div><div>少了 <code>try_files</code>，在 <code>/events/1</code> 按重新整理會 <b>404</b>：伺服器上沒有這個檔案，要交給 Vue Router。</div></div>
</div>
</div>

<!--
【4 分鐘】
npm ci：照 package-lock.json 安裝一模一樣的版本，適合建置用。
S8 的 npm run build 產生 dist 資料夾，裡面只有 HTML、JS、CSS，任何網頁伺服器都能送出，不需要 Node。
-->

---

<div class="page-title"><div class="pt-icon">🔀</div><div><h2>前端的 API 網址：開發和上線不一樣</h2><div class="pt-sub">S9 把 <code>http://127.0.0.1:8000</code> 寫死在 api.js，上線前要改</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-4" style="margin-top:6px;align-items:start;grid-template-columns:1fr 1fr;">
<div>
<div class="code-window sm xs">
<div class="cw-bar"><div class="cw-title">frontend/.env.development（npm run dev 用）</div></div>

```text
VITE_API_URL=http://127.0.0.1:8000
```

</div>
<div class="code-window sm xs" style="margin-top:8px;">
<div class="cw-bar"><div class="cw-title">frontend/.env.production（npm run build 用）</div></div>

```text
VITE_API_URL=/api
```

</div>
</div>
<div>
<div class="code-window sm xs">
<div class="cw-bar"><div class="cw-title">src/api.js</div></div>

```js
import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 5000,
})
```

</div>
<div class="tip-box" style="margin-top:8px;"><div class="tip-icon">📡</div><div><b>Axios</b>（S9）：前端用來呼叫 API 的程式庫。<code>baseURL</code> 會自動加在每個請求前面：<code>api.get('/events')</code> 上線後實際送到 <code>/api/events</code>。</div></div>
</div>
</div>

<div class="tip-box" style="margin-top:12px;"><div class="tip-icon">😱</div><div>沒改的話：別人的瀏覽器會去連<b>他自己電腦</b>的 127.0.0.1:8000，當然連不到。</div></div>

<!--
【2 分鐘】
先快速複習 S9：Axios 是在瀏覽器裡送出 HTTP 請求的 JavaScript 程式庫（瀏覽器內建的 fetch 也能做，Axios 多了自動轉 JSON、錯誤處理和共用設定）。S9 用 axios.create 建立一個共用的 api 物件，所有頁面都用它呼叫後端，所以網址只要改這一個地方。
實測：npm run build 之後，打包出來的程式裡 baseURL 變成 /api，找不到 127.0.0.1:8000。
VITE_ 開頭的變數才會被放進前端程式；也因此前端的 .env 不能放任何秘密，使用者都看得到。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">10</div>
  <h2>Docker Compose</h2>
  <div class="sec-sub">一個檔案，管理好幾個容器</div>
</div>

<!--
【0 分鐘】
直接進入下一頁。
-->

---

<div class="page-title"><div class="pt-icon">🎼</div><div><h2>為什麼需要 Compose？</h2><div class="pt-sub">兩個容器，每次都要打這麼長的指令嗎？</div></div></div>
<div class="title-underline"></div>

<div class="code-window" style="margin-top:6px;">
<div class="cw-bar"><div class="cw-title">沒有 Compose</div></div>
<pre class="out" style="font-size:13px;"><span class="dim">$</span> docker build -t event-backend ./backend
<span class="dim">$</span> docker build -t event-frontend ./frontend
<span class="dim">$</span> docker volume create db-data
<span class="dim">$</span> docker run -d --env-file .env -e DATABASE_URL=... -v db-data:/app/data -p 127.0.0.1:8000:8000 ...
<span class="dim">$</span> docker run -d -p 127.0.0.1:8080:80 ...</pre>
</div>

<div class="tip-box" style="margin-top:12px;"><div class="tip-icon">🎯</div><div>Compose：把這些設定寫進 <code>compose.yaml</code>，之後只要一行 <code>docker compose up -d</code>。</div></div>

<!--
【2 分鐘】
就像把一長串指令寫成程式：可以重複執行、可以放進 Git、別人也看得懂。
-->

---

<div class="page-title"><div class="pt-icon">📄</div><div><h2>compose.yaml 逐段看</h2><div class="pt-sub">兩個服務、一個 Volume、一個 Network，都寫在這一個檔案</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-4" style="margin-top:6px;align-items:start;grid-template-columns:1.15fr 1fr;">
<div class="code-window sm xs">
<div class="cw-bar"><div class="cw-title">event-app/compose.yaml（上半）</div></div>

```yaml
services:
  backend:
    build: ./backend          # 用這個資料夾的 Dockerfile
    env_file: .env            # 從 .env 讀 SECRET_KEY
    environment:
      DATABASE_URL: sqlite:////app/data/events.db
    volumes:
      - db-data:/app/data     # 資料存到容器外面
    ports:
      - "127.0.0.1:8000:8000" # 主機:容器，只開給本機
    networks:
      - event-net             # 加入內部網路（下一頁）
    restart: unless-stopped   # 當掉或重開機就自動啟動
```

</div>
<div class="code-window sm xs">
<div class="cw-bar"><div class="cw-title">event-app/compose.yaml（下半）</div></div>

```yaml
  frontend:
    build: ./frontend
    ports:
      - "127.0.0.1:8080:80"
    depends_on:
      - backend               # 先啟動 backend
    networks:
      - event-net
    restart: unless-stopped

volumes:
  db-data:                    # 宣告這個 Volume
networks:
  event-net:                  # 宣告這個 Network
```

</div>
</div>

<div class="tip-box" style="margin-top:10px;"><div class="tip-icon">📏</div><div>YAML 用<b>縮排</b>表示層級，和 Python 一樣，<b>只能用空白，不能用 Tab</b>。<code>backend</code> 和 <code>frontend</code> 要對齊。</div></div>

<!--
【5 分鐘】
sqlite 後面是四個斜線：sqlite:/// 加上絕對路徑 /app/data/events.db。
ports 前面加 127.0.0.1：只讓 VM 自己連得到，外面的人要經過 Nginx（第 14 單元解釋為什麼一定要這樣）。
database.py 要改成讀環境變數 DATABASE_URL，沒設定時才用原本的 events.db；Alembic 的 env.py 也要用同一個網址。參考專案已改好。
networks 不寫的話，Compose 也會自動建立一個預設網路；明確寫出來，是為了下一頁說明，以及之後加入更多服務時比較清楚。
-->

---

<div class="page-title"><div class="pt-icon">🕸️</div><div><h2>Docker Network：容器之間的內部網路</h2><div class="pt-sub">同一個 Network 裡的容器，用<b>服務名稱</b>就能互相連線</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-4" style="margin-top:6px;align-items:start;grid-template-columns:1fr 1.1fr;">
<div>
  <div class="arch" style="grid-template-columns:1fr auto 1fr;">
    <div class="box front"><div class="bi">🖼️</div><div class="bt">frontend</div><div class="bd">event-net</div></div>
    <div class="ar">http://backend:8000<br><span class="big">→</span></div>
    <div class="box back"><div class="bi">🐍</div><div class="bt">backend</div><div class="bd">event-net</div></div>
  </div>
  <div class="tip-box" style="margin-top:10px;"><div class="tip-icon">📖</div><div>Docker 內建 DNS（S7）：在 event-net 裡，<code>backend</code> 這個名字會自動翻譯成 backend 容器的 IP。</div></div>
</div>
<table class="cmp mini">
  <thead><tr><th>從哪裡連</th><th>用什麼網址</th></tr></thead>
  <tbody>
    <tr><td>VM 上的 Nginx</td><td><code>127.0.0.1:8000</code>（經過 ports）</td></tr>
    <tr><td>同一個 Network 的容器</td><td><code>backend:8000</code>（不需要 ports）</td></tr>
    <tr><td>容器裡的 <code>localhost</code></td><td><b>容器自己</b>，不是 VM，也不是別的容器</td></tr>
  </tbody>
</table>
</div>

<div class="tip-box" style="margin-top:12px;"><div class="tip-icon">🔮</div><div>之後會用到：加入 <b>PostgreSQL</b>、<b>Redis</b> 容器時，只放在內部 Network、<b>不開 ports</b>，外面完全連不到，只有 backend 能用 <code>db:5432</code> 連進去。Nginx 也可以搬進 Compose，改成 <code>proxy_pass http://backend:8000/</code>。</div></div>

<!--
【2 分鐘】
這頁是為之後做準備：今天的架構裡，容器之間其實還不需要互相連線（都由 VM 上的 Nginx 經過 ports 轉進去），但正式專案常常會有資料庫、快取等多個容器，就要靠 Docker Network。
最常見的錯誤是第三列：在容器裡寫 localhost:8000 想連另一個容器，結果連到自己。
可以讓學生試：docker network ls 會看到 event-app_event-net（Compose 會在前面加上專案名稱）。docker compose exec frontend wget -qO- http://backend:8000/events 可以從 frontend 容器裡呼叫 backend（這兩個指令沒有實際執行過）。
-->

---

<div class="page-title"><div class="pt-icon">💾</div><div><h2>Volume：讓資料活得比容器久</h2><div class="pt-sub">容器裡的 <code>/app/data</code>，其實存在 Docker 管理的資料卷</div></div></div>
<div class="title-underline"></div>

<div class="arch" style="margin-top:16px;grid-template-columns:1fr auto 1fr;">
  <div class="box back"><div class="bi">🐍</div><div class="bt">backend 容器</div><div class="bd">程式讀寫<br>/app/data/events.db</div></div>
  <div class="ar">實際存在<br><span class="big">⇄</span></div>
  <div class="box db"><div class="bi">💾</div><div class="bt">Volume：db-data</div><div class="bd">在容器外面<br>容器刪掉也還在</div></div>
</div>

<div class="grid grid-cols-2 gap-4" style="margin-top:16px;">
  <div class="tip-box"><div class="tip-icon">✅</div><div>改程式、重建容器、VM 重開機：資料<b>都還在</b>。</div></div>
  <div class="tip-box"><div class="tip-icon">📂</div><div>只掛 <code>/app/data</code> 資料夾，不掛整個 <code>/app</code>，否則程式更新會被舊檔案蓋住。</div></div>
</div>

<!--
【3 分鐘】
為什麼把資料庫放在 data 子資料夾：volume 只負責資料，程式碼還是跟著 Image 走。
-->

---

<div class="page-title"><div class="pt-icon">🤫</div><div><h2>SECRET_KEY 放在 .env</h2><div class="pt-sub">S5 說過：金鑰不能寫死在程式裡，也不能推上 GitHub</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:6px;align-items:start;grid-template-columns:1.2fr 1fr;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">VM 的終端機（在 event-app 裡）</div></div>
<pre class="out" style="font-size:13px;"><span class="dim">$</span> echo "SECRET_KEY=$(openssl rand -hex 32)" &gt; .env
<span class="dim">$</span> chmod 600 .env
<span class="dim">$</span> cat .env
SECRET_KEY=<span class="dim">（64 個隨機字元）</span></pre>
</div>
<div>
  <ul class="check-list">
    <li><span class="ck">1</span><span>每台伺服器自己產生，<b>不要</b>和開發用的一樣</span></li>
    <li><span class="ck">2</span><span>換了 SECRET_KEY，之前的 Token 全部失效，要重新登入</span></li>
  </ul>
</div>
</div>

<!--
【2 分鐘】
openssl rand -hex 32：產生 32 個隨機位元組，用 16 進位表示，所以是 64 個字元。
chmod 600 是第 4 單元學的。
-->

---

<div class="page-title"><div class="pt-icon">🤖</div><div><h2>AI 挑戰：過時的 Compose 寫法</h2><div class="pt-sub">AI 學過很多舊教學，常給已經淘汰的寫法</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
<div class="code-window sm xs">
<div class="cw-bar"><div class="cw-title">AI 給的</div></div>

```yaml
version: "3.8"
services:
  backend:
    ...
```

<pre class="out" style="margin:0;padding:8px 14px;border-top:1px solid #334155;font-size:12px;"><span class="dim">$</span> docker-compose up -d</pre>
</div>
<div>
  <table class="cmp mini">
    <thead><tr><th>舊寫法</th><th>現在</th></tr></thead>
    <tbody>
      <tr><td><code>docker-compose</code>（中間有 -）</td><td><code>docker compose</code></td></tr>
      <tr><td><code>version: "3.8"</code></td><td>不用寫，會出現 obsolete 警告</td></tr>
      <tr><td><code>docker-compose.yml</code></td><td><code>compose.yaml</code>（舊檔名也能用）</td></tr>
    </tbody>
  </table>
  <div class="tip-box" style="margin-top:10px;"><div class="tip-icon">🔍</div><div>和 S8 的 <code>vue create</code> 一樣：遇到指令，<b>對照官方文件</b>確認是不是現在的寫法。</div></div>
</div>
</div>

<!--
【2 分鐘】
Compose V2 看到 version 欄位會警告 the attribute version is obsolete。
docker-compose（V1）已經停止維護，有些新的 Ubuntu 上根本沒有這個指令。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">11</div>
  <h2>啟動、停止及查看 Log</h2>
  <div class="sec-sub">日常維運的指令</div>
</div>

<!--
【0 分鐘】
直接進入下一頁。
-->

---

<div class="page-title"><div class="pt-icon">🎛️</div><div><h2>Compose 常用指令</h2><div class="pt-sub">都要在 compose.yaml 所在的資料夾執行</div></div></div>
<div class="title-underline"></div>

<table class="cmp" style="margin-top:8px;">
  <thead><tr><th>指令</th><th>做什麼</th></tr></thead>
  <tbody>
    <tr><td><code>docker compose up -d --build</code></td><td>建置 Image，並在背景啟動所有服務（改程式後也用這個）</td></tr>
    <tr><td><code>docker compose ps</code></td><td>看每個服務的狀態</td></tr>
    <tr><td><code>docker compose logs -f backend</code></td><td>持續看 backend 的 Log（Ctrl + C 離開）</td></tr>
    <tr><td><code>docker compose stop</code> / <code>start</code></td><td>暫停 / 繼續，容器還在</td></tr>
    <tr><td><code>docker compose restart backend</code></td><td>重新啟動某個服務</td></tr>
    <tr><td><code>docker compose down</code></td><td>停止並<b>刪除容器</b>（Volume 保留）</td></tr>
    <tr><td><code>docker compose exec backend sh</code></td><td>進到容器裡面打指令（exit 離開）</td></tr>
  </tbody>
</table>

<!--
【4 分鐘】
exec 很好用：可以進容器看檔案、確認環境變數。但在容器裡改的東西，容器重建就不見了，要改就改原始碼再重新 build。
-->

---

<div class="page-title"><div class="pt-icon">📜</div><div><h2>看 Log 找問題</h2><div class="pt-sub">容器起不來，答案幾乎都在 Log 裡</div></div></div>
<div class="title-underline"></div>

<div class="code-window" style="margin-top:6px;">
<div class="cw-bar"><div class="cw-title">VM 的終端機</div></div>
<pre class="out" style="font-size:12.5px;"><span class="dim">$</span> docker compose ps
NAME                   SERVICE    STATUS                         PORTS
event-app-backend-1    backend    <span class="err">Restarting (1) 3 seconds ago</span>
event-app-frontend-1   frontend   <span class="ok">Up 2 minutes</span>                   127.0.0.1:8080-&gt;80/tcp
<span class="dim">$</span> docker compose logs backend
backend-1  |   File "/app/main.py", line 18, in &lt;module&gt;
backend-1  |     SECRET_KEY = os.environ["SECRET_KEY"]
backend-1  | <span class="err">KeyError: 'SECRET_KEY'</span></pre>
</div>

<div class="tip-box" style="margin-top:12px;"><div class="tip-icon">🔎</div><div>一直 <b>Restarting</b> = 程式一啟動就當掉。看 Log 最後幾行：這裡是忘了建立 <code>.env</code>。</div></div>

<!--
【3 分鐘】
這是示意的輸出（欄位有刪減），錯誤訊息是 S5 寫的 os.environ 讀不到 SECRET_KEY 時，Python 會出現的 KeyError。
讀 Log 的方法和 S3 讀 Python 錯誤訊息一樣：從最後一行往上看。
-->

---

<div class="page-title"><div class="pt-icon">🪤</div><div><h2>down 和 down -v：差一個字母</h2><div class="pt-sub">驗證資料持久化，也小心不要誤刪</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:6px;align-items:start;grid-template-columns:1.1fr 1fr;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">測試：資料還在嗎？</div></div>
<pre class="out" style="font-size:13px;"><span class="dim"># 1. 在網站上新增一個活動</span>
<span class="dim">$</span> docker compose down
<span class="dim">$</span> docker compose up -d
<span class="dim"># 2. 重新整理：</span><span class="ok">活動還在 ✅</span>
&nbsp;
<span class="dim">$</span> docker compose down <span class="err">-v</span>
<span class="dim">$</span> docker compose up -d
<span class="dim"># 3. 重新整理：</span><span class="err">全部消失 ❌</span></pre>
</div>
<div>
  <div class="tip-box"><div class="tip-icon">🚨</div><div><code>-v</code> 會連 <b>Volume 一起刪除</b>，資料庫就沒了。正式上線後幾乎不會用到。</div></div>
  <div class="tip-box" style="margin-top:10px;"><div class="tip-icon">💡</div><div>想備份？資料都在 Volume 裡，可以用 <code>docker compose cp</code> 把 events.db 複製出來。</div></div>
</div>
</div>

<!--
【3 分鐘】
這就是驗收標準「容器重新啟動後，資料不會遺失」的測試方法。請學生實際做前半段，後半段口頭說明就好。
-->

---
layout: center
class: end-slide
---

<div style="position:relative;z-index:2;">
  <div style="font-size:72px;line-height:1.2;margin-bottom:12px;">☕</div>
  <h1 style="font-size:48px;line-height:1.3;">休息 10 分鐘</h1>
  <p style="margin-top:20px;">最後一節：讓全世界連得到你的網站</p>
</div>

<!--
【10 分鐘】
休息時請學生把 event-app 推上 GitHub（.env 不要推），第三節要在 VM 上 git clone。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">12</div>
  <h2>網路與部署觀念</h2>
  <div class="sec-sub">第三節：S7 學過的，今天全部用上</div>
</div>

<!--
【0 分鐘】
第三節：網路與網站部署。
-->

---

<div class="page-title"><div class="pt-icon">🧠</div><div><h2>S7 的科普，今天變成實戰</h2><div class="pt-sub">部署時每一個名詞都會遇到</div></div></div>
<div class="title-underline"></div>

<table class="cmp" style="margin-top:8px;">
  <thead><tr><th>名詞</th><th>一句話複習</th><th>今天在哪裡用到</th></tr></thead>
  <tbody>
    <tr><td><b>IP</b></td><td>網路上的門牌號碼</td><td>VM 的公有 IP，別人用它連進來</td></tr>
    <tr><td><b>DNS</b></td><td>把網域名稱翻譯成 IP</td><td>有網域的話，設定 A 紀錄指到 VM</td></tr>
    <tr><td><b>Port</b></td><td>同一台電腦上的不同門</td><td>22 SSH、80 HTTP、443 HTTPS</td></tr>
    <tr><td><b>防火牆</b></td><td>決定哪些門可以進</td><td>只開 22、80、443</td></tr>
    <tr><td><b>HTTPS</b></td><td>加密的 HTTP</td><td>保護登入的帳號密碼</td></tr>
  </tbody>
</table>

<!--
【4 分鐘】
可以快速問答：SSH 是幾號 Port？HTTPS 呢？為什麼不能直接開 8000 給外面？
-->

---

<div class="page-title"><div class="pt-icon">🏠</div><div><h2>VM 的公有 IP 和私有 IP</h2><div class="pt-sub">VM 自己看到的 IP，常常不是別人連的那個</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:6px;align-items:start;grid-template-columns:1.2fr 1fr;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">VM 的終端機（示意）</div></div>
<pre class="out" style="font-size:13px;"><span class="dim">$</span> ip -4 addr show
    inet 127.0.0.1/8 <span class="dim">... lo</span>
    inet <span class="ok">10.0.0.5</span>/24 <span class="dim">... eth0   ← 私有 IP</span>
&nbsp;
<span class="dim">$</span> curl ifconfig.me
<span class="ok">203.0.113.10</span>      <span class="dim">← 公有 IP</span></pre>
</div>
<div>
  <ul class="check-list">
    <li><span class="ck">1</span><span>雲端平台用 NAT（S7）把公有 IP 轉給 VM</span></li>
    <li><span class="ck">2</span><span>給別人的網址用<b>公有 IP</b>：<code>http://203.0.113.10</code></span></li>
    <li><span class="ck">3</span><span>公有 IP 也可以在雲端平台的 VM 頁面找到</span></li>
  </ul>
</div>
</div>

<!--
【3 分鐘】
IP 都是範例值。有些平台會直接把公有 IP 設在 VM 上，那 ip addr 就看得到，依平台而定。
curl ifconfig.me 會連到外部網站查詢自己的對外 IP。
-->

---

<div class="page-title"><div class="pt-icon">🔤</div><div><h2>Domain Name 與 DNS</h2><div class="pt-sub">沒有網域也能上線；有網域才能申請 HTTPS 憑證</div></div></div>
<div class="title-underline"></div>

<table class="cmp" style="margin-top:8px;">
  <thead><tr><th>DNS 紀錄</th><th>名稱</th><th>值</th><th>意思</th></tr></thead>
  <tbody>
    <tr><td><b>A</b></td><td><code>event.example.com</code></td><td><code>203.0.113.10</code></td><td>這個網域指向這個 IPv4</td></tr>
    <tr><td><b>AAAA</b></td><td><code>event.example.com</code></td><td>IPv6 位址</td><td>同上，IPv6 版</td></tr>
  </tbody>
</table>

<div class="tip-box" style="margin-top:12px;"><div class="tip-icon">⏳</div><div>改了 DNS 不會馬上生效，可能要等幾分鐘到幾小時（S7 的快取）。用 <code>nslookup event.example.com</code> 確認。</div></div>

<!--
【2 分鐘】
網域要花錢註冊，課堂不強制。沒有網域的同學，今天用公有 IP 上線就好。
-->

---

<div class="page-title"><div class="pt-icon">🧱</div><div><h2>防火牆：兩道門</h2><div class="pt-sub">兩道都要放行，外面才連得進來</div></div></div>
<div class="title-underline"></div>

<div class="arch" style="margin-top:16px;grid-template-columns:1fr auto 1fr auto 1fr;">
  <div class="box"><div class="bi">🌍</div><div class="bt">網際網路</div><div class="bd">使用者的瀏覽器</div></div>
  <div class="ar">第一道<br><span class="big">→</span></div>
  <div class="box front"><div class="bi">☁️</div><div class="bt">雲端平台防火牆</div><div class="bd">安全群組、網路規則<br>在平台網頁上設定</div></div>
  <div class="ar">第二道<br><span class="big">→</span></div>
  <div class="box back"><div class="bi">🐧</div><div class="bt">VM 裡的 ufw</div><div class="bd">Ubuntu 的防火牆<br>用指令設定</div></div>
</div>

<div class="tip-box" style="margin-top:18px;"><div class="tip-icon">🔑</div><div>原則：<b>只開需要的門</b>。今天需要：22（SSH）、80（HTTP）、443（HTTPS）。</div></div>

<!--
【3 分鐘】
最常見的狀況：VM 裡一切正常、curl localhost 也正常，但外面連不到，原因是雲端平台的防火牆沒開 80。
雲端平台防火牆的設定畫面依平台不同，請依課程使用的平台補充。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">13</div>
  <h2>Web Server 與 Reverse Proxy</h2>
  <div class="sec-sub">Nginx：網站的總機</div>
</div>

<!--
【0 分鐘】
直接進入下一頁。
-->

---

<div class="page-title"><div class="pt-icon">🛎️</div><div><h2>Reverse Proxy 是什麼？</h2><div class="pt-sub">外面只看到一個入口，裡面再分給不同的服務</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;">
  <div class="card"><div class="card-icon tint-indigo">🏨</div><h3>比喻：飯店櫃台</h3><p>客人只找櫃台。要訂房，櫃台轉給訂房部；要吃飯，轉給餐廳。客人不用知道每個部門在幾樓。</p></div>
  <div class="card"><div class="card-icon tint-green">🔀</div><h3>Nginx 做的事</h3><p>使用者只連 80 Port。<code>/api/</code> 開頭轉給 FastAPI，其他轉給 Vue 前端。FastAPI 和前端都躲在後面。</p></div>
</div>

<table class="cmp mini" style="margin-top:12px;">
  <thead><tr><th>好處</th><th>說明</th></tr></thead>
  <tbody>
    <tr><td>同一個網址</td><td>前端和 API 同源，<b>不需要 CORS</b>（S9）</td></tr>
    <tr><td>HTTPS 只做一次</td><td>憑證裝在 Nginx，後面的服務不用管</td></tr>
    <tr><td>後端不直接曝光</td><td>8000、8080 不對外開放</td></tr>
  </tbody>
</table>

<!--
【4 分鐘】
為什麼叫 Reverse（反向）：一般的 Proxy 代表「使用者」出去上網；Reverse Proxy 代表「伺服器」接待外面的人。
-->

---

<div class="page-title"><div class="pt-icon">🌊</div><div><h2>今天的完整流量</h2><div class="pt-sub">一個請求，從使用者的瀏覽器到資料庫再回來</div></div></div>
<div class="title-underline"></div>

<div class="arch" style="margin-top:12px;grid-template-columns:0.9fr auto 1fr auto 1.1fr;">
  <div class="box"><div class="bi">📱</div><div class="bt">① 使用者</div><div class="bd">瀏覽器打開<br>http://203.0.113.10</div></div>
  <div class="ar">Port 80<br><span class="big">→</span></div>
  <div class="box front"><div class="bi">🔀</div><div class="bt">② Nginx（VM 上）</div><div class="bd">看網址決定<br>交給誰</div></div>
  <div class="ar">/ 開頭<br><span class="big">→</span></div>
  <div class="box front"><div class="bi">🖼️</div><div class="bt">③ frontend 容器</div><div class="bd">127.0.0.1:8080<br>送出 Vue 的 HTML、JS</div></div>
</div>
<div class="arch" style="margin-top:10px;grid-template-columns:0.9fr auto 1fr auto 1.1fr;">
  <div></div><div></div>
  <div class="ar" style="text-align:center;">/api/ 開頭 ⬇</div>
  <div></div><div></div>
</div>
<div class="arch" style="margin-top:6px;grid-template-columns:0.9fr auto 1fr auto 1.1fr;">
  <div></div><div></div>
  <div class="box back"><div class="bi">🐍</div><div class="bt">④ backend 容器</div><div class="bd">127.0.0.1:8000<br>FastAPI</div></div>
  <div class="ar">SQL<br><span class="big">⇄</span></div>
  <div class="box db"><div class="bi">🗄️</div><div class="bt">⑤ SQLite</div><div class="bd">在 Volume 裡<br>回傳 JSON</div></div>
</div>

<!--
【5 分鐘】
這張圖是今天第三節最重要的一頁，可以請學生自己畫一次。
例子：瀏覽器要 /api/events，Nginx 看到 /api/ 開頭，轉給 127.0.0.1:8000 的 /events，FastAPI 查 SQLite，回傳 JSON，原路回到瀏覽器。
-->

---

<div class="page-title"><div class="pt-icon">🟩</div><div><h2>Nginx 簡介</h2><div class="pt-sub">讀作 engine-x，全世界最常用的網頁伺服器之一</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-3 gap-4" style="margin-top:10px;">
  <div class="card"><div class="card-icon tint-green">📄</div><h3>送出靜態檔案</h3><p>HTML、CSS、JS、圖片。前端容器裡就是用 Nginx 做這件事。</p></div>
  <div class="card"><div class="card-icon tint-indigo">🔀</div><h3>Reverse Proxy</h3><p>把請求轉給後面的服務，例如 FastAPI。</p></div>
  <div class="card"><div class="card-icon tint-amber">🔒</div><h3>HTTPS</h3><p>裝上憑證，幫整個網站加密。</p></div>
</div>

<div class="tip-box" style="margin-top:14px;"><div class="tip-icon">🧩</div><div>今天會有<b>兩個</b> Nginx：VM 上的負責分流（第 15 單元），前端容器裡的負責送出 Vue 的檔案（第 9 單元）。</div></div>

<!--
【3 分鐘】
兩個 Nginx 容易混淆，請學生記住：VM 上的是總機，容器裡的是前端專用。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">14</div>
  <h2>VM 網路及防火牆檢查</h2>
  <div class="sec-sub">開對的門，關好其他的門</div>
</div>

<!--
【0 分鐘】
直接進入下一頁。
-->

---

<div class="page-title"><div class="pt-icon">🧱</div><div><h2>設定 ufw</h2><div class="pt-sub">先放行 SSH，再啟用，否則會把自己鎖在門外</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:6px;align-items:start;grid-template-columns:1.2fr 1fr;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">VM 的終端機</div></div>
<pre class="out" style="font-size:13px;"><span class="dim">$</span> sudo ufw allow OpenSSH       <span class="dim"># 22</span>
<span class="dim">$</span> sudo ufw allow 80/tcp
<span class="dim">$</span> sudo ufw allow 443/tcp
<span class="dim">$</span> sudo ufw enable
<span class="dim">$</span> sudo ufw status
Status: <span class="ok">active</span>
To          Action   From
--          ------   ----
OpenSSH     ALLOW    Anywhere
80/tcp      ALLOW    Anywhere
443/tcp     ALLOW    Anywhere</pre>
</div>
<div>
  <div class="tip-box"><div class="tip-icon">🔒</div><div>順序很重要：沒先 allow OpenSSH 就 enable，SSH 會<b>立刻斷線</b>，而且連不回來。</div></div>
  <div class="tip-box" style="margin-top:10px;"><div class="tip-icon">☁️</div><div>別忘了第二道門：雲端平台的防火牆也要開 80、443。</div></div>
</div>
</div>

<!--
【4 分鐘】
ufw status 的輸出有刪減（實際還會列出 v6 的規則）。
如果真的把自己鎖在外面，多數雲端平台有網頁版的序列主控台可以救，但很麻煩，所以一定照順序做。
-->

---

<div class="page-title"><div class="pt-icon">🕳️</div><div><h2>陷阱：Docker 會繞過 ufw</h2><div class="pt-sub">為什麼 compose.yaml 的 ports 要寫 127.0.0.1</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
<div class="code-window sm xs">
<div class="cw-bar"><div class="cw-title">❌ 危險</div></div>

```yaml
ports:
  - "8000:8000"
```

<pre class="out" style="margin:0;padding:8px 14px;border-top:1px solid #334155;font-size:12px;">ufw 沒開 8000，<span class="err">外面還是連得到</span></pre>
</div>
<div class="code-window sm xs">
<div class="cw-bar"><div class="cw-title">✅ 安全</div></div>

```yaml
ports:
  - "127.0.0.1:8000:8000"
```

<pre class="out" style="margin:0;padding:8px 14px;border-top:1px solid #334155;font-size:12px;">只有 VM 自己（Nginx）<span class="ok">連得到</span></pre>
</div>
</div>

<div class="tip-box" style="margin-top:12px;"><div class="tip-icon">🔍</div><div>原因：Docker 自己修改系統的防火牆規則，排在 ufw 的前面。這是 Docker 官方文件也提醒過的問題。</div></div>

<!--
【4 分鐘】
這是很多人部署後才發現的安全問題：以為防火牆擋住了，其實 API 一直對外開放。
用第 5 單元的 ss -tlnp 檢查：看到 0.0.0.0:8000 就要小心，應該是 127.0.0.1:8000。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">15</div>
  <h2>Nginx 安裝與 Reverse Proxy 設定</h2>
  <div class="sec-sub">VM 上的總機</div>
</div>

<!--
【0 分鐘】
直接進入下一頁。
-->

---

<div class="page-title"><div class="pt-icon">📥</div><div><h2>安裝 Nginx</h2><div class="pt-sub">裝好就會自動啟動</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:6px;align-items:start;grid-template-columns:1.2fr 1fr;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">VM 的終端機</div></div>
<pre class="out" style="font-size:13px;"><span class="dim">$</span> sudo apt install -y nginx
<span class="dim">$</span> systemctl status nginx
     Active: <span class="ok">active (running)</span>
<span class="dim">$</span> curl -s localhost | grep title
&lt;title&gt;<span class="ok">Welcome to nginx!</span>&lt;/title&gt;</pre>
</div>
<div>
  <ul class="check-list">
    <li><span class="ck">1</span><span>用手機或自己的電腦打開 <code>http://你的公有IP</code></span></li>
    <li><span class="ck">2</span><span>看到 <b>Welcome to nginx!</b>：網路、兩道防火牆都通了 🎉</span></li>
    <li><span class="ck">3</span><span>看不到：先回去檢查第 14 單元</span></li>
  </ul>
</div>
</div>

<!--
【4 分鐘】
這一步是很好的檢查點：在設定反向代理之前，先確認外面連得到 Nginx。這樣之後出問題，就知道不是防火牆的問題。
-->

---

<div class="page-title"><div class="pt-icon">🔀</div><div><h2>Reverse Proxy 設定檔</h2><div class="pt-sub">新增 <code>/etc/nginx/sites-available/event-app</code></div></div></div>
<div class="title-underline"></div>

<div class="grid gap-4" style="margin-top:6px;align-items:start;grid-template-columns:1.35fr 1fr;">
<div class="code-window sm xs">
<div class="cw-bar"><div class="cw-title">sudo vim /etc/nginx/sites-available/event-app</div></div>

```nginx
server {
    listen 80;
    server_name _;

    # /api/ 開頭 → FastAPI（去掉 /api）
    location /api/ {
        proxy_pass http://127.0.0.1:8000/;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }

    # 其他 → Vue 前端容器
    location / {
        proxy_pass http://127.0.0.1:8080;
        proxy_set_header Host $host;
    }
}
```

</div>
<table class="cmp mini">
  <thead><tr><th>設定</th><th>意思</th></tr></thead>
  <tbody>
    <tr><td><code>listen 80</code></td><td>聽 80 Port</td></tr>
    <tr><td><code>server_name _</code></td><td>任何網址都接（有網域就寫網域）</td></tr>
    <tr><td><code>location</code></td><td>網址開頭符合，就套用</td></tr>
    <tr><td><code>proxy_pass</code></td><td>轉給誰</td></tr>
    <tr><td><code>proxy_set_header</code></td><td>告訴後端：真正的使用者是誰</td></tr>
  </tbody>
</table>
</div>

<!--
【6 分鐘】
Nginx 會選「最長符合」的 location：/api/events 同時符合 / 和 /api/，選比較長的 /api/。
X-Real-IP：沒有這行，FastAPI 看到的使用者 IP 全部都是 127.0.0.1（因為是 Nginx 轉過去的）。網路上的範例常再加 X-Forwarded-For、X-Forwarded-Proto 兩行，作用類似，加了也可以。
-->

---

<div class="page-title"><div class="pt-icon">✅</div><div><h2>啟用設定，檢查，重新載入</h2><div class="pt-sub">改 Nginx 設定的標準流程</div></div></div>
<div class="title-underline"></div>

<div class="code-window" style="margin-top:6px;">
<div class="cw-bar"><div class="cw-title">VM 的終端機</div></div>
<pre class="out" style="font-size:13px;"><span class="dim"># 1. 啟用：在 sites-enabled 建立捷徑</span>
<span class="dim">$</span> sudo ln -s /etc/nginx/sites-available/event-app /etc/nginx/sites-enabled/
<span class="dim"># 2. 關掉預設的 Welcome 頁</span>
<span class="dim">$</span> sudo rm /etc/nginx/sites-enabled/default
<span class="dim"># 3. 檢查語法</span>
<span class="dim">$</span> sudo nginx -t
nginx: the configuration file /etc/nginx/nginx.conf syntax is <span class="ok">ok</span>
nginx: configuration file /etc/nginx/nginx.conf test is <span class="ok">successful</span>
<span class="dim"># 4. 重新載入</span>
<span class="dim">$</span> sudo systemctl reload nginx</pre>
</div>

<div class="tip-box" style="margin-top:10px;"><div class="tip-icon">🛡️</div><div><b>一定先 <code>nginx -t</code> 再 reload</b>：設定有錯就 reload，可能讓整個網站停掉。</div></div>

<!--
【3 分鐘】
sites-available 放所有設定，sites-enabled 放「啟用中」的捷徑，要停用某個網站，刪捷徑就好，原檔還在。
刪的是 sites-enabled 裡的 default 捷徑，sites-available 裡的原檔不受影響。
-->

---

<div class="page-title"><div class="pt-icon">🔍</div><div><h2>proxy_pass 最後的斜線</h2><div class="pt-sub">差一個 <code>/</code>，結果完全不同</div></div></div>
<div class="title-underline"></div>

<table class="cmp" style="margin-top:8px;">
  <thead><tr><th>寫法</th><th>瀏覽器要</th><th>FastAPI 收到</th><th>結果</th></tr></thead>
  <tbody>
    <tr><td><code>proxy_pass http://127.0.0.1:8000/;</code></td><td><code>/api/events</code></td><td><code>/events</code></td><td>✅</td></tr>
    <tr><td><code>proxy_pass http://127.0.0.1:8000;</code></td><td><code>/api/events</code></td><td><code>/api/events</code></td><td>❌ 404</td></tr>
  </tbody>
</table>

<div class="tip-box" style="margin-top:12px;"><div class="tip-icon">💡</div><div>有斜線：把 <code>/api/</code> <b>換掉</b>再轉送。我們的 FastAPI 路由是 <code>/events</code>，所以要有斜線。</div></div>

<!--
【2 分鐘】
這是最常見的 Nginx 設定錯誤之一。症狀：網頁打得開，但所有 API 都 404，Response 是 detail Not Found。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">16</div>
  <h2>Docker Compose 正式部署</h2>
  <div class="sec-sub">程式碼搬上 VM，一行指令啟動</div>
</div>

<!--
【0 分鐘】
直接進入下一頁。
-->

---

<div class="page-title"><div class="pt-icon">🛠️</div><div><h2>部署前，程式要改的三個地方</h2><div class="pt-sub">從「我的電腦」變成「伺服器」</div></div></div>
<div class="title-underline"></div>

<table class="cmp" style="margin-top:8px;">
  <thead><tr><th>檔案</th><th>修改</th><th>原因</th></tr></thead>
  <tbody>
    <tr><td><code>frontend/src/api.js</code></td><td>baseURL 改用 <code>VITE_API_URL</code></td><td>上線後 API 在 <code>/api</code>（第 9 單元）</td></tr>
    <tr><td><code>backend/database.py</code>、<code>alembic/env.py</code></td><td>資料庫位置讀 <code>DATABASE_URL</code></td><td>資料庫要放在 Volume 裡（第 10 單元）</td></tr>
    <tr><td><code>backend/Dockerfile</code></td><td>uvicorn 加 <code>--root-path /api</code></td><td>Swagger 在 <code>/api/docs</code> 才開得起來</td></tr>
  </tbody>
</table>

<div class="tip-box" style="margin-top:12px;"><div class="tip-icon">🧪</div><div>實測：加了 <code>--root-path /api</code>，Swagger 會去讀 <code>/api/openapi.json</code>；沒加，會讀 <code>/openapi.json</code>，被 Nginx 轉給前端，畫面一片空白。</div></div>

<!--
【3 分鐘】
參考專案已經全部改好。改完先在自己電腦用 npm run dev 和 uvicorn 確認還能正常運作，再推上 GitHub。
-->

---

<div class="page-title"><div class="pt-icon">🚚</div><div><h2>把程式碼搬上 VM</h2><div class="pt-sub">S2 學的 Git，現在派上用場</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-4" style="margin-top:6px;align-items:start;grid-template-columns:1.45fr 1fr;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">VM 的終端機</div></div>
<pre class="out" style="font-size:12px;"><span class="dim">$</span> cd ~
<span class="dim">$</span> git clone https://github.com/你的帳號/event-app.git
<span class="dim">$</span> cd event-app
<span class="dim">$</span> echo "SECRET_KEY=$(openssl rand -hex 32)" &gt; .env
<span class="dim">$</span> chmod 600 .env
<span class="dim">$</span> ls -a
.  ..  <span class="ok">.env</span>  .git  .gitignore  backend  compose.yaml  frontend</pre>
</div>
<div>
  <ul class="check-list">
    <li><span class="ck">1</span><span>私人儲存庫要登入：用 GitHub 的 Personal Access Token 當密碼</span></li>
    <li><span class="ck">2</span><span><code>.env</code> 在 VM 上<b>重新產生</b>，不從自己電腦複製</span></li>
    <li><span class="ck">3</span><span>之後更新：<code>git pull</code>，再重新啟動</span></li>
  </ul>
</div>
</div>

<!--
【3 分鐘】
VM 上如果沒有 git：sudo apt install -y git。
-->

---

<div class="page-title"><div class="pt-icon">🚀</div><div><h2>啟動！</h2><div class="pt-sub">第一次建置會比較久：要下載 Python、Node、Nginx 的 Image</div></div></div>
<div class="title-underline"></div>

<div class="code-window" style="margin-top:6px;">
<div class="cw-bar"><div class="cw-title">VM 的終端機（在 ~/event-app）</div></div>
<pre class="out" style="font-size:13px;"><span class="dim">$</span> docker compose up -d --build
<span class="dim">$</span> docker compose ps
NAME                   SERVICE    STATUS     PORTS
event-app-backend-1    backend    <span class="ok">Up</span>         127.0.0.1:8000-&gt;8000/tcp
event-app-frontend-1   frontend   <span class="ok">Up</span>         127.0.0.1:8080-&gt;80/tcp
&nbsp;
<span class="dim"># 先在 VM 裡面確認，再從外面測</span>
<span class="dim">$</span> curl localhost:8000/events
<span class="ok">[]</span>
<span class="dim">$</span> curl localhost/api/events     <span class="dim"># 經過 Nginx</span>
<span class="ok">[]</span></pre>
</div>

<div class="tip-box" style="margin-top:10px;"><div class="tip-icon">🧱</div><div>由內往外測：先測容器（8000），再測 Nginx（80），最後從外面測。哪一層失敗，問題就在那一層。</div></div>

<!--
【3 分鐘】
docker compose ps 的輸出有刪減。如果 build 時出現 Killed，通常是 VM 記憶體不足（npm ci 和 npm run build 比較吃記憶體），可以暫時加 swap，或請老師協助。
-->

---

<div class="page-title"><div class="pt-icon">🔒</div><div><h2>HTTPS：有網域的話一定要做</h2><div class="pt-sub">沒有 HTTPS，登入的密碼是用明文在網路上傳（S7 的明信片）</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:6px;align-items:start;grid-template-columns:1.25fr 1fr;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">VM 的終端機（DNS 已指到這台 VM）</div></div>
<pre class="out" style="font-size:13px;"><span class="dim"># 先把設定檔的 server_name 改成你的網域</span>
<span class="dim">$</span> sudo apt install -y certbot python3-certbot-nginx
<span class="dim">$</span> sudo certbot --nginx -d event.example.com</pre>
</div>
<div>
  <ul class="check-list">
    <li><span class="ck">1</span><span>Let's Encrypt：<b>免費</b>的憑證，certbot 會自動修改 Nginx 設定</span></li>
    <li><span class="ck">2</span><span>憑證 90 天到期，certbot 會自動續約</span></li>
  </ul>
  <div class="tip-box" style="margin-top:10px;"><div class="tip-icon">⚠️</div><div>沒有網域、只用 IP 上線：<b>只用測試帳號</b>，不要用真的密碼。</div></div>
</div>
</div>

<!--
【3 分鐘】
Let's Encrypt 需要網域才能發憑證，所以沒有網域的同學今天先跳過這頁。
這是延伸內容，課堂時間不夠可以留到課後。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">17</div>
  <h2>外部連線測試與問題排除</h2>
  <div class="sec-sub">用別人的眼睛看你的網站</div>
</div>

<!--
【0 分鐘】
直接進入下一頁。
-->

---

<div class="page-title"><div class="pt-icon">📱</div><div><h2>上線測試清單</h2><div class="pt-sub">用手機的行動網路測（不要連同一個 Wi-Fi）</div></div></div>
<div class="title-underline"></div>

<table class="cmp dense xs" style="margin-top:4px;">
  <thead><tr><th>#</th><th>測試</th><th>預期結果</th></tr></thead>
  <tbody>
    <tr><td>1</td><td>打開 <code>http://公有IP</code></td><td>看到活動列表</td></tr>
    <tr><td>2</td><td>打開 <code>http://公有IP/api/docs</code></td><td>看到 Swagger UI</td></tr>
    <tr><td>3</td><td>在 Swagger 註冊帳號，回網站登入</td><td>導覽列出現帳號</td></tr>
    <tr><td>4</td><td>新增、編輯、刪除活動</td><td>都成功，有提示訊息</td></tr>
    <tr><td>5</td><td>在 <code>/events/1</code> 按重新整理</td><td>還是活動頁，不是 404</td></tr>
    <tr><td>6</td><td>F12 Network 看請求網址</td><td>是 <code>/api/...</code>，不是 127.0.0.1</td></tr>
    <tr><td>7</td><td><code>docker compose restart</code> 後重新整理</td><td>資料還在</td></tr>
    <tr><td>8</td><td>VM 重新開機（<code>sudo reboot</code>）</td><td>網站自動恢復，資料還在</td></tr>
  </tbody>
</table>

<!--
【4 分鐘】
第 1 到 6 項的流程（前端走 /，API 走 /api/ 並去掉前綴、重新整理回 index.html、/api/docs）已在我的電腦上用相同的分流規則模擬測試過；在真正的 VM 上請依這張表再跑一次。
第 8 項要等一兩分鐘，Docker 和 Nginx 都設定成開機自動啟動，容器有 restart: unless-stopped。
-->

---

<div class="page-title"><div class="pt-icon">🩺</div><div><h2>問題排除對照表</h2><div class="pt-sub">看症狀，判斷是哪一層出問題</div></div></div>
<div class="title-underline"></div>

<table class="cmp dense xs" style="margin-top:4px;">
  <thead><tr><th>症狀</th><th>可能原因</th><th>檢查</th></tr></thead>
  <tbody>
    <tr><td>連線逾時，完全打不開</td><td>防火牆沒開 80（雲端平台或 ufw）</td><td><code>sudo ufw status</code>、平台設定</td></tr>
    <tr><td>Welcome to nginx!</td><td>default 還在，或設定沒 reload</td><td><code>ls /etc/nginx/sites-enabled</code></td></tr>
    <tr><td><b>502 Bad Gateway</b></td><td>Nginx 正常，後面的容器沒在跑</td><td><code>docker compose ps</code>、<code>logs</code></td></tr>
    <tr><td>網頁正常，API 全部 404</td><td>proxy_pass 少了最後的 <code>/</code></td><td>Nginx 設定檔</td></tr>
    <tr><td>API 請求跑去 127.0.0.1</td><td>前端沒用 <code>.env.production</code></td><td>F12 Network 的網址</td></tr>
    <tr><td>重新整理變 404</td><td>前端 nginx.conf 少了 try_files</td><td><code>frontend/nginx.conf</code></td></tr>
    <tr><td>Swagger 空白</td><td>uvicorn 沒加 <code>--root-path /api</code></td><td>backend/Dockerfile</td></tr>
  </tbody>
</table>

<!--
【4 分鐘】
502 很常見：Nginx 自己沒問題，是它要轉送的對象（容器）沒回應，可能還在啟動、或一直 Restarting。
Nginx 的 Log 在 /var/log/nginx/error.log，可以用 sudo tail -f 看。
-->

---

<div class="page-title"><div class="pt-icon">🤖</div><div><h2>AI 挑戰：把 Log 交給 AI</h2><div class="pt-sub">「網站壞了怎麼辦」得到的只會是猜測</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:8px;align-items:start;">
<div class="chat">
  <div class="me"><div class="who">❌ 沒有根據</div>我的網站部署之後壞了，怎麼辦？</div>
</div>
<div class="chat">
  <div class="me"><div class="who">✅ 有根據</div>打開首頁出現 502。<code>docker compose ps</code> 顯示 backend 一直 Restarting，<code>logs backend</code> 最後三行是（貼上）。我的架構是 Nginx 轉給 127.0.0.1:8000。可能原因是什麼？我要怎麼驗證？</div>
</div>
</div>

<div class="tip-box" style="margin-top:14px;"><div class="tip-icon">🙈</div><div>貼 Log 和設定之前，先把 <b>SECRET_KEY、Token、密碼、公有 IP</b> 遮掉。</div></div>

<!--
【2 分鐘】
整個課程的 AI 協作原則在這裡總結：給 AI 證據（錯誤訊息、Log、設定），要求它說明原因和驗證方法，最後自己驗證。
-->

---

<div class="page-title"><div class="pt-icon">📝</div><div><h2>課後作業：個人專題 Docker 化並上線</h2><div class="pt-sub">S9 的個人專題，裝進容器，部署到自己的 VM</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-4" style="margin-top:8px;">
<div>
  <div style="font-weight:700;color:#4f46e5;margin-bottom:6px;">🐳 Docker 專案</div>
  <ul class="check-list">
    <li><span class="ck">1</span><span>前端 Container（Dockerfile）</span></li>
    <li><span class="ck">2</span><span>後端 Container（Dockerfile）</span></li>
    <li><span class="ck">3</span><span>資料庫持久化：Volume</span></li>
    <li><span class="ck">4</span><span><code>compose.yaml</code></span></li>
  </ul>
</div>
<div>
  <div style="font-weight:700;color:#4f46e5;margin-bottom:6px;">🌍 部署</div>
  <ul class="check-list">
    <li><span class="ck">5</span><span>透過 VM 公有 IP 可以打開網站</span></li>
    <li><span class="ck">6</span><span>API 正常，資料能儲存，重啟後還在</span></li>
    <li><span class="ck">7</span><span>提交<b>網站網址</b>和<b>部署截圖</b>（compose ps、網站、Swagger）</span></li>
  </ul>
</div>
</div>

<!--
【2 分鐘】
截圖前記得遮掉不想公開的資訊。用 IP 上線的網站請只建立測試帳號。
繳交方式與期限：待補。
-->

---

<div class="page-title"><div class="pt-icon">🏁</div><div><h2>驗收標準</h2><div class="pt-sub">今天結束時，你應該能做到這些</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-4" style="margin-top:8px;">
<ul class="check-list">
  <li><span class="ck">1</span><span>能用 SSH 連上 Ubuntu VM，使用基本 Linux 指令</span></li>
  <li><span class="ck">2</span><span>能說明 Image 與 Container 的差異</span></li>
  <li><span class="ck">3</span><span>能建立 Dockerfile，用 Compose 啟動服務</span></li>
  <li><span class="ck">4</span><span>容器重新啟動後，資料不會遺失</span></li>
</ul>
<ul class="check-list">
  <li><span class="ck">5</span><span>能說明 IP、DNS、Port 的用途</span></li>
  <li><span class="ck">6</span><span>能說明 Nginx Reverse Proxy 的作用</span></li>
  <li><span class="ck">7</span><span>網站部署到 VM，外部網路可以訪問</span></li>
  <li><span class="ck">8</span><span>前後端 API 正常溝通，重新啟動後資料仍在</span></li>
</ul>
</div>

<!--
【2 分鐘】
Linux 和 Docker 的驗收（1 到 4）與部署的驗收（5 到 8）合併在這一頁。
-->

---

<div class="page-title"><div class="pt-icon">🧭</div><div><h2>從 S1 到 S10，你走過的路</h2><div class="pt-sub">十堂課前，你還不知道網站是怎麼運作的</div></div></div>
<div class="title-underline"></div>

<div class="recap" style="margin-top:8px;">
  <div class="r"><div class="n">S1</div><div class="t">網站運作原理</div><div class="d">前端、後端、HTTP</div></div>
  <div class="r"><div class="n">S2</div><div class="t">HTML、CSS、JS</div><div class="d">個人網站、Git</div></div>
  <div class="r"><div class="n">S3</div><div class="t">Python</div><div class="d">和 AI 協作</div></div>
  <div class="r"><div class="n">S4</div><div class="t">FastAPI</div><div class="d">API 規格書</div></div>
  <div class="r"><div class="n">S5</div><div class="t">HTTP 與登入</div><div class="d">Header、JWT</div></div>
  <div class="r"><div class="n">S6</div><div class="t">資料庫</div><div class="d">SQLAlchemy、Alembic</div></div>
  <div class="r"><div class="n">S7</div><div class="t">資安與網路</div><div class="d">加密、TCP、DNS</div></div>
  <div class="r"><div class="n">S8</div><div class="t">Vue 3</div><div class="d">元件、Router</div></div>
  <div class="r"><div class="n">S9</div><div class="t">前後端整合</div><div class="d">Axios、CORS</div></div>
  <div class="r" style="border-color:#4f46e5;background:#eef2ff;"><div class="n">S10</div><div class="t">部署上線</div><div class="d">Linux、Docker、Nginx</div></div>
</div>

<div class="tip-box" style="margin-top:14px;"><div class="tip-icon">🤖</div><div>AI 會越來越強，但<b>看得懂程式、會找證據、會質疑答案</b>的人，才能真正駕馭它。</div></div>

<!--
【2 分鐘】
整個冬令營的回顧。呼應 S3 開始強調的原則：AI 是協作夥伴，判斷和驗證還是要靠自己。
-->

---
layout: center
class: end-slide
---

<div style="position:relative;z-index:2;">
  <div style="font-size:72px;line-height:1.2;margin-bottom:12px;">🚀</div>
  <h1 style="font-size:48px;line-height:1.3;">你的網站，<br>現在全世界都連得到了</h1>
  <p style="margin-top:20px;">2027 冬季營 · 從零開始學網站開發 · 結業</p>
</div>

<!--
【0 分鐘】
開放提問。恭喜完成冬令營！
-->

---
theme: default
title: 資訊安全與網路科普
info: |
  2027 冬季營 S7
  第七堂課：資訊安全、密碼學、JWT、HTTPS、TCP/IP 與網路怎麼傳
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
  <div class="cover-badge">🏕️ 2027 冬季營 · 第七堂課 · 科普時間</div>
  <h1>資訊安全<br>與網路的祕密</h1>
  <div class="cover-sub">今天不寫程式，來聽故事</div>
  <div class="cover-meta">
    <div class="m-chip">🔐 密碼與加密</div>
    <div class="m-chip">🪪 JWT、HTTPS</div>
    <div class="m-chip">🤝 TCP 三次握手</div>
    <div class="m-chip">🌊 海底電纜</div>
  </div>
</div>

<!--
【1 分鐘】
S4 到 S6 連續三堂寫後端，大家辛苦了。今天是充電日：不寫程式、沒有作業，用故事和比喻把前幾堂「用過但沒細講」的東西補起來。
開場可以問：S5 我們用了 JWT 和 HTTPS，有沒有人好奇它們到底怎麼保護資料的？
-->

---

<div class="page-title"><div class="pt-icon">🗺️</div><div><h2>今日課程地圖</h2><div class="pt-sub">上半場：安全的祕密　下半場：一個封包的環球旅行</div></div></div>
<div class="title-underline"></div>

<table class="cmp dense xs" style="margin-top:4px;">
  <thead><tr><th>單元</th><th>今天要回答的問題</th><th style="width:56px;">分鐘</th></tr></thead>
  <tbody>
    <tr><td><b>1　資訊安全是什麼</b></td><td>壞人想要什麼？他們通常怎麼下手？</td><td>12</td></tr>
    <tr><td><b>2　密碼要多強</b></td><td>8 位數密碼幾秒被猜到？長一點還是怪一點比較好？</td><td>15</td></tr>
    <tr><td><b>3　對稱與非對稱加密</b></td><td>不曾見面的兩個人，怎麼約定一把祕密鑰匙？</td><td>17</td></tr>
    <tr><td><b>4　JWT</b></td><td>為什麼這麼多網站用 JWT？它有什麼缺點？</td><td>14</td></tr>
    <tr><td><b>5　HTTP、HTTPS 與 VPN</b></td><td>小鎖頭保護了什麼？VPN 又做了什麼？</td><td>24</td></tr>
    <tr class="rest"><td>休息</td><td></td><td>10</td></tr>
    <tr><td><b>6　IPv4 與 IPv6</b></td><td>網路上的門牌號碼為什麼會用完？</td><td>11</td></tr>
    <tr><td><b>7　DNS</b></td><td>網址怎麼變成 IP？nslookup 在查什麼？</td><td>8</td></tr>
    <tr><td><b>8　Port 與協定</b></td><td>80、443、22 是什麼？HTTP、SMTP、FTP、SSH 差在哪？</td><td>13</td></tr>
    <tr><td><b>9　TCP 與 UDP</b></td><td>掛號信和廣播，各適合做什麼？</td><td>10</td></tr>
    <tr><td><b>10　TCP 三次握手</b></td><td>為什麼要「喂、聽得到嗎、聽得到」？</td><td>9</td></tr>
    <tr><td><b>11　訊號與網路設備</b></td><td>0 和 1 怎麼傳？Router 和 Switch 差在哪？網路怎麼到你家？</td><td>15</td></tr>
    <tr><td><b>12　延遲哪裡來</b></td><td>光那麼快，為什麼連美國還是會卡？</td><td>8</td></tr>
    <tr><td><b>13　台灣到美國</b></td><td>一個封包怎麼跨過太平洋？</td><td>11</td></tr>
  </tbody>
</table>

<!--
【2 分鐘】
今天沒有作業。每個單元都有「猜猜看」，請大家先猜再看答案。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">01</div>
  <h2>資訊安全是什麼</h2>
  <div class="sec-sub">壞人想要什麼 · 壞人怎麼下手</div>
</div>

<!--
【0 分鐘】
直接進入下一頁。
-->

---

<div class="page-title"><div class="pt-icon">🏠</div><div><h2>資訊安全的三個願望：CIA</h2><div class="pt-sub">不是中情局，是三個英文字的縮寫</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-3 gap-4" style="margin-top:10px;">
  <div class="card"><div class="card-icon tint-indigo">🙈</div><h3>機密性 Confidentiality</h3><p>只有該看的人看得到。<br><b>像：</b>日記本上鎖。<br><b>壞事：</b>密碼外洩、個資被偷看。</p></div>
  <div class="card"><div class="card-icon tint-green">🧾</div><h3>完整性 Integrity</h3><p>資料沒有被偷偷改掉。<br><b>像：</b>成績單有學校的章。<br><b>壞事：</b>轉帳金額被改、JWT 被竄改。</p></div>
  <div class="card"><div class="card-icon tint-amber">🟢</div><h3>可用性 Availability</h3><p>需要的時候能正常使用。<br><b>像：</b>便利商店 24 小時開。<br><b>壞事：</b>網站被大量流量灌爆（DDoS）。</p></div>
</div>

<div class="tip-box" style="margin-top:14px;"><div class="tip-icon">🧩</div><div>今天講的每個技術，都在守護其中一個願望：HTTPS 守機密、簽章守完整、CDN 和備援守可用。</div></div>

<!--
【4 分鐘】
可以請學生舉例：「如果 S6 的活動系統被駭，可能發生什麼事？」把答案歸類到 C、I、A。
例如：別人看到所有人的帳號（C）、活動費用被改成 0 元（I）、報名當天網站掛掉（A）。
-->

---

<div class="page-title"><div class="pt-icon">🎣</div><div><h2>壞人其實很懶</h2><div class="pt-sub">大部分攻擊不是電影裡的天才駭客，而是自動化的「廣撒網」</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-4" style="margin-top:10px;">
  <div class="card"><div class="card-icon tint-rose">🎣</div><h3>釣魚</h3><p>假的登入頁面、假的「帳號異常」通知信，騙你自己把密碼打進去。</p></div>
  <div class="card"><div class="card-icon tint-amber">🔁</div><h3>撞庫</h3><p>A 網站外洩的帳密，拿去 B、C、D 網站自動試。<b>同一組密碼到處用</b>，一次被拿走全部。</p></div>
  <div class="card"><div class="card-icon tint-indigo">🎭</div><h3>社交工程</h3><p>假冒客服、老師、朋友：「幫我念一下手機收到的驗證碼」。騙的是人，不是電腦。</p></div>
  <div class="card"><div class="card-icon tint-slate">🤖</div><h3>自動掃描</h3><p>程式 24 小時掃描整個網路，找沒更新、密碼是 admin 的機器。不是針對你，是剛好輪到你。</p></div>
</div>

<!--
【4 分鐘】
重點：攻擊者通常挑最容易的下手。所以基本功（不重複密碼、開兩步驟驗證、更新軟體）就能擋掉絕大部分攻擊。
可以分享：伺服器一開機放上網路，幾分鐘內就會開始收到陌生的登入嘗試，這是很常見的現象。
-->

---

<div class="page-title"><div class="pt-icon">🤔</div><div><h2>猜猜看：這樣安全嗎？</h2><div class="pt-sub">先想，再按下一步看答案</div></div></div>
<div class="title-underline"></div>

<div class="qa">
  <div class="q">收到簡訊「您的包裹地址有誤，請點連結更新」，網址看起來很像物流公司。</div>
  <div class="a" v-click>先不要點。自己打開官方 App 或網站查詢。釣魚網址常常只差一兩個字母。</div>
  <div class="q">同學說：「我手機壞了，幫我收一下驗證碼，念給我聽」。</div>
  <div class="a" v-click>不要給。驗證碼就是你的鑰匙，正牌客服、老師、朋友都不需要它。</div>
  <div class="q">我所有網站都用同一組「超強」密碼，應該沒關係吧？</div>
  <div class="a" v-click>有關係。只要任何一個網站外洩，壞人就會拿去試其他網站（撞庫）。</div>
</div>

<!--
【4 分鐘】
讓學生舉手投票再揭曉。第二題特別重要：很多帳號被盜都是因為把驗證碼給了別人。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">02</div>
  <h2>密碼要多強</h2>
  <div class="sec-sub">算一算就知道 · 長度才是王道</div>
</div>

<!--
【0 分鐘】
直接進入下一頁。
-->

---

<div class="page-title"><div class="pt-icon">🔢</div><div><h2>壞人怎麼「猜」密碼</h2><div class="pt-sub">網站被入侵、雜湊值外洩之後，壞人可以在自己的電腦上一直猜</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-3 gap-4" style="margin-top:10px;">
  <div class="card"><div class="card-icon tint-rose">📖</div><h3>1. 字典攻擊</h3><p>先試最常見的：<code>123456</code>、<code>password</code>、<code>qwerty</code>、生日、名字加年份。<b>這些幾乎一瞬間就被猜到。</b></p></div>
  <div class="card"><div class="card-icon tint-amber">🔁</div><h3>2. 外洩清單</h3><p>把歷年外洩的幾十億組真實密碼都試一次。你在別的網站用過的密碼，也在名單上。</p></div>
  <div class="card"><div class="card-icon tint-indigo">💪</div><h3>3. 暴力破解</h3><p>所有組合從頭試到尾。這時候才是「數學」說了算，<b>密碼越長越難</b>。</p></div>
</div>

<div class="fun-fact" style="margin-top:14px;"><div class="ff-icon">💡</div><div>還記得 S5 的 <b>雜湊</b> 嗎？網站不存密碼本身，只存雜湊值。壞人拿到雜湊值，只能一個一個猜、算雜湊、比對。<b>用 Argon2 這種「故意很慢」的雜湊</b>，就是要讓每次猜測都變貴。</div></div>

<!--
【3 分鐘】
這裡把 S5 的 pwdlib Argon2 串起來：Argon2 故意算很慢、吃很多記憶體，讓壞人每秒能猜的次數大幅下降。
-->

---

<div class="page-title"><div class="pt-icon">🧮</div><div><h2>動手玩：密碼要猜多久？</h2><div class="pt-sub">假設壞人每秒猜 100 億次（用很快的雜湊、高階顯示卡等級的估算）</div></div></div>
<div class="title-underline"></div>

<PasswordDemo />

<div class="tip-box" style="margin-top:12px;"><div class="tip-icon">⚠️</div><div>這是「全部試完」的時間，而且<b>只適用於隨機產生的密碼</b>。<code>Taiwan2027!</code> 這種有規律的密碼，字典攻擊幾乎馬上就猜到。</div></div>

<!--
【5 分鐘】
現場操作：
1. 8 位純數字：瞬間。
2. 8 位數字加小寫（預設值）：約 5 分鐘。
3. 只用小寫，長度拉到 12：約 110 天；拉到 16：約 14 萬年。讓學生感受「多 1 個字」就是再乘一次字元種類數。
4. 再試 8 位、四種字元全開：約 8 天，還不如 12 位純小寫。
組合數 = 字元種類數的長度次方。強調不要在這裡輸入真實密碼（這個工具也沒有輸入框）。
-->

---

<div class="page-title"><div class="pt-icon">📏</div><div><h2>長度勝過花樣</h2><div class="pt-sub">同樣的估算速度，全部試完要多久</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1.35fr 1fr;">
<table class="cmp">
  <thead><tr><th>隨機密碼</th><th>組合數</th><th>全部試完</th></tr></thead>
  <tbody>
    <tr><td>8 位，只有數字</td><td>10<sup>8</sup></td><td style="color:#e11d48;"><b>0.01 秒</b></td></tr>
    <tr><td>8 位，小寫字母</td><td>26<sup>8</sup></td><td style="color:#e11d48;"><b>約 21 秒</b></td></tr>
    <tr><td>8 位，大小寫加數字</td><td>62<sup>8</sup></td><td style="color:#e11d48;"><b>約 6 小時</b></td></tr>
    <tr><td>8 位，四種全用</td><td>95<sup>8</sup></td><td style="color:#d97706;"><b>約 8 天</b></td></tr>
    <tr><td>12 位，小寫字母</td><td>26<sup>12</sup></td><td style="color:#d97706;"><b>約 110 天</b></td></tr>
    <tr><td>12 位，大小寫加數字</td><td>62<sup>12</sup></td><td style="color:#059669;"><b>約 1 萬年</b></td></tr>
    <tr><td>16 位，小寫字母</td><td>26<sup>16</sup></td><td style="color:#059669;"><b>約 14 萬年</b></td></tr>
  </tbody>
</table>
<div>
  <div class="card"><div class="card-icon tint-green">🐱</div><h3>試試「密碼片語」</h3><p>隨機挑 5～6 個單字串起來：<br><code>violin-pepper-orbit-mango-tulip</code><br>好記、很長、很難猜。</p></div>
  <div class="fun-fact" style="margin-top:12px;"><div class="ff-icon">🎲</div><div>重點是<b>隨機挑</b>。「我愛台灣」這種自己想的句子，壞人的字典裡也有。</div></div>
</div>
</div>

<!--
【4 分鐘】
這張表的數字都是用「組合數除以每秒 100 億次」算出來的估算值，用來比較大小，不是精確的破解時間。
從 5 個隨機單字（每個單字從 7776 個裡挑）算，組合數約 2.8 乘以 10 的 19 次方，全部試完約 90 年；6 個單字約 70 萬年。
結論：長度的效果比加符號大得多。
-->

---

<div class="page-title"><div class="pt-icon">🛡️</div><div><h2>真正有用的三件事</h2><div class="pt-sub">比記住一組超強密碼更重要</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-3 gap-4" style="margin-top:10px;">
  <div class="card"><div class="card-icon tint-indigo">🗝️</div><h3>密碼管理器</h3><p>讓它幫你產生、記住每個網站<b>不同的</b>長密碼。你只要記一組主密碼。</p></div>
  <div class="card"><div class="card-icon tint-green">📱</div><h3>兩步驟驗證 2FA</h3><p>密碼被偷了，壞人還需要你的手機。<b>開了 2FA，大部分盜帳號手法就失效。</b></p></div>
  <div class="card"><div class="card-icon tint-amber">🔍</div><h3>檢查是否外洩</h3><p>到 <b>Have I Been Pwned</b> 輸入 Email，可以查到它出現在哪些外洩事件。</p></div>
</div>

<div class="tip-box" style="margin-top:14px;"><div class="tip-icon">🤖</div><div>不要把真實密碼、驗證碼、Token 貼給 AI。你也不知道對話紀錄會被存在哪裡。</div></div>

<!--
【3 分鐘】
開發者的角度：自己做的網站也要支援這些，例如允許長密碼、不要限制最多 12 個字、存密碼一定用 Argon2 這類雜湊。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">03</div>
  <h2>對稱與非對稱加密</h2>
  <div class="sec-sub">一把鑰匙 · 一對鑰匙</div>
</div>

<!--
【0 分鐘】
直接進入下一頁。
-->

---

<div class="page-title"><div class="pt-icon">🏛️</div><div><h2>兩千年前的加密：凱撒密碼</h2><div class="pt-sub">每個字母往後移幾格，「移幾格」就是金鑰</div></div></div>
<div class="title-underline"></div>

<CaesarDemo />

<div class="fun-fact" style="margin-top:12px;"><div class="ff-icon">😅</div><div>弱點：金鑰只有 25 種可能，<b>全部試一次不用一分鐘</b>。現代的 AES 金鑰有 2<sup>128</sup> 種以上可能，用全世界的電腦試到宇宙毀滅也試不完。</div></div>

<!--
【4 分鐘】
現場玩：請學生出一句英文，調整金鑰，讓另一位學生猜金鑰。
帶出兩個觀念：
1. 加密和解密用同一把金鑰，這叫「對稱加密」。
2. 安全靠的是「金鑰不能被猜到」，不是「方法保密」。AES 的演算法是公開的，安全全靠金鑰。
-->

---

<div class="page-title"><div class="pt-icon">🔑</div><div><h2>對稱加密：同一把鑰匙</h2><div class="pt-sub">現代代表：AES，速度很快，大量資料都靠它</div></div></div>
<div class="title-underline"></div>

<div class="flow" style="margin-top:14px;">
  <div class="step"><span class="s-icon">📄</span><div class="s-label">明文</div><div class="s-desc">你好</div></div>
  <div class="arrow">→</div>
  <div class="step"><span class="s-icon">🔑</span><div class="s-label">鑰匙 K 上鎖</div></div>
  <div class="arrow">→</div>
  <div class="step"><span class="s-icon">📦</span><div class="s-label">密文</div><div class="s-desc">x9#Qa…</div></div>
  <div class="arrow">→</div>
  <div class="step"><span class="s-icon">🔑</span><div class="s-label">同一把 K 開鎖</div></div>
  <div class="arrow">→</div>
  <div class="step"><span class="s-icon">📄</span><div class="s-label">明文</div><div class="s-desc">你好</div></div>
</div>

<div class="grid grid-cols-2 gap-4" style="margin-top:18px;">
  <div class="tip-box"><div class="tip-icon">⚡</div><div><b>優點：</b>很快。影片、檔案、網頁內容，都適合用它加密。</div></div>
  <div class="tip-box"><div class="tip-icon">😵</div><div><b>大問題：</b>你和遠在美國的伺服器從沒見過面，<b>這把鑰匙要怎麼交給對方？</b>直接傳過去，路上就被偷看了。</div></div>
</div>

<!--
【4 分鐘】
留下懸念：鑰匙配送問題困擾了人類幾千年，直到 1970 年代才有聰明的解法，就是下一頁的非對稱加密。
-->

---

<div class="page-title"><div class="pt-icon">🔓</div><div><h2>非對稱加密：發送開著的掛鎖</h2><div class="pt-sub">一對鑰匙：公鑰可以給全世界，私鑰只有自己有</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1.2fr 1fr;">
<div>
  <ul class="check-list">
    <li><span class="ck">1</span><span>小美做了很多<b>打開的掛鎖</b>（公鑰），放在門口讓大家自由拿</span></li>
    <li><span class="ck">2</span><span>小明拿一個掛鎖，把信鎖進箱子，「喀」一聲鎖上</span></li>
    <li><span class="ck">3</span><span>鎖上之後，<b>連小明自己都打不開</b></span></li>
    <li><span class="ck">4</span><span>只有小美手上的<b>鑰匙</b>（私鑰）打得開</span></li>
  </ul>
</div>
<div>
<table class="cmp mini">
  <thead><tr><th></th><th>對稱</th><th>非對稱</th></tr></thead>
  <tbody>
    <tr><td>鑰匙</td><td>一把，雙方共用</td><td>一對：公鑰、私鑰</td></tr>
    <tr><td>速度</td><td>快</td><td>慢很多</td></tr>
    <tr><td>代表</td><td>AES</td><td>RSA、ECC</td></tr>
    <tr><td>擅長</td><td>加密大量資料</td><td>交換金鑰、簽章</td></tr>
  </tbody>
</table>
</div>
</div>

<div class="fun-fact" style="margin-top:12px;"><div class="ff-icon">🧠</div><div>背後是數學難題，例如 RSA：兩個大質數相乘很簡單，但把乘積拆回兩個質數，<b>目前已知的方法都要算非常非常久</b>。</div></div>

<!--
【5 分鐘】
掛鎖比喻的重點：公鑰外流沒關係，因為它只能「鎖」不能「開」。
可以補充：量子電腦未來可能威脅 RSA，所以已經有「後量子密碼學」的新標準在推動，這是現在進行式。
-->

---

<div class="page-title"><div class="pt-icon">✍️</div><div><h2>反過來用：數位簽章</h2><div class="pt-sub">私鑰「簽名」，公鑰「驗證」：證明是本人發的、而且沒被改過</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-4" style="margin-top:10px;">
  <div class="card"><div class="card-icon tint-indigo">🔐</div><h3>加密：保護機密</h3><p>用<b>對方的公鑰</b>鎖，只有對方的私鑰開得了。<br>→ 只有收件人看得到</p></div>
  <div class="card"><div class="card-icon tint-green">✍️</div><h3>簽章：證明身分</h3><p>用<b>自己的私鑰</b>簽，大家都能用你的公鑰驗證。<br>→ 只有你簽得出來，內容一改簽章就不對</p></div>
</div>

<div class="tip-box" style="margin-top:14px;"><div class="tip-icon">🧩</div><div>App 更新、軟體安裝檔、HTTPS 憑證、還有等一下的 JWT，都用到簽章。</div></div>

<!--
【2 分鐘】
簡單記：加密是「只有你看得懂」，簽章是「只有我寫得出來」。
-->

---

<div class="page-title"><div class="pt-icon">🥣</div><div><h2>別搞混：雜湊、加密、編碼</h2><div class="pt-sub">S5 都用過，今天一次分清楚</div></div></div>
<div class="title-underline"></div>

<table class="cmp" style="margin-top:8px;">
  <thead><tr><th></th><th>比喻</th><th>能還原嗎</th><th>在課程裡</th></tr></thead>
  <tbody>
    <tr><td><b>雜湊</b> Hash</td><td>把水果打成果汁</td><td><b>不能</b>，只能比對</td><td>S5 用 Argon2 存密碼</td></tr>
    <tr><td><b>加密</b> Encryption</td><td>鎖進保險箱</td><td>有鑰匙就能</td><td>HTTPS 保護傳輸內容</td></tr>
    <tr><td><b>編碼</b> Encoding</td><td>換一種文字寫</td><td><b>任何人</b>都能</td><td>JWT 的 Base64URL</td></tr>
  </tbody>
</table>

<div class="tip-box" style="margin-top:14px;"><div class="tip-icon">⚠️</div><div>Base64 不是加密！JWT 的 Payload 誰都能解開來看，所以<b>不要放密碼等祕密資料</b>。</div></div>

<!--
【2 分鐘】
常見錯誤：以為「看不懂」就是「加密了」。Base64 只是換一種寫法，像注音和國字。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">04</div>
  <h2>JWT</h2>
  <div class="sec-sub">為什麼這麼多網站用它</div>
</div>

<!--
【0 分鐘】
直接進入下一頁。
-->

---

<div class="page-title"><div class="pt-icon">🎡</div><div><h2>從「手章」到「手環」</h2><div class="pt-sub">S5 學過的兩種登入方式，用遊樂園來比喻</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-4" style="margin-top:10px;">
  <div class="card"><div class="card-icon tint-slate">📒</div><h3>Session：櫃台登記簿</h3><p>入園時櫃台在<b>本子上登記</b>，給你一張號碼牌。<br>每玩一項設施，工作人員都要<b>打電話回櫃台查本子</b>。<br>遊客多、櫃台多，本子就很難同步。</p></div>
  <div class="card"><div class="card-icon tint-indigo">🎟️</div><h3>JWT：防偽手環</h3><p>手環上直接印著「小明、一日券、今天 18:00 到期」，還有<b>防偽印記</b>（簽章）。<br>工作人員<b>看手環、驗印記就好</b>，不用回櫃台查。</p></div>
</div>

<div class="tip-box" style="margin-top:14px;"><div class="tip-icon">🔁</div><div>JWT = Header（用什麼演算法）. Payload（你是誰、何時到期）. Signature（防偽印記）</div></div>

<!--
【4 分鐘】
這就是 stateless（無狀態）：伺服器不用記住誰登入了，資訊都在 Token 裡。
-->

---

<div class="page-title"><div class="pt-icon">📈</div><div><h2>為什麼這麼多網站用 JWT</h2><div class="pt-sub">不是唯一選擇，但很適合現代網站的架構</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-4" style="margin-top:10px;">
  <div class="card"><div class="card-icon tint-indigo">🖥️</div><h3>伺服器可以有很多台</h3><p>流量大時開 10 台伺服器，每台都能自己驗證 Token，不用共用一本登記簿。</p></div>
  <div class="card"><div class="card-icon tint-cyan">📱</div><h3>前後端分離、手機 App</h3><p>S5 的 fetch 加上 <code>Authorization: Bearer</code> 就好，手機 App 不一定方便用 Cookie。</p></div>
  <div class="card"><div class="card-icon tint-green">🧩</div><h3>多個服務共用登入</h3><p>會員、訂單、付款分成不同服務，同一張 Token 到處都能驗。</p></div>
  <div class="card"><div class="card-icon tint-amber">📚</div><h3>標準格式</h3><p>各種語言都有現成套件，例如 S5 用的 PyJWT。</p></div>
</div>

<!--
【4 分鐘】
要說清楚：Session 並沒有被淘汰，很多網站（尤其傳統的網站）還是用 Session，而且更容易做到「立即登出」。選哪一種看需求。
-->

---

<div class="page-title"><div class="pt-icon">🔏</div><div><h2>JWT 的簽章：對稱還是非對稱？</h2><div class="pt-sub">剛剛學的兩種加密，在這裡都會出現</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-4" style="margin-top:10px;">
  <div class="card"><div class="card-icon tint-indigo">🔑</div><h3>HS256：對稱</h3><p>簽和驗用<b>同一把 SECRET_KEY</b>。<br>S5 用的就是這個。<br>能驗證的人也能簽發，所以<b>鑰匙只能放在自己的伺服器</b>。</p></div>
  <div class="card"><div class="card-icon tint-green">🗝️</div><h3>RS256、ES256：非對稱</h3><p>登入伺服器用<b>私鑰</b>簽發，其他服務用<b>公鑰</b>驗證。<br>拿到公鑰只能驗、不能簽。<br>「用 Google 帳號登入」就是這種。</p></div>
</div>

<div class="fun-fact" style="margin-top:14px;"><div class="ff-icon">🎟️</div><div>回到手環比喻：HS256 像只有櫃台會蓋、也只有櫃台認得的印章；RS256 像公開了「真品長什麼樣子」，誰都能驗，但只有櫃台做得出來。</div></div>

<!--
【4 分鐘】
這頁把第 3 單元和 S5 串起來。學生只要記得：服務多、要讓別人也能驗證時，用非對稱的 RS256 或 ES256。
-->

---

<div class="page-title"><div class="pt-icon">⚖️</div><div><h2>JWT 不是萬靈丹</h2><div class="pt-sub">手環發出去之後，就很難收回來</div></div></div>
<div class="title-underline"></div>

<table class="cmp" style="margin-top:8px;">
  <thead><tr><th>缺點</th><th>說明</th><th>常見對策</th></tr></thead>
  <tbody>
    <tr><td><b>很難提前作廢</b></td><td>登出只是前端刪掉 Token，被偷走的那份在到期前還是有效</td><td>有效時間設短，搭配 Refresh Token</td></tr>
    <tr><td><b>內容沒有加密</b></td><td>Payload 是 Base64URL，誰都能解開</td><td>只放 id、到期時間，不放祕密</td></tr>
    <tr><td><b>被偷就能冒用</b></td><td>拿到 Token 就等於拿到手環</td><td>一定要用 HTTPS；小心 XSS</td></tr>
  </tbody>
</table>

<!--
【2 分鐘】
Refresh Token：存取用的 Token 只活 15 分鐘，過期時用另一張活比較久的 Refresh Token 換新的。要作廢時，伺服器只要拒絕換發。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">05</div>
  <h2>HTTP、HTTPS 與 VPN</h2>
  <div class="sec-sub">明信片 · 掛號信封 · 私人隧道</div>
  <div v-click style="margin-top:28px;display:inline-block;background:rgba(255,255,255,0.16);border:1px solid rgba(255,255,255,0.35);border-radius:14px;padding:10px 22px;font-size:20px;">😏 同學：「老師，HTTPS 是 HTTP 的<b>複數</b>嗎？」<br><span style="font-size:16px;opacity:.85;">（很可惜不是。S 是 Secure，安全的意思）</span></div>
</div>

<!--
【0 分鐘】
先問大家：HTTPS 最後那個 S 是什麼意思？等學生回答後按一下，揭曉笑話：「HTTPS 是 HTTP 的複數」。笑完再公布正解：S 是 Secure。
-->

---

<div class="page-title"><div class="pt-icon">💌</div><div><h2>HTTP 就像寄明信片</h2><div class="pt-sub">從你家到伺服器，中間會經過很多人的手</div></div></div>
<div class="title-underline"></div>

<div class="flow" style="margin-top:14px;">
  <div class="step"><span class="s-icon">💻</span><div class="s-label">你</div></div>
  <div class="arrow">→</div>
  <div class="step"><span class="s-icon">☕</span><div class="s-label">咖啡店 Wi-Fi</div></div>
  <div class="arrow">→</div>
  <div class="step"><span class="s-icon">🏢</span><div class="s-label">電信公司</div></div>
  <div class="arrow">→</div>
  <div class="step"><span class="s-icon">🌊</span><div class="s-label">各國網路</div></div>
  <div class="arrow">→</div>
  <div class="step"><span class="s-icon">🖥️</span><div class="s-label">伺服器</div></div>
</div>

<div class="grid grid-cols-2 gap-4" style="margin-top:18px;">
  <div class="tip-box"><div class="tip-icon">👀</div><div><b>HTTP：</b>路上每一站都看得到內容。帳號、密碼、Cookie、JWT 都是明碼，也可能被<b>偷改</b>。</div></div>
  <div class="tip-box"><div class="tip-icon">✉️</div><div><b>HTTPS：</b>內容裝進只有你和伺服器打得開的信封，路上的人看不到也改不了。</div></div>
</div>

<!--
【4 分鐘】
HTTPS 的 S 是 Secure。底層是 TLS 協定（以前叫 SSL）。
提醒：S4 到 S6 在本機用的 http://127.0.0.1:8000 沒關係，因為資料沒有離開你的電腦。正式上線一定要 HTTPS。
-->

---

<div class="page-title"><div class="pt-icon">🛡️</div><div><h2>HTTPS 做了三件事</h2><div class="pt-sub">剛好對應資訊安全的前兩個願望，再加上「確認對方是誰」</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-3 gap-4" style="margin-top:10px;">
  <div class="card"><div class="card-icon tint-indigo">🙈</div><h3>加密</h3><p>路上的人看不到內容。<br>（機密性）</p></div>
  <div class="card"><div class="card-icon tint-green">🧾</div><h3>防竄改</h3><p>內容被改一個字，對方就會發現。<br>（完整性）</p></div>
  <div class="card"><div class="card-icon tint-amber">🪪</div><h3>驗明正身</h3><p>確認你連到的真的是 <code>bank.com</code>，不是冒牌貨。<br>（靠憑證）</p></div>
</div>

<div class="fun-fact" style="margin-top:14px;"><div class="ff-icon">👁️</div><div>路上的人<b>還是看得到</b>：你連到哪個網域、IP、傳了多少資料、什麼時間。看不到的是網址後面的路徑、內容、Cookie 和 Header。</div></div>

<!--
【4 分鐘】
可以問學生：用 HTTPS 上網，學校網管看得到我在看哪個網站嗎？答案：通常看得到網域，看不到你在網站裡看了什麼頁面。
-->

---

<div class="page-title"><div class="pt-icon">🪪</div><div><h2>憑證：網站的身分證</h2><div class="pt-sub">誰來證明 google.com 真的是 Google？</div></div></div>
<div class="title-underline"></div>

<div class="flow" style="margin-top:14px;">
  <div class="step"><span class="s-icon">🏛️</span><div class="s-label">憑證機構 CA</div><div class="s-desc">像戶政事務所</div></div>
  <div class="arrow">→</div>
  <div class="step"><span class="s-icon">🪪</span><div class="s-label">發憑證給網站</div><div class="s-desc">用 CA 的私鑰簽章</div></div>
  <div class="arrow">→</div>
  <div class="step"><span class="s-icon">🌐</span><div class="s-label">瀏覽器檢查</div><div class="s-desc">內建 CA 的公鑰來驗證</div></div>
  <div class="arrow">→</div>
  <div class="step"><span class="s-icon">🔒</span><div class="s-label">出現鎖頭</div></div>
</div>

<div class="grid grid-cols-2 gap-4" style="margin-top:18px;">
  <div class="tip-box"><div class="tip-icon">🔍</div><div><b>試試看：</b>點網址列左邊的圖示，可以看到憑證是誰發的、有效到什麼時候。</div></div>
  <div class="tip-box"><div class="tip-icon">🆓</div><div><b>Let's Encrypt</b> 提供免費憑證，現在架網站幾乎沒有理由不用 HTTPS。</div></div>
</div>

<!--
【4 分鐘】
這裡用到的就是數位簽章：CA 用私鑰簽，瀏覽器用內建的 CA 公鑰驗證。
現場示範：打開任一個 HTTPS 網站的憑證資訊給學生看。
-->

---

<div class="page-title"><div class="pt-icon">🤝</div><div><h2>HTTPS 的開場白（簡化版）</h2><div class="pt-sub">先用非對稱的方法談好一把鑰匙，之後都用對稱加密</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1.3fr 1fr;">
<ul class="check-list">
  <li><span class="ck">1</span><span>瀏覽器：嗨，我想安全地聊天，這是我支援的加密方式</span></li>
  <li><span class="ck">2</span><span>伺服器：好，這是我的<b>憑證</b>（證明我是本人）</span></li>
  <li><span class="ck">3</span><span>瀏覽器檢查憑證，雙方用<b>非對稱的數學</b>，各自算出同一把對稱金鑰，<b>金鑰本身從沒在網路上傳過</b></span></li>
  <li><span class="ck">4</span><span>之後的資料，都用這把金鑰做<b>對稱加密</b>（又快又安全）</span></li>
</ul>
<div class="fun-fact"><div class="ff-icon">🎯</div><div>對稱加密的「鑰匙怎麼交給對方」問題，就是這樣解決的：<b>非對稱負責約定鑰匙，對稱負責搬資料</b>。兩種加密各做自己擅長的事。</div></div>
</div>

<!--
【3 分鐘】
第 3 步的數學叫 Diffie-Hellman 金鑰交換，不用細講，記得「兩邊各自算出同一把鑰匙，路上的人算不出來」就好。
-->

---

<div class="page-title"><div class="pt-icon">🚇</div><div><h2>VPN：在網路上挖一條私人隧道</h2><div class="pt-sub">Virtual Private Network，虛擬私人網路</div></div></div>
<div class="title-underline"></div>

<div class="flow" style="margin-top:14px;">
  <div class="step"><span class="s-icon">💻</span><div class="s-label">你</div></div>
  <div class="arrow">→</div>
  <div class="step" style="background:#eef2ff;"><span class="s-icon">🔒</span><div class="s-label">加密隧道</div><div class="s-desc">咖啡店、電信公司只看得到「你在連 VPN」</div></div>
  <div class="arrow">→</div>
  <div class="step"><span class="s-icon">🏢</span><div class="s-label">VPN 伺服器</div><div class="s-desc">拆開隧道，幫你送出去</div></div>
  <div class="arrow">→</div>
  <div class="step"><span class="s-icon">🌐</span><div class="s-label">網站</div><div class="s-desc">看到的是 VPN 伺服器的 IP</div></div>
</div>

<div class="grid grid-cols-2 gap-4" style="margin-top:16px;">
  <div class="card"><div class="card-icon tint-indigo">🏫</div><h3>公司、學校的 VPN</h3><p>人在家裡，也能像在校內一樣，連到<b>內部系統</b>、圖書館的電子資料庫。</p></div>
  <div class="card"><div class="card-icon tint-green">🛡️</div><h3>一般的 VPN 服務</h3><p>在公共 Wi-Fi 保護連線；網站看到的是 VPN 的 IP 和所在國家。</p></div>
</div>

<!--
【4 分鐘】
比喻：把整封信（連同收件地址）再裝進一個寄給 VPN 伺服器的信封。路上的人只看到外面的信封寫著「寄給 VPN 伺服器」，看不到你真正要去哪。VPN 伺服器拆開外層信封，再幫你把裡面的信寄出去。
這和第 3 單元串起來：隧道的加密方式，和 HTTPS 一樣是先用非對稱的方法約定金鑰，再用對稱加密傳資料。
-->

---

<div class="page-title"><div class="pt-icon">⚖️</div><div><h2>VPN 做了什麼、沒做什麼</h2><div class="pt-sub">VPN 很有用，但不是隱形斗篷</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-4" style="margin-top:10px;">
  <div class="card"><div class="card-icon tint-green">✅</div><h3>做到的</h3><p>你到 VPN 伺服器這段<b>全部加密</b>，連你要去哪個網域都看不到<br>網站看到的是 <b>VPN 的 IP</b>，不是你的<br>讓你連進公司、學校的<b>內部網路</b></p></div>
  <div class="card"><div class="card-icon tint-rose">❌</div><h3>做不到的</h3><p><b>不是匿名</b>：VPN 業者看得到你連去哪，你只是從「相信電信公司」變成「相信 VPN 業者」<br>擋不了<b>釣魚網站</b>和病毒<br>VPN 伺服器到網站那段，沒有 HTTPS 還是明信片</p></div>
</div>

<div class="tip-box" style="margin-top:14px;"><div class="tip-icon">🧩</div><div><b>HTTPS</b> 保護「你 ↔ 網站」的內容；<b>VPN</b> 保護「你 ↔ VPN 伺服器」這整段路。兩個可以一起用，各管各的。</div></div>

<!--
【3 分鐘】
提醒：免費的 VPN 要特別小心，它看得到你所有的連線，業者靠什麼賺錢值得想一想。使用 VPN 也要遵守學校、公司的規定和法律。
-->

---

<div class="page-title"><div class="pt-icon">🤔</div><div><h2>猜猜看：有鎖頭就安全？</h2><div class="pt-sub">先想，再按下一步看答案</div></div></div>
<div class="title-underline"></div>

<div class="qa">
  <div class="q">釣魚網站 <code>rnicrosoft-login.com</code> 也有鎖頭，它是安全的網站嗎？</div>
  <div class="a" v-click>不是。鎖頭只代表「你和這個網站之間的連線有加密」，不代表網站是好人。壞人也能申請憑證，仔細看網域（rn 不是 m）。</div>
  <div class="q">在咖啡店用公共 Wi-Fi 登入 HTTPS 網站，密碼會被同一家店的人看到嗎？</div>
  <div class="a" v-click>正常情況下不會，內容有加密。但如果瀏覽器跳出「憑證錯誤」警告，千萬不要按「繼續前往」。</div>
</div>

<!--
【2 分鐘】
上半場到這裡結束。下半場來看資料到底是怎麼在網路上跑的。
-->

---
layout: center
class: break-slide
---

<div class="break-icon">☕</div>
<h1>休息 10 分鐘</h1>
<p>接下來：一個封包的環球旅行</p>

<!--
【10 分鐘】
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">06</div>
  <h2>IPv4 與 IPv6</h2>
  <div class="sec-sub">網路上的門牌號碼</div>
</div>

<!--
【0 分鐘】
直接進入下一頁。
-->

---

<div class="page-title"><div class="pt-icon">🏘️</div><div><h2>IP 位址：網路上的門牌</h2><div class="pt-sub">S1 學過 DNS：網域名稱 → IP 位址。今天來看 IP 本身</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:10px;align-items:center;grid-template-columns:1.2fr 1fr;">
<div>
  <div class="code-window">
  <div class="cw-bar"><div class="cw-title">IPv4 長這樣（示意）</div></div>
<pre class="out" style="font-size:30px;text-align:center;padding:22px 0;"><span class="ok">192</span>.<span class="err">168</span>.<span class="ok">1</span>.<span class="err">23</span></pre>
<pre class="out" style="text-align:center;padding-top:0;"><span class="dim">4 段，每段都是 0～255</span></pre>
  </div>
</div>
<div>
  <ul class="check-list">
    <li><span class="ck">1</span><span>4 段數字，每段 0～255</span></li>
    <li><span class="ck">2</span><span>每段是 8 個位元，共 <b>32 位元</b></span></li>
    <li><span class="ck">3</span><span>C 語言對照：剛好一個 <code>uint32_t</code></span></li>
  </ul>
</div>
</div>

<!--
【2 分鐘】
可以讓學生算：每段 0 到 255 是幾種？256，剛好是 2 的 8 次方。
-->

---

<div class="page-title"><div class="pt-icon">😱</div><div><h2>門牌不夠用了</h2><div class="pt-sub">2<sup>32</sup> 大約只有 43 億個</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-3 gap-4" style="margin-top:14px;text-align:center;">
  <div class="card"><div class="big-num">43 億</div><div class="big-cap">IPv4 位址總數（還有不少保留不能用）</div></div>
  <div class="card"><div class="big-num">80 億</div><div class="big-cap">世界人口</div></div>
  <div class="card"><div class="big-num">更多</div><div class="big-cap">手機、電腦、手錶、電視、冰箱……</div></div>
</div>

<div class="fun-fact" style="margin-top:16px;"><div class="ff-icon">📜</div><div>1980 年代設計 IPv4 時，沒人想到每個人口袋裡都會有一台電腦。2011 年，全球最上層的 IPv4 位址池<b>正式發完</b>。</div></div>

<!--
【3 分鐘】
那為什麼大家還能上網？下一頁的 NAT 就是救命方案。
-->

---

<div class="page-title"><div class="pt-icon">🏢</div><div><h2>救命方案：NAT 與私有 IP</h2><div class="pt-sub">整棟大樓共用一個地址，裡面再編房號</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:10px;align-items:start;grid-template-columns:1fr 1fr;">
<div>
  <div class="flow" style="flex-direction:column;align-items:stretch;gap:6px;">
    <div class="step"><span class="s-icon">🌍</span><div class="s-label">網際網路看到：一個公開 IP</div></div>
    <div class="arrow" style="text-align:center;">↕</div>
    <div class="step"><span class="s-icon">📡</span><div class="s-label">家裡的路由器（負責翻譯）</div></div>
    <div class="arrow" style="text-align:center;">↕</div>
    <div class="step"><span class="s-icon">📱💻📺</span><div class="s-label">192.168.1.2、.3、.4 …</div></div>
  </div>
</div>
<div>
<table class="cmp mini">
  <thead><tr><th>特別的位址</th><th>意思</th></tr></thead>
  <tbody>
    <tr><td><code>192.168.x.x</code></td><td>家裡、學校內部用</td></tr>
    <tr><td><code>10.x.x.x</code></td><td>公司、機房內部用</td></tr>
    <tr><td><code>127.0.0.1</code></td><td><b>自己這台電腦</b></td></tr>
  </tbody>
</table>
<div class="tip-box" style="margin-top:10px;"><div class="tip-icon">💡</div><div>S4～S6 的 <code>127.0.0.1:8000</code>，就是「連到自己」。也可以寫 <code>localhost</code>。</div></div>
</div>
</div>

<!--
【3 分鐘】
可以請學生在終端機輸入 ipconfig（Mac 用 ifconfig 或系統設定）看自己的私有 IP。私有 IP 在不同的家裡可以重複，因為只在內部用。
-->

---

<div class="page-title"><div class="pt-icon">🌌</div><div><h2>IPv6：一次給到夠</h2><div class="pt-sub">128 位元，約 3.4 × 10<sup>38</sup> 個位址</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:10px;align-items:start;grid-template-columns:1.2fr 1fr;">
<div>
  <div class="code-window">
  <div class="cw-bar"><div class="cw-title">IPv6 長這樣（文件範例用的位址）</div></div>
<pre class="out">2001:0db8:0000:0000:0000:0000:0000:0001
<span class="dim">連續的 0 可以縮寫：</span>
2001:db8::1
<span class="dim">連到自己：</span>
::1</pre>
  </div>
</div>
<div>
  <div class="fun-fact"><div class="ff-icon">🏖️</div><div>3.4 × 10<sup>38</sup> 有多大？地球上<b>每一粒沙子</b>都分到一個 IP，還剩下非常非常多。</div></div>
  <div class="tip-box" style="margin-top:10px;"><div class="tip-icon">🔀</div><div>現在是兩種並用的過渡期。很多手機網路已經在用 IPv6，你可能沒感覺。</div></div>
</div>
</div>

<!--
【3 分鐘】
IPv6 用 16 進位，8 組，每組 4 個字。2001:db8 開頭是專門保留給文件、教學範例用的位址。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">07</div>
  <h2>DNS</h2>
  <div class="sec-sub">網路的電話簿 · nslookup</div>
</div>

<!--
【0 分鐘】
直接進入下一頁。
-->

---

<div class="page-title"><div class="pt-icon">📖</div><div><h2>DNS：一層一層問路</h2><div class="pt-sub">S1 學過「網域 → IP」，今天看它是怎麼問到答案的</div></div></div>
<div class="title-underline"></div>

<div class="flow" style="margin-top:14px;">
  <div class="step"><span class="s-icon">💻</span><div class="s-label">你的電腦</div><div class="s-desc">先查自己記過的</div></div>
  <div class="arrow">→</div>
  <div class="step"><span class="s-icon">📡</span><div class="s-label">DNS 伺服器</div><div class="s-desc">電信公司的，或 8.8.8.8、1.1.1.1</div></div>
  <div class="arrow">→</div>
  <div class="step"><span class="s-icon">🌳</span><div class="s-label">根伺服器</div><div class="s-desc">「.com 去問那邊」</div></div>
  <div class="arrow">→</div>
  <div class="step"><span class="s-icon">🏷️</span><div class="s-label">.com 伺服器</div><div class="s-desc">「去問 example.com 自己的伺服器」</div></div>
  <div class="arrow">→</div>
  <div class="step"><span class="s-icon">🎯</span><div class="s-label">權威伺服器</div><div class="s-desc">「IP 是 …」</div></div>
</div>

<div class="grid grid-cols-2 gap-4" style="margin-top:16px;">
  <div class="tip-box"><div class="tip-icon">💾</div><div>問到之後會<b>暫存一段時間</b>（TTL），下次就不用再問一輪。所以改了 DNS 設定，要等一陣子才會到處生效。</div></div>
  <div class="fun-fact"><div class="ff-icon">😂</div><div>工程師名言：<b>「It's always DNS.」</b>網站全掛，查了半天，最後常常發現是 DNS 設錯。</div></div>
</div>

<!--
【5 分鐘】
比喻：問路。你問班長，班長不知道，就去問教務處；教務處說「三年級的事去問三年級辦公室」；三年級辦公室再告訴你「去問導師」，導師才知道答案。班長問到之後會記下來，下次有人問就直接回答。
根伺服器有 13 組名稱，實際上分散在全世界上千台機器。DNS 查詢通常走 UDP 的 53 號 Port，等一下會講到。
-->

---

<div class="page-title"><div class="pt-icon">🔎</div><div><h2>nslookup：自己查電話簿</h2><div class="pt-sub">Windows、Mac 都內建，在終端機輸入就能用</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1.25fr 1fr;">
<div>
<div class="code-window">
<div class="cw-bar"><div class="cw-title">終端機</div></div>
<pre class="out" style="font-size:15px;"><span class="dim">$</span> nslookup example.com
<span class="dim">$</span> nslookup example.com 8.8.8.8   <span class="dim"># 指定問誰</span>
<span class="dim">$</span> nslookup -type=MX gmail.com     <span class="dim"># 查收信伺服器</span></pre>
</div>
<div class="code-window" style="margin-top:10px;">
<div class="cw-bar"><div class="cw-title">輸出長這樣（示意，IP 為範例）</div></div>
<pre class="out" style="font-size:15px;">Server:   dns.google        <span class="dim"># 你問的 DNS 伺服器</span>
Address:  8.8.8.8
&nbsp;
Non-authoritative answer:  <span class="dim"># 來自快取</span>
Name:     example.com
Address:  <span class="ok">203.0.113.10</span>          <span class="dim"># 查到的 IP</span></pre>
</div>
</div>
<div>
<table class="cmp mini">
  <thead><tr><th>記錄類型</th><th>查的是</th></tr></thead>
  <tbody>
    <tr><td><code>A</code></td><td>IPv4 位址</td></tr>
    <tr><td><code>AAAA</code></td><td>IPv6 位址</td></tr>
    <tr><td><code>CNAME</code></td><td>別名（指向另一個網域）</td></tr>
    <tr><td><code>MX</code></td><td>這個網域的收信伺服器</td></tr>
    <tr><td><code>NS</code></td><td>負責這個網域的 DNS 伺服器</td></tr>
  </tbody>
</table>
<div class="tip-box" style="margin-top:10px;"><div class="tip-icon">💡</div><div>Non-authoritative（中文版顯示「未經授權的回答」）不是錯誤，只是答案來自快取。</div></div>
</div>
</div>

<!--
【3 分鐘】
可以現場示範 nslookup 一個常用網站，看它有幾個 IP（大網站常常有很多個）。注意輸出的第一段會顯示自己網路使用的 DNS 伺服器。
用法情境：網站打不開時，先 nslookup 看看網域查不查得到 IP，就能分辨是 DNS 的問題還是伺服器的問題。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">08</div>
  <h2>Port 與協定</h2>
  <div class="sec-sub">房號 · 對話規則</div>
</div>

<!--
【0 分鐘】
直接進入下一頁。
-->

---

<div class="page-title"><div class="pt-icon">🚪</div><div><h2>IP 是地址，Port 是房號</h2><div class="pt-sub">一台伺服器同時跑很多服務，用 Port 分辨要找誰</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:10px;align-items:start;grid-template-columns:1fr 1fr;">
<div class="code-window">
<div class="cw-bar"><div class="cw-title">完整的「收件地址」</div></div>
<pre class="out" style="font-size:22px;text-align:center;padding:20px 0 8px;">http://<span class="ok">127.0.0.1</span>:<span class="err">8000</span>/events</pre>
<pre class="out" style="text-align:center;padding-top:0;"><span class="ok">綠色：IP（哪台電腦）</span>　<span class="err">紅色：Port（哪個程式）</span></pre>
</div>
<ul class="check-list">
  <li><span class="ck">1</span><span>範圍 0～65535（16 位元，C 的 <code>uint16_t</code>）</span></li>
  <li><span class="ck">2</span><span>一個 Port 同時只能給一個程式用</span></li>
  <li><span class="ck">3</span><span>這就是為什麼同時開兩個 uvicorn 會出現「位址已被使用」</span></li>
</ul>
</div>

<div class="tip-box" style="margin-top:14px;"><div class="tip-icon">🙋</div><div>平常打 <code>https://google.com</code> 沒寫 Port？因為 HTTPS 預設就是 443，瀏覽器幫你省略了。</div></div>

<!--
【3 分鐘】
比喻：IP 是大樓地址，Port 是房號。郵差（作業系統）看房號把信交給對的程式。
-->

---

<div class="page-title"><div class="pt-icon">📇</div><div><h2>常見的 Port</h2><div class="pt-sub">不用背，看到認得就好</div></div></div>
<div class="title-underline"></div>

<table class="cmp dense" style="margin-top:6px;">
  <thead><tr><th style="width:90px;">Port</th><th>用途</th><th>在哪裡見過</th></tr></thead>
  <tbody>
    <tr><td><b>80</b></td><td>HTTP 網頁</td><td>沒加密的網站</td></tr>
    <tr><td><b>443</b></td><td>HTTPS 網頁</td><td>你每天上的網站</td></tr>
    <tr><td><b>22</b></td><td>SSH 遠端登入伺服器</td><td>之後部署伺服器時會用到；GitHub 也能用 SSH</td></tr>
    <tr><td><b>53</b></td><td>DNS 查詢</td><td>S1 的網域名稱轉 IP</td></tr>
    <tr><td><b>5432</b>、<b>3306</b></td><td>PostgreSQL、MySQL 資料庫</td><td>S6 的 SQLite 是檔案，所以沒有 Port</td></tr>
    <tr><td><b>8000</b></td><td>uvicorn 預設</td><td>S4～S6 的 FastAPI</td></tr>
    <tr><td><b>5500</b></td><td>VS Code Live Server</td><td>S5 的 CORS 設定</td></tr>
  </tbody>
</table>

<div class="tip-box" style="margin-top:12px;"><div class="tip-icon">🛡️</div><div>資安原則：伺服器<b>只開需要的 Port</b>。資料庫的 Port 不應該對整個網路開放。</div></div>

<!--
【3 分鐘】
0 到 1023 是「知名 Port」，有固定用途；開發時用的 8000、5500、3000 都是隨意挑的大號碼。
-->

---

<div class="page-title"><div class="pt-icon">🗣️</div><div><h2>協定：雙方說好的對話規則</h2><div class="pt-sub">HTTP、SMTP、FTP、SSH 都是「協定」，各自有固定的說話方式</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:8px;align-items:start;grid-template-columns:1.55fr 1fr;">
<table class="cmp mini">
  <thead><tr><th>協定</th><th>做什麼</th><th>Port</th><th>加密</th></tr></thead>
  <tbody>
    <tr><td><b>HTTP / HTTPS</b></td><td>網頁、API</td><td>80 / 443</td><td>HTTPS ✅</td></tr>
    <tr><td><b>SMTP</b></td><td>寄 Email（郵件伺服器之間轉送）</td><td>25、587</td><td>可加 TLS</td></tr>
    <tr><td><b>FTP</b></td><td>傳檔案，很老的協定</td><td>21</td><td>❌ 改用 SFTP</td></tr>
    <tr><td><b>SSH</b></td><td>遠端登入、操作伺服器</td><td>22</td><td>✅</td></tr>
    <tr><td><b>DNS</b></td><td>查網域的 IP</td><td>53</td><td>傳統上沒有</td></tr>
  </tbody>
</table>
<div class="code-window">
<div class="cw-bar"><div class="cw-title">SMTP 寄信其實是一段對話（示意）</div></div>
<pre class="out" style="font-size:13px;"><span class="dim">你：</span>HELO mail.example.com
<span class="ok">伺服器：250 Hello</span>
<span class="dim">你：</span>MAIL FROM:&lt;a@example.com&gt;
<span class="ok">伺服器：250 OK</span>
<span class="dim">你：</span>RCPT TO:&lt;b@example.org&gt;
<span class="ok">伺服器：250 OK</span>
<span class="dim">你：</span>DATA
<span class="dim">　　……信件內容……</span></pre>
</div>
</div>

<div class="tip-box" style="margin-top:12px;"><div class="tip-icon">🧩</div><div>協定就像餐廳的點餐流程：先打招呼、再點餐、最後結帳。<b>寄信</b>用 SMTP，<b>收信</b>則用 IMAP 或 POP3；S2 的 <code>git push</code> 也可以走 SSH。</div></div>

<!--
【5 分鐘】
重點：協定是「規則」，Port 是「門號」。HTTP 習慣用 80，但 S4 的 uvicorn 用 8000 說的也是 HTTP。
早期的協定（HTTP、SMTP、FTP）都是可以直接讀懂的文字對話，也都是明碼；後來才陸續加上 TLS 加密，或換成有加密的版本（HTTPS、SFTP）。
SSH 的登入可以用金鑰對：把公鑰放到伺服器，自己留著私鑰，就是第 3 單元的非對稱加密。
-->

---

<div class="page-title"><div class="pt-icon">🤔</div><div><h2>猜猜看：Port 小問答</h2><div class="pt-sub">先想，再按下一步看答案</div></div></div>
<div class="title-underline"></div>

<div class="qa">
  <div class="q"><code>https://example.com:443/</code> 和 <code>https://example.com/</code> 一樣嗎？</div>
  <div class="a" v-click>一樣。HTTPS 預設就是 443，寫不寫都相同。</div>
  <div class="q">S5 的前端在 5500、後端在 8000，為什麼會遇到 CORS？</div>
  <div class="a" v-click>因為 Port 不同就算「不同來源」。協定、網域、Port 三個都一樣才是同一個來源。</div>
  <div class="q">uvicorn 啟動時出現「address already in use」，最可能的原因？</div>
  <div class="a" v-click>8000 已經被另一個程式佔用，通常是上一次的 uvicorn 沒關掉。關掉它，或改用其他 Port。</div>
</div>

<!--
【2 分鐘】
第二題把 S5 的 CORS 串起來：同源 = 協定 + 網域 + Port。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">09</div>
  <h2>TCP 與 UDP</h2>
  <div class="sec-sub">掛號信 · 廣播</div>
</div>

<!--
【0 分鐘】
直接進入下一頁。
-->

---

<div class="page-title"><div class="pt-icon">📦</div><div><h2>兩種送東西的方式</h2><div class="pt-sub">資料會被切成很多小「封包」送出去，問題是：掉了怎麼辦？</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-4" style="margin-top:10px;">
  <div class="card"><div class="card-icon tint-indigo">📮</div><h3>TCP：掛號信</h3><p>✅ 先確認對方在線（握手）<br>✅ 每個封包都要對方簽收<br>✅ 掉了自動重送<br>✅ 順序亂了會排好<br>😐 比較慢、比較囉嗦</p></div>
  <div class="card"><div class="card-icon tint-amber">📢</div><h3>UDP：廣播喊話</h3><p>🚀 不用握手，直接送<br>🚀 不簽收、不重送<br>🚀 掉了就掉了<br>🚀 順序不保證<br>😎 很快、延遲低</p></div>
</div>

<div class="fun-fact" style="margin-top:14px;"><div class="ff-icon">😂</div><div>工程師笑話：「我想講一個 UDP 的笑話，但我不在乎你有沒有聽到。」</div></div>

<!--
【4 分鐘】
TCP 和 UDP 都在 IP 的上面一層，負責「怎麼送」；IP 負責「送到哪」。Port 號碼就寫在 TCP 和 UDP 的標頭裡。
-->

---

<div class="page-title"><div class="pt-icon">🎮</div><div><h2>誰用 TCP、誰用 UDP</h2><div class="pt-sub">看「掉一點資料」能不能接受</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:10px;align-items:start;">
<table class="cmp">
  <thead><tr><th colspan="2">TCP：一個字都不能錯</th></tr></thead>
  <tbody>
    <tr><td>🌐</td><td>網頁、API（HTTP 1.1、HTTP/2）</td></tr>
    <tr><td>📧</td><td>Email</td></tr>
    <tr><td>📁</td><td>下載檔案</td></tr>
    <tr><td>🖥️</td><td>SSH 遠端登入</td></tr>
  </tbody>
</table>
<table class="cmp">
  <thead><tr><th colspan="2">UDP：晚到不如不到</th></tr></thead>
  <tbody>
    <tr><td>🎮</td><td>線上遊戲的即時位置</td></tr>
    <tr><td>📹</td><td>視訊通話、直播</td></tr>
    <tr><td>🔎</td><td>DNS 查詢（很小，掉了再問一次）</td></tr>
    <tr><td>⚡</td><td>HTTP/3（QUIC）：在 UDP 上自己做可靠傳輸</td></tr>
  </tbody>
</table>
</div>

<!--
【4 分鐘】
視訊通話為什麼用 UDP：0.5 秒前的畫面就算重送到了也沒用，不如直接播下一格。
HTTP/3 是新的趨勢：在 UDP 上自己實作重送和加密，握手比 TCP 加 TLS 更快。
-->

---

<div class="page-title"><div class="pt-icon">🤔</div><div><h2>猜猜看：TCP 還是 UDP？</h2><div class="pt-sub">先想，再按下一步看答案</div></div></div>
<div class="title-underline"></div>

<div class="qa">
  <div class="q">S4 的 FastAPI 回傳 JSON 給前端。</div>
  <div class="a" v-click>TCP。少一個大括號，JSON 就壞了。</div>
  <div class="q">打線上遊戲時，畫面上的敵人偶爾「瞬移」一下。</div>
  <div class="a" v-click>通常是 UDP 的封包掉了，遊戲直接用下一個位置，不等重送。</div>
  <div class="q">用網路銀行轉帳。</div>
  <div class="a" v-click>TCP（加上 HTTPS）。金額錯一位數可不得了。</div>
</div>

<!--
【2 分鐘】
可以讓學生自己再舉例：線上考試、Discord 語音、看 YouTube（YouTube 很多是 HTTP/3，也就是 UDP 上的 QUIC，可以當彩蛋）。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">10</div>
  <h2>TCP 三次握手</h2>
  <div class="sec-sub">喂？聽得到嗎？聽得到！</div>
</div>

<!--
【0 分鐘】
直接進入下一頁。
-->

---

<div class="page-title"><div class="pt-icon">📞</div><div><h2>打電話的開場白</h2><div class="pt-sub">確認「我聽得到你」和「你聽得到我」兩件事</div></div></div>
<div class="title-underline"></div>

<div class="chat" style="max-width:640px;margin:14px auto 0;">
  <div class="me"><div class="who">小明</div>喂？聽得到嗎？</div>
  <div class="ai" v-click><div class="who">小美</div>聽得到！那你聽得到我嗎？</div>
  <div class="me" v-click><div class="who">小明</div>聽得到！那我們開始聊吧。</div>
</div>

<div class="tip-box" style="margin-top:16px;" v-click><div class="tip-icon">🤝</div><div>三句話之後，雙方都確定<b>兩個方向都通</b>。TCP 連線開始前，電腦也會做一模一樣的事。</div></div>

<!--
【3 分鐘】
可以找兩位學生上台演出。問大家：如果只講兩句（喂、聽得到），小美知道小明聽得到她嗎？不知道，所以要第三句。
-->

---

<div class="page-title"><div class="pt-icon">🤝</div><div><h2>SYN、SYN-ACK、ACK</h2><div class="pt-sub">SYN = 同步（我要開始了），ACK = 確認收到</div></div></div>
<div class="title-underline"></div>

<div class="hs">
  <div class="who">💻 瀏覽器</div>
  <div class="msg"><b>① SYN</b>　我想連線，我的編號從 x 開始<span class="dir">→</span></div>
  <div class="who">🖥️ 伺服器</div>
  <div class="who">💻 瀏覽器</div>
  <div class="msg r2l" v-click><span class="dir">←</span><b>② SYN-ACK</b>　收到 x 了；我的編號從 y 開始</div>
  <div class="who">🖥️ 伺服器</div>
  <div class="who">💻 瀏覽器</div>
  <div class="msg" v-click><b>③ ACK</b>　收到 y 了，開始傳資料吧<span class="dir">→</span></div>
  <div class="who">🖥️ 伺服器</div>
</div>

<div class="grid grid-cols-2 gap-4" style="margin-top:16px;">
  <div class="tip-box"><div class="tip-icon">🔢</div><div>編號（序號）讓雙方知道封包的順序，以及哪個掉了要重送。</div></div>
  <div class="tip-box"><div class="tip-icon">⏱️</div><div>握手要一來一回，花掉 <b>1 個 RTT</b>（來回時間）。這點等一下講延遲時很重要。</div></div>
</div>

<!--
【4 分鐘】
序號是隨機起始的數字，不是從 0 開始，這也是為了安全，讓別人難以偽造封包。
-->

---

<div class="page-title"><div class="pt-icon">👋</div><div><h2>為什麼是三次？說再見又要幾次？</h2><div class="pt-sub">兩個常見的面試題</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-4" style="margin-top:10px;">
  <div class="card"><div class="card-icon tint-indigo">3️⃣</div><h3>為什麼不是兩次？</h3><p>兩次之後，伺服器還不知道瀏覽器有沒有收到它的編號 y。第三次就是「我收到你的了」。</p></div>
  <div class="card"><div class="card-icon tint-cyan">4️⃣</div><h3>四次揮手</h3><p>結束時雙方各自說「我講完了（FIN）」、各自回「知道了（ACK）」。<br>因為一方講完了，另一方可能還有話沒說完。</p></div>
</div>

<div class="fun-fact" style="margin-top:14px;"><div class="ff-icon">🎓</div><div>「TCP 為什麼要三次握手」是資訊系推甄、工程師面試很常見的題目，今天你已經會了。</div></div>

<!--
【2 分鐘】
四次揮手可以用講電話結束來比喻：「我要說的都說完了」「好，我知道了……我這邊也說完了」「好，掰掰」。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">11</div>
  <h2>訊號與網路設備</h2>
  <div class="sec-sub">電、光、電波 · Switch · Router</div>
</div>

<!--
【0 分鐘】
直接進入下一頁。
-->

---

<div class="page-title"><div class="pt-icon">⚡</div><div><h2>0 與 1 的三種交通工具</h2><div class="pt-sub">電腦裡只有 0 和 1，出了電腦要變成物理訊號</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-3 gap-4" style="margin-top:10px;">
  <div class="card"><div class="card-icon tint-amber">🔌</div><h3>網路線：電</h3><p>用<b>電壓的變化</b>代表 0 和 1。<br>家裡、辦公室的網路線，一般建議長度不超過 100 公尺。</p></div>
  <div class="card"><div class="card-icon tint-cyan">💡</div><h3>光纖：光</h3><p>用<b>雷射光的變化</b>傳資料，光在玻璃纖維裡不斷反射前進。<br>距離遠、速度快，海底電纜就是光纖。</p></div>
  <div class="card"><div class="card-icon tint-indigo">📶</div><h3>Wi-Fi、4G/5G：電波</h3><p>用<b>無線電波</b>傳，和收音機是親戚。<br>方便，但會被牆壁、距離、其他訊號干擾。</p></div>
</div>

<div class="fun-fact" style="margin-top:14px;"><div class="ff-icon">🐢</div><div>Wi-Fi 卡卡，常常不是「網路慢」，而是你和路由器之間隔了好幾道牆。</div></div>

<!--
【3 分鐘】
可以帶一小段光纖或網路線實物給學生看（如果有的話）。
-->

---

<div class="page-title"><div class="pt-icon">📦</div><div><h2>寄包裹的四層包裝</h2><div class="pt-sub">每一層只管自己的事，這叫「分層」</div></div></div>
<div class="title-underline"></div>

<table class="cmp" style="margin-top:8px;">
  <thead><tr><th>層</th><th>寄包裹比喻</th><th>網路裡的角色</th><th>今天學到的</th></tr></thead>
  <tbody>
    <tr><td><b>應用層</b></td><td>信的內容</td><td>要說什麼</td><td>HTTP、HTTPS、DNS</td></tr>
    <tr><td><b>傳輸層</b></td><td>掛號或平信、收件房號</td><td>怎麼送、交給哪個程式</td><td>TCP、UDP、Port</td></tr>
    <tr><td><b>網路層</b></td><td>收件地址</td><td>送到哪台電腦</td><td>IPv4、IPv6</td></tr>
    <tr><td><b>連結層</b></td><td>貨車、飛機、船</td><td>實際怎麼搬</td><td>網路線、光纖、Wi-Fi</td></tr>
  </tbody>
</table>

<div class="tip-box" style="margin-top:14px;"><div class="tip-icon">🧩</div><div>好處：換交通工具（Wi-Fi 換成 5G），上面的 HTTP 完全不用改。你寫的 FastAPI 不用管資料是走光纖還是電波。</div></div>

<!--
【3 分鐘】
這是簡化的 TCP/IP 四層模型。課本常見的 OSI 七層模型更細，有興趣可以之後查。
-->

---

<div class="page-title"><div class="pt-icon">🔀</div><div><h2>Switch 與 Router 差在哪</h2><div class="pt-sub">一個管「同一個網路裡面」，一個管「網路和網路之間」</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-4" style="margin-top:10px;">
  <div class="card"><div class="card-icon tint-cyan">🏢</div><h3>Switch 交換器：大樓收發室</h3><p>連接<b>同一個區域網路</b>裡的設備（教室、辦公室）<br>看 <b>MAC 位址</b>（每張網卡出廠時的編號）決定從哪個孔送出去<br>不負責把資料送出這個網路</p></div>
  <div class="card"><div class="card-icon tint-indigo">🏤</div><h3>Router 路由器：郵局轉運中心</h3><p>連接<b>不同的網路</b>（你家 ↔ 電信公司 ↔ 全世界）<br>看 <b>IP 位址</b>決定下一站往哪送<br>家用的還會做 NAT</p></div>
</div>

<div class="tip-box" style="margin-top:14px;"><div class="tip-icon">📦</div><div>家裡的「Wi-Fi 分享器」其實是<b>合體機</b>：Router ＋ Switch（背後那幾個網路孔）＋ 無線基地台 ＋ NAT。對照上一頁：Switch 在連結層，Router 在網路層。</div></div>

<!--
【5 分鐘】
比喻：Switch 像大樓的收發室，只負責把信送到同一棟樓的哪一戶；Router 像郵局的轉運中心，決定信要往哪個城市送。
MAC 位址可以在 ipconfig /all 的「實體位址」看到。
-->

---

<div class="page-title"><div class="pt-icon">🏠</div><div><h2>從中華電信到你家、你的學校</h2><div class="pt-sub">簡化示意，實際設備依地區和方案而不同</div></div></div>
<div class="title-underline"></div>

<div class="mini-label" style="margin-top:4px;">🏠 家裡</div>
<div class="journey" style="margin-top:4px;">
  <div class="j"><div><span class="n">1</span><span class="t">電信機房</span></div><div class="d">中華電信等業者的機房，連到骨幹網路</div></div>
  <div class="j"><div><span class="n">2</span><span class="t">光纖</span></div><div class="d">沿著電線桿或地下管線，拉到社區、大樓</div></div>
  <div class="j"><div><span class="n">3</span><span class="t">光纖數據機</span></div><div class="d">很多人叫它「小烏龜」：光訊號 ↔ 電訊號</div></div>
  <div class="j"><div><span class="n">4</span><span class="t">Wi-Fi 分享器</span></div><div class="d">Router：NAT、發給你 192.168.x.x</div></div>
  <div class="j"><div><span class="n">5</span><span class="t">手機、電腦</span></div><div class="d">透過 Wi-Fi 電波或網路線連上</div></div>
</div>

<div class="mini-label" style="margin-top:12px;">🏫 學校</div>
<div class="journey" style="margin-top:4px;">
  <div class="j sea"><div><span class="n">1</span><span class="t">學術網路</span></div><div class="d">TANet 台灣學術網路，透過縣市教育網路中心連線</div></div>
  <div class="j sea"><div><span class="n">2</span><span class="t">學校機房</span></div><div class="d">核心 Router ＋ 防火牆，過濾不安全的連線</div></div>
  <div class="j sea"><div><span class="n">3</span><span class="t">大樓 Switch</span></div><div class="d">每棟、每層樓的機櫃裡</div></div>
  <div class="j sea"><div><span class="n">4</span><span class="t">教室設備</span></div><div class="d">Switch ＋ 無線基地台（AP），提供校園 Wi-Fi</div></div>
  <div class="j sea"><div><span class="n">5</span><span class="t">電腦教室</span></div><div class="d">每台電腦接到教室的 Switch</div></div>
</div>

<!--
【4 分鐘】
家裡：一個 Router 就夠了。學校：設備多、人多，所以分成好幾層 Switch，最上面才是 Router 和防火牆。
可以請學生回想：學校網路擋了某些網站，就是防火牆在做事。
學校的連線方式各縣市、各校不同，有些也會另外向電信業者申請線路。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">12</div>
  <h2>延遲哪裡來</h2>
  <div class="sec-sub">光也要花時間</div>
</div>

<!--
【0 分鐘】
直接進入下一頁。
-->

---

<div class="page-title"><div class="pt-icon">🌍</div><div><h2>動手玩：光速也有極限</h2><div class="pt-sub">光在光纖裡每秒大約跑 20 萬公里（真空中的 2/3）</div></div></div>
<div class="title-underline"></div>

<LatencyDemo />

<div class="tip-box" style="margin-top:12px;"><div class="tip-icon">📏</div><div>這是<b>直線距離的理論最快值</b>。實際的海纜會繞路，還要經過很多路由器，連美國西岸的來回時間常見在 120～180 ms 左右。</div></div>

<!--
【4 分鐘】
點不同的城市讓學生感受：台中幾乎是 0，東京約 20 ms，美國西岸光是物理極限就要 100 ms 以上。
最後一格：TCP 握手 1 個 RTT、TLS 握手 1 個 RTT、送出請求再等回應 1 個 RTT，所以第一次連到美國的網站，至少要等三趟來回。
這就是為什麼大公司要在世界各地放伺服器（CDN）：把伺服器搬到你家附近，比任何程式優化都有效。
-->

---

<div class="page-title"><div class="pt-icon">⏳</div><div><h2>延遲的四個來源</h2><div class="pt-sub">以送貨來比喻</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-4 gap-3" style="margin-top:10px;">
  <div class="card"><div class="card-icon tint-indigo">🛣️</div><h3>傳播延遲</h3><p>路程本身要花的時間。距離越遠越久，<b>只能靠縮短距離解決</b>。</p></div>
  <div class="card"><div class="card-icon tint-cyan">📤</div><h3>傳輸延遲</h3><p>把貨全部搬上車的時間。檔案越大、頻寬越小越久。</p></div>
  <div class="card"><div class="card-icon tint-green">🔧</div><h3>處理延遲</h3><p>每個轉運站拆箱、看地址的時間。路由器很快，但經過幾十站會累積。</p></div>
  <div class="card"><div class="card-icon tint-rose">🚗</div><h3>排隊延遲</h3><p>轉運站塞車。晚上大家都在看影片時，網路特別慢。</p></div>
</div>

<div class="fun-fact" style="margin-top:12px;"><div class="ff-icon">🚚</div><div><b>頻寬 ≠ 速度</b>：頻寬像高速公路有幾線道，延遲像路有多長。線道再多，台北到高雄還是要開那麼久。</div></div>

<!--
【4 分鐘】
用 ping 可以測延遲：ping google.com，看 time= 後面的毫秒數。可以現場示範，和 ping 一個國外網站比較。
-->

---
layout: section
class: section-slide
---

<div style="position:relative;z-index:2;">
  <div class="sec-num">13</div>
  <h2>從台灣到美國</h2>
  <div class="sec-sub">一個封包的環球旅行</div>
</div>

<!--
【0 分鐘】
直接進入下一頁。
-->

---

<div class="page-title"><div class="pt-icon">🧳</div><div><h2>你按下 Enter 之後</h2><div class="pt-sub">打開一個架在美國的網站，封包經過的地方（簡化）</div></div></div>
<div class="title-underline"></div>

<div class="journey" style="margin-top:6px;">
  <div class="j"><div><span class="n">1</span><span class="t">你的電腦</span></div><div class="d">DNS 查到 IP，準備好 HTTPS 請求</div></div>
  <div class="j"><div><span class="n">2</span><span class="t">Wi-Fi</span></div><div class="d">0 和 1 變成電波，飛到路由器</div></div>
  <div class="j"><div><span class="n">3</span><span class="t">家用路由器</span></div><div class="d">NAT：私有 IP 換成公開 IP</div></div>
  <div class="j"><div><span class="n">4</span><span class="t">電信公司</span></div><div class="d">進入光纖，送到機房</div></div>
  <div class="j"><div><span class="n">5</span><span class="t">國際出口</span></div><div class="d">台灣網路的骨幹，往國外的分流站</div></div>
  <div class="j sea"><div><span class="n">6</span><span class="t">海纜登陸站</span></div><div class="d">台灣沿海，例如宜蘭頭城</div></div>
  <div class="j sea"><div><span class="n">7</span><span class="t">太平洋海底</span></div><div class="d">光纖躺在海底，跨越上萬公里</div></div>
  <div class="j sea"><div><span class="n">8</span><span class="t">美國登陸站</span></div><div class="d">美國西岸上岸</div></div>
  <div class="j"><div><span class="n">9</span><span class="t">美國骨幹</span></div><div class="d">經過一個個路由器轉送</div></div>
  <div class="j"><div><span class="n">10</span><span class="t">資料中心</span></div><div class="d">伺服器的 443 Port 收到，交給程式處理</div></div>
</div>

<div class="tip-box" style="margin-top:12px;"><div class="tip-icon">🔁</div><div>回應再原路（或另一條路）回來，全程通常<b>不到 0.2 秒</b>。每一站只看 IP 決定下一站，就像郵局只看地址。</div></div>

<!--
【4 分鐘】
沿路串起今天學的：DNS（S1）、Wi-Fi 電波、NAT 和私有 IP、光纖、IP 路由、Port 443、TCP 握手、TLS 加密。每一站都看不到 HTTPS 裡面的內容。
回應不一定走同一條路，網路會選當下合適的路徑。
-->

---

<div class="page-title"><div class="pt-icon">🌊</div><div><h2>海底電纜冷知識</h2><div class="pt-sub">國際網路的主角不是衛星，是海底的光纖</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-4" style="margin-top:10px;">
  <div class="card"><div class="card-icon tint-cyan">🛰️</div><h3>不是靠衛星</h3><p>跨國的網路流量<b>絕大部分走海纜</b>。衛星距離遠、容量小，多半用在偏遠地區或船上。</p></div>
  <div class="card"><div class="card-icon tint-indigo">🪢</div><h3>深海的海纜很細</h3><p>深海段大約<b>只有水管粗</b>。靠近岸邊的地方船錨、漁網多，會加上好幾層鋼線保護。</p></div>
  <div class="card"><div class="card-icon tint-green">🔋</div><h3>路上要「補血」</h3><p>光跑久了會變弱，海纜每隔一段距離就有<b>中繼器</b>把訊號放大。</p></div>
  <div class="card"><div class="card-icon tint-rose">⚓</div><h3>斷了怎麼辦</h3><p>地震、船錨都可能弄斷海纜。網路會自動改走其他海纜，同時派<b>海纜維修船</b>出海撈起來修。</p></div>
</div>

<!--
【3 分鐘】
台灣四面環海，國際網路幾乎都靠海纜。可以補充：台灣外島（例如馬祖）的海纜曾經斷線，網路變得很慢，要等維修船修好。
有興趣的同學可以搜尋 Submarine Cable Map 這個網站，看全世界的海纜路線。
-->

---

<div class="page-title"><div class="pt-icon">🔭</div><div><h2>自己追蹤封包的路</h2><div class="pt-sub">回家可以玩：看看到 Google 要經過幾站</div></div></div>
<div class="title-underline"></div>

<div class="grid gap-5" style="margin-top:10px;align-items:start;grid-template-columns:1fr 1fr;">
<div>
<div class="code-window">
<div class="cw-bar"><div class="cw-title">Windows 終端機</div></div>
<pre class="out"><span class="dim">$</span> ping google.com
<span class="dim">$</span> tracert google.com</pre>
</div>
<div class="code-window" style="margin-top:10px;">
<div class="cw-bar"><div class="cw-title">Mac 終端機</div></div>
<pre class="out"><span class="dim">$</span> ping -c 4 google.com
<span class="dim">$</span> traceroute google.com</pre>
</div>
</div>
<ul class="check-list">
  <li><span class="ck">1</span><span><code>ping</code>：測來回時間（RTT），單位是 ms</span></li>
  <li><span class="ck">2</span><span><code>tracert</code>：列出路上的每一站，和到每一站花的時間</span></li>
  <li><span class="ck">3</span><span>出現 <code>*</code> 是那一站不回應，不代表斷線</span></li>
  <li><span class="ck">4</span><span>觀察：哪一站時間突然變多？很可能就是過海的那一段</span></li>
</ul>
</div>

<!--
【2 分鐘】
可以現場示範一次 tracert，但注意投影畫面會顯示自己網路的資訊，介意的話只示範 ping。
Google 在台灣附近就有伺服器，所以延遲很低；可以和一個只在美國有伺服器的網站比較。
-->

---

<div class="page-title"><div class="pt-icon">🎒</div><div><h2>今天的收穫</h2><div class="pt-sub">把前幾堂「用過但沒細講」的東西串起來</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-4" style="margin-top:10px;">
<ul class="check-list">
  <li><span class="ck">🔐</span><span>長度勝過花樣；開 2FA；不重複密碼</span></li>
  <li><span class="ck">🔑</span><span>對稱快、非對稱解決換鑰匙；簽章證明身分</span></li>
  <li><span class="ck">🎟️</span><span>JWT 是防偽手環：好驗證、難收回</span></li>
  <li><span class="ck">🔒</span><span>HTTPS 保護內容；VPN 是加密隧道，不是隱形斗篷</span></li>
</ul>
<ul class="check-list">
  <li><span class="ck">🏘️</span><span>DNS 查門牌、IP 是地址、Port 是房號</span></li>
  <li><span class="ck">📮</span><span>TCP 可靠、UDP 快；三次握手確認雙向都通</span></li>
  <li><span class="ck">💡</span><span>Switch 管區域網路、Router 管網路之間</span></li>
  <li><span class="ck">🌊</span><span>延遲受光速限制；國際網路靠海纜</span></li>
</ul>
</div>

<div class="tip-box" style="margin-top:14px;"><div class="tip-icon">🙋</div><div>沒有作業！想多玩的話：用 Have I Been Pwned 查自己的 Email、看一個網站的憑證、跑一次 tracert。</div></div>

<!--
【2 分鐘】
開放提問。下一堂會回到實作。
-->

---
layout: center
class: end-slide
---

<div style="position:relative;z-index:2;">
  <div style="font-size:72px;line-height:1.2;margin-bottom:12px;">🌏</div>
  <h1 style="font-size:48px;line-height:1.3;">你按下的每一次 Enter，<br>都是一趟環球旅行</h1>
  <p style="margin-top:20px;">密碼守門 · 加密護送 · 光纖跨海</p>
</div>

<!--
【0 分鐘】
謝謝大家。
-->

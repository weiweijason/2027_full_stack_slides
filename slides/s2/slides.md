---
theme: default
title: HTML 與 CSS 基礎
info: |
  2027 冬季營 S2
  第二堂課：HTML 與 CSS 基礎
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
  <div class="cover-badge">🏕️ 2027 冬季營 · 第二堂課</div>
  <h1>HTML 與 CSS 基礎</h1>
  <div class="cover-sub">從零開始，打造你的第一個網頁</div>
</div>

---

<div class="page-title"><div class="pt-icon">📄</div><div><h2>建立第一個 HTML 網頁</h2><div class="pt-sub">你的網頁開發之旅，從這裡開始</div></div></div>
<div class="title-underline"></div>

<div class="grid grid-cols-2 gap-5" style="margin-top:10px;align-items:start;">
  <div class="code-window">
    <div class="cw-bar"><div class="cw-title">index.html</div></div>
<pre>&lt;!DOCTYPE html&gt;
&lt;html lang="zh-Hant"&gt;
&lt;head&gt;
  &lt;meta charset="UTF-8"&gt;
  &lt;title&gt;我的個人網頁&lt;/title&gt;
&lt;/head&gt;
&lt;body&gt;
  &lt;h1&gt;你好，世界！👋&lt;/h1&gt;
  &lt;p&gt;這是我的第一個網頁。&lt;/p&gt;
&lt;/body&gt;
&lt;/html&gt;</pre>
  </div>
  <div>
    <div class="card">
      <h3>HTML 基本結構</h3>
      <p><b>&lt;html&gt;</b>：整份文件的根元素</p>
      <p style="margin-top:6px;"><b>&lt;head&gt;</b>：標題、編碼等設定</p>
      <p style="margin-top:6px;"><b>&lt;body&gt;</b>：看得見的內容</p>
      <p style="margin-top:6px;"><b>&lt;h1&gt;</b>：最大的標題；<b>&lt;p&gt;</b>：段落</p>
    </div>
    <div class="card" style="margin-top:14px;">
      <h3>開啟網頁</h3>
      <p><b>雙擊</b> <code>index.html</code>，或把它拖曳到瀏覽器視窗，就能看到你的網頁。</p>
    </div>
  </div>
</div>

---

<div class="page-title"><div class="pt-icon">🧪</div><div><h2>課堂實作：個人介紹網頁</h2><div class="pt-sub">現在，輪到你動手了！</div></div></div>
<div class="title-underline"></div>

<ol class="num-list" style="margin-top:12px;">
  <li><span>建立專案資料夾，例如 <code>my-website</code></span></li>
  <li><span>在資料夾中建立 <code>index.html</code></span></li>
  <li><span>放入自己的<b>姓名、簡介及興趣</b></span></li>
  <li><span>用瀏覽器開啟，確認網頁正常顯示</span></li>
</ol>

<div class="tip-box" style="margin-top:22px;">
  <div class="tip-icon">🎁</div>
  <div><b>加分挑戰：</b>加入一張圖片（<code>&lt;img&gt;</code>）或一個連結（<code>&lt;a&gt;</code>），讓網頁更豐富。</div>
</div>

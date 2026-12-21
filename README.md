# 2027 冬季營課程簡報

以 [Slidev](https://sli.dev) 製作，推送到 GitHub 後自動部署至 GitHub Pages。

## 指令

```bash
npm install                            # 安裝套件（Node.js 20.19 以上）
npm run dev -- slides/s1/slides.md     # 編輯某一堂課並即時預覽
npm run build                          # 建置入口頁與所有公開課程到 dist/
npm run preview                        # 預覽 dist/
```

## 課程管理

課程名稱、日期與是否公開都在 `courses.json` 設定。`enabled: false` 的課程不會被建置，也不會出現在網站上；但如果 repo 是公開的，原始檔仍然看得到。

新增課程：

1. 複製一個現有的課程資料夾，例如 `slides/s6/`，需包含 `slides.md` 與 `vite.config.mjs`
2. 在 `courses.json` 的 `lessons` 加入相同 `id` 的項目

## 圖片與檔案

放在 `public/`，所有課程共用。在簡報中以 `/images/檔名`、`/files/檔名` 引用。

## 首次部署

在 GitHub repo 的 Settings → Pages，將 Source 設為 **GitHub Actions**，再推送到 `main` 或 `master`。

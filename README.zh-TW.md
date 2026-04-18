# <img src="public/icon.png" width="48" height="48" align="center" /> GlideGit

[English](README.md) | [日本語](README.ja.md) | [简体中文](README.zh-CN.md) | [繁體中文](README.zh-TW.md)

GlideGit 是一個用於合併（Squash）未推送提交的 VS Code 擴充功能。受 IntelliJ 提交合併工作流的啟發，它提供了一個專門的界面，在推送到遠端倉庫之前將多個提交合併為一個。

<p align="center">
  <img src="docs/images/main-ui.png" width="600" alt="GlideGit UI Overview">
</p>

## 功能

- **側邊欄整合**：直接從 VS Code 活動列存取合併工具。
- **自動偵測未推送提交**：自動列出目前分支上所有尚未推送到遠端倉庫的提交（`@{u}..HEAD`）。
- **視覺化選擇**：選擇多個提交進行合併。注意：選擇不連續的提交將合併從最舊到最新所選提交之間的整個範圍。
- **自動合併訊息**：自動將所選提交的訊息合併到可編輯的預覽框中。
- **安全的 Git 操作**：對於堆疊頂端的合併使用 `git reset --soft`，對於歷史記錄中間的合併使用 `git rebase --onto`。[了解更多工作原理](docs/how-it-works.zh-TW.md)。
- **模擬模式**：內建模擬模式，可在不影響實際倉庫的情況下測試 UI。

## 如何使用

1. **打開側邊欄**：點擊 VS Code 活動列中的 GlideGit 圖標。
2. **選擇提交**：點擊您想要合併的提交。
3. **編輯訊息**：在出現的訊息編輯器中調整合併後的提交訊息。
4. **合併**：點擊 **「合併提交」** 執行操作。

## 安裝

### 針對 Google Antigravity
1. 將專案軟連結到您的擴充功能目錄：
   ```bash
   ln -s $(pwd) ~/.antigravity/extensions/glidegit
   ```
2. 安裝依賴：
   ```bash
   npm install
   ```
3. 重新載入視窗（`Ctrl+Shift+P` -> **Developer: Reload Window**）。

### 針對標準 VS Code
1. 將此倉庫複製到 `~/.vscode/extensions/glidegit`。
2. 執行 `npm install`。
3. 在 VS Code 中開啟專案並按 `F5` 開始偵錯。

## 本地瀏覽器測試

可以在標準 Web 瀏覽器中測試 UI，無需執行完整擴充功能：
1. 在瀏覽器中開啟 `public/local-browser-test.html`。
2. 點擊 **模擬數據** 按鈕填充列表並測試界面。

## 發佈

有關如何將此擴充功能發佈到 Visual Studio Marketplace 和 Open VSX Registry 的說明，請參閱 [發佈指南](docs/publishing.zh-TW.md)。

## 技術棧
- **核心**：Node.js, VS Code API
- **前端**：HTML5, CSS3, Lucide Icons
- **Git 邏輯**：`simple-git`

## 貢獻者
- willwhui
- Google Antigravity ([提交歸屬標記異常說明](docs/antigravity-attribution.zh-TW.md))

---
*✨ 由 AI 用神經元 ❤️ 合成，為您帶來流暢的 Git 體驗 ✨*

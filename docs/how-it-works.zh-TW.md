# GlideGit 合併（Squash）工作原理

[English](how-it-works.md) | [日本語](how-it-works.ja.md) | [简体中文](how-it-works.zh-CN.md) | [繁體中文](how-it-works.zh-TW.md)

本文件詳細介紹了 GlideGit 如何使用標準 Git 操作來合併您的提交。

## 核心機制：軟重置與提交 (Soft Reset & Commit)

當您合併一組提交時，GlideGit 會結合使用 `git reset --soft` 和 `git commit`。

### 1. 識別範圍
GlideGit 會識別您選擇中的 **最新** 和 **最舊** 提交。
- **選擇**: `c1` (最舊), `c2`, `c3` (最新)。
- **目標**: 將它們合併為 `c4`。

### 2. 軟重置 (Soft Reset)
GlideGit 執行：
```bash
git reset --soft oldest~1
```
- **動作**: 將分支指標 (HEAD) 移動到最舊提交的父提交。
- **效果**: `c1`、`c2` 和 `c3` 中的所有變更都保留在暫存區（index）中，但不再處於已提交狀態。您的工作目錄保持不變。

### 3. 新提交
然後 GlideGit 執行：
```bash
git commit -m "您的合併訊息"
```
- **動作**: 建立一個包含所有暫存變更的單一新提交 (`c4`)。

---

## 歷史記錄中間的合併 (Rebase)

如果您要合併的範圍上方有更新的提交，GlideGit 會使用進階變基（rebase）策略來確保您的歷史記錄保持線性。

### 範例場景
- 歷史記錄: `c1` -> `c2` -> `c3` (頂部)
- 您想將 `c1` 和 `c2` 合併為 `c4`。

### 處理過程
1. **隔離範圍**: GlideGit 檢出 `c2`。
2. **合併**: 執行上述的 `reset --soft` 和 `commit` 操作來建立 `c4`。
3. **變基頂部提交**: 然後執行：
   ```bash
   git rebase --onto c4 c2 current_branch
   ```
   - 這會將 `c2` 之後的所有提交（在此範例中為 `c3`）重新應用到新的 `c4` 之上。
4. **結果**: 您的新歷史記錄為 `c4` -> `c3'`。

---

## 範圍合併行為

**重要提示**: 如果您選擇了不連續的提交（例如選擇 `c1` 和 `c5`，跳過 `c2, c3, c4`），GlideGit 將合併它們之間的 **整個範圍**。

這是因為 `git reset --soft oldest~1` 命令會有效地捕捉從該點到所選內容中 `newest` 提交之間發生的所有變更。

---
*✨ 由 AI 用神經元 ❤️ 合成，為您帶來流暢的 Git 體驗 ✨*

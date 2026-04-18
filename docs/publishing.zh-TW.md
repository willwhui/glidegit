# 發佈 GlideGit

[English](publishing.md) | [日本語](publishing.ja.md) | [简体中文](publishing.zh-CN.md) | [繁體中文](publishing.zh-TW.md)

本指南介紹了如何將 GlideGit 擴充功能發佈到 Visual Studio Marketplace 和 Open VSX Registry。

## 前提條件

確保您的 `package.json` 已正確配置發行者名稱、圖標和存儲庫詳細信息。

```json
{
  "publisher": "your-publisher-name",
  "icon": "public/icon.png",
  "repository": {
    "type": "git",
    "url": "https://github.com/your-username/glidegit"
  }
}
```

---

## 1. Visual Studio Marketplace

VS Code 的官方市場。

### 第 1 步：安裝 `vsce`
```bash
npm install -g @vscode/vsce
```

### 第 2 步：創建發行者
1. 創建 [Microsoft 帳戶](https://signup.live.com/)。
2. 在 [Azure DevOps](https://dev.azure.com/) 上創建組織並生成 **個人訪問令牌 (PAT)**。
   - 範圍：`Marketplace (Manage)`
3. 在 [市場管理頁面](https://marketplace.visualstudio.com/manage) 上創建發行者。

### 第 3 步：發佈
```bash
vsce login <publisher-name>
vsce publish
```

---

## 2. Open VSX Registry (Antigravity Market)

Antigravity 和其他開源 IDE 使用的註冊表。

### 第 1 步：安裝 `ovsx`
```bash
npm install -g ovsx
```

### 第 2 步：獲取訪問令牌
1. 登錄 [open-vsx.org](https://open-vsx.org/)。
2. 在設置中生成 **訪問令牌**。

### 第 3 步：發佈
```bash
ovsx publish -p <your-access-token>
```

---

## 手動上傳
您還可以生成 `.vsix` 文件並手動上傳到這兩個平台。

```bash
npx vsce package
```
這將在根目錄中創建一個 `glidegit-x.x.x.vsix` 文件。

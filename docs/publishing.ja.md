# GlideGitの公開方法

[English](publishing.md) | [日本語](publishing.ja.md) | [简体中文](publishing.zh-CN.md) | [繁體中文](publishing.zh-TW.md)

このガイドでは、GlideGit拡張機能をVisual Studio MarketplaceおよびOpen VSX Registryに公開する方法について説明します。

## 事前準備

`package.json` が、パブリッシャー名、アイコン、およびリポジトリの詳細で正しく構成されていることを確認してください。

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

VS Codeの公式マーケットプレイスです。

### ステップ 1: `vsce` のインストール
```bash
npm install -g @vscode/vsce
```

### ステップ 2: パブリッシャーの作成
1. [Microsoft アカウント](https://signup.live.com/)を作成します。
2. [Azure DevOps](https://dev.azure.com/)で組織を作成し、**個人用アクセス トークン (PAT)** を生成します。
   - スコープ: `Marketplace (Manage)`
3. [Marketplace 管理ページ](https://marketplace.visualstudio.com/manage)でパブリッシャーを作成します。

### ステップ 3: 公開
```bash
vsce login <publisher-name>
vsce publish
```

---

## 2. Open VSX Registry (Antigravity Market)

Antigravityやその他のオープンソースIDEで使用されるレジストリです。

### ステップ 1: `ovsx` のインストール
```bash
npm install -g ovsx
```

### ステップ 2: アクセス トークンの取得
1. [open-vsx.org](https://open-vsx.org/)にサインインします。
2. 設定で**アクセス トークン**を生成します。

### ステップ 3: 公開
```bash
ovsx publish -p <your-access-token>
```

---

## 手動アップロード
`.vsix` ファイルを生成して、両方のプラットフォームに手動でアップロードすることもできます。

```bash
npx vsce package
```
これにより、ルートディレクトリに `glidegit-x.x.x.vsix` ファイルが作成されます。

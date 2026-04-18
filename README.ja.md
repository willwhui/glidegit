# <img src="public/icon.png" width="48" height="48" align="center" /> GlideGit

[English](README.md) | [日本語](README.ja.md) | [简体中文](README.zh-CN.md) | [繁體中文](README.zh-TW.md)

GlideGitは、プッシュ前のコミットを統合（スクワッシュ）するためのVS Code拡張機能です。IntelliJのコミット統合ワークフローにインスパイアされており、リモートにプッシュする前に複数のコミットを1つにまとめるための専用インターフェースを提供します。

<p align="center">
  <img src="docs/images/main-ui.png" width="600" alt="GlideGit UI Overview">
</p>

## 機能

- **サイドバー統合**: VS Codeのアクティビティバーから直接スクワッシャーにアクセスできます。
- **未プッシュコミットの検出**: 現在のブランチ上の、リモートにプッシュされていないすべてのコミット（`@{u}..HEAD`）を自動的にリストアップします。
- **視覚的な選択**: 統合する複数のコミットを選択できます。注意：連続していないコミットを選択した場合、選択された最も古いコミットから最新のコミットまでの全範囲が統合されます。
- **メッセージの自動結合**: 選択されたコミットのメッセージを自動的に結合し、編集可能なプレビューを表示します。
- **安全なGit操作**: 履歴の先端での統合には `git reset --soft` を、履歴の途中での統合には `git rebase --onto` を使用します。[仕組みの詳細はこちら](docs/how-it-works.ja.md)。
- **モックモード**: 実際のリポジトリに影響を与えずにUIをテストできるモックモードを内蔵しています。

## 使い方

1. **サイドバーを開く**: VS CodeアクティビティバーのGlideGitアイコンをクリックします。
2. **コミットを選択**: 結合したいコミットをクリックします。
3. **メッセージを編集**: 表示されるエディタセクションで、結合されたコミットメッセージを調整します。
4. **統合**: **"統合"** ボタンをクリックして操作を実行します。

## インストール

### Google Antigravity向け
1. プロジェクトを拡張機能ディレクトリにシンボリックリンクします：
   ```bash
   ln -s $(pwd) ~/.antigravity/extensions/glidegit
   ```
2. 依存関係をインストールします：
   ```bash
   npm install
   ```
3. ウィンドウを再読み込みします（`Ctrl+Shift+P` -> **Developer: Reload Window**）。

### 標準のVS Code向け
1. このリポジトリを `~/.vscode/extensions/glidegit` にクローンします。
2. `npm install` を実行します。
3. VS Codeでプロジェクトを開き、`F5` キーを押してデバッグを開始します。

## ローカルブラウザでのテスト

拡張機能を実行せずに、標準のWebブラウザでUIをテストできます：
1. ブラウザで `public/local-browser-test.html` を開きます。
2. **モックデータ** ボタンをクリックしてリストを表示し、インターフェースをテストします。

## 公開方法

この拡張機能をVisual Studio MarketplaceおよびOpen VSX Registryに公開する手順については、[公開ガイド](docs/publishing.ja.md)を参照してください。

## 技術スタック
- **コア**: Node.js, VS Code API
- **フロントエンド**: HTML5, CSS3, Lucide Icons
- **Gitロジック**: `simple-git`

## 貢献者
- willwhui
- Google Antigravity ([コミット帰属の誤表示について](docs/antigravity-attribution.ja.md))

---
*✨ シームレスなGit体験のために、AIが真心を込めて合成しました ✨*

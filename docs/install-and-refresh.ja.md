# インストールと変更の反映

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

## 拡張機能アイコンの更新

拡張機能のアイコン（例：`public/glide-icon.svg`）などの視覚要素を変更した場合、左側のツールバー（アクティビティバー）にその変更を反映させる方法は以下の通りです：

### デバッグ中（Extension Development Host）の場合
拡張機能を実行している2つ目のVS Codeウィンドウ（通常は `F5` で起動）がすでに開いている場合、最も簡単な方法はそのウィンドウを再読み込みすることです：
1. Extension Development Hostウィンドウに移動します。
2. コマンドパレットを開きます（Windows/Linuxでは `Ctrl+Shift+P`、Macでは `Cmd+Shift+P`）。
3. **`Developer: Reload Window`** を入力して選択します。
4. サイドバーのアイコンが最新の変更に更新されます。

### パッケージ化されたインストール（.vsix）の場合
`npx vsce package` を使用してローカルで拡張機能をパッケージ化（`.vsix` ファイルを生成）した場合、変更を確認するには更新されたパッケージをインストールする必要があります：
1. 拡張機能ビューを開きます（`Ctrl+Shift+X` または `Cmd+Shift+X`）。
2. **ビューとその他のアクション** ボタン（拡張機能ビューの右上にある `...` メニューアイコン）をクリックします。
3. **`VSIX からのインストール...`**（Install from VSIX...）を選択します。
4. 新しく生成された `.vsix` ファイルを選択します。
5. インストール後、変更を適用するためにVS Codeがウィンドウの再読み込みを求めてきます。
*(注意：将来的にさらに変更を加えて `npx vsce package` を再実行した場合は、再び「VSIX からのインストール...」コマンドを実行して変更を反映させる必要があります)。*

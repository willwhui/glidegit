# 安裝與刷新更改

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

## 更新擴充功能圖示

如果您對擴充功能圖示（例如 `public/glide-icon.svg`）或其他視覺元素進行了更改，可以透過以下方式在左側工具列（活動列）中看到您的更新：

### 在偵錯期間（擴充功能開發主機）
如果您已經打開了第二個執行您的擴充功能的 VS Code 視窗（通常透過按 `F5` 啟動），重新載入該視窗是最簡單的方法：
1. 切換到擴充功能開發主機（Extension Development Host）視窗。
2. 打開命令選單（Windows/Linux 上為 `Ctrl+Shift+P`，Mac 上為 `Cmd+Shift+P`）。
3. 輸入並選擇 **`Developer: Reload Window`**。
4. 側邊欄圖示應該會更新為您最新的更改。

### 使用打包安裝（.vsix）
如果您在本地使用 `npx vsce package` 打包了擴充功能（生成了一個 `.vsix` 檔案），您需要安裝更新後的套件才能看到更改：
1. 打開擴充功能視圖（`Ctrl+Shift+X` 或 `Cmd+Shift+X`）。
2. 點擊 **視圖和更多操作** 按鈕（擴充功能視圖右上角的 `...` 選單圖示）。
3. 選擇 **`從 VSIX 安裝...`**。
4. 選擇新生成的 `.vsix` 檔案。
5. 安裝完成後，VS Code 會提示您重新載入視窗（Reload Window）以使更改生效。
*（注意：如果您將來再次執行 `npx vsce package` 以捕獲更多更改，您需要再次執行「從 VSIX 安裝...」命令才能看到它們）。*

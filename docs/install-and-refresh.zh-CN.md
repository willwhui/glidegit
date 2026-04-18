# 安装与刷新更改

## 安装

### 针对 Google Antigravity
1. 将项目软链接到您的扩展目录：
   ```bash
   ln -s $(pwd) ~/.antigravity/extensions/glidegit
   ```
2. 安装依赖：
   ```bash
   npm install
   ```
3. 重新加载窗口（`Ctrl+Shift+P` -> **Developer: Reload Window**）。

### 针对标准 VS Code
1. 将此仓库克隆到 `~/.vscode/extensions/glidegit`。
2. 运行 `npm install`。
3. 在 VS Code 中打开项目并按 `F5` 开始调试。

## 更新扩展图标

如果您对扩展图标（例如 `public/glide-icon.svg`）或其他视觉元素进行了更改，可以通过以下方式在左侧工具栏（活动栏）中看到您的更新：

### 在调试期间（扩展开发主机）
如果您已经打开了第二个运行您的扩展的 VS Code 窗口（通常通过按 `F5` 启动），刷新该窗口是最简单的方法：
1. 切换到扩展开发主机（Extension Development Host）窗口。
2. 打开命令面板（Windows/Linux 上为 `Ctrl+Shift+P`，Mac 上为 `Cmd+Shift+P`）。
3. 输入并选择 **`Developer: Reload Window`**。
4. 侧边栏图标应该会更新为您最新的更改。

### 使用打包安装（.vsix）
如果您在本地使用 `npx vsce package` 打包了扩展（生成了一个 `.vsix` 文件），您需要安装更新后的包才能看到更改：
1. 打开扩展视图（`Ctrl+Shift+X` 或 `Cmd+Shift+X`）。
2. 点击 **视图和更多操作** 按钮（扩展视图右上角的 `...` 菜单图标）。
3. 选择 **`从 VSIX 安装...`**。
4. 选择新生成的 `.vsix` 文件。
5. 安装完成后，VS Code 会提示您重新加载窗口（Reload Window）以使更改生效。
*（注意：如果您将来再次运行 `npx vsce package` 以捕获更多更改，您需要再次运行“从 VSIX 安装...”命令才能看到它们）。*

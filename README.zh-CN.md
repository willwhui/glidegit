# <img src="public/icon.png" width="48" height="48" align="center" /> GlideGit

[English](README.md) | [日本語](README.ja.md) | [简体中文](README.zh-CN.md) | [繁體中文](README.zh-TW.md)

GlideGit 是一个用于合并（Squash）未推送提交的 VS Code 扩展。受 IntelliJ 提交合并工作流的启发，它提供了一个专门的界面，在推送到远程仓库之前将多个提交合并为一个。

<p align="center">
  <img src="docs/images/main-ui.png" width="600" alt="GlideGit UI Overview">
</p>

## 功能

- **侧边栏集成**：直接从 VS Code 活动栏访问合并工具。
- **自动检测未推送提交**：自动列出当前分支上所有尚未推送到远程仓库的提交（`@{u}..HEAD`）。
- **可视化选择**：选择多个提交进行合并。注意：选择不连续的提交将合并从最旧到最新所选提交之间的整个范围。
- **自动合并信息**：自动将所选提交的信息合并到可编辑的预览框中。
- **安全的 Git 操作**：对于堆栈顶部的合并使用 `git reset --soft`，对于历史记录中间的合并使用 `git rebase --onto`。[了解更多工作原理](docs/how-it-works.zh-CN.md)。
- **模拟模式**：内置模拟模式，可在不影响实际仓库的情况下测试 UI。

## 如何使用

1. **打开侧边栏**：点击 VS Code 活动栏中的 GlideGit 图标。
2. **选择提交**：点击您想要合并的提交。
3. **编辑信息**：在出现的信息编辑器中调整合并后的提交信息。
4. **合并**：点击 **“合并提交”** 执行操作。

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

## 本地浏览器测试

可以在标准 Web 浏览器中测试 UI，无需运行完整扩展：
1. 在浏览器中打开 `public/local-browser-test.html`。
2. 点击 **模拟数据** 按钮填充列表并测试界面。

## 发布

有关如何将此扩展发布到 Visual Studio Marketplace 和 Open VSX Registry 的说明，请参阅 [发布指南](docs/publishing.zh-CN.md)。

## 技术栈
- **核心**：Node.js, VS Code API
- **前端**：HTML5, CSS3, Lucide Icons
- **Git 逻辑**：`simple-git`

## 贡献者
- willwhui
- Google Antigravity ([提交归属标记异常说明](docs/antigravity-attribution.zh-CN.md))

---
*✨ 由 AI 用神经元 ❤️ 合成，为您带来流畅的 Git 体验 ✨*

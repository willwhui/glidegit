# <img src="public/icon.png" width="48" height="48" align="center" /> GlideGit

[English](README.md) | [日本語](README.ja.md) | [简体中文](README.zh-CN.md) | [繁體中文](README.zh-TW.md)

GlideGit is a VS Code extension for squashing unpushed commits. Inspired by the IntelliJ squashing workflow, it provides a dedicated interface to combine multiple commits into one before pushing to a remote.

<p align="center">
  <img src="docs/images/main-ui.png" width="600" alt="GlideGit UI Overview">
</p>

## Features

- **Sidebar Integration**: Access the squasher directly from the VS Code Activity Bar.
- **Unpushed Commit Detection**: Automatically lists all commits on your current branch that haven't been pushed to the remote (`@{u}..HEAD`).
- **Visual Selection**: Select multiple commits to squash. Note: Selecting non-contiguous commits will squash the entire range between the oldest and newest selected commit.
- **Automatic Message Combining**: Automatically joins messages from selected commits into an editable preview.
- **Safe Git Operations**: Uses `git reset --soft` for top-of-stack squashes and `git rebase --onto` for squashing commits in the middle of your history. [Learn more about how it works](docs/how-it-works.md).
- **Mock Mode**: Includes a built-in mock mode for testing the UI without affecting your actual repository.

## How to Use

1. **Open Sidebar**: Click the GlideGit icon in the VS Code Activity Bar.
2. **Select Commits**: Click on the commits you want to combine.
3. **Edit Message**: Refine the combined commit message in the editor section that appears.
4. **Squash**: Click **"Squash Commits"** to perform the operation.

## Installation

### For Google Antigravity
1. Symlink the project to your extensions directory:
   ```bash
   ln -s $(pwd) ~/.antigravity/extensions/glidegit
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Reload the window (`Ctrl+Shift+P` -> **Developer: Reload Window**).

### For Standard VS Code
1. Clone this repository to `~/.vscode/extensions/glidegit`.
2. Run `npm install`.
3. Open the project in VS Code and press `F5` to start debugging.

## Local Browser Testing

The UI can be tested in a standard web browser without running the full extension:
1. Open `public/local-browser-test.html` in your browser.
2. Click the **Mock Data** button to populate the list and test the interface.

## Publishing

For instructions on how to publish this extension to the Visual Studio Marketplace and Open VSX Registry, see the [Publishing Guide](docs/publishing.md).

## Technology Stack
- **Core**: Node.js, VS Code API
- **Frontend**: HTML5, CSS3, Lucide Icons
- **Git Logic**: `simple-git`

## Contributors
- willwhui
- Google Antigravity ([Mismarked Commit Attribution](docs/antigravity-attribution.md))

---
*✨ Synthesized with neural ❤️ by AI for a seamless Git experience ✨*

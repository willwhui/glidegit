# <img src="public/icon.png" width="48" height="48" align="center" /> GlideGit

GlideGit is a premium VS Code extension designed to simplify your Git workflow, specifically focusing on the common task of squashing unpushed commits. Inspired by the intuitive squashing workflow in IntelliJ, GlideGit provides a beautiful, modern interface directly within VS Code.

## Features

- **🚀 One-Click Access**: Launch the squashing interface directly from the VS Code Command Palette.
- **🚀 Sidebar Access**: Conveniently access the squasher from the VS Code Activity Bar.
- **📊 Unpushed Commit Tracking**: Automatically detects and lists all commits that haven't been pushed to your remote branch.
- **✨ Visual Squashing**: Select multiple contiguous commits through a sleek, responsive Webview interface.
- **📝 Smart Message Editing**: Automatically combines existing commit messages into an editable preview for the final squashed commit.
- **🎨 Premium UI/UX**: Features a dark-themed, glassmorphic design with smooth micro-animations and Lucide icons.
- **🛠️ Integrated Git Operations**: Performs `git reset --soft` and `git commit` under the hood to safely combine your work.

## How to Use

1. **Access from Sidebar**: Click the GlideGit icon in the VS Code Activity Bar.
2. **Select Commits**: Click on the unpushed commits you wish to squash. You must select at least two contiguous commits.
3. **Review Message**: The editor section will appear with a combined commit message. Edit it to your liking.
4. **Squash**: Click the **"Squash Commits"** button to finalize the operation.

## Installation

### For Antigravity IDE
To enable this extension in the Google Antigravity Coding IDE:
1. Symlink the project folder to the extensions directory:
   ```bash
   ln -s $(pwd) ~/.antigravity/extensions/glidegit
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Reload the window: Press `Ctrl+Shift+P` and run **"Developer: Reload Window"**.

### For Standard VS Code
1. Clone this repository into your VS Code extensions directory (`~/.vscode/extensions`).
2. Run `npm install`.
3. Press `F5` within VS Code to launch the extension in a new Extension Development Host window.

## Testing UI in Browser

Because the UI is built with standard web technologies, you can test the frontend locally without running the full VS Code extension host. The application automatically falls back to a mocked `vscode` API when it detects it's running in a standard browser.

**Option 1: Direct File Open**
Simply open the `public/local-browser-test.html` file directly in your web browser (e.g., Chrome or Firefox).

**Option 2: Local HTTP Server**
If you prefer running it over a local server:
1. Open a terminal in the project root directory.
2. Run `python3 -m http.server 8000` (or your preferred local development server).
3. Navigate to `http://localhost:8000/public/local-browser-test.html` in your browser.

Once the UI is open, click the **Mock Data** button at the top right to populate the commit list with realistic mock data and test the interface interactions.

## Technology Stack
- **Core**: JavaScript, VS Code Extension API
- **UI**: HTML5, Vanilla CSS, Lucide Icons
- **Git Logic**: `simple-git`

## Contributors

- willwhui
- Google Antigravity

---
*Built with ❤️ for a smoother git experience.*

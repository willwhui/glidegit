# Installation and Refreshing Changes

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

## Updating the Extension Icon

If you make changes to the extension icon (e.g., `public/glide-icon.svg`) or other visual elements, here is how you can see your updates in the left-side toolbar (Activity Bar):

### While Debugging (Extension Development Host)
If you already have a second VS Code window open running your extension (usually started by pressing `F5`), the easiest way to see your icon update is to reload that window:
1. Go to the Extension Development Host window.
2. Open the Command Palette (`Ctrl+Shift+P` on Windows/Linux or `Cmd+Shift+P` on Mac).
3. Type and select **`Developer: Reload Window`**.
4. The sidebar icon should refresh with your latest changes.

### With a Packaged Installation (.vsix)
If you packaged your extension locally using `npx vsce package` (which generates a `.vsix` file), you will need to install the updated package to see the changes:
1. Open the Extensions view (`Ctrl+Shift+X` or `Cmd+Shift+X`).
2. Click the **Views and More Actions** button (the `...` menu icon at the top right of the Extensions view).
3. Select **`Install from VSIX...`**.
4. Choose the newly generated `.vsix` file.
5. Once installed, VS Code will prompt you to **Reload Window** for the changes to take effect.
*(Note: If you run `npx vsce package` again in the future to capture more changes, you'll need to run the "Install from VSIX..." command again to see them).*

# Publishing GlideGit

[English](publishing.md) | [日本語](publishing.ja.md) | [简体中文](publishing.zh-CN.md) | [繁體中文](publishing.zh-TW.md)

This guide explains how to publish the GlideGit extension to the Visual Studio Marketplace and the Open VSX Registry.

## Prerequisites

Ensure your `package.json` is correctly configured with your publisher name, icon, and repository details.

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

The official marketplace for VS Code.

### Step 1: Install `vsce`
```bash
npm install -g @vscode/vsce
```

### Step 2: Create a Publisher
1. Create a [Microsoft Account](https://signup.live.com/).
2. Create an organization and generate a **Personal Access Token (PAT)** on [Azure DevOps](https://dev.azure.com/).
   - Scope: `Marketplace (Manage)`
3. Create a publisher on the [Marketplace Management Page](https://marketplace.visualstudio.com/manage).

### Step 3: Publish
```bash
vsce login <publisher-name>
vsce publish
```

---

## 2. Open VSX Registry (Antigravity Market)

The registry used by Antigravity and other open-source IDEs.

### Step 1: Install `ovsx`
```bash
npm install -g ovsx
```

### Step 2: Get an Access Token
1. Sign in to [open-vsx.org](https://open-vsx.org/).
2. Generate an **Access Token** in your settings.

### Step 3: Publish
```bash
ovsx publish -p <your-access-token>
```

---

## Manual Upload
You can also generate a `.vsix` file and upload it manually to both platforms.

```bash
npx vsce package
```
This will create a `glidegit-x.x.x.vsix` file in your root directory.

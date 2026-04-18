# 发布 GlideGit

[English](publishing.md) | [日本語](publishing.ja.md) | [简体中文](publishing.zh-CN.md) | [繁體中文](publishing.zh-TW.md)

本指南介绍了如何将 GlideGit 扩展发布到 Visual Studio Marketplace 和 Open VSX Registry。

## 前提条件

确保您的 `package.json` 已正确配置发行者名称、图标和存储库详细信息。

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

VS Code 的官方市场。

### 第 1 步：安装 `vsce`
```bash
npm install -g @vscode/vsce
```

### 第 2 步：创建发行者
1. 创建 [Microsoft 帐户](https://signup.live.com/)。
2. 在 [Azure DevOps](https://dev.azure.com/) 上创建组织并生成 **个人访问令牌 (PAT)**。
   - 范围：`Marketplace (Manage)`
3. 在 [市场管理页面](https://marketplace.visualstudio.com/manage) 上创建发行者。

### 第 3 步：发布
```bash
vsce login <publisher-name>
vsce publish
```

---

## 2. Open VSX Registry (Antigravity Market)

Antigravity 和其他开源 IDE 使用的注册表。

### 第 1 步：安装 `ovsx`
```bash
npm install -g ovsx
```

### 第 2 步：获取访问令牌
1. 登录 [open-vsx.org](https://open-vsx.org/)。
2. 在设置中生成 **访问令牌**。

### 第 3 步：发布
```bash
ovsx publish -p <your-access-token>
```

---

## 手动上传
您还可以生成 `.vsix` 文件并手动上传到这两个平台。

```bash
npx vsce package
```
这将在根目录中创建一个 `glidegit-x.x.x.vsix` 文件。

# GlideGit 合并（Squash）工作原理

[English](how-it-works.md) | [日本語](how-it-works.ja.md) | [简体中文](how-it-works.zh-CN.md) | [繁體中文](how-it-works.zh-TW.md)

本文档详细介绍了 GlideGit 如何使用标准 Git 操作来合并您的提交。

## 核心机制：软重置与提交 (Soft Reset & Commit)

当您合并一组提交时，GlideGit 会结合使用 `git reset --soft` 和 `git commit`。

### 1. 识别范围
GlideGit 会识别您选择中的 **最新** 和 **最旧** 提交。
- **选择**: `c1` (最旧), `c2`, `c3` (最新)。
- **目标**: 将它们合并为 `c4`。

### 2. 软重置 (Soft Reset)
GlideGit 执行：
```bash
git reset --soft oldest~1
```
- **动作**: 将分支指针 (HEAD) 移动到最旧提交的父提交。
- **效果**: `c1`、`c2` 和 `c3` 中的所有更改都保留在暂存区（index）中，但不再处于已提交状态。您的工作目录保持不变。

### 3. 新提交
然后 GlideGit 执行：
```bash
git commit -m "您的合并信息"
```
- **动作**: 创建一个包含所有暂存更改的单个新提交 (`c4`)。

---

## 历史记录中间的合并 (Rebase)

如果您要合并的范围上方有更新的提交，GlideGit 会使用高级变基（rebase）策略来确保您的历史记录保持线性。

### 示例场景
- 历史记录: `c1` -> `c2` -> `c3` (顶部)
- 您想将 `c1` 和 `c2` 合并为 `c4`。

### 处理过程
1. **隔离范围**: GlideGit 检出 `c2`。
2. **合并**: 执行上述的 `reset --soft` 和 `commit` 操作来创建 `c4`。
3. **变基顶部提交**: 然后运行：
   ```bash
   git rebase --onto c4 c2 current_branch
   ```
   - 这会将 `c2` 之后的所有提交（在此示例中为 `c3`）重新应用到新的 `c4` 之上。
4. **结果**: 您的新历史记录为 `c4` -> `c3'`。

---

## 范围合并行为

**重要提示**: 如果您选择了不连续的提交（例如选择 `c1` 和 `c5`，跳过 `c2, c3, c4`），GlideGit 将合并它们之间的 **整个范围**。

这是因为 `git reset --soft oldest~1` 命令会有效地捕获从该点到所选内容中 `newest` 提交之间发生的所有更改。

---
*✨ 由 AI 用神经元 ❤️ 合成，为您带来流畅的 Git 体验 ✨*

# How GlideGit Squashing Works

[English](how-it-works.md) | [日本語](how-it-works.ja.md) | [简体中文](how-it-works.zh-CN.md) | [繁體中文](how-it-works.zh-TW.md)

This document provides a detailed technical explanation of how GlideGit combines your commits using standard Git operations.

## The Core Mechanism: Soft Reset & Commit

When you squash a range of commits, GlideGit uses a combination of `git reset --soft` and `git commit`.

### 1. Identify the Range
GlideGit identifies the **newest** and **oldest** commits in your selection.
- **Selection**: `c1` (oldest), `c2`, `c3` (newest).
- **Goal**: Combine them into `c4`.

### 2. Soft Reset
GlideGit performs:
```bash
git reset --soft oldest~1
```
- **Action**: Moves the branch pointer (HEAD) to the parent of the oldest commit.
- **Effect**: All changes from `c1`, `c2`, and `c3` are preserved in the staging area (index) but are no longer committed. Your working directory remains untouched.

### 3. New Commit
GlideGit then performs:
```bash
git commit -m "Your combined message"
```
- **Action**: Creates a single new commit (`c4`) containing all the staged changes.

---

## Middle-of-Stack Squashing (Rebase)

If there are newer commits on top of the range you are squashing, GlideGit uses an advanced rebase strategy to ensure your history remains linear.

### Example Scenario
- History: `c1` -> `c2` -> `c3` (TOP)
- You want to squash `c1` and `c2` into `c4`.

### The Process
1. **Isolate the Range**: GlideGit checks out `c2`.
2. **Squash**: Performs the `reset --soft` and `commit` as described above to create `c4`.
3. **Rebase Top Commits**: It then runs:
   ```bash
   git rebase --onto c4 c2 current_branch
   ```
   - This takes all commits that were *after* `c2` (in this case, `c3`) and replays them on top of the new `c4`.
4. **Result**: Your new history is `c4` -> `c3'`.

---

## Range Squashing Behavior

**Important**: If you select non-contiguous commits (e.g., `c1` and `c5`, skipping `c2, c3, c4`), GlideGit will squash the **entire range** between them. 

This is because the `git reset --soft oldest~1` command effectively captures all changes that occurred from that point up to the `newest` commit in the selection.

---
*✨ Synthesized with neural ❤️ by AI ✨*

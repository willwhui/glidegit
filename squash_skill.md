# Skill: Git Squashing with GlideGit

Use this skill to squash unpushed commits in a Git repository using the GlideGit extension.

## Overview
GlideGit provides a web-based UI and a REST API to:
1. List unpushed commits.
2. Select a range of commits.
3. Edit the combined commit message.
4. Execute the squash.

## How to use
1. **Start the server**: Run `npm start` in `/home/wanghui/coding/glidegit`.
2. **Access the UI**: Navigate to `http://localhost:3001` in the browser.
3. **Automated Usage**: You can call the API directly:
   - `GET /api/commits`: Returns unpushed commits.
   - `POST /api/squash`: Squashes commits. Payload: `{ commitHashes: string[], message: string }`.

## Example Flow
- User: "Squash my last 3 unpushed commits."
- Antigravity: 
  1. Starts the GlideGit server.
  2. Fetches commits via API.
  3. Presents the messages to the user for confirmation/editing.
  4. Calls the squash API.

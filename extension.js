const vscode = require('vscode');
const path = require('path');
const fs = require('fs');
const simpleGit = require('simple-git');

/**
 * @param {vscode.ExtensionContext} context
 */
function activate(context) {
    console.log('GlideGit extension is now active');

    const provider = new GlideGitViewProvider(context.extensionUri);

    context.subscriptions.push(
        vscode.window.registerWebviewViewProvider(GlideGitViewProvider.viewType, provider)
    );

    let disposable = vscode.commands.registerCommand('glidegit.squash', () => {
        // This command can still open a separate panel if needed, 
        // but now the main entry point is the Activity Bar.
        vscode.commands.executeCommand('glidegit.squashView.focus');
    });

    context.subscriptions.push(disposable);
}

class GlideGitViewProvider {
    static viewType = 'glidegit.squashView';

    constructor(extensionUri) {
        this._extensionUri = extensionUri;
    }

    resolveWebviewView(webviewView, context, _token) {
        this._view = webviewView;

        webviewView.webview.options = {
            enableScripts: true,
            localResourceRoots: [
                vscode.Uri.joinPath(this._extensionUri, 'public')
            ]
        };

        const workspaceRoot = vscode.workspace.workspaceFolders ? vscode.workspace.workspaceFolders[0].uri.fsPath : null;
        const git = workspaceRoot ? simpleGit(workspaceRoot) : null;

        // Load HTML
        const htmlPath = path.join(this._extensionUri.fsPath, 'public', 'index.html');
        let html = fs.readFileSync(htmlPath, 'utf8');
        webviewView.webview.html = html;

        // Handle messages
        webviewView.webview.onDidReceiveMessage(
            async message => {
                if (!git) {
                    vscode.window.showErrorMessage('Please open a folder to use GlideGit.');
                    return;
                }

                switch (message.command) {
                    case 'fetchCommits':
                        try {
                            if (message.mock) {
                                if (!global.mockCommitsState) global.mockCommitsState = getMockCommits();
                                webviewView.webview.postMessage({ command: 'commitsLoaded', data: global.mockCommitsState });
                                return;
                            }
                            const log = await git.log({ from: '@{u}', to: 'HEAD' });
                            webviewView.webview.postMessage({ command: 'commitsLoaded', data: log.all });
                        } catch (error) {
                            webviewView.webview.postMessage({ command: 'error', message: 'Failed to fetch commits: ' + error.message });
                        }
                        break;
                    case 'squash':
                        try {
                            const { commitHashes, message: squashMessage } = message.data;
                            if (!commitHashes || commitHashes.length < 2) {
                                throw new Error('At least two commits are required for squashing.');
                            }

                            if (commitHashes[0] && commitHashes[0].startsWith('mock_hash')) {
                                if (!global.mockCommitsState) global.mockCommitsState = getMockCommits();
                                const selectedIndices = commitHashes.map(hash => global.mockCommitsState.findIndex(c => c.hash === hash)).filter(i => i !== -1);
                                if (selectedIndices.length < 2) throw new Error('Mock commits not found.');
                                const minIdx = Math.min(...selectedIndices);
                                const maxIdx = Math.max(...selectedIndices);
                                
                                const newest = global.mockCommitsState[minIdx];
                                
                                const newCommit = {
                                    hash: 'mock_hash_' + Math.random().toString(36).substr(2, 8),
                                    message: squashMessage,
                                    author_name: newest.author_name,
                                    date: newest.date
                                };
                                
                                global.mockCommitsState.splice(minIdx, maxIdx - minIdx + 1, newCommit);
                                vscode.window.showInformationMessage('Mock commits squashed successfully.');
                                webviewView.webview.postMessage({ command: 'squashSuccess' });
                                return;
                            }

                            const log = await git.log({ from: '@{u}', to: 'HEAD' });
                            const selectedCommits = log.all.filter(c => commitHashes.includes(c.hash));
                            
                            if (selectedCommits.length !== commitHashes.length) {
                                throw new Error('Some selected commits were not found in the unpushed log.');
                            }
                            
                            const newest = selectedCommits[0];
                            const oldest = selectedCommits[selectedCommits.length - 1];
                            const currentBranch = (await git.branch()).current || 'HEAD';
                            
                            if (newest.hash === log.all[0].hash) {
                                await git.reset(['--soft', `${oldest.hash}~1`]);
                                await git.commit(squashMessage);
                            } else {
                                await git.checkout(newest.hash);
                                await git.reset(['--soft', `${oldest.hash}~1`]);
                                await git.commit(squashMessage);
                                const squashedHash = (await git.revparse(['HEAD'])).trim();
                                await git.checkout(currentBranch);
                                await git.rebase(['--onto', squashedHash, newest.hash, currentBranch]);
                            }

                            vscode.window.showInformationMessage('Commits squashed successfully.');
                            webviewView.webview.postMessage({ command: 'squashSuccess' });
                        } catch (error) {
                            webviewView.webview.postMessage({ command: 'error', message: 'Failed to squash: ' + error.message });
                        }
                        break;
                }
            }
        );
    }
}

function deactivate() {}

/**
 * Returns mock commit data for testing.
 * @returns {Array} List of mock commits.
 */
function getMockCommits() {
    return [
        {
            hash: 'mock_hash_9z8y7x6w',
            message: 'feat: implement advanced search filters\n\n- Added multi-select for categories\n- Improved performance of search query\n- Integrated with new API endpoint',
            author_name: 'Alex Rivera',
            date: '2024-04-18 09:25'
        },
        {
            hash: 'mock_hash_a1b2c3d4',
            message: 'feat: implement advanced search filters\n\n- Added multi-select for categories\n- Improved performance of search query\n- Integrated with new API endpoint',
            author_name: 'Alex Rivera',
            date: '2024-04-18 09:15'
        },
        {
            hash: 'mock_hash_b2c3d4e5',
            message: 'fix: resolve race condition in notification handler',
            author_name: 'Sam Chen',
            date: '2024-04-18 11:30'
        },
        {
            hash: 'mock_hash_c3d4e5f6',
            message: 'refactor: modernize data fetching hook with React Query',
            author_name: 'Alex Rivera',
            date: '2024-04-18 14:45'
        }
    ];
}

module.exports = {
    activate,
    deactivate
};

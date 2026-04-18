const vscode = require('vscode');
const path = require('path');
const fs = require('fs');
const simpleGit = require('simple-git');
const i18n = require('./i18n');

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
        const htmlPath = path.join(this._extensionUri.fsPath, 'public', 'local-browser-test.html');
        let html = fs.readFileSync(htmlPath, 'utf8');
        
        // Inject translation bundle
        const bundle = i18n.getBundle();
        html = html.replace('// [[I18N_BUNDLE]]', `const i18nBundle = ${JSON.stringify(bundle)};`);
        
        webviewView.webview.html = html;

        // Handle messages
        webviewView.webview.onDidReceiveMessage(
            async message => {
                if (!git) {
                    vscode.window.showErrorMessage(i18n.t('error.openFolder'));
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
                                throw new Error(i18n.t('error.atLeastTwo'));
                            }

                            if (commitHashes[0] && commitHashes[0].startsWith('mock_hash')) {
                                if (!global.mockCommitsState) global.mockCommitsState = getMockCommits();
                                const selectedIndices = commitHashes.map(hash => global.mockCommitsState.findIndex(c => c.hash === hash)).filter(i => i !== -1);
                                if (selectedIndices.length < 2) throw new Error(i18n.t('error.mockNotFound'));
                                const minIdx = Math.min(...selectedIndices);
                                const maxIdx = Math.max(...selectedIndices);
                                
                                const newest = global.mockCommitsState[minIdx];
                                
                                const newCommit = {
                                    hash: Array.from({length: 40}, () => Math.floor(Math.random() * 16).toString(16)).join(''),
                                    message: squashMessage,
                                    author_name: newest.author_name,
                                    date: newest.date
                                };
                                
                                global.mockCommitsState.splice(minIdx, maxIdx - minIdx + 1, newCommit);
                                vscode.window.showInformationMessage(i18n.t('success.mockSquashed'));
                                webviewView.webview.postMessage({ command: 'squashSuccess' });
                                return;
                            }

                            const log = await git.log({ from: '@{u}', to: 'HEAD' });
                            const selectedCommits = log.all.filter(c => commitHashes.includes(c.hash));
                            
                            if (selectedCommits.length !== commitHashes.length) {
                                throw new Error(i18n.t('error.commitsNotFound'));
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

                            vscode.window.showInformationMessage(i18n.t('success.squashed'));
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
            hash: '9e8d7c6b5a49382710009e8d7c6b5a4938271000',
            message: 'feat: implement advanced search filters\n\n- Added multi-select for categories\n- Improved performance of search query\n- Integrated with new API endpoint',
            author_name: 'Alex Rivera',
            date: '2024-04-18 09:25'
        },
        {
            hash: 'a1b2c3d4e5f607a8b9c0a1b2c3d4e5f607a8b9c0',
            message: 'feat: implement advanced search filters\n\n- Added multi-select for categories\n- Improved performance of search query\n- Integrated with new API endpoint',
            author_name: 'Alex Rivera',
            date: '2024-04-18 09:15'
        },
        {
            hash: 'b2c3d4e5f6a7b8c9d0e1b2c3d4e5f6a7b8c9d0e1',
            message: 'fix: resolve race condition in notification handler',
            author_name: 'Sam Chen',
            date: '2024-04-18 11:30'
        },
        {
            hash: 'c3d4e5f6a7b8c9d0e1f2c3d4e5f6a7b8c9d0e1f2',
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

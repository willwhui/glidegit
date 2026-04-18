const vscode = require('vscode');

const translations = {
    'en': {
        'error.openFolder': 'Please open a folder to use GlideGit.',
        'error.atLeastTwo': 'At least two commits are required for squashing.',
        'error.mockNotFound': 'Mock commits not found.',
        'error.commitsNotFound': 'Some selected commits were not found in the unpushed log.',
        'success.mockSquashed': 'Mock commits squashed successfully.',
        'success.squashed': 'Commits squashed successfully.',
        'webview.header': 'GlideGit Squasher',
        'webview.mockData': 'Mock Data',
        'webview.refresh': 'Refresh',
        'webview.instruction': 'Select unpushed commits to squash (must be contiguous):',
        'webview.loading': 'Loading commits...',
        'webview.noCommits': 'No unpushed commits found.',
        'webview.finalMessage': 'Final Commit Message:',
        'webview.placeholder': 'Enter combined commit message...',
        'webview.cancel': 'Cancel',
        'webview.squashBtn': 'Squash Commits',
        'webview.fetching': 'Fetching commits...',
        'webview.loadingMock': 'Loading mock data...',
        'webview.mockLoaded': 'Mock data loaded',
        'webview.squashedSuccess': 'Successfully squashed!',
        'webview.squashing': 'Squashing...'
    },
    'ja': {
        'error.openFolder': 'GlideGitを使用するにはフォルダを開いてください。',
        'error.atLeastTwo': '統合するには少なくとも2つのコミットが必要です。',
        'error.mockNotFound': 'モックコミットが見つかりません。',
        'error.commitsNotFound': '選択された一部のコミットがプッシュされていないログに見つかりませんでした。',
        'success.mockSquashed': 'モックコミットの統合に成功しました。',
        'success.squashed': 'コミットの統合に成功しました。',
        'webview.header': 'GlideGit コミット統合',
        'webview.mockData': 'モックデータ',
        'webview.refresh': '更新',
        'webview.instruction': '統合する未プッシュのコミットを選択してください（連続している必要があります）:',
        'webview.loading': 'コミットを読み込み中...',
        'webview.noCommits': '未プッシュのコミットが見つかりません。',
        'webview.finalMessage': '最終的なコミットメッセージ:',
        'webview.placeholder': '統合されたコミットメッセージを入力...',
        'webview.cancel': 'キャンセル',
        'webview.squashBtn': 'コミットを統合',
        'webview.fetching': 'コミットを取得中...',
        'webview.loadingMock': 'モックデータを読み込み中...',
        'webview.mockLoaded': 'モックデータを読み込みました',
        'webview.squashedSuccess': '統合に成功しました！',
        'webview.squashing': '統合中...'
    },
    'zh-cn': {
        'error.openFolder': '请打开一个文件夹以使用 GlideGit。',
        'error.atLeastTwo': '合并提交至少需要两个提交。',
        'error.mockNotFound': '未找到模拟提交。',
        'error.commitsNotFound': '在未推送的日志中未找到某些选定的提交。',
        'success.mockSquashed': '模拟提交合并成功。',
        'success.squashed': '提交合并成功。',
        'webview.header': 'GlideGit 提交合并',
        'webview.mockData': '模拟数据',
        'webview.refresh': '刷新',
        'webview.instruction': '选择要合并的未推送提交（必须是连续的）：',
        'webview.loading': '正在加载提交...',
        'webview.noCommits': '未找到未推送的提交。',
        'webview.finalMessage': '最终提交信息：',
        'webview.placeholder': '输入合并后的提交信息...',
        'webview.cancel': '取消',
        'webview.squashBtn': '合并提交',
        'webview.fetching': '正在获取提交...',
        'webview.loadingMock': '正在加载模拟数据...',
        'webview.mockLoaded': '模拟数据已加载',
        'webview.squashedSuccess': '合并成功！',
        'webview.squashing': '正在合并...'
    },
    'zh-tw': {
        'error.openFolder': '請打開一個資料夾以使用 GlideGit。',
        'error.atLeastTwo': '合併提交至少需要兩個提交。',
        'error.mockNotFound': '未找到模擬提交。',
        'error.commitsNotFound': '在未推送的日誌中未找到某些選定的提交。',
        'success.mockSquashed': '模擬提交合併成功。',
        'success.squashed': '提交合併成功。',
        'webview.header': 'GlideGit 提交合併',
        'webview.mockData': '模擬數據',
        'webview.refresh': '刷新',
        'webview.instruction': '選擇要合併的未推送提交（必須是連續的）：',
        'webview.loading': '正在載入提交...',
        'webview.noCommits': '未找到未推送的提交。',
        'webview.finalMessage': '最終提交訊息：',
        'webview.placeholder': '輸入合併後的提交訊息...',
        'webview.cancel': '取消',
        'webview.squashBtn': '合併提交',
        'webview.fetching': '正在獲取提交...',
        'webview.loadingMock': '正在載入模擬數據...',
        'webview.mockLoaded': '模擬數據已載入',
        'webview.squashedSuccess': '合併成功！',
        'webview.squashing': '正在合併...'
    }
};

function getLocale() {
    return vscode.env.language || 'en';
}

function t(key) {
    const locale = getLocale();
    const bundle = translations[locale] || translations[locale.split('-')[0]] || translations['en'];
    return bundle[key] || key;
}

function getBundle() {
    const locale = getLocale();
    return translations[locale] || translations[locale.split('-')[0]] || translations['en'];
}

module.exports = {
    t,
    getBundle
};

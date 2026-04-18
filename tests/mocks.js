/**
 * Mock data functions for testing GlideGit.
 */

/**
 * Returns a list of 3 mock commits with different comments.
 * @returns {Array} Array of commit objects.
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

/**
 * Returns a mock success response for the squash action.
 * @returns {Object} Success message object.
 */
function getMockSquashResponse() {
    return {
        success: true,
        message: 'Commits squashed successfully (Mock)'
    };
}

module.exports = {
    getMockCommits,
    getMockSquashResponse
};

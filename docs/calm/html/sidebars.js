module.exports = {
    docs: [
        {
            type: 'doc',
            id: 'index',
            label: 'Home',
        },
        {
            type: 'category',
            label: 'Nodes',
            items: [
                'nodes/the-kiro-user',
                'nodes/the-application',
                'nodes/the-database'
            ],
        },
        {
            type: 'category',
            label: 'Relationships',
            items: [
                'relationships/user-interacts-with-app',
                'relationships/app-to-database'
            ],
        },
    ]
};

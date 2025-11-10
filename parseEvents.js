function parseEvents(events) {
    return events.slice(0, 10).map(event => {
        const repo = event.repo ? event.repo.name : '(unknown repo)';
        const payload = event.payload || {};
        
        switch (event.type) {
            case 'PushEvent': {
                const commits = payload.commits ? payload.commits.length : 0;
                if (commits > 0) {
                    return `Pushed ${commits} commit(s) to ${repo}`;
                } else if (payload.ref) {
                    const branch = payload.ref.split('/').pop();
                    return `Updated branch "${branch}" in ${repo}`;
                } else {
                    return `Pushed changes to ${repo}`;
                }
            }
            case 'CreateEvent':
                return `Created ${payload.ref_type}${payload.ref ? ` "${payload.ref}"` : ''} in ${repo}`;
            case 'DeleteEvent':
                return `Deleted ${payload.ref_type}${payload.ref ? ` "${payload.ref}"` : ''} in ${repo}`;
            case 'WatchEvent':
                return `Starred ${repo}`;
            case 'ForkEvent':
                return `Forked ${repo}`;
            case 'IssuesEvent':
                return `${payload.action} issue in ${repo}`;
            case 'IssueCommentEvent':
                return `Commented on an issue in ${repo}`;
            case 'PullRequestEvent':
                return `${payload.action} pull request in ${repo}`;
            default:
                return `Did ${event.type} on ${repo}`;
        }
    });
}

module.exports = { parseEvents };

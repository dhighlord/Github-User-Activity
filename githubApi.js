const https = require('https');

function fetchEvents(username) {
    const url = `https://api.github.com/users/${username}/events`;

    const options = {
        headers: {
            'User-Agent': 'github-user-activity-cli',
            'Accept': 'application/vnd.github.v3+json'
        }
    };

    return new Promise((resolve, reject) => {
        https.get(url, options, res => {
            let data = '';

            if (res.statusCode === 404) {
                reject(new Error(`User "${username}" not found.`));
                return;
            }

            if (res.statusCode !== 200) {
                reject(new Error(`GitHub API returned status ${res.statusCode}.`));
                return;
            }

            res.on('data', chunk => (data += chunk));
            res.on('end', () => {
                try {
                    const json = JSON.parse(data);
                    resolve(json);
                } catch (err) {
                    reject(new Error('Failed to parse GitHub API response.'));
                }
            });
        }).on('error', err => reject(err));
    });
}

module.exports = { fetchEvents };
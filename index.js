#!/usr/bin/env node

const { fetchEvents } = require('./githubApi');
const { parseEvents } = require('./parseEvents');

const args = process.argv.slice(2);

if (args.length < 1) {
    console.error('Usage: github-activity <github-username>');
    process.exit(1);
}

const username = args[0];

fetchEvents(username)
    .then(events => {
        if (!events || events.length === 0) {
            console.log(`No recent public activity found for user ${username}.`);
        } else {
            const lines = parseEvents(events);
            lines.forEach(line => console.log(line));
        }
    })
    .catch(err => {
        console.error('Error fetching events: ', err.message || err);
        process.exit(1);
    });
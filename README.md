# GitHub User Activity CLI

A simple Node.js command-line tool that fetches and displays recent public GitHub activity for any user.

#### 🚀 Features
- Fetches latest 10 public events from GitHub API
- Displays actions like commits, stars, issues, forks, etc.
- No external dependencies — uses only Node.js built-ins
- Graceful error handling for invalid usernames or API limits

#### 🧰 Tech Stack
- JavaScript (Node.js)
- Built-in `https` module
- GitHub REST API v3

#### 📦 Installation
1. Clone this repository.

2. Make sure you have Node.js (v18 or later) installed.

#### ▶️ Usage
```bash
node index.js <github-username>
```


##### Example
```bash
node index.js torvalds
```

**Output:**

Recent activity for torvalds:

• Pushed 3 commit(s) to torvalds/linux
• Starred rust-lang/rust
• Opened issue in torvalds/subsurface
• Forked repo linux-kernel/linux
...


#### ⚠️ Notes
- The script shows up to 10 recent events.
- If the user has no recent public events, you’ll see:

No recent public activity found for user "{username}".

- Be aware of GitHub’s public API rate limit for unauthenticated requests (60/hour per IP).


#### 🧑‍💻 Author
Created as part of the [roadmap.sh GitHub User Activity project](https://roadmap.sh/projects/github-user-activity).

---

#### ✅ Done! 
Now just run:
```bash
node index.js <username>
```
and you’ll see live GitHub activity directly in your terminal.
const vscode = require('vscode');

function activate(context) {
    console.log('ByteBuddy is active!');

    // Initialize Global State for Stats if not exists
    const initState = context.globalState.get('byteBuddyStats');
    if (!initState) {
        context.globalState.update('byteBuddyStats', {
            name: 'Buddy',
            xp: 0,
            level: 1,
            stats: {
                flow: 0,
                logic: 0,
                discipline: 0
            },
            mood: 'happy'
        });
    }

    const provider = new ByteBuddyProvider(context.extensionUri, context.globalState);

    context.subscriptions.push(
        vscode.window.registerWebviewViewProvider('byte-buddy-view', provider)
    );

    // --- Listeners ---

    // 1. Typing Listener (Flow)
    let typingTimer = null;
    let strokes = 0;

    context.subscriptions.push(
        vscode.workspace.onDidChangeTextDocument(event => {
            if (event.contentChanges.length > 0) {
                strokes++;

                // Debounce to avoid spamming updates, but track activity
                if (typingTimer) clearTimeout(typingTimer);

                typingTimer = setTimeout(() => {
                    // Update Flow Stat
                    const currentStats = context.globalState.get('byteBuddyStats');
                    if (currentStats) {
                        currentStats.stats.flow += (strokes > 5 ? 1 : 0); // Logic threshold
                        currentStats.xp += 1;
                        context.globalState.update('byteBuddyStats', currentStats);

                        // Notify Webview to update pet animation
                        provider.updatePetState(currentStats);
                    }
                    strokes = 0;
                }, 1000);
            }
        })
    );

    // 2. Save Listener (Discipline)
    context.subscriptions.push(
        vscode.workspace.onDidSaveTextDocument(document => {
            const currentStats = context.globalState.get('byteBuddyStats');
            if (currentStats) {
                currentStats.stats.discipline += 2; // +2 for saving
                currentStats.xp += 5;
                context.globalState.update('byteBuddyStats', currentStats);
                provider.updatePetState(currentStats);

                vscode.window.showInformationMessage('ByteBuddy loved that save! 🛡️ +2');
            }
        })
    );
}

class ByteBuddyProvider {
    constructor(extensionUri, globalState) {
        this._extensionUri = extensionUri;
        this._globalState = globalState;
        this._view = undefined;
    }

    resolveWebviewView(webviewView) {
        this._view = webviewView;
        webviewView.webview.options = { enableScripts: true };

        const stats = this._globalState.get('byteBuddyStats');
        webviewView.webview.html = this._getHtmlForWebview(webviewView.webview, stats);
    }

    updatePetState(stats) {
        if (this._view) {
            this._view.webview.postMessage({ type: 'update', stats: stats });
        }
    }

    _getHtmlForWebview(webview, stats) {
        // Simple pixel-art style egg for now
        const eggSvg = `
        <svg width="100" height="100" viewBox="0 0 100 100">
            <ellipse cx="50" cy="50" rx="30" ry="40" fill="#f0e68c" stroke="#8b4513" stroke-width="3"/>
            <circle cx="40" cy="45" r="3" fill="black"/>
            <circle cx="60" cy="45" r="3" fill="black"/>
            <path d="M 45 60 Q 50 65 55 60" stroke="black" fill="transparent"/>
        </svg>`;

        return `<!DOCTYPE html>
        <html>
            <head>
                <style>
                    body { font-family: sans-serif; display: flex; flex-direction: column; align-items: center; padding: 20px; }
                    .pet-container { margin: 20px; animation: bounce 2s infinite; }
                    @keyframes bounce { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
                    .stats { font-size: 12px; color: #ccc; }
                </style>
            </head>
            <body>
                <div class="pet-container" id="pet">
                    ${eggSvg}
                </div>
                <h2>${stats.name}</h2>
                <div class="stats">
                    <p>Level: <span id="level">${stats.level}</span></p>
                    <p>XP: <span id="xp">${stats.xp}</span></p>
                    <p>Flow: <span id="flow">${stats.stats.flow}</span></p>
                    <p>Discipline: <span id="discipline">${stats.stats.discipline}</span></p>
                </div>

                <script>
                    const vscode = acquireVsCodeApi();
                    window.addEventListener('message', event => {
                        const message = event.data;
                        if (message.type === 'update') {
                            const stats = message.stats;
                            document.getElementById('level').innerText = stats.level;
                            document.getElementById('xp').innerText = stats.xp;
                            document.getElementById('flow').innerText = stats.stats.flow;
                            document.getElementById('discipline').innerText = stats.stats.discipline;
                            
                            // Simple reaction
                            const pet = document.getElementById('pet');
                            pet.style.transform = 'scale(1.2)';
                            setTimeout(() => { pet.style.transform = 'scale(1)'; }, 200);
                        }
                    });
                </script>
            </body>
        </html>`;
    }
}

function deactivate() { }

module.exports = {
    activate,
    deactivate
};

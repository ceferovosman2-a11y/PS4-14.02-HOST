
const terminal = document.getElementById("terminal");

function log(message) {
    const p = document.createElement("p");
    p.textContent = "[SYSTEM] " + message;
    terminal.appendChild(p);
}

function runDiagnostics() {
    log("Starting browser diagnostics...");
    log("User agent: " + navigator.userAgent);
    log("Platform: " + navigator.platform);
    log("No exploit executed.");
    log("Diagnostics completed.");
}

function clearLog() {
    terminal.replaceChildren();
    log("Console cleared.");
}

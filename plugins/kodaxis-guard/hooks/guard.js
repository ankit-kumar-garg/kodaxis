// Kodaxis guard hook
// -------------------
// Claude Code runs this script BEFORE every Bash / PowerShell / Write / Edit / Read tool call
// (wired up in hooks.json). It receives the tool call as JSON on stdin and decides:
//
//   allow -> print nothing, the call runs normally
//   ask   -> the human is asked to confirm the call
//   deny  -> the call is blocked; Claude sees the reason and must find another way
//
// Switch it off for one session by setting the environment variable KODAXIS_GUARD=off.
// Add or change rules by editing the three lists below. Test with: node scripts/test-guard.js

// 1) Shell commands (Bash and PowerShell). Each rule: [decision, pattern, reason]
const SHELL_RULES = [
  // --- deny: catastrophic or sneaky ---
  ['deny', /\brm\s+(-\S+\s+)*-\S*r\S*\s+['"]?(\/|~\/?|\$HOME|\*|\.|[a-z]:[\\/]?)['"]?(\s|$)/i,
    'Recursive delete of a root, home or whole directory.'],
  ['deny', /Remove-Item\b(?=.*-Recurse)(?=.*\s['"]?([a-z]:[\\/]?|~[\\/]?|[\\/])['"]?(\s|$))/i,
    'Recursive delete of a drive root or home folder.'],
  ['deny', /\b(mkfs(\.\w+)?|format\s+[a-z]:|dd\s+.*of=\/dev\/)/i, 'Formatting / overwriting a disk.'],
  ['deny', /\bgit\s+push\b.*(\s--force(?!-with-lease)\b|\s-f\b)/, 'Force-push rewrites shared history.'],
  ['deny', /\s--no-verify\b/, 'Skipping git hooks (--no-verify) is not allowed.'],
  ['deny', /\b(curl|wget|iwr|Invoke-WebRequest)\b.*\|\s*(sh|bash|zsh|iex|Invoke-Expression)\b/i,
    'Piping a download straight into a shell.'],
  ['deny', /\b(cat|type|more|less|head|tail|Get-Content|gc)\b[^|;&]*\.env(?![\w.-]*\.(example|sample|template))(\b|$)/i,
    'Reading a .env file would expose secrets.'],

  // --- ask: risky or outward-facing, the human decides ---
  ['ask', /\bgit\s+(commit|push)\b/, 'Committing/pushing is the human\'s call.'],
  ['ask', /\bgit\s+(reset\s+--hard|clean\s+-\S*f|checkout\s+--\s|restore\s+\.|branch\s+-D|stash\s+(drop|clear))/,
    'This git command throws away work.'],
  ['ask', /\bdotnet\s+ef\s+database\s+(update|drop)\b/, 'Changes a real database.'],
  ['ask', /\b(DROP\s+(TABLE|DATABASE|SCHEMA)|TRUNCATE\s+TABLE)\b/i, 'Destroys database data.'],
  ['ask', /\b(npm\s+publish|dotnet\s+nuget\s+push|docker\s+push)\b/, 'Publishes a package/image.'],
  ['ask', /\b(terraform\s+(apply|destroy)|kubectl\s+delete|docker\s+system\s+prune)\b/, 'Changes infrastructure.'],
];

// 2) File paths. Used for Write/Edit (and Read for secrets).
const SECRET_FILE = /(^|[\\/])(\.env(\.(?!example$|sample$|template$)[^\\/]+)?|id_(rsa|ed25519|ecdsa)[^\\/]*|secrets\.json|[^\\/]+\.(pem|key|pfx|p12))$/i;
const NO_EDIT_FILE = [
  [/(^|[\\/])\.git[\\/]/, 'Files inside .git/ must not be edited directly.'],
  [/(^|[\\/])(package-lock\.json|yarn\.lock|pnpm-lock\.yaml|packages\.lock\.json)$/i,
    'Lock files are generated - use the package manager instead.'],
];

// 3) Things that look like real secrets inside file content being written.
const SECRET_CONTENT = [
  /-----BEGIN [A-Z ]*PRIVATE KEY-----/,
  /\bAKIA[0-9A-Z]{16}\b/,                   // AWS access key
  /\bsk-(ant-)?[A-Za-z0-9_-]{20,}/,         // OpenAI / Anthropic style keys
  /\bgh[pousr]_[A-Za-z0-9]{30,}/,           // GitHub tokens
  /\b(Password|Pwd)\s*=\s*[^;"'\s{<$]{4,}/i, // password inside a connection string
];

// Decide what to do with one tool call. Returns { decision, reason } or null (= allow).
function decide(toolName, input) {
  if (toolName === 'Bash' || toolName === 'PowerShell') {
    const cmd = input.command || '';
    for (const [decision, pattern, reason] of SHELL_RULES) {
      if (pattern.test(cmd)) return { decision, reason };
    }
    return null;
  }

  const path = input.file_path || input.notebook_path || '';

  if (toolName === 'Read') {
    return SECRET_FILE.test(path) ? { decision: 'deny', reason: 'This file holds secrets.' } : null;
  }

  // Write / Edit / MultiEdit / NotebookEdit
  if (SECRET_FILE.test(path)) return { decision: 'deny', reason: 'Do not write secret files; use a *.example file with placeholders.' };
  for (const [pattern, reason] of NO_EDIT_FILE) {
    if (pattern.test(path)) return { decision: 'deny', reason };
  }
  const newText = [input.content, input.new_string, input.new_source,
    ...(input.edits || []).map(e => e.new_string)].filter(Boolean).join('\n');
  if (SECRET_CONTENT.some(p => p.test(newText))) {
    return { decision: 'ask', reason: 'The new content looks like it contains a real secret.' };
  }
  return null;
}

// Entry point: read the JSON from stdin, print a decision if there is one.
function main() {
  if ((process.env.KODAXIS_GUARD || '').toLowerCase() === 'off') return;
  let raw = '';
  process.stdin.on('data', chunk => (raw += chunk));
  process.stdin.on('end', () => {
    let call;
    try { call = JSON.parse(raw); } catch { return; } // unreadable input: don't block
    const result = decide(call.tool_name, call.tool_input || {});
    if (!result) return;
    process.stdout.write(JSON.stringify({
      hookSpecificOutput: {
        hookEventName: 'PreToolUse',
        permissionDecision: result.decision,
        permissionDecisionReason: `[Kodaxis guard] ${result.reason}`,
      },
    }));
  });
}

if (require.main === module) main();
module.exports = { decide };

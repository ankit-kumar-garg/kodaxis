// Bump the plugin version everywhere it is written, and start a CHANGELOG section for it.
// Usage: node scripts/release.js <patch|minor|major>
//
// Versions follow semver (MAJOR.MINOR.PATCH):
//   patch = fixes / wording tweaks      0.1.0 -> 0.1.1
//   minor = new agent, command, skill   0.1.0 -> 0.2.0
//   major = breaking change (renamed commands, new .cortex/ layout)  0.1.0 -> 1.0.0
//
// The version must match in plugin.json and marketplace.json; Claude Code uses it to
// decide whether an installed plugin needs updating. This script does not commit or push:
// it prints the git commands for you to run.
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const pluginFile = path.join(root, 'plugins/cortex/.claude-plugin/plugin.json');
const marketFile = path.join(root, '.claude-plugin/marketplace.json');
const changelog = path.join(root, 'CHANGELOG.md');

const part = process.argv[2];
if (!['patch', 'minor', 'major'].includes(part)) {
  console.error('Usage: node scripts/release.js <patch|minor|major>');
  process.exit(1);
}

const plugin = JSON.parse(fs.readFileSync(pluginFile, 'utf8'));
const market = JSON.parse(fs.readFileSync(marketFile, 'utf8'));
const entry = market.plugins.find(p => p.name === plugin.name);
if (entry.version !== plugin.version) {
  console.error(`Versions differ: plugin.json ${plugin.version} vs marketplace.json ${entry.version}. Fix that first.`);
  process.exit(1);
}

let [major, minor, patch] = plugin.version.split('.').map(Number);
if (part === 'major') { major++; minor = 0; patch = 0; }
if (part === 'minor') { minor++; patch = 0; }
if (part === 'patch') { patch++; }
const next = `${major}.${minor}.${patch}`;

plugin.version = next;
entry.version = next;
fs.writeFileSync(pluginFile, JSON.stringify(plugin, null, 2) + '\n');
fs.writeFileSync(marketFile, JSON.stringify(market, null, 2) + '\n');

// Turn "## [Unreleased]" into the new version heading, and open a fresh Unreleased section.
const today = new Date().toISOString().slice(0, 10);
const log = fs.readFileSync(changelog, 'utf8');
if (!log.includes('## [Unreleased]')) {
  console.error('CHANGELOG.md has no "## [Unreleased]" section.');
  process.exit(1);
}
fs.writeFileSync(changelog, log.replace('## [Unreleased]', `## [Unreleased]\n\n## [${next}] - ${today}`));

console.log(`Version ${next} written to plugin.json, marketplace.json and CHANGELOG.md.
Check the CHANGELOG entry, then:
  git add -A
  git commit -m "release: v${next}"
  git tag v${next}
  git push --follow-tags`);

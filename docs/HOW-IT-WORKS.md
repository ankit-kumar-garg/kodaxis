# How Kodaxis works — every piece, why it exists, and how

This guide walks through everything in this repo from the outside in.
Read it once top to bottom; after that each section works as a reference.

---

## 1. The big picture

```
 You type:  /kodaxis:orchestrate add a password reset page
                │
                ▼
 ┌───────────────────────────────┐     reads/writes      ┌──────────────────────────┐
 │ ORCHESTRATOR (slash command,  │ ───────────────────▶  │ your project/.kodaxis/  │
 │ runs in your main chat)       │                       │   project.markdown       │
 │  - asks you at 2 gates        │                       │   work/<slug>/00..05     │
 │  - calls one agent at a time  │                       └──────────────────────────┘
 └───────┬───────────────────────┘                                   ▲
         │ Agent tool                                                │ each agent reads the
         ▼                                                           │ previous files and
  analyst → architect → developer → tester → reviewer ───────────────┘ writes its own
                          ▲            │         │
                          └── fix loop ┴─────────┘
 Optional kodaxis-guard plugin: every tool call passes through ──▶ guard.js (allow / ask / deny)
```

There are only **four kinds of building blocks**, all of them native Claude Code features:

| Building block | Where | What it is | Who triggers it |
|---|---|---|---|
| **Agent** (subagent) | `plugins/kodaxis/agents/*.md` | A specialist with its own system prompt, tool list and fresh context | The orchestrator / a command, via the Agent tool |
| **Command** | `plugins/kodaxis/commands/*.md` | A saved prompt you run with `/kodaxis:<name>` | You |
| **Skill** | `plugins/kodaxis/skills/*/SKILL.md` | Reusable knowledge (rules, conventions) loaded on demand | Preloaded into agents, or picked up by Claude when relevant |
| **Hook** | `plugins/kodaxis-guard/hooks/` (separate plugin) | A script Claude Code runs automatically on events | Claude Code itself, before every tool call |

Everything is packaged as a **plugin** so it works in every project, not just this folder.

---

## 2. The plugin packaging

```
DevAgent/  (GitHub: ankit-kumar-garg/kodaxis)
├── .claude-plugin/marketplace.json      ← "this repo is a marketplace with 2 plugins"
└── plugins/
    ├── kodaxis/                         ← the agent team (submitted to Anthropic's directory)
    │   ├── .claude-plugin/plugin.json   ← name + version (+ icon.png)
    │   └── agents/   commands/   skills/
    └── kodaxis-guard/                   ← the safety hook (GitHub install only)
        ├── .claude-plugin/plugin.json
        └── hooks/   hooks.json + guard.js
```

**Why two plugins?** Anthropic's plugin directory only accepts hooks and scripts from
*Verified* organizations. Keeping the hook in its own plugin lets the agent team be listed in
the directory, while you still install the guard from your own GitHub marketplace.
The agents work fine without it; it's an extra safety net.

**Why a plugin?** Claude Code only looks for agents/commands in two places: the current
project's `.claude/` folder and your user `~/.claude/` folder. A plugin is the clean way to
ship them to *every* project, keep them versioned in one place, and switch them on/off.

**Why a marketplace?** Claude Code installs plugins *from* a marketplace. A marketplace is
just a JSON file listing plugins; ours points at `./plugins/kodaxis` and `./plugins/kodaxis-guard`.

**Why the `kodaxis:` prefix?** Plugin items are namespaced by plugin name, so our
`architect` never clashes with another plugin's `architect` (you also have `ecc:architect`).

**Where Claude Code gets it from:** the marketplace is the GitHub repo
`ankit-kumar-garg/kodaxis` (`claude plugin marketplace add ankit-kumar-garg/kodaxis`).
Installing *copies* the plugin into Claude Code's cache, so local edits do nothing until you
release them: bump the version (`node scripts/release.js patch|minor|major`), commit, tag, push,
then `claude plugin marketplace update kodaxis-marketplace` and
`claude plugin update kodaxis@kodaxis-marketplace` (and `kodaxis-guard@kodaxis-marketplace`),
and restart Claude Code. Both plugins share one version number and are released together.
While developing, skip all that and load straight from disk:
`claude --plugin-dir D:\DevAgent\plugins\kodaxis`.

**Why versions matter:** Claude Code compares the `version` in `plugin.json` to decide whether
an update is available. Same version = no update, even if files changed. `release.js` keeps
`plugin.json`, `marketplace.json` and `CHANGELOG.md` in step, and each release gets a git tag
(`v0.1.0`) and a GitHub Release.

---

## 3. Agents

An agent file = **front matter** (configuration) + **body** (its system prompt).

```markdown
---
name: tester                      ← becomes kodaxis:tester
description: ...                  ← tells Claude WHEN to use this agent
tools: Read, Grep, Glob, Write, Edit, Bash, PowerShell, Skill   ← the ONLY tools it gets
---
You are the Tester ...            ← the system prompt
Before you start, load these skills with the Skill tool: `kodaxis:kodaxis-workflow`, ...
```

Every agent has the **Skill** tool and its first instruction is to load the skills it needs.
(Claude Code also supports `model:` and `skills:` keys here, but Anthropic's plugin directory
refuses those keys from non-Verified publishers, so we leave them out. Without `model:` an
agent uses the same model as your session.)

**Why separate agents instead of one big prompt?**
1. *Focus* — each agent gets a short prompt about one job, so it does that job well.
2. *Fresh context* — a subagent starts with a clean context window. The developer doesn't
   carry the analyst's exploration noise; your main chat stays small.
3. *Least privilege* — each gets only the tools it needs (see table).

| Agent | Job | Tools | Why these tools |
|---|---|---|---|
| analyst | request → requirements + acceptance criteria | Read, Grep, Glob, Write | Must explore code and write its report; **no Bash/Edit** so it can't change code |
| architect | requirements → design + task list | Read, Grep, Glob, Write | Same: designs, never codes |
| developer | design → code, build green | + Edit, Bash, PowerShell | Needs to change code and run builds |
| tester | writes + runs tests, reports | + Edit, Bash, PowerShell | Needs to write test files and run them |
| reviewer | diff → verdict | Read, Grep, Glob, Bash, Write | Bash for `git diff`; **no Edit** so it can't "fix" things itself |

Every agent body has the same shape: **Your job → Steps → Template → Rules**.
The template is the file it must write; that's what makes hand-offs reliable.

### Why is the orchestrator a *command* and not an agent?
A subagent **cannot start other subagents** in Claude Code. Only the main conversation can.
So the orchestrator must run in your main chat — which is exactly what a slash command does:
it injects the orchestrator instructions into your current conversation, and that
conversation then calls the agents with the Agent tool. Bonus: the approval gates happen
naturally, because it's your own chat that stops and asks you.

---

## 4. Hand-off files (`.kodaxis/` in your project)

```
.kodaxis/project.markdown              stack + build/test commands (from /kodaxis:init)
.kodaxis/work/<slug>/00-brief.markdown          your request, word for word
                      01-requirements.markdown   analyst
                      02-design.markdown         architect   (task checklist ticked by developer)
                      03-implementation.markdown developer
                      04-test-report.markdown    tester
                      05-review.markdown         reviewer
```

**Why files instead of passing text between agents?**
- Agents don't share memory; a file is the simplest shared memory there is.
- You can read and edit every step (e.g. fix a requirement by hand before design).
- You can stop any time and resume later — even in a new session (`/kodaxis:status`).
- It leaves an audit trail of *why* the code looks the way it does.

Each file starts with `stage:` and `status:` front matter. `/kodaxis:status` reads those.

**Why `.markdown` and not `.md`?** Anthropic's directory runs a word-matching policy check that
treats `something.md` as a web address (`.md` is Moldova's domain). The long extension is still
plain Markdown — your editor renders it the same — and keeps the plugin text free of "links".
The same check is why the plugin's skills say "the project's package manager" instead of naming
one, and "sensitive values" instead of naming settings or credential files.

**Why `project.markdown`?** Every agent needs to know "how do I build/test this project?".
Detecting that once and writing it down beats five agents guessing five times.

---

## 5. Commands

A command is a markdown prompt. Whatever you type after the command is handed to Claude
together with that prompt, which refers to it as "the text the user typed after this command".
(Claude Code also supports a placeholder variable for this, but the directory's policy check
flags anything that looks like a `$VARIABLE`, so we don't use it.)

| Command | What it does |
|---|---|
| `/kodaxis:init` | Detects stack, writes `.kodaxis/project.markdown` |
| `/kodaxis:orchestrate <feature>` | Full pipeline with 2 approval gates and a fix loop |
| `/kodaxis:analyze <feature>` | Analyst only |
| `/kodaxis:design <slug>` | Architect only |
| `/kodaxis:implement <slug>` | Developer only |
| `/kodaxis:test <slug or path>` | Tester only |
| `/kodaxis:review [slug]` | Reviewer only (no slug = current `git diff`) |
| `/kodaxis:fix <bug>` | Failing test first → fix → full tests → review |
| `/kodaxis:status` | Table of work items and the next command for each |

**Why both a full pipeline and single-step commands?** Big features benefit from the whole
flow; small tasks don't. Single steps also let you take over at any point.

### The orchestrator flow and its gates
1. **Gate 1 after requirements** — the cheapest moment to catch a misunderstanding.
2. **Gate 2 after design** — the last cheap moment before code gets written.
3. After that it runs developer → tester → reviewer automatically, looping back to the
   developer on failures, **max 3 loops**, then it asks you. The cap stops an endless,
   expensive loop when something is fundamentally wrong.
4. It never commits — you review the diff and commit.

---

## 6. Skills

A skill is a folder with `SKILL.md`. Its `description` is always visible to Claude; the body
is only loaded when needed — so skills cost almost nothing until they're used.

| Skill | Contains | Used by |
|---|---|---|
| kodaxis-workflow | folder layout, stage order, slug rules, project profile | all agents + commands |
| engineering-guardrails | scope, secrets, destructive actions, tests, honesty | all agents |
| dotnet | C#/ASP.NET Core/EF Core conventions + xUnit testing | architect, developer, tester, reviewer |
| react | React/TS conventions + Vitest/RTL/Playwright testing | architect, developer, tester, reviewer |

**Why skills instead of pasting this into every agent?** One source of truth. Change the
.NET conventions once and every agent follows the new rule. Want Angular or Python later?
Add a skill folder and add it to the "Before you start, load these skills" line of the agents.

---

## 7. Guardrails — three layers

| Layer | Mechanism | Strength |
|---|---|---|
| 1. Tool lists | `tools:` in each agent | **Hard** — the analyst literally has no Edit/Bash tool |
| 2. Hook | `guard.js` (kodaxis-guard plugin) before every tool call | **Hard** — runs outside the model, can't be talked around |
| 3. Rules | `engineering-guardrails` skill + "Rules" in each agent | **Soft** — the model follows them, but it's instructions |

Why three? Instructions alone can be misread or forgotten in a long task. Hard limits alone
can't express things like "don't weaken tests". Together they cover each other.

Honest limits: "analyst may only write inside `.kodaxis/`" and "tester edits test files only"
are layer-3 rules — the agent *has* a Write tool, the hook doesn't know which agent is calling.
The approval gates and the reviewer are there to catch it if that ever goes wrong.

### How the hook works
`hooks/hooks.json` tells Claude Code: before any `Bash|PowerShell|Write|Edit|MultiEdit|NotebookEdit|Read`
call, run `node guard.js`. Claude Code sends the call as JSON on stdin, e.g.
```json
{ "tool_name": "Bash", "tool_input": { "command": "git push -f" } }
```
`guard.js` checks it against three plain lists and prints nothing (allow) or:
```json
{ "hookSpecificOutput": { "hookEventName": "PreToolUse",
  "permissionDecision": "deny", "permissionDecisionReason": "[Kodaxis guard] Force-push rewrites shared history." } }
```

| Decision | Examples |
|---|---|
| **deny** | `rm -rf /`, `~`, `*`; formatting disks; `git push --force`; `--no-verify`; `curl … \| sh`; reading/writing `.env`, keys, certificates; editing `.git/` or lock files |
| **ask** (you confirm) | `git commit/push`, `git reset --hard`, `git clean -f`, `dotnet ef database update/drop`, `DROP TABLE`, `npm publish`, `terraform apply`, file content that looks like a real secret |
| **allow** | everything else (`dotnet test`, `npm run build`, `rm -rf bin obj`, …) |

To add a rule: add one line to the right list in `guard.js`, add a case to
`scripts/test-guard.js`, run `node scripts/test-guard.js`.
To disable for a session: set env var `KODAXIS_GUARD=off` before starting Claude Code.

**Note:** the hook applies to your whole Claude Code session (all projects, all agents) once the
plugin is enabled — that's intended: the same safety net for you and for the agents.

---

## 8. Extending it

| You want… | Do this |
|---|---|
| A new agent (e.g. `devops`) | Copy an agent file, change name/description/tools/body; add a command that calls `kodaxis:devops` |
| A new stack (Angular, Python…) | Add `skills/<stack>/SKILL.md`; add it to agents' `skills:` lines |
| A cheaper/faster agent | Set `model: sonnet` or `haiku` in its front matter |
| Different gates | Edit the GATE lines in `commands/orchestrate.md` |
| A new guard rule | One line in `plugins/kodaxis-guard/hooks/guard.js` + one test case |

After any change: note it in `CHANGELOG.md`, run `node scripts/release.js <patch|minor|major>`,
commit + tag + push, then update the plugin (section 2).

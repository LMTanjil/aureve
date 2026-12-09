#!/bin/bash
# PreToolUse gate for the Bash and PowerShell tools: blocks `git push` and
# `gh pr create` until the code-reviewer agent has passed the current commit.
# Fails closed: if node is missing or the hook input can't be read, it blocks.

INPUT=$(cat)

if ! command -v node >/dev/null 2>&1; then
  echo "Blocked by require-review.sh: node is not on PATH, so the review gate can't read this command." >&2
  exit 2
fi

# Prints "gate" for push/PR commands, "ok" for anything else; exits 3 on bad input.
VERDICT=$(printf '%s' "$INPUT" | node -e '
let raw = "";
process.stdin.on("data", (d) => (raw += d)).on("end", () => {
  let cmd;
  try {
    cmd = JSON.parse(raw)?.tool_input?.command;
  } catch {
    process.exit(3);
  }
  if (typeof cmd !== "string") process.exit(3);
  const push = /(^|[^\w.-])git(\.exe)?["\x27]?(\s+-[Cc]\s+\S+|\s+-c\s+\S+|\s+--?[\w-]+(=\S+)?)*\s+push\b/;
  const pr = /(^|[^\w.-])gh(\.exe)?["\x27]?\s+pr\s+create\b/;
  process.stdout.write(push.test(cmd) || pr.test(cmd) ? "gate" : "ok");
});
')
STATUS=$?

if [ "$STATUS" -ne 0 ] || { [ "$VERDICT" != "gate" ] && [ "$VERDICT" != "ok" ]; }; then
  echo "Blocked by require-review.sh: could not parse the hook input as JSON with a tool_input.command string." >&2
  exit 2
fi

[ "$VERDICT" = "ok" ] && exit 0

if ! cd "${CLAUDE_PROJECT_DIR:-.}" 2>/dev/null || ! HEAD=$(git rev-parse HEAD 2>/dev/null); then
  echo "Blocked by require-review.sh: could not read the current commit (git rev-parse HEAD failed)." >&2
  exit 2
fi

# Keep only hex digits so CRLF, a UTF-8 BOM or UTF-16 output from PowerShell still compare.
MARKER=""
[ -f .claude/.reviewed ] && MARKER=$(tr -cd '0-9a-f' < .claude/.reviewed)

if [ "$MARKER" != "$HEAD" ]; then
  cat >&2 <<EOF
Blocked: commit $HEAD has not passed code review.
1. Run the code-reviewer agent on this branch.
2. Only if it ends with "VERDICT: PASS", run: git rev-parse HEAD > .claude/.reviewed
3. Then retry this command. On "VERDICT: FAIL", fix the blockers, commit, and review again.
EOF
  exit 2
fi

exit 0

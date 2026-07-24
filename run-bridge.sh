#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "$0")" && pwd)"
# shellcheck disable=SC1091
source "$ROOT/../scripts/opt-bridge-paths.sh"
set -a
source "$ROOT/.env"
set +a
export HOME=/apps/helm-v2
export CLAUDE_WS_BASE="${CLAUDE_WS_BASE:-/apps/helm-v2/ws/claude}"
mkdir -p "$CLAUDE_WS_BASE"
export PATH="${OPT_BRIDGE_ROOT}/claude/bin:${PATH}"
exec node "$ROOT/server.mjs"

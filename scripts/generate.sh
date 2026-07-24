#!/bin/bash
set -e

SCRIPT_DIR="$(cd "$(dirname "$0")/.." && pwd)"
cd "$SCRIPT_DIR"

LOGS_DIR="$SCRIPT_DIR/logs"
mkdir -p "$LOGS_DIR"
LOG_FILE="$LOGS_DIR/generate-$(date +%Y%m%d-%H%M%S).log"

echo "[$(date)] Starting video generation..." | tee -a "$LOG_FILE"

if [ ! -d "node_modules" ]; then
  echo "[$(date)] Installing dependencies..." | tee -a "$LOG_FILE"
  npm install 2>&1 | tee -a "$LOG_FILE"
fi

npx tsx src/cli.ts "$@" 2>&1 | tee -a "$LOG_FILE"

echo "[$(date)] Done." | tee -a "$LOG_FILE"

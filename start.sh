#!/usr/bin/env bash
set -e
PORT="${1:-8000}"
DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$DIR"

echo ""
echo "=========================================="
echo " BUYWISE - Legal Awareness for Online Shopping"
echo " Starting local server on port $PORT..."
echo "=========================================="
echo ""

open_url() {
  local url="http://localhost:$PORT/"
  if command -v xdg-open >/dev/null 2>&1; then
    xdg-open "$url" >/dev/null 2>&1 &
  elif command -v open >/dev/null 2>&1; then
    open "$url" >/dev/null 2>&1 &
  elif command -v python3 >/dev/null 2>&1; then
    python3 -m webbrowser "$url" >/dev/null 2>&1 &
  fi
}

if command -v node >/dev/null 2>&1; then
  echo "Using Node.js server..."
  open_url
  node server.js "$PORT"
elif command -v python3 >/dev/null 2>&1; then
  echo "Using Python server..."
  open_url
  python3 -m http.server "$PORT"
elif command -v python >/dev/null 2>&1; then
  echo "Using Python server..."
  open_url
  python -m http.server "$PORT"
else
  echo "ERROR: Neither Node.js nor Python was found."
  echo "Please install Node.js (https://nodejs.org) or Python (https://python.org)."
  exit 1
fi

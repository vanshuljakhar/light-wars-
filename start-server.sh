#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "$0")" && pwd)"
SERVER_DIR="$ROOT_DIR/server"
export PORT="${PORT:-8080}"

if [ ! -d "$SERVER_DIR/node_modules" ]; then
    echo "Installing server dependencies..."
    (cd "$SERVER_DIR" && npm install)
fi

echo "Starting Light Wars AR Multiplayer Server on port $PORT..."
node "$SERVER_DIR/server.js" &
SERVER_PID=$!

cleanup() {
    echo ""
    echo "Shutting down Light Wars AR server..."
    kill "$SERVER_PID" 2>/dev/null || true
    [ -n "${TUNNEL_PID:-}" ] && kill "$TUNNEL_PID" 2>/dev/null || true
}
trap cleanup EXIT INT TERM

if [ "${1:-}" = "--tunnel" ] || [ "${TUNNEL:-0}" = "1" ]; then
    if command -v cloudflared >/dev/null 2>&1; then
        echo "Launching public Cloudflare HTTPS/WSS tunnel (friends anywhere can join with your 4-letter code!)..."
        GODEBUG=netdns=cgo cloudflared tunnel --url "http://127.0.0.1:$PORT" &
        TUNNEL_PID=$!
    else
        echo "WARNING: cloudflared not found; running on local Wi-Fi only."
    fi
else
    echo "Tip: Run 'bash start-server.sh --tunnel' to expose a public HTTPS/WSS link for remote friends."
fi

wait "$SERVER_PID"

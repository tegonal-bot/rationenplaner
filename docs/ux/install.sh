#!/bin/bash

set -e

PROJECT_DIR="$(cd "$(dirname "$0")" && pwd)"
REQUIRED_NODE_MAJOR=24

# --- Help ---

if [ "$1" = "--help" ] || [ "$1" = "-h" ]; then
  echo "Usage: $(basename "$0") [options]"
  echo ""
  echo "Install the dependencies of the UX flows project (docs/ux)."
  echo "Safe to run repeatedly — only reinstalls what's needed."
  echo ""
  echo "Options:"
  echo "  --clean    Remove node_modules and caches before installing"
  echo "  --nuke     Remove node_modules, yarn.lock and caches (full resolve)"
  echo "  -h, --help Show this help message"
  exit 0
fi

# --- Flags ---

CLEAN=false
NUKE=false
for arg in "$@"; do
  case "$arg" in
    --clean) CLEAN=true ;;
    --nuke) NUKE=true ;;
    *)
      echo "Unknown option: $arg"
      echo "Run $(basename "$0") --help for usage"
      exit 1
      ;;
  esac
done

# --- Prerequisites ---

echo "=== Rationenplaner UX Flows Installation ==="
echo ""
echo "Checking prerequisites..."

MISSING=false

# Node.js
if ! command -v node &>/dev/null; then
  echo "  ✗ Node.js not found — install Node.js $REQUIRED_NODE_MAJOR"
  MISSING=true
else
  NODE_MAJOR=$(node -e "process.stdout.write(String(process.versions.node.split('.')[0]))")
  if [ "$NODE_MAJOR" -lt "$REQUIRED_NODE_MAJOR" ]; then
    echo "  ✗ Node.js $NODE_MAJOR found — version >= $REQUIRED_NODE_MAJOR required"
    MISSING=true
  else
    echo "  ✓ Node.js $(node --version)"
  fi
fi

# Corepack / Yarn
if ! command -v corepack &>/dev/null; then
  echo "  ✗ corepack not found — run: npm install -g corepack && corepack enable"
  MISSING=true
else
  echo "  ✓ corepack available"
fi

if ! command -v yarn &>/dev/null; then
  echo "  ✗ yarn not found — run: corepack enable"
  MISSING=true
else
  echo "  ✓ yarn $(cd "$PROJECT_DIR" && yarn --version)"
fi

# Git
if ! command -v git &>/dev/null; then
  echo "  ✗ git not found"
  MISSING=true
else
  echo "  ✓ git $(git --version | sed 's/git version //')"
fi

if $MISSING; then
  echo ""
  echo "Install missing prerequisites and try again."
  exit 1
fi

echo ""

# --- Nuke (optional, implies clean) ---

if $NUKE; then
  CLEAN=true
  if [ -f "$PROJECT_DIR/yarn.lock" ]; then
    echo "Removing yarn.lock (dependencies will be fully re-resolved)..."
    rm -f "$PROJECT_DIR/yarn.lock"
  fi
fi

# --- Clean (optional) ---

# dist/ stays: it holds the committed, self-contained index.html.
if $CLEAN; then
  echo "Cleaning node_modules and caches..."
  rm -rf "$PROJECT_DIR/node_modules"
  echo ""
fi

# --- Install dependencies ---

echo "=== docs/ux ==="
cd "$PROJECT_DIR"
yarn install
echo ""

echo "=== Installation complete ==="
echo ""
echo "Next steps:"
echo "  yarn dev      # Dev server, opens the page"
echo "  yarn build    # Write dist/index.html (Mermaid loads from the CDN)"

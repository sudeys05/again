#!/bin/bash
# Quick MongoDB setup script for VS Code
echo "🚀 Quick MongoDB Setup for Police Management System"
echo "=================================================="

# Check if running in VS Code terminal
if [[ "$TERM_PROGRAM" == "vscode" ]]; then
    echo "✅ Running in VS Code terminal"
else
    echo "⚠️  Consider running this from VS Code terminal for better experience"
fi

echo ""
echo "Starting MongoDB collections setup..."
node scripts/mongodb-collections-setup.js
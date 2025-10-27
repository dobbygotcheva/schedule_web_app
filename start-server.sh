#!/bin/bash

# Yoga for Programmers - Quick Start Server
# Simple script to start a local development server

echo "🧘 Yoga for Programmers - Starting Local Server"
echo "================================================"
echo ""

# Check if Python is available
if command -v python3 &> /dev/null; then
    echo "✓ Python 3 found"
    echo "Starting server on http://localhost:8000"
    echo ""
    echo "📌 Open your browser and navigate to:"
    echo "   http://localhost:8000/classes.html"
    echo ""
    echo "Press Ctrl+C to stop the server"
    echo "================================================"
    echo ""
    python3 -m http.server 8000
elif command -v python &> /dev/null; then
    echo "✓ Python 2 found"
    echo "Starting server on http://localhost:8000"
    echo ""
    echo "📌 Open your browser and navigate to:"
    echo "   http://localhost:8000/classes.html"
    echo ""
    echo "Press Ctrl+C to stop the server"
    echo "================================================"
    echo ""
    python -m SimpleHTTPServer 8000
else
    echo "❌ Python not found!"
    echo ""
    echo "Please install Python or use another method:"
    echo "  - Node.js: npx http-server"
    echo "  - PHP: php -S localhost:8000"
    echo ""
    exit 1
fi


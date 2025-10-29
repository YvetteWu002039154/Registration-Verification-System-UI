#!/bin/sh
set -e

# Start the upload server in the background
echo "Starting upload server..."
node server/index.cjs &
UPLOAD_PID=$!

# Start Vite dev server
echo "Starting Vite dev server..."
npm run dev &
VITE_PID=$!

echo "Servers started (upload: $UPLOAD_PID, vite: $VITE_PID). Waiting..."

# Wait for either process to exit
wait -n $UPLOAD_PID $VITE_PID

echo "One of the processes exited. Shutting down..."

# Kill remaining processes
kill $UPLOAD_PID 2>/dev/null || true
kill $VITE_PID 2>/dev/null || true

exit 0

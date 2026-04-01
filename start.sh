#!/bin/bash
# Start FastAPI backend in background
cd /app/backend
uvicorn main:app --host 127.0.0.1 --port 8000 &

# Start Nginx in foreground
nginx -g "daemon off;"

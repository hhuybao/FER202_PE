@echo off
cd /d "%~dp0"
echo Starting JSON Server on port 3001...
npx json-server --watch db.json --port 3001

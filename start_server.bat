@echo off
title RS PANEL ZONE - Python + SQLite Server
cd /d "%~dp0"
echo Starting RS PANEL ZONE Server at http://127.0.0.1:8000 ...
start "" http://127.0.0.1:8000
python server.py
pause

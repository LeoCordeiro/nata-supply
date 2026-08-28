@echo off
cd /d "%~dp0"
start "" http://localhost:3020
python serve.py

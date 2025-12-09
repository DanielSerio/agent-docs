@echo off
REM agent-docs CLI wrapper script for Windows
REM This script allows running the CLI from anywhere by adding it to PATH

REM Get the directory where this script is located
set SCRIPT_DIR=%~dp0

REM Run the CLI with bun, passing all arguments
bun "%SCRIPT_DIR%index.ts" %*

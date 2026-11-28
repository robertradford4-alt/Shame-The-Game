@echo off
title Back up Shame to GitHub
cd /d "%~dp0"
echo.
echo  Backing up the game to GitHub...
echo  ----------------------------------
git add -A
git commit -q -m "Backup %date% %time%" >nul 2>&1
git push -u origin main
echo.
if errorlevel 1 (
  echo  Something went wrong - copy the message above and send it in the chat.
) else (
  echo  Done. Your game is backed up on GitHub.
)
echo.
pause

@echo off
title Save your ElevenLabs API key
echo.
echo  Save your ElevenLabs API key for the Shame voice batch
echo  ------------------------------------------------------
echo  1. In ElevenLabs: profile picture ^> API Keys ^> Create API Key
echo  2. Copy the key it shows (starts with sk_ , about 50 characters)
echo  3. Right-click in this window to paste it, then press Enter
echo.
set "KEY="
set /p "KEY=Paste key here: "
if "%KEY%"=="" (
  echo.
  echo  Nothing was pasted. Close this window and try again.
  pause
  exit /b 1
)
setx ELEVENLABS_API_KEY "%KEY%" >nul
echo.
echo  Saved. You can close this window and type "done" in the chat.
echo.
pause

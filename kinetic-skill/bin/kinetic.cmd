@echo off
setlocal
set "ROOT=%~dp0.."
"%ROOT%\node_modules\.bin\tsx.cmd" --tsconfig "%ROOT%\engine\tsconfig.json" "%ROOT%\engine\scripts\studio\studio.mts" %*

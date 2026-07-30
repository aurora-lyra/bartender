@echo off
setlocal enabledelayedexpansion

echo Searching for ingredient images...

:: Create output file
echo { > image_ids.json

:: Search for each ingredient
call :search "campari" "campari-bottle"
call :search "sweet-vermouth" "sweet-vermouth-bottle"
call :search "bitters" "angostura-bitters"
call :search "drambuie" "drambuie-liqueur"
call :search "benedictine" "benedictine-liqueur"
call :search "maraschino" "maraschino-liqueur"
call :search "amaretto" "amaretto-liqueur"
call :search "apricot-brandy" "apricot-brandy"
call :search "lychee-liqueur" "lychee-liqueur"
call :search "islay-scotch" "islay-scotch-whisky"
call :search "triple-sec" "triple-sec-liqueur"
call :search "orange-curacao" "orange-curacao"
call :search "lemon-juice" "lemon-juice-fresh"
call :search "orange-juice" "orange-juice-fresh"
call :search "champagne" "champagne-bottle"
call :search "prosecco" "prosecco-bottle"
call :search "grapefruit-soda" "grapefruit-soda"
call :search "peychauds" "peychauds-bitters"
call :search "cherry" "cocktail-cherry"

echo } >> image_ids.json
echo Done!
goto :eof

:search
echo Searching for %~1...
agent-browser-cli open "https://www.pexels.com/search/%~2/" > nul
timeout /t 3 /nobreak > nul
for /f "tokens=*" %%a in ('agent-browser-cli exec --file "E:\Experiment\bartender\scripts\search_images.js"') do set RESULT=%%a
echo %~1: %RESULT%
goto :eof

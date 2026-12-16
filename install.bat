@echo off
setlocal enabledelayedexpansion
chcp 65001 >nul
title SYCEBNL-ERP - Installation et lancement

cd /d "%~dp0"

echo ============================================================
echo   SYCEBNL-ERP - Comptabilite OHADA SYCEBNL multi-tenant
echo   Installation des prerequis et lancement de l'application
echo ============================================================
echo.

rem ============================================================
rem [1/6] Node.js (>= 20) et npm
rem ============================================================
where node >nul 2>nul
if errorlevel 1 (
    echo [1/6] Node.js est absent. Installation en cours...
    call :install_node
    if errorlevel 1 goto :fail
) else (
    for /f "delims=" %%v in ('node --version') do set "NODEVER=%%v"
    echo [1/6] Node.js OK ^(!NODEVER!^)
)
where npm >nul 2>nul
if errorlevel 1 (
    echo     npm introuvable alors que Node.js est installe : reinstaller Node.js.
    goto :fail
)

rem ============================================================
rem [2/6] Base de donnees : Docker (prefere) ou PostgreSQL local
rem ============================================================
set "DB_MODE=none"
where docker >nul 2>nul
if not errorlevel 1 (
    docker info >nul 2>nul
    if not errorlevel 1 (
        set "DB_MODE=docker"
        echo [2/6] Docker detecte : la base PostgreSQL 16 sera demarree via docker compose.
        docker compose up -d db
        if errorlevel 1 (
            echo     Echec du demarrage du conteneur "db".
            goto :fail
        )
        call :wait_db_docker
    ) else (
        echo [2/6] Docker est installe mais non demarre.
        echo     Demarrez Docker Desktop puis relancez ce script.
        goto :fail
    )
) else (
    where psql >nul 2>nul
    if not errorlevel 1 (
        set "DB_MODE=local"
        echo [2/6] PostgreSQL local detecte.
        call :setup_local_db
        if errorlevel 1 goto :fail
    ) else (
        echo [2/6] Ni Docker ni PostgreSQL detects.
        echo     Choisissez une option :
        echo       - winget install -e --id Docker.DockerDesktop    ^(puis demarrer Docker Desktop^)
        echo       - winget install -e --id PostgreSQL.PostgreSQL.16
        echo     Relancez ensuite ce script.
        echo.
        set /p "DO_WINGET=Installer PostgreSQL maintenant via winget ? [o/N] "
        if /i "!DO_WINGET!"=="o" (
            winget install -e --id PostgreSQL.PostgreSQL.16 --accept-package-agreements --accept-source-agreements
            echo     Terminez l'installation de PostgreSQL, verifiez que "psql" est dans le PATH, puis relancez ce script.
        )
        goto :fail
    )
)

rem ============================================================
rem [3/6] Backend : dependances + configuration + migrations
rem ============================================================
echo [3/6] Backend NestJS...
if not exist "backend\node_modules" (
    pushd backend
    call npm install --no-audit --no-fund
    if errorlevel 1 ( popd & goto :fail )
    popd
) else (
    echo     node_modules deja present : installation ignoree.
)
if not exist "backend\.env" (
    copy /y "backend\.env.example" "backend\.env" >nul
    echo     backend\.env cree depuis .env.example ^(mot de passe JWT a changer en production^).
)
pushd backend
call npx prisma generate
if errorlevel 1 ( popd & goto :fail )
call npx prisma migrate deploy
if errorlevel 1 ( popd & goto :fail )
popd
echo     Base de donnees a jour.

rem ============================================================
rem [4/6] Frontend : dependances
rem ============================================================
echo [4/6] Frontend Angular...
if not exist "frontend\node_modules" (
    pushd frontend
    call npm install --no-audit --no-fund
    if errorlevel 1 ( popd & goto :fail )
    popd
) else (
    echo     node_modules deja present : installation ignoree.
)

rem ============================================================
rem [5/6] Lancement de l'API (port 3000)
rem ============================================================
echo [5/6] Demarrage de l'API sur http://localhost:3000 ...
start "SYCEBNL-ERP API" /d "%~dp0backend" cmd /k npm run start:dev

rem ============================================================
rem [6/6] Lancement du frontend (port 4200, proxy /api -> 3000)
rem ============================================================
echo [6/6] Demarrage du frontend sur http://localhost:4200 ...
start "SYCEBNL-ERP Web" /d "%~dp0frontend" cmd /k npm start

echo.
echo ============================================================
echo   Application lancee :
echo     - Interface web  : http://localhost:4200
echo     - API            : http://localhost:3000/api
echo   Premier lancement : createz votre organisation depuis
echo   l'ecran de connexion bouton "Creer une organisation".
echo ============================================================
echo.
echo Fenetres de log ouvertes : API et Web. Fermez-les pour arreter.
timeout /t 5 >nul
exit /b 0

rem ============================================================
rem Fonctions
rem ============================================================

:install_node
where winget >nul 2>nul
if errorlevel 1 (
    echo     winget indisponible. Telechargez Node.js LTS sur :
    echo     https://nodejs.org/fr/download
    start "" "https://nodejs.org/fr/download"
    exit /b 1
)
winget install -e --id OpenJS.NodeJS.LTS --accept-package-agreements --accept-source-agreements
if errorlevel 1 exit /b 1
echo     Node.js installe. Fermez et rouvrez ce script pour actualiser le PATH.
pause
exit /b 1

:wait_db_docker
echo     Attente de PostgreSQL ^(docker^)...
set /a TRIES=0
:wait_loop_docker
docker compose exec -T db pg_isready -U sycebnl >nul 2>nul
if not errorlevel 1 exit /b 0
set /a TRIES+=1
if !TRIES! geq 30 (
    echo     PostgreSQL ne repond pas apres 30 tentatives.
    exit /b 1
)
timeout /t 2 /nobreak >nul
goto wait_loop_docker

:setup_local_db
echo     Mot de passe de l'utilisateur "postgres" requis une seule fois.
set /p "PGPASSWORD=Mot de passe postgres : "
psql -U postgres -h localhost -c "SELECT 1" >nul 2>nul
if errorlevel 1 (
    echo     Connexion impossible a PostgreSQL avec l'utilisateur "postgres".
    exit /b 1
)
psql -U postgres -h localhost -c "CREATE USER sycebnl WITH PASSWORD 'sycebnl'" 2>nul
if errorlevel 1 echo     (utilisateur sycebnl deja existant, ignore)
psql -U postgres -h localhost -c "ALTER USER sycebnl CREATEDB" >nul 2>nul
psql -U postgres -h localhost -c "CREATE DATABASE sycebnl OWNER sycebnl" 2>nul
if errorlevel 1 echo     (base sycebnl deja existante, ignore)
echo     Utilisateur et base "sycebnl" prets.
exit /b 0

:fail
echo.
echo *** Installation ou lancement interrompu. Corrigez le point ci-dessus puis relancez. ***
pause
exit /b 1

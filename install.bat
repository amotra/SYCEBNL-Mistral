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
rem [1/5] Node.js (>= 20) et npm
rem ============================================================
where node >nul 2>nul
if errorlevel 1 (
    echo [1/5] Node.js est absent. Installation en cours...
    call :install_node
    if errorlevel 1 goto :fail
) else (
    for /f "delims=" %%v in ('node --version') do set "NODEVER=%%v"
    echo [1/5] Node.js OK ^(!NODEVER!^)
)
where npm >nul 2>nul
if errorlevel 1 (
    echo     npm introuvable alors que Node.js est installe : reinstaller Node.js.
    goto :fail
)

rem ============================================================
rem [2/5] Base de donnees : Docker (prefere) ou PostgreSQL local
rem ============================================================
set "DB_MODE=none"
where docker >nul 2>nul
if not errorlevel 1 (
    docker info >nul 2>nul
    if not errorlevel 1 (
        set "DB_MODE=docker"
        echo [2/5] Docker detecte : la base PostgreSQL 16 sera demarree via docker compose.
        call :check_port_5432
        docker compose up -d db
        if errorlevel 1 (
            echo     Echec du demarrage du conteneur "db".
            goto :fail
        )
        call :wait_db_docker
    ) else (
        echo [2/5] Docker est installe mais non demarre.
        echo     Demarrez Docker Desktop puis relancez ce script.
        goto :fail
    )
) else (
    where psql >nul 2>nul
    if not errorlevel 1 (
        set "DB_MODE=local"
        echo [2/5] PostgreSQL local detecte.
        call :setup_local_db
        if errorlevel 1 goto :fail
    ) else (
        echo [2/5] Ni Docker ni PostgreSQL detects.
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
rem [3/5] Backend : dependances + configuration + migrations
rem ============================================================
echo [3/5] Backend NestJS...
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
rem [4/5] Frontend : dependances
rem ============================================================
echo [4/5] Frontend Angular...
if not exist "frontend\node_modules" (
    pushd frontend
    call npm install --no-audit --no-fund
    if errorlevel 1 ( popd & goto :fail )
    popd
) else (
    echo     node_modules deja present : installation ignoree.
)

rem ============================================================
rem [5/5] Lancement de l'application (delegue a start.bat)
rem ============================================================
echo [5/5] Lancement de l'application...
call "%~dp0start.bat"
exit /b %errorlevel%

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

rem ============================================================
rem Collision de port : un PostgreSQL local peut occuper le 5432
rem ============================================================
:check_port_5432
set "PID5432="
for /f "tokens=5" %%p in ('netstat -ano ^| findstr /r /c:"TCP.*:5432 .*LISTENING"') do set "PID5432=%%p"
if not defined PID5432 exit /b 0
tasklist /FI "PID eq !PID5432!" 2>nul | findstr /i "docker vpnkit wslrelay" >nul
if not errorlevel 1 exit /b 0
echo     ATTENTION : le port 5432 est deja occupe par un processus non-Docker ^(PID !PID5432!^).
echo     Prisma risque de se connecter a un PostgreSQL LOCAL au lieu du conteneur,
echo     d'ou des erreurs P1000. Arretez le service "postgresql" dans services.msc
echo     ^(ou verifiez avec : netstat -ano ^| findstr :5432^) puis relancez ce script.
exit /b 0

:wait_db_docker
echo     Attente de PostgreSQL ^(docker^)...
set /a TRIES=0
:wait_loop_docker
docker compose exec -T db pg_isready -U sycebnl >nul 2>nul
if not errorlevel 1 goto :docker_auth_ok
set /a TRIES+=1
if !TRIES! geq 30 (
    echo     PostgreSQL ne repond pas apres 30 tentatives.
    exit /b 1
)
timeout /t 2 /nobreak >nul
goto wait_loop_docker

:docker_auth_ok
echo     Verification des identifiants du conteneur...
docker compose exec -T db psql "postgresql://sycebnl:sycebnl@localhost:5432/sycebnl" -c "SELECT 1" >nul 2>nul
if errorlevel 1 (
    echo     Le conteneur refuse les identifiants sycebnl/sycebnl : le volume pgdata
    echo     provient d'une initialisation anterieure avec d'autres identifiants.
    echo     Reinitialisez la base avec : docker compose down -v   ^(efface les donnees^)
    echo     puis relancez ce script.
    exit /b 1
)
exit /b 0

:setup_local_db
echo     Mot de passe de l'utilisateur "postgres" requis une seule fois.
set /p "PGPASSWORD=Mot de passe postgres : "
psql -U postgres -h localhost -c "SELECT 1" >nul 2>nul
if errorlevel 1 (
    echo     Connexion impossible a PostgreSQL avec l'utilisateur "postgres".
    exit /b 1
)
psql -U postgres -h localhost -c "CREATE USER sycebnl WITH PASSWORD 'sycebnl'" 2>nul
if errorlevel 1 echo     (utilisateur sycebnl deja existant, mise a jour du mot de passe)
rem Le mot de passe est realigne sur celui du backend\.env, meme si le role existait deja.
psql -U postgres -h localhost -c "ALTER USER sycebnl WITH PASSWORD 'sycebnl'"
if errorlevel 1 (
    echo     Impossible de definir le mot de passe de "sycebnl".
    exit /b 1
)
psql -U postgres -h localhost -c "ALTER USER sycebnl CREATEDB" >nul 2>nul
psql -U postgres -h localhost -c "CREATE DATABASE sycebnl OWNER sycebnl" 2>nul
if errorlevel 1 echo     (base sycebnl deja existante, ignore)
echo     Verification de la connexion avec les identifiants du backend...
set "PGPASSWORD=sycebnl"
psql -U sycebnl -h localhost -d sycebnl -c "SELECT 1" >nul 2>nul
if errorlevel 1 (
    echo     La connexion "sycebnl/sycebnl" echoue malgre la mise a jour du mot de passe.
    echo     Verifiez pg_hba.conf ^(methode d'authentification sur localhost^) puis relancez.
    exit /b 1
)
set "PGPASSWORD="
echo     Utilisateur et base "sycebnl" prets.
exit /b 0

:fail
echo.
echo *** Installation ou lancement interrompu. Corrigez le point ci-dessus puis relancez. ***
pause
exit /b 1

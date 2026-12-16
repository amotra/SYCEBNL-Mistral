@echo off
setlocal enabledelayedexpansion
chcp 65001 >nul
title SYCEBNL-ERP - Demarrage de l'application

cd /d "%~dp0"

echo ============================================================
echo   SYCEBNL-ERP - Comptabilite OHADA SYCEBNL multi-tenant
echo   Demarrage de l'application (installation deja faite)
echo ============================================================
echo.

rem ============================================================
rem [1/4] Verification de Node.js
rem ============================================================
where node >nul 2>nul
if errorlevel 1 (
    echo [1/4] Node.js est absent : lancez d'abord install.bat.
    goto :fail
) else (
    for /f "delims=" %%v in ('node --version') do echo [1/4] Node.js OK ^(%%v^)
)

rem ============================================================
rem [2/4] Base de donnees : Docker (prefere) ou PostgreSQL local
rem ============================================================
set "DB_READY=0"
where docker >nul 2>nul
if not errorlevel 1 (
    docker info >nul 2>nul
    if not errorlevel 1 (
        echo [2/4] Docker detecte : demarrage du conteneur PostgreSQL 16...
        call :check_port_5432
        docker compose up -d db
        if errorlevel 1 (
            echo     Echec du demarrage du conteneur "db".
            goto :fail
        )
        call :wait_db_docker
        if errorlevel 1 goto :fail
        set "DB_READY=1"
    ) else (
        echo [2/4] Docker est installe mais non demarre.
        echo     Demarrez Docker Desktop puis relancez ce script.
        goto :fail
    )
)

if "!DB_READY!"=="0" (
    where pg_isready >nul 2>nul
    if not errorlevel 1 (
        pg_isready -h localhost -U sycebnl >nul 2>nul
        if errorlevel 1 (
            echo [2/4] PostgreSQL local ne repond pas sur localhost.
            echo     Demarrez le service PostgreSQL puis relancez ce script.
            goto :fail
        )
        echo [2/4] PostgreSQL local repond, verification de l'authentification...
        where psql >nul 2>nul
        if not errorlevel 1 (
            set "PGPASSWORD=sycebnl"
            psql -U sycebnl -h localhost -d sycebnl -c "SELECT 1" >nul 2>nul
            if errorlevel 1 (
                set "PGPASSWORD="
                echo [2/4] L'authentification "sycebnl/sycebnl" echoue sur PostgreSQL local.
                echo     Relancez install.bat pour realigner le mot de passe, ou utilisez Docker.
                goto :fail
            )
            set "PGPASSWORD="
        )
        echo [2/4] PostgreSQL local OK.
    ) else (
        echo [2/4] Ni Docker ni PostgreSQL detectes : lancez d'abord install.bat.
        goto :fail
    )
)

rem ============================================================
rem [3/4] Verification de l'installation (dependances + .env)
rem ============================================================
echo [3/4] Verification de l'installation...
if not exist "backend\node_modules" (
    echo     backend\node_modules absent : lancez d'abord install.bat.
    goto :fail
)
if not exist "frontend\node_modules" (
    echo     frontend\node_modules absent : lancez d'abord install.bat.
    goto :fail
)
if not exist "backend\.env" (
    copy /y "backend\.env.example" "backend\.env" >nul
    echo     backend\.env cree depuis .env.example ^(mot de passe JWT a changer en production^).
)

rem ============================================================
rem [4/4] Migrations puis lancement API + frontend
rem ============================================================
echo [4/4] Application des migrations Prisma...
pushd backend
call npx prisma migrate deploy
if errorlevel 1 ( popd & goto :fail )
popd

echo     Demarrage de l'API sur http://localhost:3000 ...
start "SYCEBNL-ERP API" /d "%~dp0backend" cmd /k npm run start:dev

echo     Demarrage du frontend sur http://localhost:4200 ...
start "SYCEBNL-ERP Web" /d "%~dp0frontend" cmd /k npm start

echo.
echo ============================================================
echo   Application lancee :
echo     - Interface web  : http://localhost:4200
echo     - API            : http://localhost:3000/api
echo   Premier lancement : creez votre organisation depuis
echo   l'ecran de connexion bouton "Creer une organisation".
echo ============================================================
echo.
echo Fenetres de log ouvertes : API et Web. Fermez-les pour arreter.
timeout /t 5 >nul
exit /b 0

rem ============================================================
rem Fonctions
rem ============================================================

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

:fail
echo.
echo *** Demarrage interrompu. Si l'application n'est pas encore installee, lancez install.bat. ***
pause
exit /b 1

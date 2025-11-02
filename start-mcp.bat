@echo off
chcp 65001 >nul

REM 禅道 MCP 服务器启动脚本 (Windows)
REM 使用方法: start-mcp.bat [token]

echo ==========================================
echo   禅道 MCP 服务器启动中...
echo ==========================================
echo.

REM 如果提供了 token 参数
if "%1" neq "" (
    set ZENDTAO_TOKEN=%1
) else if exist ".env" (
    REM 从 .env 文件加载
    for /f "delims=" %%i in (.env) do set %%i >nul 2>&1
) else (
    echo 错误: 请提供 token 作为参数或创建 .env 文件
    echo 用法: start-mcp.bat [your_zentao_token]
    echo 或者: copy .env.example .env  然后编辑 .env 文件
    pause
    exit /b 1
)

REM 设置默认配置
if "%ZENDTAO_BASE_URL%"=="" set ZENDTAO_BASE_URL=http://localhost
if "%ZENDTAO_TIMEOUT%"=="" set ZENDTAO_TIMEOUT=30000
if "%ZENDTAO_RETRY%"=="" set ZENDTAO_RETRY=3
if "%ZENDTAO_RETRY_DELAY%"=="" set ZENDTAO_RETRY_DELAY=1000

echo 服务器地址: %ZENDTAO_BASE_URL%
echo Token: %ZENDTAO_TOKEN:~0,20%...
echo.
echo 按 Ctrl+C 停止服务器
echo.

REM 检查 dist/index.js 是否存在
if not exist "dist\index.js" (
    echo 错误: 找不到 dist\index.js
    echo 请先运行: npm run build
    pause
    exit /b 1
)

REM 启动 MCP 服务器
node dist/index.js

pause

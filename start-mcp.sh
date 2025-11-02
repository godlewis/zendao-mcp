#!/bin/bash

# 禅道 MCP 服务器启动脚本
# 使用方法: ./start-mcp.sh [token]

# 获取当前目录
DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"

# 设置默认 token（如果提供了参数）
if [ -n "$1" ]; then
    ZENDTAO_TOKEN="$1"
elif [ -f ".env" ]; then
    # 从 .env 文件加载 token
    source .env
else
    echo "错误: 请提供 token 作为参数或创建 .env 文件"
    echo "用法: ./start-mcp.sh [your_zendao_token]"
    echo "或者: cp .env.example .env  # 然后编辑 .env 文件"
    exit 1
fi

# 设置默认配置
export ZENDTAO_BASE_URL="${ZENDTAO_BASE_URL:-http://localhost}"
export ZENDTAO_TOKEN="${ZENDTAO_TOKEN}"
export ZENDTAO_TIMEOUT="${ZENDTAO_TIMEOUT:-30000}"
export ZENDTAO_RETRY="${ZENDTAO_RETRY:-3}"
export ZENDTAO_RETRY_DELAY="${ZENDTAO_RETRY_DELAY:-1000}"

echo "=========================================="
echo "  禅道 MCP 服务器启动中..."
echo "=========================================="
echo "服务器地址: $ZENDTAO_BASE_URL"
echo "Token: ${ZENDTAO_TOKEN:0:20}..."
echo ""
echo "按 Ctrl+C 停止服务器"
echo ""

# 检查 dist/index.js 是否存在
if [ ! -f "dist/index.js" ]; then
    echo "错误: 找不到 dist/index.js"
    echo "请先运行: npm run build"
    exit 1
fi

# 启动 MCP 服务器
node dist/index.js

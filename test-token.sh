#!/bin/bash

# 测试 Token 是否有效的脚本

echo "========================================="
echo "  禅道 Token 测试工具"
echo "========================================="
echo ""

# 检查参数
if [ -z "$1" ]; then
    echo "用法: $0 [token]"
    echo "或从 .env 文件读取..."
    echo ""

    if [ -f ".env" ]; then
        echo "正在从 .env 文件读取 token..."
        source .env
        if [ -z "$ZENDTAO_TOKEN" ]; then
            echo "❌ .env 文件中未找到 ZENDTAO_TOKEN"
            exit 1
        fi
        TOKEN="$ZENDTAO_TOKEN"
    else
        echo "❌ 请提供 token 作为参数: $0 your_token"
        echo "   或创建 .env 文件"
        exit 1
    fi
else
    TOKEN="$1"
fi

echo "Token: ${TOKEN:0:30}..."
echo ""

# 测试连接
echo "正在测试连接..."
response=$(curl -s -w "\nHTTP_CODE:%{http_code}" \
    -H "Cookie: zentaosid=$TOKEN" \
    "http://localhost/api.php/v1/projects?limit=1")

http_code=$(echo "$response" | grep "HTTP_CODE:" | cut -d: -f2)
body=$(echo "$response" | sed '/HTTP_CODE:/d')

echo ""
echo "测试结果:"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

if [ "$http_code" = "200" ]; then
    echo "✅ Token 有效！"
    echo ""
    echo "响应示例:"
    echo "$body" | head -5
    echo ""
    echo "你可以使用此 token 启动 MCP 服务器："
    echo "  ./start-mcp.sh $TOKEN"
    exit 0
elif [ "$http_code" = "401" ]; then
    echo "❌ Token 无效或已过期 (401 Unauthorized)"
    echo ""
    echo "解决方法:"
    echo "1. 重新登录禅道 (http://localhost)"
    echo "2. 删除 zentaosid Cookie 并刷新页面"
    echo "3. 获取新的 token"
    exit 1
elif [ "$http_code" = "000" ]; then
    echo "❌ 无法连接到禅道服务器"
    echo ""
    echo "请检查："
    echo "1. 禅道服务是否运行在 http://localhost"
    echo "2. 网络连接是否正常"
    exit 1
else
    echo "⚠️  未知响应 (HTTP $http_code)"
    echo ""
    echo "响应内容:"
    echo "$body"
    exit 1
fi

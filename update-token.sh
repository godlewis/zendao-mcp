#!/bin/bash

# 更新 Token 脚本

echo "========================================="
echo "  更新禅道 Token"
echo "========================================="
echo ""
echo "请按照以下步骤获取 zentaosid:"
echo ""
echo "1. 在浏览器中访问 http://localhost"
echo "2. 确认已登录（用户名 s000001）"
echo "3. 按 F12 打开开发者工具"
echo "4. 点击 'Application' 标签"
echo "5. 点击 'Cookies' → 'http://localhost'"
echo "6. 找到 'zentaosid' 条目"
echo "7. 复制 'Value' 列的完整值"
echo ""
echo "格式应该是: s000001:xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
echo ""
read -p "请粘贴 zentaosid 值: " TOKEN

# 验证输入
if [ -z "$TOKEN" ]; then
    echo "❌ 错误: 未输入 token"
    exit 1
fi

if [[ ! "$TOKEN" =~ : ]]; then
    echo "⚠️  警告: Token 应该包含 ':' 分隔符"
    echo "   你的输入: $TOKEN"
    read -p "是否继续？(y/N): " confirm
    if [[ ! "$confirm" =~ ^[Yy]$ ]]; then
        exit 1
    fi
fi

# 更新 .env 文件
echo ""
echo "正在更新 .env 文件..."

sed -i.bak "s/ZENDTAO_TOKEN=.*/ZENDTAO_TOKEN=$TOKEN/" .env

# 验证更新
source .env
echo "✅ 更新完成！"
echo ""
echo "新的配置:"
echo "   Token: ${ZENDTAO_TOKEN:0:30}..."
echo ""

# 测试连接
echo "正在测试连接..."
response=$(curl -s -w "\nHTTP_CODE:%{http_code}" \
    -H "Cookie: zentaosid=$ZENDTAO_TOKEN" \
    "http://localhost/api.php/v1/projects?limit=1" 2>&1)

http_code=$(echo "$response" | grep "HTTP_CODE:" | cut -d: -f2)

if [ "$http_code" = "200" ]; then
    echo "✅ Token 有效！"
    echo ""
    echo "现在可以启动 MCP 服务器:"
    echo "   ./start-mcp.sh"
elif [ "$http_code" = "401" ]; then
    echo "❌ Token 无效，请重新获取"
    echo "   响应: $(echo "$response" | sed '/HTTP_CODE:/d')"
else
    echo "⚠️  测试响应: HTTP $http_code"
    echo "   响应: $(echo "$response" | sed '/HTTP_CODE:/d' | head -1)"
    echo ""
    echo "你可以尝试启动 MCP 服务器看看是否能工作"
fi

echo ""
echo "========================================="

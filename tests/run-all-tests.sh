#!/bin/bash

# 禅道 MCP 服务器 - 全面测试套件
# 此脚本运行所有测试类型

set -e

echo "========================================="
echo "  禅道 MCP 服务器 - 全面测试套件"
echo "========================================="
echo ""

# 颜色定义
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# 函数：打印带颜色的消息
print_message() {
    local color=$1
    local message=$2
    echo -e "${color}${message}${NC}"
}

# 检查环境
check_environment() {
    print_message $YELLOW "\n🔍 检查测试环境..."

    # 检查是否在正确的目录
    if [ ! -f "package.json" ]; then
        print_message $RED "❌ 错误: 请在项目根目录运行此脚本"
        exit 1
    fi

    # 检查 .env 文件
    if [ ! -f ".env" ]; then
        print_message $RED "❌ 错误: .env 文件不存在"
        print_message $YELLOW "请运行: cp .env.example .env"
        exit 1
    fi

    # 检查是否已构建
    if [ ! -d "dist" ]; then
        print_message $YELLOW "📦 构建项目..."
        npm run build
    fi

    print_message $GREEN "✅ 环境检查通过"
}

# 清理之前的测试结果
cleanup_previous_results() {
    print_message $YELLOW "\n🧹 清理之前的测试结果..."
    npm run test:clean 2>/dev/null || true
    rm -rf coverage 2>/dev/null || true
    print_message $GREEN "✅ 清理完成"
}

# 运行测试
run_tests() {
    local test_type=$1
    local test_name=$2

    print_message $YELLOW "\n🚀 运行 $test_name 测试..."

    if npm run test:$test_type; then
        print_message $GREEN "✅ $test_name 测试通过"
        return 0
    else
        print_message $RED "❌ $test_name 测试失败"
        return 1
    fi
}

# 主测试流程
main() {
    local failed_tests=()

    # 1. 检查环境
    check_environment

    # 2. 清理
    cleanup_previous_results

    # 3. 运行各类测试
    print_message $GREEN "\n========================================="
    print_message $GREEN "  开始测试流程"
    print_message $GREEN "========================================="

    # 启动测试
    if ! run_tests "startup" "启动"; then
        failed_tests+=("启动")
    fi

    # Token 测试
    if ! run_tests "token" "Token 认证"; then
        failed_tests+=("Token 认证")
    fi

    # 功能测试
    if ! run_tests "tools" "MCP 工具功能"; then
        failed_tests+=("MCP 工具功能")
    fi

    # 错误处理测试
    if ! run_tests "errors" "错误处理"; then
        failed_tests+=("错误处理")
    fi

    # 性能测试
    if ! run_tests "performance" "性能"; then
        failed_tests+=("性能")
    fi

    # 集成测试
    if ! run_tests "integration" "集成"; then
        failed_tests+=("集成")
    fi

    # 4. 生成覆盖率报告
    print_message $YELLOW "\n📊 生成测试覆盖率报告..."
    npm run test:coverage
    print_message $GREEN "✅ 覆盖率报告已生成 (coverage/index.html)"

    # 5. 输出结果
    print_message $GREEN "\n========================================="
    print_message $GREEN "  测试完成"
    print_message $GREEN "========================================="

    if [ ${#failed_tests[@]} -eq 0 ]; then
        print_message $GREEN "\n🎉 所有测试通过！"
        print_message $GREEN "✅ 测试覆盖率报告: coverage/index.html"
        exit 0
    else
        print_message $RED "\n❌ 以下测试失败:"
        for test in "${failed_tests[@]}"; do
            print_message $RED "  - $test"
        done
        print_message $YELLOW "\n请查看上述错误信息并修复问题"
        exit 1
    fi
}

# 运行主函数
main "$@"

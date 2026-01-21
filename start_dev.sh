#!/bin/bash

# OpenWork 开发者模式启动脚本

# 获取脚本所在目录的绝对路径
SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"
cd "$SCRIPT_DIR"

echo "🚀 正在启动 OpenWork 开发者模式..."

# 1. 检查环境依赖
echo "📦 检查依赖环境..."
if ! command -v pnpm &> /dev/null; then
    echo "❌ 错误: 未安装 pnpm。请先安装 pnpm (npm install -g pnpm)"
    exit 1
fi

if ! command -v rustc &> /dev/null; then
    echo "❌ 错误: 未安装 Rust 环境。请参考 https://rustup.rs/ 安装"
    exit 1
fi

# 2. 安装依赖 (如果 node_modules 不存在)
if [ ! -d "node_modules" ]; then
    echo "📥 正在安装项目依赖..."
    pnpm install
fi

# 3. 启动项目
echo "✨ 正在启动 Tauri 开发环境..."
pnpm dev

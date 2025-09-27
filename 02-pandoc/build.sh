#!/bin/bash

set -e  # 遇到错误立即退出

echo "🚀 开始使用 Pandoc 构建文档..."

# 创建输出目录
mkdir -p target

cp -r assets target/
echo "📝 转换文档: readme.md"

# 使用 Pandoc 转换 Markdown 到 HTML
pandoc \
    -f markdown \
    -t html \
    --standalone \
    --css=assets/default.css \
    --metadata lang="zh" \
    readme.md \
    -o target/index.html

echo "✅ index.html 构建成功"
echo "🎉 构建完成！"
echo "📂 输出目录: target"
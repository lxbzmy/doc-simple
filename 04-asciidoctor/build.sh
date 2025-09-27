#!/bin/bash

# 构建脚本 - 使用 asciidoctor 命令行工具
# 转换 readme.asciidoc 为 HTML

OUTPUT_DIR="target"
ASSETS_DIR="assets"

echo "🚀 开始构建文档..."

# 确保输出目录存在
mkdir -p "$OUTPUT_DIR"

# 复制资源文件
if [ -d "$ASSETS_DIR" ]; then
    cp -r "$ASSETS_DIR" "$OUTPUT_DIR/"
    echo "✅ 已复制资源文件"
fi

# 检查输入文件
INPUT_FILE="readme.asciidoc"
if [ ! -f "$INPUT_FILE" ]; then
    echo "❌ 找不到文件: $INPUT_FILE"
    exit 1
fi

echo "📝 转换文档: $INPUT_FILE"

# 使用 asciidoctor 转换
asciidoctor \
    -o "$OUTPUT_DIR/index.html" \
    -a stylesheet="$ASSETS_DIR/default.css" \
    -a stylesdir=. \
    -a linkcss \
    -a toc=left \
    -a toclevels=2 \
    -a toc-title="目录" \
    -a sectnum \
    -a sectanchors \
    -a sectlinks \
    -a source-highlighter=rouge \
    -a icons=false \
    -a stem=latexmath \
    -a encoding=utf-8 \
    -a lang=zh \
    -a webfonts=false \
    "$INPUT_FILE"

if [ $? -eq 0 ]; then
    echo "✅ index.html 构建成功"
    echo ""
    echo "🎉 构建完成！"
    echo "📂 输出目录: $OUTPUT_DIR"
else
    echo "❌ 构建失败"
    exit 1
fi
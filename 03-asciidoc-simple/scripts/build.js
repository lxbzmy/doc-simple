#!/usr/bin/env node

/**
 * 构建脚本 - 使用Asciidoctor.js
 * 转换 readme.asciidoc 为 HTML
 */

const asciidoctor = require('@asciidoctor/core')();
const fs = require('fs');
const path = require('path');

// 配置常量
const OUTPUT_DIR = 'target';
const ASSETS_DIR = 'assets';

/**
 * 递归复制目录
 */
function copyDirSync(src, dest) {
    if (!fs.existsSync(src)) return;
    
    if (fs.statSync(src).isDirectory()) {
        if (!fs.existsSync(dest)) {
            fs.mkdirSync(dest, { recursive: true });
        }
        const items = fs.readdirSync(src);
        for (const item of items) {
            copyDirSync(path.join(src, item), path.join(dest, item));
        }
    } else {
        fs.copyFileSync(src, dest);
    }
}

async function fullBuild() {
    try {
        console.log('🚀 开始构建文档...');
        
        // 确保输出目录存在
        if (!fs.existsSync(OUTPUT_DIR)) {
            fs.mkdirSync(OUTPUT_DIR, { recursive: true });
        }
        
        // 复制资源文件
        if (fs.existsSync(ASSETS_DIR)) {
            // 简单复制目录（这里简化，实际需要递归复制）
            copyDirSync(ASSETS_DIR, path.join(OUTPUT_DIR, ASSETS_DIR));
            console.log('✅ 已复制资源文件');
        }
        
        // 直接转换 readme.asciidoc
        const inputFile = 'readme.asciidoc';
        const outputFile = path.join(OUTPUT_DIR, 'index.html');
        
        if (!fs.existsSync(inputFile)) {
            console.error(`❌ 找不到文件: ${inputFile}`);
            process.exit(1);
        }
        
        console.log(`📝 转换文档: ${inputFile}`);
        
        // 读取文件内容
        const content = fs.readFileSync(inputFile, 'utf8');
        
        // 基本配置选项
        const baseOptions = {
            safe: 'unsafe',
            backend: 'html5',
            doctype: 'article',
            standalone: true,
            attributes: {
                'stylesheet': 'assets/default.css',
                'stylesdir': '.',
                'linkcss': true,
                'toc': 'left',
                'toclevels': 2,
                'toc-title': '目录',  // 自定义目录标题
                'sectnum': true,
                'sectanchors': true,
                'sectlinks': true,
                'source-highlighter': 'rouge',
                'icons': false,  // 禁用 Font Awesome，使用本地或无图标
                'stem': 'latexmath',
                'encoding': 'utf-8',
                'lang': 'zh',
                'webfonts': false  // 禁用网络字体，使用本地字体
            }
        };
        
        // 转换文档
        asciidoctor.convertFile(inputFile, {
            ...baseOptions,
            to_file: outputFile,
            mkdirs: true
        });
        
        console.log(`✅ index.html 构建成功`);
        
        // 构建总结
        console.log('');
        console.log('🎉 构建完成！');
        console.log(`📂 输出目录: ${OUTPUT_DIR}`);
        
    } catch (error) {
        console.error('❌ 构建过程出错:', error.message);
        process.exit(1);
    }
}

// 执行构建
fullBuild();
#!/usr/bin/env node

/**
 * 预览服务器脚本
 * 启动HTTP服务器并在浏览器中打开文档
 */

const { spawn, exec } = require('child_process');
const fs = require('fs');
const path = require('path');

const OUTPUT_DIR = 'target';
const DEFAULT_PORT = 8000;

async function startPreviewServer(port = DEFAULT_PORT) {
    try {
        // 检查输出目录是否存在
        if (!fs.existsSync(OUTPUT_DIR)) {
            console.log('⚠️  输出目录不存在，请先构建文档');
            console.log('运行: npm run build');
            process.exit(1);
        }
        
        // 检查是否有index.html文件
        const indexPath = path.join(OUTPUT_DIR, 'index.html');
        if (!fs.existsSync(indexPath)) {
            console.log('⚠️  未找到index.html，请先构建文档');
            console.log('运行: npm run build');
            process.exit(1);
        }
        
        const serverUrl = `http://localhost:${port}`;
        
        console.log('🚀 启动预览服务器...');
        console.log(`🌐 访问地址: ${serverUrl}`);
        console.log(`📂 服务目录: ${OUTPUT_DIR}`);
        
        // 启动http-server
        const server = spawn('npx', [
            'http-server', 
            OUTPUT_DIR, 
            '-p', port.toString(), 
            '-c-1',           // 禁用缓存
            '--cors',         // 启用CORS
            '-o'              // 自动打开浏览器
        ], {
            stdio: ['pipe', 'pipe', 'pipe']
        });
        
        // 监听服务器输出
        server.stdout.on('data', (data) => {
            const output = data.toString();
            if (output.includes('Available on:')) {
                console.log('✅ 服务器启动成功');
                console.log('💡 按 Ctrl+C 停止服务器');
            }
            // 显示服务器日志（但过滤掉多余信息）
            if (!output.includes('Hit CTRL-C')) {
                process.stdout.write(output);
            }
        });
        
        server.stderr.on('data', (data) => {
            console.error('服务器错误:', data.toString());
        });
        
        // 如果http-server没有自动打开浏览器，手动打开
        setTimeout(() => {
            console.log('🔗 正在打开浏览器...');
            
            let openCommand;
            switch (process.platform) {
                case 'darwin':
                    openCommand = `open ${serverUrl}`;
                    break;
                case 'win32':
                    openCommand = `start ${serverUrl}`;
                    break;
                default:
                    openCommand = `xdg-open ${serverUrl}`;
            }
            
            exec(openCommand, (error) => {
                if (error) {
                    console.log(`⚠️  无法自动打开浏览器，请手动访问: ${serverUrl}`);
                }
            });
        }, 3000);
        
        // 优雅退出处理
        process.on('SIGINT', () => {
            console.log('\n🛑 正在停止服务器...');
            server.kill('SIGINT');
            process.exit(0);
        });
        
        process.on('SIGTERM', () => {
            server.kill('SIGTERM');
            process.exit(0);
        });
        
        // 监听端口冲突错误
        server.on('error', (error) => {
            if (error.code === 'EADDRINUSE') {
                console.log(`❌ 端口 ${port} 已被占用`);
                console.log(`🔄 尝试使用端口 ${port + 1}`);
                startPreviewServer(port + 1);
            } else {
                console.error('服务器启动失败:', error.message);
                process.exit(1);
            }
        });
        
    } catch (error) {
        console.error('❌ 启动预览服务器失败:', error.message);
        process.exit(1);
    }
}

// 解析命令行参数
const args = process.argv.slice(2);
const portArg = args.find(arg => arg.startsWith('--port='));
const port = portArg ? parseInt(portArg.split('=')[1]) : DEFAULT_PORT;

// 显示帮助信息
if (args.includes('--help') || args.includes('-h')) {
    console.log('AsciiDoc 预览服务器');
    console.log('');
    console.log('用法:');
    console.log('  node scripts/preview.js [选项]');
    console.log('  npm run preview [-- 选项]');
    console.log('');
    console.log('选项:');
    console.log('  --port=PORT    指定端口号 (默认: 8000)');
    console.log('  --help, -h     显示帮助信息');
    console.log('');
    console.log('示例:');
    console.log('  npm run preview');
    console.log('  npm run preview -- --port=3000');
    process.exit(0);
}

// 启动服务器
startPreviewServer(port);

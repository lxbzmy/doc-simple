const fs = require('fs');
const path = require('path');
const MarkdownIt = require('markdown-it');

// 配置 markdown-it
const md = new MarkdownIt({
  html: true,          // 启用 HTML 标签
  xhtmlOut: true,      // 使用 XHTML 输出
  breaks: true,        // 换行符转换为 <br>
  linkify: true,       // 自动识别链接
  typographer: true    // 启用智能引号和其他替换
});

// 添加插件（可选）
// md.use(require('markdown-it-anchor'));
// md.use(require('markdown-it-table-of-contents'));

function convertMarkdownToHtml(markdownFile, outputFile) {
  try {
    // 确保 target 目录存在
    const targetDir = path.dirname(outputFile);
    if (targetDir !== '.' && !fs.existsSync(targetDir)) {
      fs.mkdirSync(targetDir, { recursive: true });
    }
    
    // 读取 Markdown 文件
    const markdownContent = fs.readFileSync(markdownFile, 'utf8');
    
    // 转换为 HTML
    const htmlContent = md.render(markdownContent);
    
    // 创建完整的 HTML 页面
    const fullHtml = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Markdown 转换结果</title>
    <style>
        body {
            background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
            min-height: 100vh;
            padding: 2rem 0;
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        }
        .markdown-container {
            max-width: 800px;
            margin: 0 auto;
        }
        .markdown-content {
            padding: 2rem;
            line-height: 1.6;
        }
        pre {
            background: #f8f9fa;
            border: 1px solid #e9ecef;
            border-radius: 4px;
            padding: 1rem;
            overflow-x: auto;
            position: relative;
        }
        code {
            background: #f1f3f4;
            padding: 0.2em 0.4em;
            border-radius: 3px;
            font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace;
        }
        pre code {
            background: none;
            padding: 0;
        }
        table {
            border-collapse: collapse;
            width: 100%;
            margin: 1rem 0;
        }
        th, td {
            border: 1px solid #ddd;
            padding: 8px;
            text-align: left;
        }
        th {
            background-color: #f2f2f2;
        }
        blockquote {
            border-left: 4px solid #ddd;
            margin: 1rem 0;
            padding-left: 1rem;
            color: #666;
        }
        button {
            position: absolute;
            top: 8px;
            right: 8px;
            background: #6b7280;
            color: white;
            border: none;
            padding: 4px 8px;
            border-radius: 4px;
            font-size: 12px;
            cursor: pointer;
            transition: background-color 0.2s;
        }
        button:hover {
            background: #4b5563;
        }
    </style>
</head>
<body>
    <div class="markdown-container">
        <div class="markdown-content">
            ${htmlContent}
        </div>
    </div>
    
    <script>
        // 添加代码复制功能
        document.querySelectorAll('pre code').forEach((block) => {
            const button = document.createElement('button');
            button.textContent = '复制';
            button.onclick = () => {
                navigator.clipboard.writeText(block.textContent);
                button.textContent = '已复制!';
                setTimeout(() => button.textContent = '复制', 2000);
            };
            block.parentElement.style.position = 'relative';
            block.parentElement.appendChild(button);
        });
        
        // 平滑滚动到锚点
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    </script>
</body>
</html>`;

    // 写入输出文件
    fs.writeFileSync(outputFile, fullHtml, 'utf8');
    
    console.log(`✅ 转换完成！`);
    console.log(`📄 输入文件: ${markdownFile}`);
    console.log(`🎨 输出文件: ${outputFile}`);
    console.log(`🌐 在浏览器中打开 ${outputFile} 查看结果`);
    
  } catch (error) {
    console.error('❌ 转换过程中出现错误:', error.message);
  }
}

// 主函数
function main() {
  const args = process.argv.slice(2);
  
  // 默认文件名
  const inputFile = args[0] || 'example.md';
  const outputFile = args[1] || 'output.html';
  
  // 执行转换
  convertMarkdownToHtml(inputFile, outputFile);
}

// 运行主函数
if (require.main === module) {
  main();
}

module.exports = { convertMarkdownToHtml };

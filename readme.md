# 简单的将Markdown或Asciidoc转换成html网页的演示

1. 依赖要少
2. 临时用途

## 试验环境

1. 有网络
2. node构建环境：node 22.14.0(npm 10.9.2 )
3. 或者ubuntu 24+apt源

# 01-markdown-it

使用`markdown-it`，最终依赖项有6个。

这个工具能将Markdown格式的文本转换为HTML片段，最终输出时要自己组装头尾

工具需要在js中发起调用。

# 02-pandoc

Pandoc是一个强大的文档转换工具，支持多种输入和输出格式。

好处是ubuntu默认源中就有，能直接安装：`apt install pandoc`，依赖项也少(liblua pandoc-data)。

即便没有源也能直接下载软件包运行。
https://github.com/jgm/pandoc/releases/tag/3.8

# 03-asciidoc-simple

Asciidoc更适合用来写手册页，很多标记已经内建。

使用`@asciidoctor/core`，最终依赖有12个。

asciidoctor内置完整的html模板。

工具需要在js中发起调用。

# 04-asciidoctor

受到02方案启发，实际03也可以替换成`apt install asciidoctor`

依赖项大约有10多个（ruby, javascript-common……）


# 总结

| 方案 | 工具 | 依赖数量 | 优点 | 缺点 |
|------|------|----------|------|------|
| 01-markdown-it | node markdown-it | 6 | 简单 | 要写buildjs拼html |
| 02-pandoc | linux pandoc | 2 | 支持格式多，命令行 | 支持的md语法会和github有差异 |
| 03-asciidoc-simple | node @asciidoctor/core | 12 | 适合写手册 | 要写buildjs |
| 04-asciidoctor | linux asciidoctor | 10+ | 命令行工具，apt直接安装 | 依赖较多 |


#!/bin/bash
# My Timer GitHub 仓库创建脚本

echo "🚀 My Timer GitHub 仓库创建助手"
echo "================================"

echo "📋 当前项目状态:"
echo "   项目目录: $(pwd)"
echo "   Git 状态: $(git status --short | wc -l) 个文件"
echo "   最近提交: $(git log --oneline -1)"

echo ""
echo "🌐 创建 GitHub 仓库步骤:"
echo ""
echo "1. 访问: https://github.com/new"
echo "2. 填写信息:"
echo "   - Repository name: my-timer"
echo "   - Description: 定时器/倒计时网页应用"
echo "   - Visibility: Public (推荐)"
echo "3. 重要: 不要初始化 README、.gitignore 或 license"
echo "4. 点击 'Create repository'"

echo ""
echo "🔗 创建后你会看到两种URL:"
echo "   HTTPS: https://github.com/zzzaaa321-1/my-timer.git"
echo "   SSH: git@github.com:zzzaaa321-1/my-timer.git"

echo ""
echo "🚀 推送代码命令 (复制执行):"
echo ""
echo "# 添加远程仓库 (推荐使用SSH)"
echo "git remote add origin git@github.com:zzzaaa321-1/my-timer.git"
echo ""
echo "# 或使用 HTTPS"
echo "# git remote add origin https://github.com/zzzaaa321-1/my-timer.git"
echo ""
echo "# 推送代码"
echo "git push -u origin main"

echo ""
echo "📊 验证命令:"
echo "git remote -v"
echo "git log --oneline --graph --all"

echo ""
echo "🌍 在线访问:"
echo "创建后访问: https://github.com/zzzaaa321-1/my-timer"
echo ""
echo "启用 GitHub Pages (免费托管):"
echo "1. 仓库 Settings → Pages"
echo "2. Source: main branch"
echo "3. Folder: / (root)"
echo "4. 访问: https://zzzaaa321-1.github.io/my-timer/"

echo ""
echo "💡 提示:"
echo "- 你已经成功配置 SSH 密钥，推荐使用 SSH URL"
echo "- 如果遇到权限问题，确保使用正确的用户名: zzzaaa321-1"
echo "- 详细指南查看: README.md"

echo ""
read -p "是否要现在打开 GitHub 创建页面? (y/n): " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    echo "正在打开浏览器..."
    open "https://github.com/new"
fi

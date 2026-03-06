#!/bin/bash
# My Timer GitHub Pages 快速启用脚本

echo "🌐 My Timer GitHub Pages 启用助手"
echo "================================="

echo "📋 当前状态:"
echo "   仓库: https://github.com/zzzaaa321-1/my-timer"
echo "   分支: main"
echo "   文件: 6个文件已推送"

echo ""
echo "🚀 启用 GitHub Pages 步骤:"
echo ""
echo "1. 访问: https://github.com/zzzaaa321-1/my-timer/settings/pages"
echo "2. 配置:"
echo "   - Source: Deploy from a branch"
echo "   - Branch: main"
echo "   - Folder: / (root)"
echo "3. 点击: Save"
echo ""
echo "⏱️ 等待约1-2分钟部署完成"
echo ""
echo "🌍 部署后访问:"
echo "   https://zzzaaa321-1.github.io/my-timer/"
echo ""
echo "📱 测试功能:"
echo "   - 倒计时/正计时切换"
echo "   - 主题切换"
echo "   - 声音提醒"
echo "   - 响应式设计"

echo ""
read -p "是否要现在打开 Pages 设置页面? (y/n): " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    echo "正在打开 GitHub Pages 设置..."
    open "https://github.com/zzzaaa321-1/my-timer/settings/pages"
fi

echo ""
echo "💡 提示:"
echo "- 部署完成后，网站会自动更新"
echo "- 每次推送代码后会自动重新部署"
echo "- 免费 HTTPS 证书自动提供"
echo "- 全球 CDN 加速"

echo ""
echo "📊 验证命令:"
echo "curl -I https://zzzaaa321-1.github.io/my-timer/"
echo "# 应该返回 HTTP 200"

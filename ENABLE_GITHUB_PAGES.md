# 🌐 启用 GitHub Pages 指南

## 什么是 GitHub Pages？
GitHub Pages 是 GitHub 提供的免费静态网站托管服务。启用后，你的 My Timer 应用将可以通过一个公开的 URL 访问。

## 启用步骤

### 方法 1: 通过 GitHub 网站启用（推荐）

1. **访问仓库设置**
   - 打开: https://github.com/zzzaaa321-1/my-timer
   - 点击顶部 "Settings" 标签

2. **进入 Pages 设置**
   - 左侧菜单找到 "Pages"
   - 或直接访问: https://github.com/zzzaaa321-1/my-timer/settings/pages

3. **配置部署源**
   ```
   Source: Deploy from a branch
   Branch: main
   Folder: / (root)
   ```

4. **保存**
   - 点击 "Save"
   - 等待部署完成（约1-2分钟）

5. **访问你的网站**
   - 部署完成后，访问: https://zzzaaa321-1.github.io/my-timer/
   - 或查看 Settings → Pages 顶部的链接

### 方法 2: 使用 GitHub CLI 启用

```bash
# 安装 GitHub CLI（如果未安装）
brew install gh

# 登录
gh auth login

# 启用 Pages
gh api \
  --method POST \
  -H "Accept: application/vnd.github.v3+json" \
  /repos/zzzaaa321-1/my-timer/pages \
  -f source@='{"branch":"main","path":"/"}'
```

### 方法 3: 使用 GitHub API 启用

```bash
# 需要个人访问令牌
GITHUB_TOKEN="你的令牌"

curl -X POST \
  -H "Authorization: token $GITHUB_TOKEN" \
  -H "Accept: application/vnd.github.v3+json" \
  https://api.github.com/repos/zzzaaa321-1/my-timer/pages \
  -d '{
    "source": {
      "branch": "main",
      "path": "/"
    }
  }'
```

## 验证部署

### 检查部署状态
1. 访问: https://github.com/zzzaaa321-1/my-timer/actions
2. 查看 "pages-build-deployment" 工作流状态

### 测试网站
```bash
# 检查网站是否可访问
curl -I https://zzzaaa321-1.github.io/my-timer/

# 应该返回 HTTP 200
```

## 自定义域名（可选）

### 添加自定义域名
1. Settings → Pages → Custom domain
2. 输入你的域名（如: timer.yourdomain.com）
3. 按照提示配置 DNS

### 启用 HTTPS
- GitHub Pages 自动提供免费的 SSL 证书
- 启用自定义域名后会自动配置

## 更新网站

### 自动更新
每次推送到 `main` 分支后，GitHub Pages 会自动重新部署。

### 手动触发部署
```bash
# 推送更新
git add .
git commit -m "更新描述"
git push

# 等待约1分钟自动部署
```

## 网站功能

### 访问方式
1. **GitHub Pages URL**: https://zzzaaa321-1.github.io/my-timer/
2. **仓库页面**: https://github.com/zzzaaa321-1/my-timer
3. **直接文件**: https://zzzaaa321-1.github.io/my-timer/index.html

### 功能验证
启用后测试:
- [ ] 页面正常加载
- [ ] 计时器功能正常工作
- [ ] 主题切换有效
- [ ] 响应式设计适配不同设备

## 故障排除

### 问题: 404 错误
```bash
# 检查部署状态
curl -I https://zzzaaa321-1.github.io/my-timer/

# 如果返回404:
# 1. 确认 Pages 已启用
# 2. 等待几分钟再试
# 3. 检查仓库是否有 index.html
```

### 问题: 部署失败
1. 检查 Actions 标签中的错误信息
2. 确保 `index.html` 在根目录
3. 检查文件权限

### 问题: 样式/脚本不加载
1. 检查控制台错误 (F12 → Console)
2. 确保 CSS/JS 文件路径正确
3. 清除浏览器缓存

## 高级配置

### 使用自定义构建
如果需要构建步骤（如 TypeScript 编译）:
1. 创建 `.github/workflows/deploy.yml`
2. 配置构建脚本
3. 输出到 `docs/` 或 `dist/` 文件夹
4. 设置 Pages 源为构建输出目录

### 环境变量
GitHub Pages 是静态托管，不支持服务器端环境变量。
客户端环境变量可通过 JavaScript 管理。

## 性能优化

### 建议
1. **压缩资源**: 确保 CSS/JS 文件已压缩
2. **缓存策略**: 利用浏览器缓存
3. **CDN**: GitHub Pages 使用全球 CDN
4. **图片优化**: 压缩图片资源

### 监控
1. **访问统计**: GitHub 不提供，可集成 Google Analytics
2. **性能监测**: 使用 Lighthouse 测试
3. **错误跟踪**: 集成 Sentry 或类似服务

## 安全考虑

### 注意事项
1. **公开访问**: GitHub Pages 网站是公开的
2. **API 密钥**: 不要在客户端代码中硬编码敏感信息
3. **内容审核**: 确保内容符合 GitHub 服务条款

### 最佳实践
- 定期更新依赖
- 使用 HTTPS
- 实施 CSP（内容安全策略）
- 验证用户输入（如果收集）

## 下一步

### 立即行动
1. **启用 Pages**: Settings → Pages → 选择 main branch
2. **测试网站**: 访问生成的 URL
3. **分享链接**: 与朋友分享你的定时器应用

### 长期计划
1. **添加功能**: 更多计时器模式、主题等
2. **收集反馈**: 通过 GitHub Issues
3. **优化体验**: 基于用户反馈改进

## 支持

- GitHub Pages 文档: https://docs.github.com/en/pages
- 社区支持: GitHub Discussions
- 问题报告: GitHub Issues

---

启用 GitHub Pages 后，你的 My Timer 应用将拥有一个永久的在线地址！
现在就去启用吧！ 🚀

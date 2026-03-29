#!/bin/bash
# 每日新闻自动部署脚本
# 功能：抓取新闻 → 生成 HTML → Git 提交 → 推送 Gitee

cd "$(dirname "$0")/.."

echo "🦞 开始更新每日新闻..."

# 1. 运行新闻抓取脚本
node scripts/fetch-news.js

if [ $? -ne 0 ]; then
    echo "❌ 新闻抓取失败"
    exit 1
fi

# 2. Git 提交
git add index.html
git commit -m "📰 更新 $(date +%Y-%m-%d)"

if [ $? -ne 0 ]; then
    echo "⚠️ 没有新变化或提交失败"
fi

# 3. 推送到 Gitee
git push origin main

if [ $? -eq 0 ]; then
    echo "✅ 部署成功！"
    echo "📱 访问地址：https://你的用户名.gitee.io/daily-news/"
else
    echo "❌ 推送失败，请检查 Git 配置"
    exit 1
fi

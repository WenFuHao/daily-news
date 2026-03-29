# 每日新闻自动部署脚本 (PowerShell 版本)
# 功能：抓取新闻 → 生成 HTML → Git 提交 → 推送 Gitee

$ErrorActionPreference = "Stop"
$projectDir = "C:\Users\W\.openclaw\workspace\daily-news"

Write-Host "🦞 开始更新每日新闻..." -ForegroundColor Cyan

# 1. 切换到项目目录
Set-Location $projectDir

# 2. 运行新闻抓取脚本
Write-Host "📰 抓取新闻..." -ForegroundColor Yellow
node scripts/fetch-news.js

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ 新闻抓取失败" -ForegroundColor Red
    exit 1
}

# 3. Git 提交
Write-Host "💾 提交更改..." -ForegroundColor Yellow
$date = Get-Date -Format "yyyy-MM-dd"
git add index.html
git commit -m "📰 更新 $date"

if ($LASTEXITCODE -ne 0) {
    Write-Host "⚠️ 没有新变化或提交失败" -ForegroundColor Yellow
}

# 4. 推送到 Gitee
Write-Host "🚀 推送到 Gitee..." -ForegroundColor Yellow
git push origin main

if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ 部署成功！" -ForegroundColor Green
    Write-Host "📱 访问地址：https://你的用户名.gitee.io/daily-news/" -ForegroundColor Green
} else {
    Write-Host "❌ 推送失败，请检查 Git 配置" -ForegroundColor Red
    exit 1
}

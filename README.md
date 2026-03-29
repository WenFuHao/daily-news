# 📰 每日新闻 - 文同学的专属信息站

🦞 由小龙虾助手自动整理更新

## 项目说明

自动抓取科技/AI、短剧行业、副业创业三大领域的核心新闻，每天早 8 点更新，一句话总结每条新闻，拒绝标题党和垃圾信息。

**特色：**
- ✅ 每条新闻附原文链接，可查看详情
- ✅ 免责声明，合规使用
- ✅ 手机适配，随时随地查看

## 覆盖领域

### 🖥️ 科技/AI
- AI 大模型、芯片算力、互联网大厂动态
- AI 工具、AIGC 应用、AI 商业化落地
- 本地大模型部署、AI 创业项目

### 🎬 短剧行业
- 微短剧政策、备案、版权
- 短剧分销、投流、分账规则
- 平台政策、爆款趋势

### 💰 副业/创业
- 副业赚钱项目、轻资产创业
- AI 变现、短剧变现
- 低成本项目、信息差项目、合规赚钱玩法

## 部署到 Gitee Pages

### 步骤 1: 创建 Gitee 仓库
1. 访问 https://gitee.com
2. 创建新仓库，命名如 `daily-news`
3. 设为公开仓库（Pages 功能需要）

### 步骤 2: 推送代码
```bash
cd C:\Users\W\.openclaw\workspace\daily-news
git init
git remote add origin https://gitee.com/你的用户名/daily-news.git
git add .
git commit -m "初始提交 - 每日新闻站"
git push -u origin main
```

### 步骤 3: 开启 Gitee Pages
1. 进入仓库 → 管理 → Gitee Pages
2. 选择分支：`main`
3. 点击「启动」
4. 获得访问地址：`https://你的用户名.gitee.io/daily-news/`

### 步骤 4: 后续更新
每天运行更新脚本后推送：
```bash
node scripts/fetch-news.js
git add index.html
git commit -m "更新 $(date +%Y-%m-%d)"
git push
```

## 定时任务

已配置 OpenClaw Cron，每天早 8 点自动：
1. 运行新闻抓取脚本
2. 生成最新 HTML
3. 自动提交到 Gitee

## 文件结构

```
daily-news/
├── index.html          # 新闻页面（自动生成）
├── assets/
│   └── style.css       # 样式文件
├── scripts/
│   └── fetch-news.js   # 新闻抓取脚本
├── archive/            # 历史归档（可选）
└── README.md           # 说明文档
```

## 手机访问

部署后，在手机上访问：
```
https://你的用户名.gitee.io/daily-news/
```

建议添加到手机浏览器书签，方便每天查看。

---

🦞 小龙虾助手 | 自动整理 · 拒绝标题党 · 只讲核心

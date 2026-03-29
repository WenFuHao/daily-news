# 🚀 Gitee 部署指南

## 第一步：创建 Gitee 仓库

1. 访问 https://gitee.com
2. 登录你的账号
3. 点击右上角 `+` → `新建仓库`
4. 填写信息：
   - 仓库名称：`daily-news`
   - 仓库介绍：`每日新闻聚合站`
   - 可见性：**公开**（Pages 功能需要）
   - 初始化选项：不勾选任何选项（我们要推送现有代码）
5. 点击「创建」

## 第二步：配置 Git

### 2.1 安装 Git（如果还没装）
下载地址：https://git-scm.com/download/win

### 2.2 配置用户信息
```bash
git config --global user.name "你的 Gitee 用户名"
git config --global user.email "你的 Gitee 邮箱"
```

### 2.3 生成 SSH 密钥（推荐）
```bash
ssh-keygen -t ed25519 -C "你的 Gitee 邮箱"
```
按回车接受默认位置，设置一个密码（或留空）。

### 2.4 添加 SSH 密钥到 Gitee
1. 查看公钥内容：
   ```bash
   cat ~/.ssh/id_ed25519.pub
   ```
   或 Windows PowerShell：
   ```powershell
   Get-Content ~\.ssh\id_ed25519.pub
   ```
2. 复制全部内容
3. 访问 https://gitee.com/profile/sshkeys
4. 点击「添加公钥」，粘贴内容，确定

### 2.5 测试连接
```bash
ssh -T git@gitee.com
```
看到 `Welcome to Gitee!` 表示成功。

## 第三步：推送代码到 Gitee

```bash
# 进入项目目录
cd C:\Users\W\.openclaw\workspace\daily-news

# 初始化 Git
git init

# 添加远程仓库（替换为你的用户名）
git remote add origin git@gitee.com:你的用户名/daily-news.git

# 提交所有文件
git add .
git commit -m "🦞 初始提交 - 每日新闻站"

# 推送到 Gitee
git push -u origin main
```

## 第四步：开启 Gitee Pages

1. 进入你的仓库页面：https://gitee.com/你的用户名/daily-news
2. 点击顶部导航栏的「管理」
3. 左侧菜单选择「Gitee Pages」
4. 配置：
   - 分支：`main`
   - 路径：留空（默认根目录）
5. 点击「启动」
6. 等待几秒，显示访问地址：
   ```
   https://你的用户名.gitee.io/daily-news/
   ```

## 第五步：手机访问

在手机上打开浏览器，访问：
```
https://你的用户名.gitee.io/daily-news/
```

**建议：** 添加到书签，方便每天查看！

## 后续自动更新

已配置定时任务，每天早 8 点自动：
1. 抓取最新新闻
2. 生成 HTML 页面
3. 提交并推送到 Gitee
4. Gitee Pages 自动更新

**手动更新（如果需要）：**
```bash
cd C:\Users\W\.openclaw\workspace\daily-news
node scripts/fetch-news.js
git add index.html
git commit -m "📰 手动更新"
git push
```

## 常见问题

### Q: 推送失败，提示权限错误
A: 检查 SSH 密钥是否正确配置，或改用 HTTPS 方式：
```bash
git remote set-url origin https://gitee.com/你的用户名/daily-news.git
```

### Q: Pages 页面不更新
A: Gitee Pages 有 1-2 分钟延迟，耐心等待。或进入仓库管理→Gitee Pages，点击「重新构建」。

### Q: 想修改推送时间
A: 联系小龙虾助手调整 Cron 配置。

---

🦞 有问题随时找我！

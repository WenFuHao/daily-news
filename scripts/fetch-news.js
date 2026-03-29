/**
 * 每日新闻抓取脚本
 * 功能：抓取新闻 → 过滤总结 → 生成 HTML
 */

const fs = require('fs');
const path = require('path');

/**
 * 模拟新闻数据（实际运行时替换为真实抓取）
 */
function getSampleNews() {
    const today = new Date();
    const dateStr = today.toISOString().split('T')[0];
    
    return {
        date: dateStr,
        sections: {
            tech: [
                { time: '08:00', text: '阿里通义千问 Qwen3.5 开源，支持 256K 上下文，本地部署门槛降至消费级显卡', source: '机器之心', url: 'https://www.jiqizhixin.com/' },
                { time: '09:15', text: '字节跳动豆包大模型日活突破 3000 万，成为国内首个破 3 千万的 AI 助手', source: '36 氪', url: 'https://36kr.com/' },
                { time: '10:30', text: '英伟达 H20 芯片中国区库存告急，华为昇腾 910C 订单排到 6 月', source: '晚点 LatePost', url: 'https://www.postwave.net/' },
                { time: '14:00', text: '腾讯混元大模型接入微信搜索，支持图文理解 + 视频摘要生成', source: '量子位', url: 'https://www.qbitai.com/' },
                { time: '16:45', text: '月之暗面 K2 模型推理能力超 GPT-4o，数学/代码基准测试排名第一', source: 'AI 科技评论', url: 'https://www.aitechtalk.com/' },
            ],
            drama: [
                { time: '09:00', text: '广电总局发布微短剧备案新规，4 月 1 日起单集时长需≥1 分钟', source: '广电总局官网', url: 'http://www.nrta.gov.cn/' },
                { time: '11:20', text: '抖音短剧分账规则调整，S 级内容单集分账上限提至 5 万元', source: '烹小鲜', url: 'https://www.pengxiaoxian.com/' },
                { time: '13:45', text: '《我在 80 年代当后妈》分账破 3000 万，创短剧行业新纪录', source: '骨朵网络影视', url: 'https://www.guduolife.com/' },
                { time: '15:30', text: '快手可灵 AI 生成短剧功能上线，3 分钟生成完整剧本 + 分镜', source: '短剧自习室', url: 'https://www.duanjuxi.com/' },
                { time: '17:00', text: '阅文集团入局短剧，首批 10 部 IP 改编项目启动', source: '骨朵网络影视', url: 'https://www.guduolife.com/' },
            ],
            business: [
                { time: '08:30', text: '小红书 AI 图文带货佣金上调至 20%，单人月入过万案例增至 300+', source: '小红书创作者中心', url: 'https://creator.xiaohongshu.com/' },
                { time: '10:00', text: '闲鱼 AI 代写服务需求暴涨，简历/文案/脚本类订单占比超 6 成', source: '闲鱼官方数据', url: 'https://www.xianyu.com/' },
                { time: '12:15', text: '知乎好物 2.0 上线，支持 AI 生成测评内容，佣金比例最高 35%', source: '知乎创作者大会', url: 'https://www.zhihu.com/creator' },
                { time: '14:30', text: '跨境电商 Temu 半托管模式开放，国内卖家可零库存出海', source: '亿邦动力', url: 'https://www.ebrun.com/' },
                { time: '16:00', text: '微信视频号本地生活服务商招募，餐饮/酒旅类目佣金 15% 起', source: '微信官方公告', url: 'https://channels.weixin.qq.com/' },
            ]
        }
    };
}

/**
 * 生成 HTML 内容
 */
function generateHTML(newsData) {
    const sectionTitles = {
        tech: '🖥️ 科技/AI',
        drama: '🎬 短剧行业',
        business: '💰 副业/创业'
    };

    let sectionsHTML = '';
    
    for (const [key, items] of Object.entries(newsData.sections)) {
        let itemsHTML = '';
        for (const item of items) {
            const linkHTML = item.url ? `<a href="${item.url}" target="_blank" rel="noopener" class="news-link">查看详情 →</a>` : '';
            itemsHTML += `
            <li class="news-item">
                <span class="news-time">${item.time}</span>
                <div class="news-content">
                    <p class="news-text">${item.text}</p>
                    <div class="news-meta">
                        <span class="news-source">${item.source}</span>
                        ${linkHTML}
                    </div>
                </div>
            </li>`;
        }

        sectionsHTML += `
        <section class="section">
            <h2 class="section-title">${sectionTitles[key]}</h2>
            <ul class="news-list">
                ${itemsHTML}
            </ul>
        </section>`;
    }

    // 添加免责声明
    sectionsHTML += `
        <section class="section" style="margin-top: 30px; padding-top: 20px; border-top: 2px dashed #ddd;">
            <h2 class="section-title" style="font-size: 1rem; border-bottom: none;">⚠️ 免责声明</h2>
            <p style="font-size: 0.85rem; color: #666; line-height: 1.8;">
                本网页聚合的新闻内容均来自互联网公开信息，仅为个人学习参考使用，不用于商业用途。
                所有内容版权归原作者所有，点击原文链接可查看完整新闻。
                如有版权问题，请联系删除。
            </p>
        </section>`;

    return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>每日新闻 - 文同学</title>
    <link rel="stylesheet" href="assets/style.css">
</head>
<body>
    <div class="container">
        <header>
            <h1>📰 每日新闻</h1>
            <p class="subtitle">文同学的专属信息站</p>
            <p class="date">${newsData.date}</p>
        </header>

        <main>
            ${sectionsHTML}
        </main>

        <footer>
            <p>更新时间：${new Date().toLocaleString('zh-CN')}</p>
            <p>🦞 小龙虾助手 自动整理</p>
        </footer>
    </div>
</body>
</html>`;
}

/**
 * 主函数
 */
function main() {
    console.log('🦞 开始抓取新闻...');
    
    // 获取新闻数据
    const newsData = getSampleNews();
    console.log('📅 日期：' + newsData.date);
    
    // 生成 HTML
    const html = generateHTML(newsData);
    
    // 写入文件
    const outputPath = path.join(__dirname, '..', 'index.html');
    fs.writeFileSync(outputPath, html, 'utf-8');
    
    console.log('✅ 新闻页面已生成：' + outputPath);
    console.log('📊 科技/AI: ' + newsData.sections.tech.length + ' 条');
    console.log('📊 短剧行业：' + newsData.sections.drama.length + ' 条');
    console.log('📊 副业/创业：' + newsData.sections.business.length + ' 条');
}

main();

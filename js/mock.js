// 将 mockData 添加到全局作用域
window.mockData = [
  {
    title: "摘星测试环境",
    children: [
      {
        title: "业务前台(web)",
        path: "https://zxfz.zxaigc.com",
        icon: ''
      },
      {
        title: "管理后台(admin)",
        path: "https://dev.admin.zxaigc.com",
      },
      {
        title: "CRM",
        path: "https://dev.agent.zxaigc.com",
      },
      {
        title: "矩阵",
        path: "https://dev.matrix.zxaigc.com",
      },
      {
        title: "GEO搜荐",
        path: "https://dev.sj.zxaigc.com",
      },
      {
        title: "GEO",
        path: "https://dev.geo.zxaigc.com",
      },
      {
        title: "SORA",
        path: "https://dev.sora.zxaigc.com",
      },
    ],
  },
  {
    title: "摘星正式环境",
    children: [
      {
        title: "业务前台(web)",
        path: "https://www.zxaigc.com",
      },
      {
        title: "管理后台(admin)",
        path: "https://admin.zxaigc.com",
      },
      {
        title: "CRM",
        path: "https://agent.zxaigc.com",
      },
      {
        title: "矩阵",
        path: "https://prod.matrix.zxaigc.com",
      },
      {
        title: "GEO搜荐",
        path: "https://sj.zxaigc.com",
      },
      {
        title: "GEO",
        path: "https://geo.zxaigc.com",
      },
      {
        title: "SORA",
        path: "https://sora.zxaigc.com",
      },
    ],
  },
  {
    title: "云视测试环境",
    children: [
      {
        title: "业务前台(web)",
        path: "https://dev.yunshi.zxaigc.com",
      },
      {
        title: "管理后台(admin)",
        path: "https://dev.yunshi.admin.zxaigc.com",
      },
      {
        title: "CRM",
        path: "https://aiagent.yunshiyouke.com.cn",
      },
      {
        title: "矩阵",
        path: "https://dev.yunshi.matrix.zxaigc.com",
      },
      {
        title: "GEO搜荐",
        path: "https://dev.sj.yunshiyouke.com.cn",
      },
      {
        title: "GEO",
        path: "https://dev.aigeo.yunshiyouke.com.cn/login",
      },
    ],
  },
  {
    title: "云视正式环境",
    children: [
      {
        title: "业务前台(web)",
        path: "https://ai.yunshiyouke.com.cn",
      },
      {
        title: "管理后台(admin)",
        path: "https://ad.yunshiyouke.com.cn",
      },
      {
        title: "CRM",
        path: "https://ag.yunshiyouke.com.cn",
      },
      {
        title: "矩阵",
        path: "https://matrix.yunshiyouke.com.cn",
      },
      {
        title: "GEO搜荐",
        path: "https://sj.yunshiyouke.com.cn",
      },
      {
        title: "GEO",
        path: "https://aigeo.yunshiyouke.com.cn/login",
      },
    ],
  },
];

// 如果定义了 renderMenuCards 函数，则自动执行
if (typeof renderMenuCards === 'function') {
  renderMenuCards();
}

/**
 * 渲染左侧滚动内容区域
 */
function renderScrollContent() {
  const scrollContent = document.getElementById('scrollcontent');
  if (!scrollContent) return;

  // 清空现有内容，保留第一个子元素（如果有）
  while (scrollContent.firstChild) {
    scrollContent.removeChild(scrollContent.firstChild);
  }

  // 添加固定的第一个菜单项
  const fixedItems = [
    {
      title: "云效",
      url: "https://codeup.aliyun.com/",
      icon: "./images/code.svg"
    },
    {
      title: "jenkins",
      url: "http://117.64.184.14:8080/",
      icon: "./images/jenkins.svg"
    },
    {
      title: "云视万象",
      url: "https://wanxiang.yunshiyouke.com.cn/",
      icon: "./images/zhaxing-ai.png"
    },
    {
      title: "DeepSeek",
      url: "https://chat.deepseek.com/",
      icon: "./images/deepseek.png"
    },
    {
      title: "Apifox",
      url: "apifox://",
      icon: "./images/apifox.webp",
      onClick: "window.open('apifox://', '_self'); window.open('https://www.apifox.cn/', '_blank'); return false;"
    },
    {
      title: '系统问题汇总',
      icon: "./images/bug.png",
      url: 'https://ai.feishu.cn/base/T3kJb9uAsaZozVsCCmIca2Dtnld?table=tblaz43h98sunRgp&view=vew1QUJFAX',
    }
  ];

  // 添加固定菜单项
  fixedItems.forEach(item => {
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.href = item.url;
    a.target = "_blank";
    
    if (item.onClick) {
      a.setAttribute('onclick', item.onClick);
    }
    
    if (item.title === 'Apifox') {
      a.title = '打开 APIFOX 桌面应用';
    }

    const img = document.createElement('img');
    img.src = item.icon;
    img.alt = '';
    img.height = 14;
    img.width = 14;
    img.style.marginRight = '20px';
    
    a.appendChild(img);
    a.appendChild(document.createTextNode(item.title));
    li.appendChild(a);
    scrollContent.appendChild(li);
  });

  // 添加从 mockData 生成的菜单项
//   if (window.mockData && Array.isArray(window.mockData)) {
//     window.mockData.forEach(category => {
//       // 为每个分类创建一个分组标题
//       const headerLi = document.createElement('li');
//       headerLi.className = 'menu-header';
//       headerLi.textContent = category.title;
//       scrollContent.appendChild(headerLi);

//       // 添加该分类下的所有子项
//       if (category.children && category.children.length > 0) {
//         category.children.forEach(child => {
//           const li = document.createElement('li');
//           const a = document.createElement('a');
//           a.href = child.path;
//           a.target = "_blank";
          
//           // 使用默认图标或自定义图标
//           const iconUrl = child.icon || './images/link.svg';
          
//           const img = document.createElement('img');
//           img.src = iconUrl;
//           img.alt = '';
//           img.height = 14;
//           img.width = 14;
//           img.style.marginRight = '20px';
          
//           a.appendChild(img);
//           a.appendChild(document.createTextNode(child.title));
//           li.appendChild(a);
//           scrollContent.appendChild(li);
//         });
//       }
//     });
//   }
}

// 当页面加载完成后执行渲染
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', renderScrollContent);
} else {
  renderScrollContent();
}

// 导出函数，以便其他脚本可以调用
window.renderScrollContent = renderScrollContent;

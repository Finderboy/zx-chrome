// 渲染菜单卡片
function renderMenuCards() {
  const contentBox = document.getElementById('content-box');
  if (!contentBox) return;

  // 清空现有内容
  contentBox.innerHTML = '';

  // 为每个分类创建卡片
  // 使用全局变量 mockData
  if (!window.mockData) {
    console.error('未找到 mockData 数据');
    return;
  }
  
  window.mockData.forEach(category => {
    // 创建分类容器
    const categoryElement = document.createElement('div');
    categoryElement.className = 'menu-category';
    
    // 创建分类标题
    const categoryTitle = document.createElement('h2');
    categoryTitle.className = 'category-title';
    categoryTitle.textContent = category.title;
    categoryElement.appendChild(categoryTitle);
    
    // 创建卡片容器
    const cardsContainer = document.createElement('div');
    cardsContainer.className = 'card-container';
    
    // 为每个子项创建卡片
    category.children.forEach(item => {
      const card = document.createElement('a');
      card.className = 'menu-card';
      card.href = item.path;
      card.target = '_blank';
      
      const cardTitle = document.createElement('div');
      cardTitle.className = 'card-title';
      cardTitle.textContent = item.title;
      
      const cardUrl = document.createElement('div');
      cardUrl.className = 'card-url';
      cardUrl.textContent = new URL(item.path).hostname;
      
      card.appendChild(cardTitle);
      card.appendChild(cardUrl);
      cardsContainer.appendChild(card);
    });
    
    categoryElement.appendChild(cardsContainer);
    contentBox.appendChild(categoryElement);
  });
}

// 添加样式
function addStyles() {
  const style = document.createElement('style');
  style.textContent = `
    #content-box {
      height: calc(100vh - 150px); /* 根据实际布局调整高度 */
      overflow-y: auto;
      padding: 15px 0;
      margin: 0 -15px;
      padding: 0 15px;
    }
    
    /* 自定义滚动条 */
    #content-box::-webkit-scrollbar {
      width: 6px;
    }
    
    #content-box::-webkit-scrollbar-track {
      background: #f1f1f1;
      border-radius: 3px;
    }
    
    #content-box::-webkit-scrollbar-thumb {
      background: #c1c1c1;
      border-radius: 3px;
    }
    
    #content-box::-webkit-scrollbar-thumb:hover {
      background: #a8a8a8;
    }
    
    .menu-category {
      margin-bottom: 20px;
      background: white;
      border-radius: 8px;
      padding: 20px;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
    }
    
    .category-title {
      font-size: 20px;
      color: rgb(54, 98, 236);
      margin: 0 0 20px 0;
      padding-bottom: 10px;
      border-bottom: 1px solid #eee;
    }
    
    .card-container {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
      gap: 15px;
    }
    
    .menu-card {
      display: block;
      background: linear-gradient(135deg, rgba(255, 255, 255, 0.8) 0%, rgba(255, 255, 255, 0.9) 100%);
      backdrop-filter: blur(8px);
      border-radius: 10px;
      padding: 18px 20px;
      text-decoration: none;
      color: #2c3e50;
      border: 1px solid rgba(22, 93, 255, 0.1);
      transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
      position: relative;
      overflow: hidden;
    }
    
    .menu-card::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 3px;
      background: linear-gradient(90deg, #5e72e4, #825ee4);
      opacity: 0.8;
      transition: all 0.3s ease;
    }
    
    .menu-card:hover {
      transform: translateY(-3px);
      box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
      border-color: rgba(22, 93, 255, 0.2);
    }
    
    .menu-card:hover::before {
      height: 4px;
      opacity: 1;
    }
    
    .menu-card .card-title {
      font-size: 16px;
      font-weight: 600;
      margin-bottom: 8px;
      color: #2c3e50;
      display: flex;
      align-items: center;
    }
    
    .menu-card .card-title img {
      margin-right: 10px;
      width: 20px;
      height: 20px;
      object-fit: contain;
    }
    
    .menu-card .card-description {
      font-size: 13px;
      color: #6c757d;
      line-height: 1.5;
      margin: 0;
    }
    
    .card-title {
      font-weight: 500;
      margin-bottom: 5px;
      font-size: 16px;
    }
    
    .card-url {
      font-size: 12px;
      color: #666;
      word-break: break-all;
    }
    
    @media (max-width: 768px) {
      .card-container {
        grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
      }
    }
    
    @media (max-width: 480px) {
      .card-container {
        grid-template-columns: 1fr;
      }
    }
  `;
  document.head.appendChild(style);
}

// 初始化
function init() {
  addStyles();
  renderMenuCards();
}

// 当DOM加载完成后执行
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

// 将 renderMenuCards 添加到全局作用域
window.renderMenuCards = renderMenuCards;

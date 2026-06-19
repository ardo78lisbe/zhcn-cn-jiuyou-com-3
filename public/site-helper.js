(function () {
  'use strict';

  const CONFIG = {
    siteUrl: 'https://zhcn-cn-jiuyou.com',
    keyword: '九游',
    cardTitle: '欢迎访问 ',
    cardDescription: '这里为您提供丰富的游戏资讯与社区互动。',
    badgeLabel: '热门关键词',
    badgeColor: '#e74c3c',
    badgeTextColor: '#ffffff',
    tips: [
      '使用 Ctrl+D 收藏本页，方便快速访问。',
      '建议使用最新版 Chrome、Firefox 或 Edge 浏览器。',
      '部分功能需要启用 JavaScript 才能正常使用。'
    ],
    cardWidth: '320px',
    cardBorderRadius: '12px'
  };

  const elements = {
    card: null,
    badge: null,
    tipIndex: 0
  };

  function buildCard() {
    const div = document.createElement('div');
    div.style.cssText = [
      'position: fixed',
      'bottom: 20px',
      'right: 20px',
      'width: ' + CONFIG.cardWidth,
      'background: #ffffff',
      'border: 1px solid #e0e0e0',
      'border-radius: ' + CONFIG.cardBorderRadius,
      'box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1)',
      'padding: 16px',
      'z-index: 9999',
      'font-family: system-ui, -apple-system, sans-serif',
      'font-size: 14px',
      'color: #333',
      'line-height: 1.5',
      'transition: opacity 0.3s ease'
    ].join(';');

    const title = document.createElement('h3');
    title.textContent = CONFIG.cardTitle + CONFIG.keyword;
    title.style.cssText = 'margin: 0 0 8px; font-size: 18px; color: #2c3e50;';
    div.appendChild(title);

    const desc = document.createElement('p');
    desc.textContent = CONFIG.cardDescription;
    desc.style.cssText = 'margin: 0 0 12px; color: #666;';
    div.appendChild(desc);

    const badgeContainer = document.createElement('div');
    badgeContainer.style.cssText = 'margin-bottom: 12px;';

    const badge = document.createElement('span');
    badge.textContent = CONFIG.badgeLabel + ': ' + CONFIG.keyword;
    badge.style.cssText = [
      'display: inline-block',
      'background: ' + CONFIG.badgeColor,
      'color: ' + CONFIG.badgeTextColor,
      'padding: 4px 10px',
      'border-radius: 20px',
      'font-size: 12px',
      'font-weight: 600',
      'letter-spacing: 0.5px'
    ].join(';');
    badgeContainer.appendChild(badge);
    div.appendChild(badgeContainer);
    elements.badge = badge;

    const tip = document.createElement('p');
    tip.id = 'site-helper-tip';
    tip.textContent = CONFIG.tips[0];
    tip.style.cssText = 'margin: 0; font-size: 13px; color: #888;';
    div.appendChild(tip);

    const closeBtn = document.createElement('button');
    closeBtn.textContent = '✕';
    closeBtn.style.cssText = [
      'position: absolute',
      'top: 8px',
      'right: 10px',
      'background: none',
      'border: none',
      'font-size: 18px',
      'cursor: pointer',
      'color: #aaa',
      'padding: 0 4px',
      'line-height: 1'
    ].join(';');
    closeBtn.addEventListener('click', function () {
      if (elements.card) {
        elements.card.style.opacity = '0';
        setTimeout(function () { elements.card.remove(); elements.card = null; }, 300);
      }
    });
    div.appendChild(closeBtn);

    return div;
  }

  function rotateTip() {
    if (!elements.card) return;
    const tipEl = document.getElementById('site-helper-tip');
    if (!tipEl) return;
    elements.tipIndex = (elements.tipIndex + 1) % CONFIG.tips.length;
    tipEl.textContent = CONFIG.tips[elements.tipIndex];
  }

  function init() {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', function () {
        elements.card = buildCard();
        document.body.appendChild(elements.card);
        setInterval(rotateTip, 5000);
      });
    } else {
      elements.card = buildCard();
      document.body.appendChild(elements.card);
      setInterval(rotateTip, 5000);
    }
  }

  init();
})();
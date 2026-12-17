(() => {
  'use strict';
  const key = 'portfolio-analytics-consent-v1';
  const projects = new Set(['renraku', 'sstuido', 'mini-arcade', 'cosmo']);
  let memoryChoice = null;
  const readChoice = () => {
    try { return localStorage.getItem(key) || memoryChoice; }
    catch { return memoryChoice; }
  };
  const saveChoice = choice => {
    memoryChoice = choice;
    try { localStorage.setItem(key, choice); } catch { /* Storage can be disabled. */ }
  };
  const maskInputs = root => {
    if (root.nodeType !== 1) return;
    const selector = 'input, textarea, select, [contenteditable], [data-private]';
    if (root.matches(selector)) root.setAttribute('data-clarity-mask', 'true');
    root.querySelectorAll(selector).forEach(el => el.setAttribute('data-clarity-mask', 'true'));
  };
  maskInputs(document.documentElement);
  new MutationObserver(records => records.forEach(record => record.addedNodes.forEach(maskInputs)))
    .observe(document.documentElement, { childList: true, subtree: true });

  function start() {
    if (window.top !== window.self || !window.startPortfolioClarity) return;
    window.startPortfolioClarity();
    if (!window.clarity) return;
    const id = new URLSearchParams(location.search).get('project');
    const project = id ? (projects.has(id) ? id : 'unknown') : 'home';
    window.clarity('set', 'portfolio_page_type', id ? 'case_study' : 'home');
    window.clarity('set', 'portfolio_project', project);
    window.clarity('event', 'portfolio_page_view');
  }
  function clearCookies() {
    const host = location.hostname;
    for (const name of ['_clck', '_clsk']) {
      document.cookie = `${name}=; Max-Age=0; path=/; SameSite=Lax`;
      document.cookie = `${name}=; Max-Age=0; path=/; domain=${host}; SameSite=Lax`;
    }
  }
  function choose(choice) {
    const wasStarted = Boolean(window.__portfolioClarityStarted);
    saveChoice(choice);
    if (choice === 'granted') {
      if (!wasStarted) start();
    } else {
      if (window.clarity) window.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'denied' });
      clearCookies();
      if (wasStarted) { location.reload(); return; }
    }
    document.querySelector('.privacy-banner')?.remove();
    document.querySelector('.privacy-dialog')?.close();
  }
  const footer = document.querySelector('footer');
  if (!footer) return;
  const controls = document.createElement('div');
  controls.className = 'privacy-controls';
  controls.innerHTML = '<a href="/privacy.html">プライバシーポリシー</a><button type="button" class="privacy-settings">アクセス解析の設定</button>';
  footer.appendChild(controls);
  const dialog = document.createElement('dialog');
  dialog.className = 'privacy-dialog';
  dialog.setAttribute('aria-labelledby', 'privacy-dialog-title');
  dialog.setAttribute('data-clarity-mask', 'true');
  dialog.innerHTML = '<h2 id="privacy-dialog-title">アクセス解析の設定</h2><p>Microsoft Clarity を使い、閲覧ページ、クリック、スクロール、滞在時間、端末情報を分析します。同意した場合のみ読み込みます。入力欄と連絡先はマスキングします。</p><p><a href="/privacy.html">プライバシーの詳細</a></p><div class="privacy-actions"><button type="button" data-choice="denied">同意しない</button><button type="button" data-choice="granted">同意する</button><button type="button" class="privacy-close">閉じる</button></div>';
  const header = document.querySelector('.site-header');
  header.after(dialog);
  const openSettings = () => {
    const banner = document.querySelector('.privacy-banner');
    if (banner) banner.hidden = true;
    if (!dialog.open) dialog.show();
  };
  dialog.addEventListener('close', () => {
    const banner = document.querySelector('.privacy-banner');
    if (banner) banner.hidden = false;
  });
  controls.querySelector('button').addEventListener('click', openSettings);
  dialog.addEventListener('click', event => {
    const choice = event.target.closest('[data-choice]')?.dataset.choice;
    if (choice) choose(choice);
    if (event.target.closest('.privacy-close')) dialog.close();
  });
  const choice = readChoice();
  if (choice === 'granted') start();
  else if (choice !== 'denied') {
    const banner = document.createElement('aside');
    banner.className = 'privacy-banner';
    banner.setAttribute('aria-label', 'アクセス解析の同意');
    banner.innerHTML = '<p>サイト改善のため、Microsoft Clarityを使用しています。</p><a class="privacy-policy-link" href="/privacy.html">プライバシーポリシー</a><div class="privacy-actions"><button type="button" data-choice="denied">同意しない</button><button type="button" data-choice="granted">同意する</button></div>';
    banner.addEventListener('click', event => {
      const selected = event.target.closest('[data-choice]')?.dataset.choice;
      if (selected) choose(selected);
    });
    header.after(banner);
  }
  if (location.hash === '#privacy-settings') openSettings();
  window.addEventListener('storage', event => {
    if (event.key === key && event.newValue !== 'granted' && window.__portfolioClarityStarted) {
      clearCookies();
      location.reload();
    }
  });
})();

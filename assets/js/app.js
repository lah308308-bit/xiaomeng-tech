(() => {
  'use strict';

  // Keep existing external bookmarks pointing to the detailed service reference.
  const guideSections = new Set(['#capability', '#quality', '#embodied', '#language', '#bases', '#faq']);
  function followGuideBookmark() {
    if (guideSections.has(location.hash)) location.replace('guide.html' + location.hash);
  }
  followGuideBookmark();
  window.addEventListener('hashchange', followGuideBookmark);

  const menuButton = document.querySelector('.nav-switch');
  const menu = document.getElementById('nav-links');
  function setMenu(open) {
    menu.classList.toggle('open', open);
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? '收起导航' : '展开导航');
  }
  menuButton.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  menu.addEventListener('click', () => setMenu(false));
  document.addEventListener('click', (event) => {
    if (!event.target.closest('.mast')) setMenu(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.classList.contains('open')) {
      setMenu(false);
      menuButton.focus();
    }
  });
  matchMedia('(min-width:721px)').addEventListener('change', () => setMenu(false));

  const overlay = document.querySelector('.hero-frame');
  const toggle = document.getElementById('annotation-switch');
  toggle.addEventListener('click', () => {
    const enabled = toggle.getAttribute('aria-pressed') !== 'true';
    toggle.setAttribute('aria-pressed', String(enabled));
    overlay.dataset.annotated = String(enabled);
  });

  const brief = document.getElementById('brief-dialog');
  const form = document.getElementById('brief-form');
  const status = document.getElementById('brief-status');
  const manualCopy = document.getElementById('manual-copy');
  document.getElementById('brief-open').addEventListener('click', (event) => {
    if (typeof brief.showModal !== 'function') return;
    event.preventDefault();
    status.textContent = '';
    manualCopy.hidden = true;
    brief.showModal();
  });
  document.getElementById('brief-close').addEventListener('click', () => brief.close());
  brief.addEventListener('click', (event) => {
    if (event.target !== brief) return;
    const rect = brief.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) brief.close();
  });
  function projectBrief() {
    const values = new FormData(form);
    const labels = {service: '服务方向', volume: '预计数据量', delivery: '期望交付时间', description: '任务说明'};
    return Object.entries(labels).map(([name, label]) => label + '：' + (values.get(name).trim() || '待沟通')).join('\n');
  }
  form.addEventListener('input', () => {
    status.textContent = '';
    manualCopy.hidden = true;
  });
  document.getElementById('brief-copy').addEventListener('click', async () => {
    const content = projectBrief();
    try {
      await navigator.clipboard.writeText(content);
      status.textContent = '已复制项目需求。';
    } catch {
      manualCopy.hidden = false;
      manualCopy.value = content;
      manualCopy.focus();
      manualCopy.select();
      status.textContent = '已选中需求内容，可以手动复制。';
    }
  });
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const subject = '项目咨询｜' + form.elements.service.value;
    const body = encodeURIComponent(projectBrief());
    status.textContent = '请在邮件应用中确认并发送。也可以复制需求后联系商务。';
    location.href = 'mailto:1132400906@qq.com?subject=' + encodeURIComponent(subject) + '&body=' + body;
  });
})();

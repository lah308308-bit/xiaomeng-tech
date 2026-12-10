(() => {
  'use strict';

  const categories = {
    all: '全部', llm: '大模型', lang: '语言', audio: '音频', vision: '视觉', embodied: '具身', vert: '垂类'
  };
  const categoryTerms = {
    llm: '大语言模型 LLM 模型训练 对齐', lang: '多语言 多语种 本地化',
    audio: '声音 语音 音频', vision: '图像 影像 视觉理解 视频',
    embodied: '具身智能 机器人 空间感知', vert: '垂直行业 专业领域'
  };
  const features = [
    { id: 9, image: 'case-vision.webp', name: '试卷切题检测', subject: '教育图像', description: '逐框核对试题边界，记录全量验收结果。' },
    { id: 27, image: 'case-hand.webp', name: '手部关键点标注', subject: '具身智能', description: '逐帧标注灵长类手部关键点，复核点位。' },
    { id: 13, image: 'case-audio.webp', name: '六种方言评测', subject: '语言评测', description: '覆盖粤语、四川话、上海话等六种方言。' }
  ];
  const numberFormat = new Intl.NumberFormat('zh-CN', { maximumFractionDigits: 4 });
  const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);
  const clean = (value) => String(value ?? '').replace(/[\u202a-\u202e]/g, '').trim();
  const number = (value) => /^\d+(\.\d+)?$/.test(clean(value)) ? numberFormat.format(Number(value)) : clean(value);
  const normalize = (value) => clean(value).normalize('NFKC').toLocaleLowerCase('zh-CN');
  const percent = (value) => clean(value) && Number.isFinite(Number(value)) ? numberFormat.format(Number(value) * 100) + '%' : '';

  function volume(record) {
    const value = clean(record.volume);
    const units = clean(record.unit).split('+');
    const values = value.split('/');
    if (units.length > 1 && values.length === units.length) {
      return values.map((v, index) => number(v) + ' ' + units[index]).join(' / ');
    }
    return value ? number(units[0] === '小时' ? value.replace(/h$/i, '') : value) + ' ' + units[0] : '未列明';
  }

  function init() {
    const root = document.getElementById('case-explorer');
    if (!root || root.dataset.ready || !Array.isArray(window.XM_CASES)) return;
    root.dataset.ready = 'true';
    const cases = window.XM_CASES;
    const byId = new Map(cases.map(record => [String(record.id), record]));
    const index = new Map(cases.map(record => [record, normalize([
      record.title, record.client, record.catLabel, record.l1, record.target, record.modal, record.note,
      record.platform, record.period, categoryTerms[record.cat]
    ].join(' '))]));
    let filter = 'all';
    let shown = 5;
    let hits = [];
    let returnFocus = null;

    function featuredCard(feature) {
      const record = byId.get(String(feature.id));
      if (!record) return '';
      return `<button type="button" class="xce-feature" data-case-id="${esc(record.id)}" aria-label="查看${esc(record.client)}的${esc(feature.name)}案例">
        <span class="xce-art"><img src="assets/img/${feature.image}" alt="" width="720" height="405" loading="lazy" decoding="async"></span>
        <span class="xce-feature-content"><span class="xce-feature-client">${esc(record.client)}<span>${esc(feature.subject)}</span></span>
        <strong>${esc(feature.name)}</strong><span class="xce-feature-desc">${esc(feature.description)}</span>
        <span class="xce-feature-metric"><b>${esc(volume(record))}</b><span>项目规模</span></span></span>
      </button>`;
    }

    root.innerHTML = `<div class="xce-features">${features.map(featuredCard).join('')}</div><p class="xce-image-note">项目图片为场景示意</p>
      <div class="xce-archive">
        <div class="xce-tools"><h3>项目档案</h3><label class="xce-search"><span class="xce-lens" aria-hidden="true"></span><span class="xce-sr">搜索项目、委托方或关键词</span>
          <input type="search" placeholder="搜索项目、委托方或关键词" autocomplete="off"></label></div>
        <div class="xce-filters" role="group" aria-label="按业务类别筛选">${Object.entries(categories).map(([key, title]) =>
          `<button type="button" data-filter="${key}" aria-pressed="${key === 'all'}">${title}</button>`).join('')}</div>
        <div aria-hidden="true" class="xce-row xce-head"><span>项目名称</span><span>委托方</span><span>项目规模</span><span>验收指标</span><span></span></div>
        <ul class="xce-list" aria-label="项目检索结果"></ul>
        <div class="xce-empty" hidden><p>没有匹配的项目</p><button type="button" data-reset>清除搜索与筛选</button></div>
        <div class="xce-bottom"><span class="xce-status" role="status" aria-live="polite"></span><button type="button" class="xce-more" hidden>加载更多项目</button></div>
      </div>
      <dialog class="xce-dialog" aria-labelledby="xce-dialog-title">
        <div class="xce-dialog-wrap"><button type="button" class="xce-close" aria-label="关闭项目详情" autofocus>×</button><div class="xce-detail"></div></div>
      </dialog>`;

    const input = root.querySelector('input');
    const list = root.querySelector('.xce-list');
    const more = root.querySelector('.xce-more');
    const dialog = root.querySelector('dialog');
    const detail = root.querySelector('.xce-detail');
    const chips = Array.from(root.querySelectorAll('[data-filter]'));

    function recordRow(record) {
      return `<li><button class="xce-row xce-record" type="button" data-case-id="${esc(record.id)}">
        <span class="xce-title"><strong>${esc(record.title)}</strong><small>${esc(record.catLabel)}${record.ongoing ? ' · 在执' : ''}</small></span>
        <span class="xce-client">${esc(record.client)}</span><span class="xce-volume">${esc(volume(record))}</span>
        <span class="xce-value">${esc(record.value || '未列明')}<small>${esc(record.metric)}</small></span><span class="xce-plus" aria-hidden="true">+</span>
      </button></li>`;
    }

    function updateFooter() {
      const visible = Math.min(shown, hits.length);
      root.querySelector('.xce-status').textContent = '已显示 ' + visible + ' / ' + hits.length + ' 项';
      more.hidden = visible >= hits.length;
      root.querySelector('.xce-empty').hidden = hits.length !== 0;
    }

    function search() {
      shown = 5;
      const words = normalize(input.value).split(/\s+/).filter(Boolean);
      hits = cases.filter(record => (filter === 'all' || filter === record.cat) &&
        words.every(word => index.get(record).includes(word)));
      chips.forEach(chip => chip.setAttribute('aria-pressed', String(chip.dataset.filter === filter)));
      list.innerHTML = hits.slice(0, shown).map(recordRow).join('');
      updateFooter();
    }

    function details(record, opener) {
      returnFocus = opener;
      const fields = [
        ['标的类型', record.target], ['数据模态', record.modal], ['作业平台', record.platform],
        ['抽检比例', percent(record.rate)], ['抽样样本量', number(record.n)], ['指标分母口径', record.denom],
        ['测量时点', record.timing], ['返修轮次', record.rework], ['一次验收通过', record.firstPass],
        ['人员配置', [['标注', record.ann], ['质检', record.qc], ['项目管理', record.pm]].filter(([, n]) => clean(n)).map(([title, n]) => title + ' ' + n).join(' · ')],
        ['项目金额档', record.amount], ['备注', record.note]
      ];
      detail.innerHTML = `<p class="xce-kicker">${esc(record.catLabel)} · 项目档案</p><h3 id="xce-dialog-title">${esc(record.title)}</h3>
        <p class="xce-meta">${esc(record.client)}<span> · </span>${esc(record.period)}</p>
        <div class="xce-detail-stats"><div><small>项目规模</small><b>${esc(volume(record))}</b></div><div><small>${esc(record.metric || '验收指标')}</small><b>${esc(record.value || '未列明')}</b></div></div>
        <dl>${fields.filter(([title, value]) => title !== '备注' || clean(value)).map(([title, value]) =>
          `<div><dt>${esc(title)}</dt><dd>${esc(clean(value) || '未列明')}</dd></div>`).join('')}</dl>`;
      dialog.showModal();
      dialog.scrollTop = 0;
    }

    input.addEventListener('input', search);
    more.addEventListener('click', () => {
      const prior = shown;
      shown += 12;
      list.insertAdjacentHTML('beforeend', hits.slice(prior, shown).map(recordRow).join(''));
      updateFooter();
      list.children[prior]?.firstElementChild?.focus({ preventScroll: true });
    });
    root.addEventListener('click', event => {
      const button = event.target.closest('button');
      if (!button || !root.contains(button)) return;
      if (byId.has(button.dataset.caseId)) details(byId.get(button.dataset.caseId), button);
      if (button.hasAttribute('data-filter')) {
        filter = button.dataset.filter;
        search();
      }
      if (button.hasAttribute('data-reset')) {
        filter = 'all';
        input.value = '';
        search();
        input.focus();
      }
    });
    root.querySelector('.xce-close').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
    });
    dialog.addEventListener('close', () => { if (returnFocus?.isConnected) returnFocus.focus({ preventScroll: true }); });
    window.addEventListener('xm:cases', event => {
      filter = 'all';
      input.value = typeof event.detail?.query === 'string' ? event.detail.query : '';
      search();
      const archive = root.querySelector('.xce-archive');
      const heading = archive.querySelector('h3');
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
      archive.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    });
    search();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();

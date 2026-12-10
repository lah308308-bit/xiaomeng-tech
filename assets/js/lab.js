(() => {
  'use strict';

  const lab = document.getElementById('sample-lab');
  if (!lab || lab.dataset.ready) return;
  lab.dataset.ready = 'true';

  const modes = [
    { id: 'pose', tab: '具身动作', format: 'KEYPOINTS', title: '读懂一只手的动作', caption: '切换动作帧，观察同一关节在画面里的位置。', query: '手部' },
    { id: 'vision', tab: '多模态视觉', format: 'BOUNDING BOX', title: '给物体画出边界', caption: '选一个物体，调节标注框与物体边缘之间的留白。', query: '切题' },
    { id: 'text', tab: '语言模型', format: 'PREFERENCE', title: '判断哪条回复更合适', caption: '对照原文和指令，判断候选回复是否保留了必要信息。', query: '指令' }
  ];
  const jointNames = ['腕部', '拇指腕掌关节', '拇指掌指关节', '拇指指间关节', '拇指指尖', '食指掌指关节', '食指近端关节', '食指远端关节', '食指指尖', '中指掌指关节', '中指近端关节', '中指远端关节', '中指指尖', '无名指掌指关节', '无名指近端关节', '无名指远端关节', '无名指指尖', '小指掌指关节', '小指近端关节', '小指远端关节', '小指指尖'];
  const poses = [
    { name: '张手', points: [[259,271],[221,239],[197,215],[169,185],[151,164],[232,176],[223,121],[217,93],[211,65],[260,170],[261,110],[262,75],[263,46],[287,176],[301,124],[307,94],[312,71],[308,194],[336,160],[349,136],[362,116]] },
    { name: '捏合', points: [[259,271],[221,238],[202,210],[192,177],[202,148],[237,174],[223,126],[211,130],[205,146],[262,170],[263,112],[265,77],[267,50],[287,178],[302,127],[311,100],[317,76],[308,196],[337,164],[351,142],[363,124]] },
    { name: '收握', points: [[259,271],[224,244],[209,218],[224,198],[243,191],[234,183],[218,157],[226,178],[237,197],[259,175],[251,145],[258,168],[266,195],[284,178],[289,150],[290,172],[285,197],[305,193],[320,173],[313,189],[302,207]] }
  ];
  const fingerPaths = [[0,1,2,3,4],[0,5,6,7,8],[0,9,10,11,12],[0,13,14,15,16],[0,17,18,19,20],[5,9,13,17]];
  const objects = [
    { name: '包装盒', code: 'BOX', bounds: [100,124,131,100] },
    { name: '杯子', code: 'MUG', bounds: [266,157,87,83] },
    { name: '收纳瓶', code: 'BOTTLE', bounds: [362,89,52,111] }
  ];
  const state = { mode: 'pose', frame: 0, joint: 8, object: 0, padding: 4, boxes: true, response: '' };
  const tabIcon = {
    pose: '<path d="m3 15 5-8 5 5 7-8"/><circle cx="8" cy="7" r="2"/><circle cx="13" cy="12" r="2"/>',
    vision: '<path d="M8 4H4v4m12-4h4v4M4 16v4h4m12-4v4h-4"/><rect x="8" y="8" width="8" height="8" rx="1"/>',
    text: '<path d="M4 5h16v11H9l-5 4zM8 9h8m-8 3h5"/>'
  };
  const icon = id => '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + tabIcon[id] + '</svg>';
  const pad = n => String(n).padStart(2, '0');
  const mode = () => modes.find(item => item.id === state.mode);
  const readout = (name, value) => '<div><dt>' + name + '</dt><dd>' + value + '</dd></div>';
  const button = (key, val, title, active) => '<button type="button" data-lab-' + key + '="' + val + '" aria-pressed="' + active + '">' + title + '</button>';

  lab.innerHTML = '<div class="xml-shell"><div class="xml-bar"><div class="xml-tabs" role="tablist" aria-label="选择数据类型">' +
    modes.map(item => '<button class="xml-tab" type="button" role="tab" id="xml-tab-' + item.id + '" aria-selected="' + (item.id === state.mode) + '" tabindex="' + (item.id === state.mode ? 0 : -1) + '" aria-controls="xml-panel" data-lab-mode="' + item.id + '">' + icon(item.id) + '<span>' + item.tab + '</span></button>').join('') +
    '</div><span class="xml-demo">教学示例</span></div><div id="xml-panel" class="xml-panel" role="tabpanel"></div></div>';
  const panel = lab.querySelector('.xml-panel');

  function figureSvg(contents, label) {
    return '<svg class="xml-svg" viewBox="0 0 520 320" preserveAspectRatio="xMidYMid meet" role="img" aria-label="' + label + '"><defs>' +
      '<pattern id="xml-grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="#9caaad" opacity=".11"/><circle r="1" fill="#a2aba9" opacity=".3"/></pattern>' +
      '<linearGradient id="xml-fill" x1="0" y1="1" x2="1" y2="0"><stop stop-color="#7b8384" stop-opacity=".07"/><stop offset="1" stop-color="#f5d1af" stop-opacity=".19"/></linearGradient>' +
      '</defs><rect width="520" height="320" fill="url(#xml-grid)"/><g fill="none" stroke="#9ca09e" opacity=".5" stroke-width="1"><path d="M13 27V13h14m466 0h14v14M13 293v14h14m466 0h14v-14"/></g>' + contents + '</svg>';
  }

  function handFigure() {
    const points = poses[state.frame].points;
    const [x,y] = points[state.joint];
    const labelX = x > 300 ? x-61 : x+21;
    const shape = [0,1,2,5,9,13,17].map(index => points[index].join(',')).join(' ');
    const bones = fingerPaths.map(path => '<polyline points="' + path.map(index => points[index].join(',')).join(' ') + '"/>').join('');
    const joints = points.map(([px,py], i) => '<g class="xml-joint" data-lab-joint="' + i + '"><circle cx="' + px + '" cy="' + py + '" r="10" fill="transparent"/><circle cx="' + px + '" cy="' + py + '" r="' + (i === state.joint ? 5 : 3.1) + '" fill="' + (i === state.joint ? '#ff7448' : '#242629') + '" stroke="' + (i === state.joint ? '#ff7448' : '#eee5d5') + '" stroke-width="1.8"/></g>').join('');
    const mark = '<g pointer-events="none"><circle cx="' + x + '" cy="' + y + '" r="10" fill="none" stroke="#ff8056"/><path d="M' + x + ' ' + (y-10) + 'v-6h' + (labelX>x ? '19' : '-20') + '" fill="none" stroke="#ff8056"/><text x="' + labelX + '" y="' + (y-12) + '" fill="#ffa37e" class="xml-plot-text">KP.' + pad(state.joint) + '</text></g>';
    return figureSvg('<polygon points="' + shape + '" fill="url(#xml-fill)"/><g fill="none" stroke="#e7d6bd" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">' + bones + '</g>' + joints + mark, poses[state.frame].name + '动作的 21 个手部关节示意，当前选择' + jointNames[state.joint]);
  }

  function visionFigure() {
    const scene = '<path d="M60 195 285 107l183 68-221 112z" fill="#303c40" stroke="#5b6465"/><path d="m60 195 187 92v7L60 202zm187 92 221-112v7L247 294z" fill="#232d30" stroke="#4b5455"/>' +
      '<ellipse cx="388" cy="199" rx="32" ry="9" fill="#171e20" opacity=".6"/><path d="M362 145q0-10 12-19l3-9V97h21v20l3 9q13 9 13 19v45q0 10-26 10t-26-10z" fill="#729d95" stroke="#a3c4b6"/><path d="M365 158q24 9 46-1v22q-23 10-46 1z" fill="#d8d2b8"/><rect x="375" y="89" width="25" height="14" rx="3" fill="#384946" stroke="#8aa39a"/>' +
      '<path d="m100 148 77-24 54 25-80 27z" fill="#d5ae83"/><path d="m100 148 51 28v48l-51-29z" fill="#956b50"/><path d="m151 176 80-27v46l-80 29z" fill="#b98760"/><path d="m135 136 52 27 13-4-52-27z" fill="#edd1a1"/><path d="m187 163 13-4v16l-13 4z" fill="#b79d77"/><path d="m163 186 16-5m-16 10 11-4" stroke="#75583e" stroke-width="2"/>' +
      '<ellipse cx="306" cy="239" rx="40" ry="9" fill="#171e20" opacity=".5"/><path d="M323 172q28-8 26 12t-24 25" fill="none" stroke="#d1cdbc" stroke-width="8"/><path d="M266 166q29-14 61-1l-4 60q-23 27-51 1z" fill="#d9d7c6" stroke="#fcf3dc"/><ellipse cx="296.5" cy="166" rx="30.5" ry="9" fill="#8b9289" stroke="#f1ebd6" stroke-width="2.4"/><ellipse cx="296" cy="168" rx="24" ry="4" fill="#5c625d"/>';
    const {bounds, code} = objects[state.object];
    const p = state.padding;
    const [left,top,width,height] = [bounds[0]-p,bounds[1]-p,bounds[2]+p*2,bounds[3]+p*2];
    const corners = [[left,top],[left+width,top],[left+width,top+height],[left,top+height]].map(([x,y]) => '<rect x="' + (x-2.5) + '" y="' + (y-2.5) + '" width="5" height="5" fill="#ff865a"/>').join('');
    const box = '<rect x="' + left + '" y="' + top + '" width="' + width + '" height="' + height + '" fill="#ff7448" fill-opacity=".05" stroke="#ff7448" stroke-width="1.6"/>' + corners + '<rect x="' + left + '" y="' + (top-19) + '" width="' + (code.length*8+12) + '" height="18" fill="#ff885e"/><text x="' + (left+6) + '" y="' + (top-6) + '" fill="#231f1b" class="xml-plot-text">' + code + '</text>';
    return figureSvg(scene + (state.boxes ? box : ''), '桌面的包装盒、杯子与收纳瓶示意图，' + (state.boxes ? '当前标注' + objects[state.object].name : '已隐藏标注框'));
  }

  const tasks = [
    {source:'周五下午三点的读书分享会改到明心楼 302，开始时间照旧。', instruction:'用一句话通知参会者，保留时间和新地点。', a:'周五下午三点，请到明心楼 302 参加读书分享会。', b:'读书分享会改在明心楼 302 举办，欢迎参加。', answer:'a', reason:'A 同时保留了“周五下午三点”和“明心楼 302”。B 遗漏了具体时间。'},
    {source:'研发样机预计下周二到货，目前还没有确定的交付日期。', instruction:'用一句话概括进度，保留原文的不确定性。', a:'研发样机将于下周二交付。', b:'研发样机预计下周二到货，具体交付日期待定。', answer:'b', reason:'B 保留了“预计”和“待定”的区别。A 把预计到货改写成了确定交付。'}
  ];
  let taskIndex = 0;
  function textFigure() {
    const task = tasks[taskIndex];
    return '<div class="xml-text-sample"><div><span>原文</span><p>' + task.source + '</p></div><div><span>任务指令</span><p>' + task.instruction + '</p></div><div class="xml-responses">' + ['a','b'].map(key => '<div class="xml-response' + (key===state.response ? ' is-picked' : '') + '"><b>' + key.toUpperCase() + '</b><p>' + task[key] + '</p></div>').join('') + '</div></div>';
  }
  function controls() {
    if (state.mode === 'pose') return '<div class="xml-control"><span class="xml-label">动作帧</span><div class="xml-choices" role="group" aria-label="选择动作帧">' + poses.map((p,i) => button('frame', i, p.name, state.frame===i)).join('') + '</div></div><div class="xml-control"><label class="xml-label" for="xml-point">查看关键点</label><select id="xml-point">' + jointNames.map((name,i) => '<option value="' + i + '"' + (i===state.joint ? ' selected' : '') + '>' + pad(i) + ' · ' + name + '</option>').join('') + '</select></div><dl class="xml-read" data-lab-read></dl>';
    if (state.mode === 'vision') return '<div class="xml-control"><span class="xml-label">标注目标</span><div class="xml-choices" role="group" aria-label="选择标注目标">' + objects.map((o,i) => button('object', i, o.name, state.object===i)).join('') + '</div></div><div class="xml-control"><label class="xml-range-label" for="xml-padding"><span>边缘留白</span><output id="xml-pad-value" for="xml-padding"></output></label><input id="xml-padding" type="range" min="0" max="12" value="' + state.padding + '"></div><label class="xml-checkbox"><input id="xml-box" type="checkbox"' + (state.boxes ? ' checked' : '') + '> 显示标注框</label>';
    return '<div class="xml-control"><span class="xml-label">哪条回复更符合指令？</span><div class="xml-choices" role="group" aria-label="选择候选回复">' + ['a','b'].map(key => button('response', key, '回复 ' + key.toUpperCase(), state.response===key)).join('') + '</div><p class="xml-feedback" aria-live="polite"></p></div><button class="xml-next" type="button" data-lab-task>切换题目</button>';
  }

  function update() {
    const fig = panel.querySelector('.xml-figure');
    const caption = panel.querySelector('.xml-plate span:last-child');
    if (state.mode === 'pose') {
      fig.innerHTML = handFigure();
      caption.textContent = '21 个关键点';
      const [x,y] = poses[state.frame].points[state.joint];
      panel.querySelector('[data-lab-read]').innerHTML = readout('X 坐标', (x/520).toFixed(3)) + readout('Y 坐标', (y/320).toFixed(3));
      panel.querySelector('[data-lab-read]').setAttribute('aria-label','归一化坐标，画面左上角为原点');
      panel.querySelector('#xml-point').value = String(state.joint);
    } else if (state.mode === 'vision') {
      fig.innerHTML = visionFigure();
      caption.textContent = state.boxes ? '标注图层开启' : '原始示意图';
      panel.querySelector('#xml-pad-value').textContent = state.padding + ' px';
    } else {
      fig.innerHTML = textFigure();
      caption.textContent = '题目 ' + (taskIndex+1) + ' / ' + tasks.length;
      const feedback = panel.querySelector('.xml-feedback');
      if (state.response) {
        feedback.textContent = (tasks[taskIndex].answer === state.response ? '判断正确。' : '再看一下。') + tasks[taskIndex].reason;
      } else { feedback.textContent = ''; }
    }
    for (const key of ['frame','object','response']) {
      panel.querySelectorAll('[data-lab-' + key + ']').forEach(btn => btn.setAttribute('aria-pressed', btn.getAttribute('data-lab-' + key) === String(state[key])));
    }
  }
  function render() {
    const item = mode();
    lab.querySelectorAll('[data-lab-mode]').forEach(tab => {
      const active = tab.dataset.labMode === item.id;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
    });
    panel.setAttribute('aria-labelledby', 'xml-tab-' + item.id);
    panel.innerHTML = '<div class="xml-stage"><div class="xml-plate"><span lang="en">' + item.format + '</span><span></span></div><div class="xml-figure"></div></div><div class="xml-inspector"><div class="xml-intro"><h3>' + item.title + '</h3><p>' + item.caption + '</p></div><div class="xml-tools">' + controls() + '</div><button type="button" class="xml-archive" data-lab-cases>查看相关案例</button></div>';
    update();
  }
  lab.addEventListener('click', event => {
    const el = event.target.closest('button,[data-lab-joint]');
    if (!el) return;
    if (el.hasAttribute('data-lab-mode')) { state.mode = el.dataset.labMode; render(); return; }
    if (el.hasAttribute('data-lab-cases')) {
      window.dispatchEvent(new CustomEvent('xm:cases',{detail:{query:mode().query}}));
      return;
    }
    if (el.hasAttribute('data-lab-task')) { taskIndex = (taskIndex+1)%tasks.length; state.response = ''; }
    for (const key of ['joint','frame','object','response']) {
      const selected = el.getAttribute('data-lab-' + key);
      if (selected !== null) state[key] = key === 'response' ? selected : Number(selected);
    }
    update();
  });
  lab.addEventListener('keydown', event => {
    const tab = event.target.closest('[data-lab-mode]');
    if (!tab || !['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) return;
    event.preventDefault();
    const i = modes.findIndex(item => item.id === state.mode);
    const next = event.key==='Home' ? 0 : event.key==='End' ? modes.length-1 : (i + (event.key==='ArrowLeft' ? -1 : 1) + modes.length)%modes.length;
    const nextTab = lab.querySelector('[data-lab-mode="' + modes[next].id + '"]');
    nextTab.focus();
    nextTab.click();
  });
  lab.addEventListener('input', event => {
    if (event.target.id === 'xml-padding') { state.padding = Number(event.target.value); update(); }
  });
  lab.addEventListener('change', event => {
    if (event.target.id === 'xml-point') { state.joint = Number(event.target.value); update(); }
    if (event.target.id === 'xml-box') { state.boxes = event.target.checked; update(); }
  });
  render();
})();

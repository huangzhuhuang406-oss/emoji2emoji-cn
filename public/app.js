(() => {
  const CATEGORIES = [
    { id: 'recent', icon: '🕒', name: '最近', items: ['👋', '😊', '😂', '❤️', '👍', '🎉', '✨', '🔥', '🤔', '🥺', '🙏', '🥳', '😎', '🤩', '😭', '🥰', '🤝', '👀', '💯', '☕', '🍜', '🐱', '🌸', '🌙'] },
    { id: 'smileys', icon: '😊', name: '笑脸', items: ['😀', '😃', '😄', '😁', '😆', '😅', '🤣', '😂', '🙂', '🙃', '😉', '😊', '😇', '🥰', '😍', '🤩', '😘', '😗', '😋', '😛', '😜', '🤪', '😝', '🤑', '🤗', '🤭', '🤫', '🤔', '🤐', '🤨', '😐', '😑', '😶', '😏', '😒', '🙄', '😬', '😌', '😔', '😪', '🤤', '😴', '😷', '🤒', '🤕', '🤢', '🤮', '🤧', '🥵', '🥶', '🥴', '😵', '🤯', '🤠', '🥳', '😎', '🤓', '🧐', '😕', '😟', '🙁', '😮', '😯', '😲', '😳', '🥺', '😦', '😧', '😨', '😰', '😥', '😢', '😭', '😱', '😖', '😣', '😞', '😓', '😩', '😫', '🥱', '😤', '😡', '😠', '🤬'] },
    { id: 'people', icon: '👋', name: '人物', items: ['👋', '🤚', '🖐️', '✋', '🖖', '👌', '🤌', '🤏', '✌️', '🤞', '🤟', '🤘', '🤙', '👈', '👉', '👆', '👇', '☝️', '👍', '👎', '✊', '👊', '🤛', '🤜', '👏', '🙌', '👐', '🤲', '🤝', '🙏', '💪', '🧠', '👀', '👁️', '👂', '👃', '👶', '👧', '🧒', '👦', '👩', '🧑', '👨', '👵', '🧓', '👴', '💃', '🕺', '🏃', '🚶'] },
    { id: 'animals', icon: '🐱', name: '动物', items: ['🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼', '🐨', '🐯', '🦁', '🐮', '🐷', '🐸', '🐵', '🙈', '🙉', '🙊', '🐒', '🐔', '🐧', '🐦', '🐤', '🦆', '🦅', '🦉', '🦇', '🐺', '🐗', '🐴', '🦄', '🐝', '🦋', '🐌', '🐞', '🐢', '🐍', '🦎', '🦖', '🦕', '🐙', '🦑', '🦐', '🦀', '🐡', '🐠', '🐟', '🐬', '🐳', '🦈', '🌸', '🌹', '🌻', '🌷', '🌱', '🌲', '🌳', '🍀', '🍁', '🍂'] },
    { id: 'food', icon: '🍜', name: '美食', items: ['🍏', '🍎', '🍐', '🍊', '🍋', '🍌', '🍉', '🍇', '🍓', '🫐', '🍈', '🍒', '🍑', '🥭', '🍍', '🥥', '🥝', '🍅', '🥑', '🍆', '🥔', '🥕', '🌽', '🌶️', '🫑', '🥒', '🥬', '🥦', '🧄', '🧅', '🍄', '🍞', '🥐', '🥖', '🥨', '🥯', '🥞', '🧇', '🧀', '🍖', '🍗', '🥩', '🥓', '🍔', '🍟', '🍕', '🌭', '🥪', '🌮', '🌯', '🥟', '🍜', '🍝', '🍛', '🍣', '🍱', '🍤', '🍙', '🍚', '🍘', '🍥', '🥮', '🍡', '🍧', '🍨', '🍦', '🥧', '🧁', '🍰', '🎂', '🍮', '🍭', '🍬', '🍫', '🍿', '🍩', '🍪', '🥛', '☕', '🍵', '🧃', '🥤', '🧋', '🍺', '🍻', '🥂', '🍷'] },
    { id: 'travel', icon: '🚄', name: '旅行', items: ['🚗', '🚕', '🚙', '🚌', '🚎', '🏎️', '🚓', '🚑', '🚒', '🚐', '🛻', '🚚', '🚜', '🚲', '🛴', '🛵', '🏍️', '🚄', '🚅', '🚆', '🚇', '🚈', '🚉', '✈️', '🛫', '🛬', '🚀', '🛸', '⛵', '🚤', '🛳️', '⛴️', '🚢', '🏠', '🏡', '🏢', '🏥', '🏫', '🏨', '🏪', '🏯', '🏰', '🗼', '⛰️', '🏔️', '🌋', '🗻', '🏕️', '🏖️', '🏜️', '🏝️', '🌅', '🌄', '🌠', '🎇', '🎆', '🌇', '🌆', '🏙️', '🌃', '🌌', '🌉', '☀️', '🌤️', '⛅', '🌥️', '☁️', '🌦️', '🌧️', '⛈️', '🌩️', '🌨️', '❄️', '☃️', '🌬️', '💨', '🌈', '⭐', '🌟', '🌙'] },
    { id: 'activities', icon: '⚽', name: '活动', items: ['⚽', '🏀', '🏈', '⚾', '🥎', '🎾', '🏐', '🏉', '🎱', '🏓', '🏸', '🏒', '🥅', '⛳', '🏹', '🎣', '🥊', '🥋', '🎽', '🛹', '🛷', '⛸️', '🎿', '🎯', '🎮', '🕹️', '🎲', '🧩', '♟️', '🎭', '🎨', '🧵', '🧶', '🎤', '🎧', '🎼', '🎹', '🥁', '🎷', '🎺', '🎸', '🎻', '🎬', '🏆', '🥇', '🥈', '🥉', '🏅', '🎖️', '🎉', '🎊', '🎈', '🎁'] },
    { id: 'objects', icon: '💡', name: '物品', items: ['⌚', '📱', '💻', '⌨️', '🖥️', '🖨️', '🖱️', '📷', '📸', '📹', '🎥', '📞', '☎️', '📺', '📻', '⏰', '🕰️', '⏳', '💡', '🔦', '🕯️', '💰', '💎', '🔧', '🔨', '⚙️', '🔑', '🗝️', '🔒', '🔓', '📚', '📖', '📝', '✏️', '📌', '📍', '📎', '✂️', '🗑️', '📦', '✉️', '📩', '📨', '📧', '🛋️', '🛏️', '🪑', '🚪', '🪟', '🪞', '🛁', '🚿', '🧴', '🧹', '🧺', '🧻'] },
    { id: 'symbols', icon: '❤️', name: '符号', items: ['❤️', '🧡', '💛', '💚', '💙', '💜', '🖤', '🤍', '🤎', '💔', '❣️', '💕', '💞', '💓', '💗', '💖', '💘', '💝', '✨', '💫', '💥', '💢', '💦', '💨', '🕳️', '💤', '💬', '👁️‍🗨️', '🗨️', '🗯️', '💭', '🎵', '🎶', '🔔', '🔕', '✅', '❌', '❓', '❗', '💯', '♾️', '♻️', '⚡', '🔥', '🌈'] }
  ];

  const KEYWORDS = {
    '开心': ['😀', '😃', '😄', '😁', '😆', '😊', '🥳', '🤩'],
    '笑': ['😂', '🤣', '😄', '😁', '😆', '😅'],
    '哭': ['😭', '😢', '😥', '🥺'],
    '爱': ['❤️', '🥰', '😍', '😘', '💕', '💖', '💗'],
    '心': ['❤️', '🧡', '💛', '💚', '💙', '💜', '🖤', '🤍', '💔', '💕', '💖'],
    '猫': ['🐱', '🙈', '🙉', '🙊'],
    '狗': ['🐶'],
    '熊猫': ['🐼'],
    '吃': ['🍜', '🥟', '🍚', '🍔', '🍕', '🍰', '🍦', '🧋', '☕'],
    '面': ['🍜', '🍝'],
    '茶': ['🍵', '🧋', '☕'],
    '火': ['🔥'],
    '赞': ['👍', '💯'],
    '再见': ['👋'],
    '月亮': ['🌙'],
    '太阳': ['☀️'],
    '花': ['🌸', '🌹', '🌻', '🌷'],
    '车': ['🚗', '🚕', '🚌', '🚄'],
    '飞机': ['✈️'],
    '音乐': ['🎵', '🎶', '🎧', '🎤', '🎸']
  };

  const MODAL_CONTENT = {
    faq: {
      title: '常见问题',
      html: `
        <p><strong>1. 这是什么网站？</strong><br>emoji chat（中国大陆版）是一个免费、匿名的 1 对 1 纯表情聊天工具。无需注册，不保存任何聊天记录。</p>
        <p><strong>2. 为什么不能发文字或数字？</strong><br>为了让大家回归纯表情的趣味沟通，系统特意屏蔽了字母和数字表情。</p>
        <p><strong>3. 匹配的省份是怎么来的？</strong><br>系统会在连接时通过<strong>本地离线数据库</strong>在内存中解析您的大致省份（不保存、不记录 IP，也不向任何第三方发送）。若为本地局域网测试，则会随机展示一个中国省份。</p>
        <p><strong>4. 有哪些隐藏小技巧？</strong><br>• 连续点击表情：会在同一条消息中连续发送。<br>• 长按表情面板中的表情：可以放大发送。<br>• 长按或点击对方发来的消息：可以添加表情回应。<br>• 点击右上角 📸：可在本地生成 9:16 聊天分享卡片。</p>
      `
    },
    terms: {
      title: '用户协议',
      html: `
        <p>欢迎使用 emoji chat（中国大陆版）。使用本服务即表示您同意遵守以下条款：</p>
        <p>1. <strong>合法合规</strong>：请文明交流，严禁利用本平台传播违反中华人民共和国法律法规、公序良俗或令人不适的内容。</p>
        <p>2. <strong>匿名性质</strong>：本服务为匿名随机匹配，请勿轻信任何陌生人信息，切勿在任何场景下向他人泄露个人隐私或财产信息。</p>
        <p>3. <strong>服务变更</strong>：我们保留随时调整、暂停或终止服务的权利。</p>
      `
    },
    privacy: {
      title: '隐私政策',
      html: `
        <p>我们高度重视您的隐私保护，本应用遵循“最小化与零留存”原则：</p>
        <p>1. <strong>零聊天记录留存</strong>：所有表情消息仅通过 WebSocket 在内存中实时转发，服务器不保存任何聊天内容。</p>
        <p>2. <strong>不留存 IP 与精确位置</strong>：我们仅在建立连接的瞬间于服务器本地离线内存中解析所属省份，解析后立即丢弃 IP，不记录日志，也不调用浏览器定位权限。</p>
        <p>3. <strong>无第三方追踪</strong>：本网站不接入任何第三方统计分析、广告或追踪脚本。</p>
        <p>4. <strong>本地生成</strong>：9:16 分享卡片完全在您的设备本地通过 Canvas 生成，不会上传至服务器。</p>
      `
    }
  };

  // DOM 元素
  const homeView = document.getElementById('home');
  const chatView = document.getElementById('chat');
  const homeOnline = document.getElementById('home-online');
  const chatOnline = document.getElementById('chat-online');
  const consentCheck = document.getElementById('consent-check');
  const btnStart = document.getElementById('btn-start');
  const btnHome = document.getElementById('btn-home');
  const btnNext = document.getElementById('btn-next');
  const btnNextStranger = document.getElementById('btn-next-stranger');
  const btnTips = document.getElementById('btn-tips');
  const tipsBanner = document.getElementById('tips-banner');
  const btnSound = document.getElementById('btn-sound');
  const btnShare = document.getElementById('btn-share');
  const chatLog = document.getElementById('log');
  const disconnectedBar = document.getElementById('disconnected-bar');
  const paletteWrap = document.getElementById('palette-wrap');
  const categoryTabs = document.getElementById('category-tabs');
  const emojiGrid = document.getElementById('emoji-grid');
  const btnSearchToggle = document.getElementById('btn-search-toggle');
  const searchBar = document.getElementById('search-bar');
  const emojiSearch = document.getElementById('emoji-search');
  const btnSearchClear = document.getElementById('btn-search-clear');
  const reactPopover = document.getElementById('react-popover');

  let ws = null;
  let soundEnabled = true;
  let activeCategory = 'recent';
  let lastSender = null;
  let lastBubbleEl = null;
  let lastBubbleBig = false;
  let activeReactTargetId = null;
  let msgCounter = 0;

  // 提示音（Web Audio API，无外部文件）
  let audioCtx = null;
  function playPop(freq = 520) {
    if (!soundEnabled) return;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.1);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.1);
    } catch {}
  }

  // 在线人数轮询
  async function updateOnline() {
    try {
      const res = await fetch('/api/online');
      if (res.ok) {
        const data = await res.json();
        homeOnline.textContent = data.online;
        chatOnline.textContent = data.online;
      }
    } catch {}
  }
  updateOnline();
  setInterval(updateOnline, 10000);

  // 同意条款
  consentCheck.addEventListener('change', () => {
    btnStart.disabled = !consentCheck.checked;
  });

  // 切换视图
  function showChat() {
    homeView.classList.remove('active');
    chatView.classList.add('active');
    connectWS();
  }

  function showHome() {
    if (ws) {
      ws.close();
      ws = null;
    }
    chatView.classList.remove('active');
    homeView.classList.add('active');
  }

  btnStart.addEventListener('click', showChat);
  btnHome.addEventListener('click', showHome);

  // WebSocket 连接与匹配
  function connectWS() {
    if (ws) ws.close();
    chatLog.innerHTML = '';
    lastSender = null;
    lastBubbleEl = null;
    setConnectedUI(false);
    addSystemMsg('正在为你寻找有缘的小伙伴...');

    const proto = location.protocol === 'https:' ? 'wss:' : 'ws:';
    ws = new WebSocket(`${proto}//${location.host}/ws`);

    ws.onopen = () => {
      ws.send(JSON.stringify({ type: 'find' }));
    };

    ws.onmessage = (ev) => {
      let data;
      try {
        data = JSON.parse(ev.data);
      } catch {
        return;
      }

      if (data.type === 'waiting') {
        setConnectedUI(false);
      } else if (data.type === 'matched') {
        chatLog.innerHTML = '';
        lastSender = null;
        lastBubbleEl = null;
        setConnectedUI(true);
        addSystemMsg(`已为你（${data.selfProvince}）匹配到来自 ${data.province} 的小伙伴！👋`);
        playPop(660);
      } else if (data.type === 'partner_left') {
        setConnectedUI(false);
        addSystemMsg('对方已离开对话');
        playPop(340);
      } else if (data.type === 'msg') {
        appendMessage('them', data.emoji, data.big, data.id);
        playPop(540);
      } else if (data.type === 'react') {
        addReactionToMsg(data.targetId, data.emoji);
      }
    };

    ws.onclose = () => {
      setConnectedUI(false);
    };
  }

  function setConnectedUI(connected) {
    if (connected) {
      disconnectedBar.classList.add('hidden');
      paletteWrap.classList.remove('hidden');
    } else {
      paletteWrap.classList.add('hidden');
      disconnectedBar.classList.remove('hidden');
    }
  }

  function nextStranger() {
    if (!ws || ws.readyState !== 1) {
      connectWS();
      return;
    }
    chatLog.innerHTML = '';
    lastSender = null;
    lastBubbleEl = null;
    setConnectedUI(false);
    addSystemMsg('正在为你匹配下一位小伙伴...');
    ws.send(JSON.stringify({ type: 'next' }));
  }

  btnNext.addEventListener('click', nextStranger);
  btnNextStranger.addEventListener('click', nextStranger);

  function addSystemMsg(text) {
    const div = document.createElement('div');
    div.className = 'sys-msg';
    div.textContent = text;
    chatLog.appendChild(div);
    chatLog.scrollTop = chatLog.scrollHeight;
  }

  function appendMessage(sender, emoji, big, id) {
    // 连续小表情合并到同一行
    if (!big && !lastBubbleBig && lastSender === sender && lastBubbleEl) {
      lastBubbleEl.textContent += emoji;
      chatLog.scrollTop = chatLog.scrollHeight;
      return;
    }

    const row = document.createElement('div');
    row.className = `msg-row ${sender}`;
    row.dataset.msgId = id;

    const bubble = document.createElement('div');
    bubble.className = `bubble${big ? ' big' : ''}`;
    bubble.textContent = emoji;

    if (sender === 'them') {
      let pressTimer = null;
      const openReact = (e) => {
        activeReactTargetId = id;
        const rect = bubble.getBoundingClientRect();
        reactPopover.style.left = `${Math.min(rect.left, window.innerWidth - 220)}px`;
        reactPopover.style.top = `${Math.max(10, rect.top - 48)}px`;
        reactPopover.classList.remove('hidden');
        e.stopPropagation();
      };
      bubble.addEventListener('click', openReact);
      bubble.addEventListener('touchstart', (e) => {
        pressTimer = setTimeout(() => openReact(e), 350);
      }, { passive: true });
      bubble.addEventListener('touchend', () => clearTimeout(pressTimer));
    }

    const reactions = document.createElement('div');
    reactions.className = 'reactions';

    row.appendChild(bubble);
    row.appendChild(reactions);
    chatLog.appendChild(row);
    chatLog.scrollTop = chatLog.scrollHeight;

    lastSender = sender;
    lastBubbleEl = bubble;
    lastBubbleBig = big;
  }

  function addReactionToMsg(targetId, emoji) {
    const row = chatLog.querySelector(`[data-msg-id="${targetId}"]`);
    if (!row) return;
    const reactions = row.querySelector('.reactions');
    const chip = document.createElement('span');
    chip.className = 'reaction-chip';
    chip.textContent = emoji;
    reactions.appendChild(chip);
  }

  document.addEventListener('click', () => {
    reactPopover.classList.add('hidden');
  });

  reactPopover.querySelectorAll('button').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const emoji = btn.dataset.emoji;
      if (activeReactTargetId && ws && ws.readyState === 1) {
        addReactionToMsg(activeReactTargetId, emoji);
        ws.send(JSON.stringify({ type: 'react', targetId: activeReactTargetId, emoji }));
      }
      reactPopover.classList.add('hidden');
    });
  });

  function sendEmoji(emoji, big = false) {
    if (!ws || ws.readyState !== 1) return;
    const id = `m_${Date.now()}_${++msgCounter}`;
    appendMessage('me', emoji, big, id);
    ws.send(JSON.stringify({ type: 'msg', id, emoji, big }));
    playPop(big ? 420 : 600);
  }

  // 渲染表情分类与网格
  function renderTabs() {
    categoryTabs.innerHTML = '';
    CATEGORIES.forEach((cat) => {
      const btn = document.createElement('button');
      btn.className = `cat-tab${cat.id === activeCategory ? ' active' : ''}`;
      btn.textContent = cat.icon;
      btn.title = cat.name;
      btn.addEventListener('click', () => {
        activeCategory = cat.id;
        emojiSearch.value = '';
        renderTabs();
        renderGrid();
      });
      categoryTabs.appendChild(btn);
    });
  }

  function renderGrid(filterText = '') {
    emojiGrid.innerHTML = '';
    let list = [];
    const q = filterText.trim();
    if (q) {
      const matched = new Set();
      Object.entries(KEYWORDS).forEach(([kw, emojis]) => {
        if (kw.includes(q)) emojis.forEach((e) => matched.add(e));
      });
      list = Array.from(matched);
    } else {
      const cat = CATEGORIES.find((c) => c.id === activeCategory) || CATEGORIES[0];
      list = cat.items;
    }

    list.forEach((emoji) => {
      const btn = document.createElement('button');
      btn.className = 'emoji-btn';
      btn.textContent = emoji;

      let holdTimer = null;
      let held = false;

      const startHold = () => {
        held = false;
        holdTimer = setTimeout(() => {
          held = true;
          sendEmoji(emoji, true);
        }, 380);
      };

      const endHold = () => {
        clearTimeout(holdTimer);
        if (!held) sendEmoji(emoji, false);
      };

      btn.addEventListener('mousedown', startHold);
      btn.addEventListener('mouseup', endHold);
      btn.addEventListener('mouseleave', () => clearTimeout(holdTimer));
      btn.addEventListener('touchstart', (e) => {
        e.preventDefault();
        startHold();
      });
      btn.addEventListener('touchend', (e) => {
        e.preventDefault();
        endHold();
      });

      emojiGrid.appendChild(btn);
    });
  }

  renderTabs();
  renderGrid();

  // 搜索与顶部按钮
  btnSearchToggle.addEventListener('click', () => {
    searchBar.classList.toggle('hidden');
    if (!searchBar.classList.contains('hidden')) emojiSearch.focus();
  });

  emojiSearch.addEventListener('input', () => {
    renderGrid(emojiSearch.value);
  });

  btnSearchClear.addEventListener('click', () => {
    emojiSearch.value = '';
    renderGrid();
    searchBar.classList.add('hidden');
  });

  btnTips.addEventListener('click', () => {
    tipsBanner.classList.toggle('hidden');
  });

  btnSound.addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    btnSound.setAttribute('aria-pressed', String(soundEnabled));
    btnSound.textContent = soundEnabled ? '🔔' : '🔕';
  });

  // 通用弹窗
  const modalOverlay = document.getElementById('modal-overlay');
  const modalTitle = document.getElementById('modal-title');
  const modalBody = document.getElementById('modal-body');
  document.getElementById('modal-close').addEventListener('click', () => modalOverlay.classList.add('hidden'));

  document.querySelectorAll('[data-modal]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      const key = el.dataset.modal;
      const info = MODAL_CONTENT[key];
      if (!info) return;
      modalTitle.textContent = info.title;
      modalBody.innerHTML = info.html;
      modalOverlay.classList.remove('hidden');
    });
  });

  // 匿名反馈弹窗
  const feedbackOverlay = document.getElementById('feedback-overlay');
  const feedbackText = document.getElementById('feedback-text');
  const feedbackStatus = document.getElementById('feedback-status');
  document.getElementById('btn-feedback').addEventListener('click', () => {
    feedbackStatus.textContent = '';
    feedbackOverlay.classList.remove('hidden');
  });
  document.getElementById('feedback-close').addEventListener('click', () => feedbackOverlay.classList.add('hidden'));
  document.getElementById('feedback-send').addEventListener('click', async () => {
    const text = feedbackText.value.trim();
    if (!text) return;
    try {
      await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text })
      });
      feedbackText.value = '';
      feedbackStatus.textContent = '已匿名发送，感谢您的反馈！';
    } catch {
      feedbackStatus.textContent = '发送失败，请稍后再试';
    }
  });

  // 9:16 分享卡片本地生成
  const shareOverlay = document.getElementById('share-overlay');
  const shareCanvas = document.getElementById('share-canvas');
  document.getElementById('share-close').addEventListener('click', () => shareOverlay.classList.add('hidden'));

  btnShare.addEventListener('click', () => {
    const ctx = shareCanvas.getContext('2d');
    ctx.fillStyle = '#fffdf9';
    ctx.fillRect(0, 0, 540, 960);

    ctx.fillStyle = '#1f1e1c';
    ctx.font = 'bold 28px sans-serif';
    ctx.fillText('💬 emoji chat', 36, 60);

    ctx.fillStyle = '#6e6a63';
    ctx.font = '18px sans-serif';
    ctx.fillText('纯表情匿名对话 · 中国大陆版', 36, 94);

    let y = 150;
    const rows = Array.from(chatLog.children).slice(-10);
    rows.forEach((node) => {
      if (y > 860) return;
      if (node.classList.contains('sys-msg')) {
        ctx.fillStyle = '#6e6a63';
        ctx.font = '16px sans-serif';
        ctx.fillText(node.textContent, 36, y);
        y += 40;
      } else if (node.classList.contains('msg-row')) {
        const isMe = node.classList.contains('me');
        const bubble = node.querySelector('.bubble');
        if (!bubble) return;
        ctx.font = bubble.classList.contains('big') ? '48px sans-serif' : '32px sans-serif';
        ctx.fillStyle = '#1f1e1c';
        ctx.textAlign = isMe ? 'right' : 'left';
        ctx.fillText(bubble.textContent, isMe ? 504 : 36, y);
        ctx.textAlign = 'left';
        y += bubble.classList.contains('big') ? 68 : 52;
      }
    });

    ctx.fillStyle = '#9a958c';
    ctx.font = '16px sans-serif';
    ctx.fillText('无需文字 · 聊天不存档 · 仅展示中国省份', 36, 920);
    shareOverlay.classList.remove('hidden');
  });

  document.getElementById('share-download').addEventListener('click', () => {
    const link = document.createElement('a');
    link.download = `emoji-chat-${Date.now()}.png`;
    link.href = shareCanvas.toDataURL('image/png');
    link.click();
  });
})();

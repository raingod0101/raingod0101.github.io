(function () {
  'use strict';

  const FESTIVALS = [
    { id: 'newyear', name: '新年', icon: '🏮', start: 101, end: 209, multiplier: 2, mode: 'lantern', item: '燈籠', itemIcon: '🏮', color: '#ffb52e', description: '在地圖上點擊收集隨機出現的祈福燈籠。' },
    { id: 'valentine', name: '情人節', icon: '💝', start: 210, end: 228, multiplier: 3, mode: 'memory', item: '愛心', itemIcon: '💝', color: '#ff78ad', description: '翻牌找出兩組相同愛心，完成配對即可得代幣。' },
    { id: 'sakura', name: '櫻花季', icon: '🌸', start: 301, end: 430, multiplier: 2, mode: 'walk', item: '花瓣', itemIcon: '🌸', color: '#ff9fc9', description: '走到地圖上飄落的花瓣旁，自動收集代幣。' },
    { id: 'dragonboat', name: '端午節', icon: '🐉', start: 601, end: 623, multiplier: 3, mode: 'paddle', item: '龍舟', itemIcon: '🚣', color: '#49d5b1', description: '限時連按划槳，完成龍舟競速即可獲得代幣。' },
    { id: 'midautumn', name: '中秋節', icon: '🌕', start: 901, end: 1005, multiplier: 4, mode: 'boss', item: '月兔首領', itemIcon: '🐇', color: '#ffd45c', description: '裝備棒子攻擊地圖上的月兔首領，擊敗後獲得代幣。' },
    { id: 'halloween', name: '萬聖節', icon: '🎃', start: 1006, end: 1109, multiplier: 2, mode: 'click', item: '糖果', itemIcon: '🍬', color: '#ff8a20', description: '在地圖上點擊南瓜糖果，收集萬聖節代幣。' },
    { id: 'shopping', name: '購物節（雙11）', icon: '🛍️', start: 1110, end: 1212, multiplier: 5, mode: 'price', item: '特價挑戰', itemIcon: '🏷️', color: '#6ed9e8', description: '比較三件商品價格，選出最便宜的商品；連對三題有獎勵。' },
    { id: 'christmas', name: '聖誕節', icon: '🎄', start: 1218, end: 1231, multiplier: 4, mode: 'gift', item: '禮物盒', itemIcon: '🎁', color: '#76df82', description: '裝備棒子敲打地圖隨機出現的禮物盒，打開可得代幣。' },
    { id: 'backtoschool', name: '開學季', icon: '🎒', start: 901, end: 910, multiplier: 3, mode: 'quiz', item: '算術挑戰', itemIcon: '📚', color: '#75a9ff', description: '完成三題限時心算，答對即可獲得代幣。' },
    { id: 'summer', name: '夏日／暑假', icon: '🏖️', start: 701, end: 830, multiplier: 2, mode: 'click', item: '海灘球', itemIcon: '🏖️', color: '#ffbd53', description: '在地圖上點擊海灘球，收集夏日代幣。' }
  ];
  const FRAGMENT_PRICE = 320;
  const SPAWN_SECONDS = 4.5;
  const LEGACY_HALLOWEEN_ID = 'halloween';

  function start() {
    const G = window.raingodGame;
    if (!G || !G.HOOKS) { setTimeout(start, 60); return; }
    const { S, WORLD, HOOKS, worldToScreen, saveGame, updateUI, rnd } = G;
    const festivalById = Object.fromEntries(FESTIVALS.map(f => [f.id, f]));
    const state = {
      activeId: null, panelFestivalId: null, tokens: {}, fragments: {}, objects: [], spawnTimer: 0,
      panelOpen: false, initialized: false, selectedFragment: null,
      miniGame: null, miniTimer: 0, hitCooldown: 0, noticeTimer: null
    };

    function currentFestival(date) {
      const md = (date.getMonth() + 1) * 100 + date.getDate();
      return FESTIVALS.find(f => md >= f.start && md <= f.end) || null;
    }
    function fragmentTotal() {
      return Object.values(state.fragments).reduce((sum, n) => sum + (Number(n) || 0), 0);
    }
    function tokenTotal() {
      return Object.values(state.tokens).reduce((sum, n) => sum + (Number(n) || 0), 0);
    }
    function hasMutation(obj, id) {
      return !!(obj && obj.mutations && (obj.mutations['festival_' + id] || (id === LEGACY_HALLOWEEN_ID && obj.mutations.halloween)));
    }
    function recalcMultipliers() {
      let cashMultiplier = 1;
      let hatchMultiplier = 1;
      for (const festival of FESTIVALS) {
        const count = S.pets.filter(p => hasMutation(p, festival.id)).length
          + S.bag.filter(p => hasMutation(p, festival.id)).length;
        cashMultiplier *= Math.pow(festival.multiplier, count);
      }
      const halloweenEggs = S.hatchery.filter(h => hasMutation(h, LEGACY_HALLOWEEN_ID)).length;
      hatchMultiplier = Math.pow(1.1, halloweenEggs);
      G.setMutationCashMul(cashMultiplier);
      G.setMutationHatchMul(hatchMultiplier);
    }
    function showNotice(message) {
      const el = document.getElementById('festivalNotice');
      if (!el) return;
      el.textContent = message;
      el.classList.add('show');
      clearTimeout(state.noticeTimer);
      state.noticeTimer = setTimeout(() => el.classList.remove('show'), 2200);
    }
    function addTokens(amount, at) {
      const festival = festivalById[state.activeId];
      if (!festival) return;
      state.tokens[festival.id] = (state.tokens[festival.id] || 0) + amount;
      G.showToast(`${festival.icon} +${amount} 活動代幣`, festival.color, '#54351a');
      if (at) {
        const p = worldToScreen(at.x, at.y);
        const text = document.createElement('div');
        text.className = 'hatch-text';
        text.textContent = `+${amount} ${festival.icon}`;
        text.style.left = (p.x - 45) + 'px';
        text.style.top = (p.y - 20) + 'px';
        text.style.color = festival.color;
        document.body.appendChild(text);
        setTimeout(() => text.remove(), 1000);
      }
      refreshUI();
      saveGame(true);
    }
    function randomPoint() {
      const player = S.player;
      const biome = WORLD.biomes[Math.max(0, Math.min(WORLD.biomes.length - 1, G.getBiomeIndex(player.y)))];
      const halfHeight = Math.max(130, G.getH() / (2 * S.zoom) - 70);
      return {
        x: Math.max(35, Math.min(G.WORLD_W - 35, player.x + rnd(-220, 220))),
        y: Math.max(biome.yMin, Math.min(biome.yMax, player.y + rnd(-halfHeight, halfHeight)))
      };
    }
    function spawnObject() {
      const festival = festivalById[state.activeId];
      if (!festival || !['lantern', 'walk', 'click', 'boss', 'gift'].includes(festival.mode)) return;
      if (festival.mode === 'boss' || festival.mode === 'gift') {
        if (state.objects.some(o => o.kind === 'boss' || o.kind === 'gift')) return;
      }
      if (state.objects.length >= 5) return;
      const point = randomPoint();
      const kind = festival.mode === 'boss' ? 'boss' : festival.mode === 'gift' ? 'gift' : festival.mode;
      const object = {
        id: Math.random().toString(36).slice(2), kind, x: point.x, y: point.y,
        born: S.time, bob: Math.random() * Math.PI * 2,
        hp: kind === 'boss' ? 4 : kind === 'gift' ? 2 : 1,
        maxHp: kind === 'boss' ? 4 : kind === 'gift' ? 2 : 1
      };
      state.objects.push(object);
      showNotice(`${festival.itemIcon} ${festival.item}出現了！`);
    }
    function collectObject(object, index) {
      state.objects.splice(index, 1);
      const amount = object.kind === 'boss' ? 36 : object.kind === 'gift' ? 18 : 14;
      addTokens(amount, object);
    }
    function hitObject(object) {
      if (state.hitCooldown > 0) return true;
      if (!G.getEquippedStick()) {
        G.showToast('🏏 請先裝備棒子再來攻擊！', '#8a6a20', '#5a3a10');
        return true;
      }
      state.hitCooldown = 0.65;
      object.hp -= 1;
      if (object.hp <= 0) {
        const index = state.objects.indexOf(object);
        if (index >= 0) collectObject(object, index);
      } else {
        G.showToast(`${object.kind === 'gift' ? '🎁 禮物盒' : '🐇 月兔首領'} 剩餘 ${object.hp} 次攻擊`, '#6a6a6a', '#3a3a3a');
      }
      return true;
    }
    function handleWorldClick(wx, wy) {
      if (!state.activeId) return false;
      const festival = festivalById[state.activeId];
      for (let i = state.objects.length - 1; i >= 0; i--) {
        const object = state.objects[i];
        if (Math.hypot(wx - object.x, wy - object.y) > 48) continue;
        if (object.kind === 'boss' || object.kind === 'gift') return hitObject(object);
        if (object.kind === 'click') { collectObject(object, i); return true; }
        if (object.kind === 'lantern') { collectObject(object, i); return true; }
      }
      return false;
    }
    function startMiniGame() {
      const festival = festivalById[state.activeId];
      if (!festival || !['memory', 'paddle', 'price', 'quiz'].includes(festival.mode)) return;
      if (festival.mode === 'memory') {
        const symbols = ['💗', '🌹'];
        const cards = symbols.concat(symbols).sort(() => Math.random() - 0.5);
        state.miniGame = { kind: 'memory', cards, open: [], matched: [], moves: 0 };
      } else if (festival.mode === 'paddle') {
        state.miniGame = { kind: 'paddle', strokes: 0, goal: 12 };
      } else if (festival.mode === 'price') {
        state.miniGame = { kind: 'price', round: 0, score: 0, choices: [] };
        newPriceRound();
      } else {
        state.miniGame = { kind: 'quiz', round: 0, score: 0, question: null };
        newQuizQuestion();
      }
      state.miniTimer = 30;
      buildPanel();
    }
    function newPriceRound() {
      const prices = [Math.floor(rnd(12, 100)), Math.floor(rnd(12, 100)), Math.floor(rnd(12, 100))];
      state.miniGame.choices = prices.map((price, i) => ({ price, icon: ['🧸', '🎧', '📷'][i] }));
    }
    function newQuizQuestion() {
      const a = Math.floor(rnd(2, 20));
      const b = Math.floor(rnd(1, 15));
      const subtract = Math.random() < 0.5;
      const answer = subtract ? Math.max(a, b) - Math.min(a, b) : a + b;
      const wrong = new Set([answer]);
      while (wrong.size < 4) wrong.add(Math.max(0, answer + Math.floor(rnd(-8, 9))));
      state.miniGame.question = {
        text: subtract ? `${Math.max(a, b)} − ${Math.min(a, b)}` : `${a} + ${b}`,
        answer, choices: [...wrong].sort(() => Math.random() - 0.5)
      };
    }
    function miniGameComplete(success) {
      if (success) addTokens(30);
      else G.showToast('再試一次，活動挑戰還在等你！', '#6a6a6a', '#3a3a3a');
      state.miniGame = null;
      buildPanel();
    }
    function chooseMemoryCard(index) {
      const game = state.miniGame;
      if (!game || game.kind !== 'memory' || game.open.length >= 2 || game.matched.includes(index)) return;
      game.open.push(index);
      if (game.open.length === 2) {
        game.moves++;
        if (game.cards[game.open[0]] === game.cards[game.open[1]]) {
          game.matched.push(...game.open);
          game.open = [];
          if (game.matched.length === game.cards.length) miniGameComplete(true);
        } else {
          setTimeout(() => {
            if (state.miniGame === game) {
              game.open = [];
              buildPanel();
            }
          }, 650);
        }
      }
      buildPanel();
    }
    function handleMiniChoice(value) {
      const game = state.miniGame;
      if (!game) return;
      if (game.kind === 'paddle') {
        game.strokes++;
        if (game.strokes >= game.goal) miniGameComplete(true);
        else buildPanel();
        return;
      }
      if (game.kind === 'price') {
        const cheapest = Math.min(...game.choices.map(c => c.price));
        if (game.choices[value].price === cheapest) game.score++;
        game.round++;
        if (game.round >= 3) miniGameComplete(game.score >= 2);
        else { newPriceRound(); buildPanel(); }
        return;
      }
      if (game.kind === 'quiz') {
        if (value === game.question.answer) game.score++;
        game.round++;
        if (game.round >= 3) miniGameComplete(game.score >= 2);
        else { newQuizQuestion(); buildPanel(); }
      }
    }
    function useFragment(egg, festivalId) {
      const festival = festivalById[festivalId];
      const inventory = state.fragments[festivalId] || 0;
      if (!festival || inventory <= 0) return;
      const mutationId = 'festival_' + festivalId;
      if (hasMutation(egg, festivalId)) {
        G.showToast(`${festival.icon} 這顆蛋已經有${festival.name}變異`, '#6a6a6a', '#3a3a3a');
        return;
      }
      state.fragments[festivalId] = inventory - 1;
      egg.mutations = egg.mutations || {};
      egg.mutations[mutationId] = true;
      recalcMultipliers();
      G.showToast(`${festival.icon} ${egg.name}獲得${festival.name}變異，寵物收益 ×${festival.multiplier}`, festival.color, '#54351a');
      buildPanel();
      updateUI();
      saveGame(true);
    }
    function buyFragment() {
      const festival = festivalById[state.activeId];
      if (!festival || currentFestival(new Date())?.id !== festival.id) return;
      const balance = state.tokens[festival.id] || 0;
      if (balance < FRAGMENT_PRICE) {
        G.showToast(`代幣不足，需要 ${FRAGMENT_PRICE} 枚`, '#8a2a2a', '#5a0a0a');
        return;
      }
      state.tokens[festival.id] = balance - FRAGMENT_PRICE;
      state.fragments[festival.id] = (state.fragments[festival.id] || 0) + 1;
      G.showToast(`${festival.icon} 已兌換【${festival.name}碎片】×1（收益 ×${festival.multiplier}）`, festival.color, '#54351a');
      buildPanel();
      refreshUI();
      saveGame(true);
    }
    function buildPanel() {
      const panel = document.getElementById('festivalPanel');
      if (!panel) return;
      const festival = festivalById[state.panelFestivalId || state.activeId];
      const title = document.getElementById('festivalTitle');
      const stats = document.getElementById('festivalInfo');
      const activity = document.getElementById('festivalActivity');
      const inventory = document.getElementById('festivalInventory');
      const eggs = document.getElementById('festivalEggs');
      if (!festival) return;
      title.textContent = `${festival.icon} ${festival.name}活動`;
      stats.innerHTML = `🪙 代幣：<b>${state.tokens[festival.id] || 0}</b>　🧩 全部碎片：<b>${fragmentTotal()}</b>　💰 碎片倍率：<b>×${festival.multiplier}</b>`;
      activity.innerHTML = '';
      const desc = document.createElement('div');
      desc.className = 'festival-description';
      desc.textContent = festival.description;
      activity.appendChild(desc);
      if (state.activeId === festival.id && ['memory', 'paddle', 'price', 'quiz'].includes(festival.mode)) {
        const game = state.miniGame;
        if (!game) {
          const button = document.createElement('button');
          button.className = 'festival-action';
          button.textContent = festival.mode === 'memory' ? '開始愛心配對' : festival.mode === 'paddle' ? '開始龍舟競速' : festival.mode === 'price' ? '開始比價挑戰' : '開始心算挑戰';
          button.onclick = startMiniGame;
          activity.appendChild(button);
        } else if (game.kind === 'memory') {
          const label = document.createElement('div');
          label.className = 'festival-game-label';
          label.textContent = `翻開相同圖案（剩餘 ${state.miniTimer} 秒）`;
          activity.appendChild(label);
          const grid = document.createElement('div');
          grid.className = 'festival-memory';
          game.cards.forEach((card, i) => {
            const button = document.createElement('button');
            button.className = 'festival-action memory-card';
            button.textContent = game.open.includes(i) || game.matched.includes(i) ? card : '❔';
            button.disabled = game.matched.includes(i) || game.open.includes(i);
            button.onclick = () => chooseMemoryCard(i);
            grid.appendChild(button);
          });
          activity.appendChild(grid);
        } else if (game.kind === 'paddle') {
          const label = document.createElement('div');
          label.className = 'festival-game-label';
          label.textContent = `划槳進度：${game.strokes} / ${game.goal}（剩餘 ${state.miniTimer} 秒）`;
          activity.appendChild(label);
          const button = document.createElement('button');
          button.className = 'festival-action';
          button.textContent = '🚣 用力划槳！';
          button.onclick = () => handleMiniChoice(0);
          activity.appendChild(button);
        } else if (game.kind === 'price') {
          const label = document.createElement('div');
          label.className = 'festival-game-label';
          label.textContent = `選出最低價商品　${game.round + 1} / 3（剩餘 ${state.miniTimer} 秒）`;
          activity.appendChild(label);
          game.choices.forEach((choice, i) => {
            const button = document.createElement('button');
            button.className = 'festival-action';
            button.textContent = `${choice.icon} ${choice.price} 元`;
            button.onclick = () => handleMiniChoice(i);
            activity.appendChild(button);
          });
        } else {
          const label = document.createElement('div');
          label.className = 'festival-game-label';
          label.textContent = `心算：${game.question.text} = ?　${game.round + 1} / 3（剩餘 ${state.miniTimer} 秒）`;
          activity.appendChild(label);
          game.question.choices.forEach(answer => {
            const button = document.createElement('button');
            button.className = 'festival-action';
            button.textContent = answer;
            button.onclick = () => handleMiniChoice(answer);
            activity.appendChild(button);
          });
        }
      }
      document.getElementById('festivalBuy').textContent = `兌換碎片（${FRAGMENT_PRICE} 🪙）`;
      document.getElementById('festivalBuy').disabled = currentFestival(new Date())?.id !== festival.id
        || (state.tokens[festival.id] || 0) < FRAGMENT_PRICE;
      inventory.innerHTML = '';
      const inventoryTitle = document.createElement('div');
      inventoryTitle.className = 'festival-section-title';
      inventoryTitle.textContent = '永久碎片庫（過往活動碎片也可以使用）';
      inventory.appendChild(inventoryTitle);
      FESTIVALS.forEach(f => {
        const count = state.fragments[f.id] || 0;
        const row = document.createElement('div');
        row.className = 'festival-fragment-row';
        row.textContent = `${f.icon} ${f.name}碎片 ×${count}　收益 ×${f.multiplier}`;
        inventory.appendChild(row);
      });
      eggs.innerHTML = '';
      const eggTitle = document.createElement('div');
      eggTitle.className = 'festival-section-title';
      eggTitle.textContent = '對孵化器中的蛋使用碎片（成功後孵出的寵物永久保留倍率）';
      eggs.appendChild(eggTitle);
      if (!S.hatchery.length) {
        const empty = document.createElement('div');
        empty.className = 'festival-empty';
        empty.textContent = '孵化器中目前沒有蛋。';
        eggs.appendChild(empty);
      }
      S.hatchery.forEach(egg => {
        const card = document.createElement('div');
        card.className = 'festival-egg';
        const name = document.createElement('b');
        name.textContent = `${egg.name}${egg.favorite ? ' ❤️' : ''}`;
        card.appendChild(name);
        const mutations = FESTIVALS.filter(f => hasMutation(egg, f.id)).map(f => `${f.icon}×${f.multiplier}`);
        const status = document.createElement('span');
        status.textContent = mutations.length ? `已附加 ${mutations.join(' ')}` : egg.finished ? '✨ 可打開' : '⏳ 孵蛋中';
        card.appendChild(status);
        const buttons = document.createElement('div');
        buttons.className = 'festival-fragment-buttons';
        FESTIVALS.filter(f => (state.fragments[f.id] || 0) > 0 && !hasMutation(egg, f.id)).forEach(f => {
          const button = document.createElement('button');
          button.className = 'festival-action small';
          button.textContent = `${f.icon} 使用×${f.multiplier}`;
          button.onclick = () => useFragment(egg, f.id);
          buttons.appendChild(button);
        });
        if (!buttons.children.length) {
          const note = document.createElement('span');
          note.className = 'festival-empty';
          note.textContent = fragmentTotal() ? '此蛋已擁有所有可用碎片的變異' : '目前沒有可用碎片';
          buttons.appendChild(note);
        }
        card.appendChild(buttons);
        eggs.appendChild(card);
      });
    }
    function injectDOM() {
      if (document.getElementById('festivalTokensStat')) return;
      const stats = document.querySelector('.stats');
      const buttons = document.querySelector('.btns-right');
      if (stats) {
        const tokenStat = document.createElement('div');
        tokenStat.id = 'festivalTokensStat';
        tokenStat.className = 'stat festival-stat';
        tokenStat.style.display = 'none';
        tokenStat.innerHTML = '🪙 <b id="festivalTokensLabel">0</b>';
        stats.appendChild(tokenStat);
      }
      if (buttons) {
        const button = document.createElement('button');
        button.id = 'festivalButton';
        button.className = 'btn-right festival-button';
        button.style.display = 'none';
        button.addEventListener('click', () => {
          const festival = currentFestival(new Date());
          state.panelFestivalId = festival ? festival.id : (FESTIVALS.find(f => state.fragments[f.id] > 0) || FESTIVALS[0]).id;
          state.panelOpen = true;
          document.getElementById('festivalPanel').classList.add('open');
          buildPanel();
        });
        buttons.appendChild(button);
      }
      const style = document.createElement('style');
      style.id = 'festivalStyles';
      style.textContent = `
        .stat.festival-stat{background:linear-gradient(180deg,#fff1b8dd,#f3cf70dd);border-color:#b38324}
        .btn-right.festival-button{background:linear-gradient(180deg,#ffe27c,#f0a52e);border-color:#a96d16;color:#4a2900}
        .festival-notice{position:fixed;top:125px;left:50%;transform:translateX(-50%);z-index:100000;opacity:0;pointer-events:none;background:#fff2bf;border:3px solid #c38a25;border-radius:12px;padding:7px 16px;color:#422800;font-weight:900;transition:opacity .2s;white-space:nowrap}
        .festival-notice.show{opacity:1}
        .festival-panel{position:fixed;inset:0;background:rgba(22,28,38,.96);backdrop-filter:blur(8px);z-index:9999;display:none;flex-direction:column;padding:64px 12px 14px;overflow-y:auto;color:#fff}
        .festival-panel.open{display:flex}
        .festival-header{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px}
        .festival-header h2{color:#ffe28a;font-size:1.1rem}
        .festival-header button,.festival-action{border:2px solid #ae7a23;border-radius:8px;padding:7px 11px;background:linear-gradient(180deg,#ffe27c,#e9a43c);color:#392400;font-weight:900;cursor:pointer}
        .festival-info{color:#fff0ac;font-weight:800;margin-bottom:8px}
        .festival-description,.festival-game-label{font-weight:800;line-height:1.5;margin:5px 0 9px}
        .festival-action{margin:3px;white-space:nowrap}
        .festival-action:disabled{opacity:.45;cursor:not-allowed}
        .festival-action.small{font-size:.65rem;padding:4px 7px}
        .festival-memory{display:grid;grid-template-columns:repeat(4,minmax(45px,1fr));gap:5px;max-width:320px}
        .festival-memory .memory-card{font-size:1.3rem;min-height:54px}
        .festival-section-title{color:#ffe28a;font-weight:900;margin:12px 0 6px}
        .festival-inventory{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:4px}
        .festival-fragment-row,.festival-egg{background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.2);border-radius:8px;padding:7px}
        .festival-egg{display:flex;flex-direction:column;gap:5px;margin:5px 0}
        .festival-fragment-buttons{display:flex;flex-wrap:wrap;gap:2px}
        .festival-empty{color:#ccc;font-size:.8rem;padding:5px}
        #festivalBuy{align-self:flex-start;margin:8px 0}
      `;
      document.head.appendChild(style);
      const notice = document.createElement('div');
      notice.id = 'festivalNotice';
      notice.className = 'festival-notice';
      document.body.appendChild(notice);
      const panel = document.createElement('div');
      panel.id = 'festivalPanel';
      panel.className = 'festival-panel';
      panel.innerHTML = `
        <div class="festival-header"><h2 id="festivalTitle"></h2><button id="festivalClose">✕ 關閉</button></div>
        <div class="festival-info" id="festivalInfo"></div>
        <div id="festivalActivity"></div>
        <button id="festivalBuy" class="festival-action"></button>
        <div class="festival-inventory" id="festivalInventory"></div>
        <div id="festivalEggs"></div>`;
      document.body.appendChild(panel);
      document.getElementById('festivalClose').addEventListener('click', closePanel);
      document.getElementById('festivalBuy').addEventListener('click', buyFragment);
      window.addEventListener('keydown', e => {
        if (e.key === 'Escape' && state.panelOpen) { e.preventDefault(); closePanel(); }
      });
    }
    function closePanel() {
      state.panelOpen = false;
      document.getElementById('festivalPanel').classList.remove('open');
    }
    function updateFestivalState() {
      const festival = currentFestival(new Date());
      const nextId = festival ? festival.id : null;
      if (nextId !== state.activeId) {
        const previous = state.activeId;
        state.activeId = nextId;
        if (festival) state.panelFestivalId = festival.id;
        state.objects = [];
        state.spawnTimer = 0;
        state.miniGame = null;
        if (festival) G.showToast(`${festival.icon} ${festival.name}活動開始！${festival.description}`, festival.color, '#54351a');
        else if (previous) G.showToast('本次節慶活動結束，已保留所有代幣與碎片。', '#5a5a5a', '#3a3a3a');
        if (state.panelOpen && festival) buildPanel();
      }
      refreshUI();
    }
    function refreshUI() {
      const festival = currentFestival(new Date());
      const show = !!festival || tokenTotal() > 0 || fragmentTotal() > 0;
      const stat = document.getElementById('festivalTokensStat');
      const button = document.getElementById('festivalButton');
      if (stat) stat.style.display = show ? 'flex' : 'none';
      if (button) {
        button.style.display = show ? 'flex' : 'none';
        button.textContent = festival ? `${festival.icon} ${festival.name}` : `🧩 節慶碎片`;
      }
      const label = document.getElementById('festivalTokensLabel');
      if (label) {
        const balance = festival ? state.tokens[festival.id] || 0 : tokenTotal();
        label.textContent = `${balance} / 🧩${fragmentTotal()}`;
      }
      if (state.panelOpen) {
        const panelFestival = festivalById[state.panelFestivalId || state.activeId];
        const info = document.getElementById('festivalInfo');
        const buy = document.getElementById('festivalBuy');
        if (panelFestival && info) {
          info.innerHTML = `🪙 代幣：<b>${state.tokens[panelFestival.id] || 0}</b>　🧩 全部碎片：<b>${fragmentTotal()}</b>　💰 碎片倍率：<b>×${panelFestival.multiplier}</b>`;
        }
        if (buy && panelFestival) {
          buy.disabled = currentFestival(new Date())?.id !== panelFestival.id
            || (state.tokens[panelFestival.id] || 0) < FRAGMENT_PRICE;
        }
      }
    }
    function onUpdate(dt) {
      state.hitCooldown = Math.max(0, state.hitCooldown - dt);
      if (!state.activeId) return;
      const festival = festivalById[state.activeId];
      if (festival.mode === 'walk') {
        for (let i = state.objects.length - 1; i >= 0; i--) {
          const object = state.objects[i];
          if (Math.hypot(S.player.x - object.x, S.player.y - object.y) < 38) collectObject(object, i);
        }
      }
      if (state.miniGame) {
        state.miniTimer = Math.max(0, state.miniTimer - dt);
        if (state.miniTimer <= 0) miniGameComplete(false);
      }
      state.spawnTimer += dt;
      while (state.spawnTimer >= SPAWN_SECONDS) {
        state.spawnTimer -= SPAWN_SECONDS;
        spawnObject();
      }
    }
    function drawWorld(ctx) {
      if (!state.activeId) return;
      const festival = festivalById[state.activeId];
      ctx.save();
      for (const object of state.objects) {
        const p = worldToScreen(object.x, object.y);
        if (p.y < -70 || p.y > G.getH() + 70) continue;
        const bob = Math.sin(S.time * 3 + object.bob) * 5;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = '32px "Segoe UI Emoji","Segoe UI",sans-serif';
        ctx.shadowBlur = 14;
        ctx.shadowColor = festival.color;
        const icon = object.kind === 'boss' ? '🐇' : object.kind === 'gift' ? '🎁' : object.kind === 'lantern' ? '🏮' : object.kind === 'walk' ? '🌸' : object.kind === 'halloween' ? '🍬' : object.kind === 'summer' ? '🏖️' : festival.itemIcon;
        ctx.fillText(icon, p.x, p.y + bob);
        ctx.shadowBlur = 0;
        if (object.kind === 'boss' || object.kind === 'gift') {
          ctx.fillStyle = '#351b18';
          ctx.fillRect(p.x - 25, p.y - 29 + bob, 50, 5);
          ctx.fillStyle = '#f44747';
          ctx.fillRect(p.x - 25, p.y - 29 + bob, 50 * object.hp / object.maxHp, 5);
          ctx.font = '900 10px sans-serif';
          ctx.fillStyle = '#fff';
          ctx.fillText(`🏏 ${object.hp}/${object.maxHp}`, p.x, p.y + 30 + bob);
        } else if (object.kind === 'click' || object.kind === 'lantern') {
          ctx.font = '900 10px sans-serif';
          ctx.fillStyle = '#fff';
          ctx.fillText('+14', p.x, p.y + 25 + bob);
        }
      }
      ctx.restore();
    }
    function drawBackground(ctx, width, height) {
      if (!state.activeId) return;
      const festival = festivalById[state.activeId];
      ctx.save();
      ctx.globalAlpha = 0.12;
      ctx.fillStyle = festival.color;
      ctx.fillRect(0, 0, width, height);
      ctx.globalAlpha = 0.26;
      ctx.font = '28px "Segoe UI Emoji","Segoe UI",sans-serif';
      ctx.textAlign = 'center';
      for (let i = 0; i < 8; i++) {
        const x = (i * 181 + Math.sin(S.time * 0.4 + i) * 30) % (width + 80);
        const y = ((i * 127 + S.time * 13) % (height + 60)) - 30;
        ctx.fillText(festival.icon, x, y);
      }
      ctx.restore();
    }
    function onSave() {
      return {
        festivalTokens: state.tokens,
        festivalFragments: state.fragments,
        halloweenTokens: state.tokens.halloween || 0,
        halloweenFragments: state.fragments.halloween || 0
      };
    }
    function onLoad(data) {
      const savedTokens = data && data.festivalTokens && typeof data.festivalTokens === 'object' ? data.festivalTokens : {};
      const savedFragments = data && data.festivalFragments && typeof data.festivalFragments === 'object' ? data.festivalFragments : {};
      state.tokens = {};
      state.fragments = {};
      FESTIVALS.forEach(f => {
        const tokenCount = Number(savedTokens[f.id]);
        const fragmentCount = Number(savedFragments[f.id]);
        state.tokens[f.id] = Number.isFinite(tokenCount) && tokenCount > 0 ? Math.floor(tokenCount) : 0;
        state.fragments[f.id] = Number.isFinite(fragmentCount) && fragmentCount > 0 ? Math.floor(fragmentCount) : 0;
      });
      if (!savedTokens.halloween && Number.isFinite(data && data.halloweenTokens)) {
        state.tokens.halloween = Math.max(state.tokens.halloween, Math.floor(data.halloweenTokens));
      }
      if (!savedFragments.halloween && Number.isFinite(data && data.halloweenFragments)) {
        state.fragments.halloween = Math.max(state.fragments.halloween, Math.floor(data.halloweenFragments));
      }
      state.activeId = currentFestival(new Date())?.id || null;
      recalcMultipliers();
    }
    function onUIUpdate() {
      refreshUI();
    }
    function onInit() {
      if (state.initialized) return;
      state.initialized = true;
      injectDOM();
      state.activeId = currentFestival(new Date())?.id || null;
      updateFestivalState();
      setInterval(updateFestivalState, 30000);
      setInterval(() => {
        if (!state.panelOpen || !state.miniGame) return;
        const label = document.querySelector('#festivalActivity .festival-game-label');
        if (label) label.textContent = label.textContent.replace(/剩餘 \\d+ 秒/, `剩餘 ${Math.ceil(state.miniTimer)} 秒`);
      }, 250);
      setInterval(recalcMultipliers, 1000);
      refreshUI();
    }

    HOOKS.onUpdate.push(onUpdate);
    HOOKS.onDrawBackground.push(drawBackground);
    HOOKS.onDrawWorld.push(drawWorld);
    HOOKS.onClick.push(handleWorldClick);
    HOOKS.onSave.push(onSave);
    HOOKS.onLoad.push(onLoad);
    HOOKS.onUIUpdate.push(onUIUpdate);
    HOOKS.onInit.push(onInit);
    if (window.raingodGameReadyFlag) onInit();
  }
  start();
})();

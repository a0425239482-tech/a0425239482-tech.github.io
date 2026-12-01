// ==========================================================================
// 南投山林漫遊 - 應用程式核心邏輯
// 包含：行程編輯、預算試算、地圖連動、主題切換與背景螢火粒子特效
// ==========================================================================

class NantouPlannerApp {
  constructor() {
    this.currentPlan = null;
    this.currentDayIndex = 0;
    this.selectedRegion = 'all';
    this.selectedCategory = 'all';
    this.searchQuery = '';
    this.map = null;
    this.mapMarkers = [];
    this.currentTheme = localStorage.getItem('nantou_theme') || 'emerald';

    this.init();
  }

  init() {
    this.applyTheme(this.currentTheme, false);
    this.loadPlanFromStorage();
    this.initElements();
    this.bindEvents();
    this.initFirefliesCanvas();
    this.renderAll();
  }

  // 主題切換功能 (晨曦茶園 / 暗空星河 / 日月晨光)
  applyTheme(themeName, showToastMsg = true) {
    this.currentTheme = themeName;
    localStorage.setItem('nantou_theme', themeName);

    document.body.classList.remove('theme-starry', 'theme-sunrise');
    if (themeName === 'starry') {
      document.body.classList.add('theme-starry');
    } else if (themeName === 'sunrise') {
      document.body.classList.add('theme-sunrise');
    }

    // 更新切換按鈕狀態
    document.querySelectorAll('.theme-btn').forEach(btn => {
      if (btn.getAttribute('data-theme') === themeName) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    if (showToastMsg) {
      const names = {
        emerald: '🌿 晨曦茶園',
        starry: '🌌 暗空星河',
        sunrise: '🌅 日月晨光'
      };
      this.showToast(`已切換為「${names[themeName] || themeName}」主題氛圍！`);
    }
  }

  // 從 LocalStorage 載入或使用預設經典行程
  loadPlanFromStorage() {
    const saved = localStorage.getItem('nantou_my_plan');
    if (saved) {
      try {
        this.currentPlan = JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse saved plan:', e);
        this.loadPresetPlan('plan-3d-classic', false);
      }
    } else {
      this.loadPresetPlan('plan-3d-classic', false);
    }
  }

  savePlanToStorage() {
    localStorage.setItem('nantou_my_plan', JSON.stringify(this.currentPlan));
    this.updateStatsBar();
  }

  // 初始化 DOM 元素快取
  initElements() {
    this.tabButtons = document.querySelectorAll('.nav-tab-btn');
    this.tabPanes = document.querySelectorAll('.tab-pane');

    this.planTitleInput = document.getElementById('plan-title-input');
    this.daySelectorContainer = document.getElementById('day-selector-bar');
    this.timelineContainer = document.getElementById('timeline-list');
    this.currentDayTitle = document.getElementById('current-day-title');
    this.budgetTotalDisplay = document.getElementById('budget-total');
    this.budgetBreakdown = document.getElementById('budget-breakdown');

    this.spotsGrid = document.getElementById('spots-grid');
    this.searchInput = document.getElementById('spot-search-input');
    this.regionFilters = document.getElementById('region-filters');
    this.categoryFilters = document.getElementById('category-filters');

    this.presetsGrid = document.getElementById('presets-grid');
    this.checklistContainer = document.getElementById('packing-checklist-container');

    this.totalSpotsCountEl = document.getElementById('total-spots-count');
    this.totalDaysCountEl = document.getElementById('total-days-count');
    this.estCostEl = document.getElementById('est-cost-pill');

    this.modalOverlay = document.getElementById('spot-modal-overlay');
    this.modalTitle = document.getElementById('modal-title');
    this.modalBody = document.getElementById('modal-body');
    this.modalAddBtn = document.getElementById('modal-add-btn');
    this.modalCloseBtn = document.getElementById('modal-close-btn');
  }

  // 綁定互動事件
  bindEvents() {
    // 頁籤切換
    this.tabButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const targetTab = btn.getAttribute('data-tab');
        this.switchTab(targetTab);
      });
    });

    // 主題按鈕點擊
    document.querySelectorAll('.theme-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const theme = btn.getAttribute('data-theme');
        this.applyTheme(theme, true);
      });
    });

    // 行程標題變更
    if (this.planTitleInput) {
      this.planTitleInput.addEventListener('change', (e) => {
        this.currentPlan.name = e.target.value;
        this.savePlanToStorage();
        this.showToast('行程名稱已更新！');
      });
    }

    // 搜尋輸入
    if (this.searchInput) {
      this.searchInput.addEventListener('input', (e) => {
        this.searchQuery = e.target.value.trim().toLowerCase();
        this.renderSpotsExplorer();
      });
    }

    // 關閉 Modal
    if (this.modalCloseBtn) {
      this.modalCloseBtn.addEventListener('click', () => this.closeModal());
    }
    if (this.modalOverlay) {
      this.modalOverlay.addEventListener('click', (e) => {
        if (e.target === this.modalOverlay) this.closeModal();
      });
    }

    // 列印
    const printBtn = document.getElementById('btn-print-plan');
    if (printBtn) {
      printBtn.addEventListener('click', () => window.print());
    }

    // 匯出 JSON
    const exportBtn = document.getElementById('btn-export-plan');
    if (exportBtn) {
      exportBtn.addEventListener('click', () => this.exportPlanJSON());
    }

    // 匯入 JSON
    const importFileInput = document.getElementById('import-file-input');
    const importBtn = document.getElementById('btn-import-plan');
    if (importBtn && importFileInput) {
      importBtn.addEventListener('click', () => importFileInput.click());
      importFileInput.addEventListener('change', (e) => this.importPlanJSON(e));
    }

    // 新增自訂景點
    const addCustomBtn = document.getElementById('btn-add-custom-item');
    if (addCustomBtn) {
      addCustomBtn.addEventListener('click', () => this.openCustomItemModal());
    }

    // 重設行程
    const resetBtn = document.getElementById('btn-reset-plan');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        if (confirm('確定要建立全新空白行程嗎？目前的自訂內容將會被清空。')) {
          this.createNewEmptyPlan();
        }
      });
    }
  }

  // ==========================================================================
  // 背景螢火微光 / 粒子流動動畫 (Fireflies Particles Effect)
  // ==========================================================================
  initFirefliesCanvas() {
    const canvas = document.getElementById('fireflies-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    const fireflyCount = 28;
    const fireflies = [];

    for (let i = 0; i < fireflyCount; i++) {
      fireflies.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 2.2 + 1,
        alpha: Math.random() * 0.7 + 0.2,
        alphaSpeed: (Math.random() * 0.02 + 0.005) * (Math.random() > 0.5 ? 1 : -1),
        speedX: (Math.random() - 0.5) * 0.5,
        speedY: (Math.random() - 0.5) * 0.5
      });
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      fireflies.forEach(p => {
        p.x += p.speedX;
        p.y += p.speedY;
        p.alpha += p.alphaSpeed;

        if (p.alpha > 0.85 || p.alpha < 0.15) {
          p.alphaSpeed = -p.alphaSpeed;
        }

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        // 依據當前主題調配螢光色調
        let glowColor = 'rgba(167, 243, 208, '; // 晨曦茶園綠
        if (this.currentTheme === 'starry') {
          glowColor = 'rgba(192, 132, 252, '; // 暗空星河紫
        } else if (this.currentTheme === 'sunrise') {
          glowColor = 'rgba(253, 224, 71, '; // 日月晨曦金
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = glowColor + p.alpha + ')';
        ctx.shadowBlur = 10;
        ctx.shadowColor = glowColor + '0.8)';
        ctx.fill();
      });

      requestAnimationFrame(render);
    };

    render();
  }

  // 渲染所有視圖
  renderAll() {
    this.renderPlanHeader();
    this.renderDaySelector();
    this.renderTimeline();
    this.renderBudgetSidebar();
    this.renderFilterButtons();
    this.renderSpotsExplorer();
    this.renderPresetPlans();
    this.renderPackingChecklist();
    this.renderWeatherGuide();
    this.renderTrafficTips();
    this.updateStatsBar();
  }

  // 切換頁籤
  switchTab(tabId) {
    this.tabButtons.forEach(b => b.classList.remove('active'));
    this.tabPanes.forEach(p => p.classList.remove('active'));

    const activeBtn = document.querySelector(`.nav-tab-btn[data-tab="${tabId}"]`);
    const activePane = document.getElementById(tabId);

    if (activeBtn) activeBtn.classList.add('active');
    if (activePane) activePane.classList.add('active');

    if (tabId === 'map-view') {
      setTimeout(() => this.initLeafletMap(), 100);
    }
  }

  // 行程規劃功能
  renderPlanHeader() {
    if (this.planTitleInput) {
      this.planTitleInput.value = this.currentPlan.name || '我的南投夢幻之旅';
    }
  }

  renderDaySelector() {
    if (!this.daySelectorContainer) return;
    this.daySelectorContainer.innerHTML = '';

    this.currentPlan.days.forEach((day, idx) => {
      const chip = document.createElement('button');
      chip.className = `day-chip ${idx === this.currentDayIndex ? 'active' : ''}`;
      chip.innerHTML = `<span>Day ${day.dayNumber}</span>`;
      chip.addEventListener('click', () => {
        this.currentDayIndex = idx;
        this.renderDaySelector();
        this.renderTimeline();
      });
      this.daySelectorContainer.appendChild(chip);
    });

    const addDayBtn = document.createElement('button');
    addDayBtn.className = 'add-day-btn';
    addDayBtn.innerHTML = '+ 增加第 ' + (this.currentPlan.days.length + 1) + ' 天';
    addDayBtn.addEventListener('click', () => this.addNewDay());
    this.daySelectorContainer.appendChild(addDayBtn);
  }

  addNewDay() {
    const nextDayNum = this.currentPlan.days.length + 1;
    this.currentPlan.days.push({
      dayNumber: nextDayNum,
      title: `Day ${nextDayNum}：南投自在漫遊`,
      items: []
    });
    this.currentDayIndex = this.currentPlan.days.length - 1;
    this.savePlanToStorage();
    this.renderDaySelector();
    this.renderTimeline();
    this.showToast(`已新增 Day ${nextDayNum}！`);
  }

  renderTimeline() {
    if (!this.timelineContainer) return;
    const currentDay = this.currentPlan.days[this.currentDayIndex];
    if (!currentDay) return;

    if (this.currentDayTitle) {
      this.currentDayTitle.textContent = currentDay.title || `Day ${currentDay.dayNumber} 行程`;
    }

    if (!currentDay.items || currentDay.items.length === 0) {
      this.timelineContainer.innerHTML = `
        <div class="empty-timeline">
          <div class="empty-timeline-icon">⛰️</div>
          <h4>本日尚未安排行程</h4>
          <p style="margin-top: 0.5rem; color: var(--text-muted); font-size: 0.9rem;">
            可至「景點美食庫」點擊「➕ 加入行程」，或點擊右上方「自訂景點」直接添加！
          </p>
        </div>
      `;
      return;
    }

    this.timelineContainer.innerHTML = '';
    currentDay.items.forEach((item, itemIdx) => {
      const spot = NANTOU_DATA.spots.find(s => s.id === item.spotId) || {
        name: item.customName || '自訂私房景點',
        costEstimate: item.costEstimate || 0,
        stayMinutes: item.stayMinutes || 60,
        address: item.address || '南投縣',
        openHours: item.openHours || '無限制',
        image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80'
      };

      const itemCard = document.createElement('div');
      itemCard.className = 'timeline-item';
      itemCard.innerHTML = `
        <div class="timeline-item-node"></div>
        <div class="timeline-item-header">
          <div class="timeline-item-title-wrap">
            <input type="time" class="form-input timeline-time-input" 
                   value="${item.time || '10:00'}" data-time-idx="${itemIdx}" title="點擊設定出發/抵達時間">
            <h4 class="item-spot-name">${spot.name}</h4>
          </div>
          <div class="item-actions">
            ${itemIdx > 0 ? `<button class="icon-btn" title="上移" data-action="move-up" data-idx="${itemIdx}">⬆️</button>` : ''}
            ${itemIdx < currentDay.items.length - 1 ? `<button class="icon-btn" title="下移" data-action="move-down" data-idx="${itemIdx}">⬇️</button>` : ''}
            <button class="icon-btn" title="刪除此項目" data-action="delete" data-idx="${itemIdx}">🗑️</button>
          </div>
        </div>

        <textarea class="item-note-input" placeholder="備註筆記（例如：提前30分購票、必吃美食、停車資訊...）" data-note-idx="${itemIdx}">${item.note || ''}</textarea>

        <div class="item-meta-row">
          <span class="meta-pill">⏱️ 預計停留：<strong>${spot.stayMinutes} 分鐘</strong></span>
          <span class="meta-pill">💰 費用預估：<strong>NT$ ${spot.costEstimate}</strong></span>
          <span class="meta-pill" style="white-space: normal;">📍 ${spot.address}</span>
        </div>
      `;

      const timeInput = itemCard.querySelector(`[data-time-idx="${itemIdx}"]`);
      if (timeInput) {
        timeInput.addEventListener('change', (e) => {
          item.time = e.target.value;
          this.savePlanToStorage();
        });
      }

      const noteInput = itemCard.querySelector(`[data-note-idx="${itemIdx}"]`);
      if (noteInput) {
        noteInput.addEventListener('input', (e) => {
          item.note = e.target.value;
          this.savePlanToStorage();
        });
      }

      const actionBtns = itemCard.querySelectorAll('.icon-btn');
      actionBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          const action = btn.getAttribute('data-action');
          const idx = parseInt(btn.getAttribute('data-idx'));
          if (action === 'delete') {
            currentDay.items.splice(idx, 1);
            this.savePlanToStorage();
            this.renderTimeline();
            this.renderBudgetSidebar();
            this.showToast('已移除景點');
          } else if (action === 'move-up' && idx > 0) {
            const temp = currentDay.items[idx];
            currentDay.items[idx] = currentDay.items[idx - 1];
            currentDay.items[idx - 1] = temp;
            this.savePlanToStorage();
            this.renderTimeline();
          } else if (action === 'move-down' && idx < currentDay.items.length - 1) {
            const temp = currentDay.items[idx];
            currentDay.items[idx] = currentDay.items[idx + 1];
            currentDay.items[idx + 1] = temp;
            this.savePlanToStorage();
            this.renderTimeline();
          }
        });
      });

      this.timelineContainer.appendChild(itemCard);
    });
  }

  renderBudgetSidebar() {
    let ticketCost = 0;
    this.currentPlan.days.forEach(day => {
      day.items.forEach(item => {
        const spot = NANTOU_DATA.spots.find(s => s.id === item.spotId);
        if (spot) {
          ticketCost += (spot.costEstimate || 0);
        } else if (item.costEstimate) {
          ticketCost += parseInt(item.costEstimate) || 0;
        }
      });
    });

    const daysCount = this.currentPlan.days.length;
    const estFoodCost = daysCount * 800;
    const estStayCost = (daysCount - 1) * 2600;
    const estTransport = daysCount * 400;
    const grandTotal = ticketCost + estFoodCost + estStayCost + estTransport;

    const perPersonShare = Math.round(grandTotal / 2);
    if (this.budgetBreakdown) {
      this.budgetBreakdown.innerHTML = `
        <div class="budget-item-row">
          <span>🎟️ 門票與體驗費用</span>
          <strong>NT$ ${ticketCost.toLocaleString()}</strong>
        </div>
        <div class="budget-item-row">
          <span>🍜 餐飲在地小吃預估</span>
          <strong>NT$ ${estFoodCost.toLocaleString()}</strong>
        </div>
        <div class="budget-item-row">
          <span>🏡 渡假民宿 / 飯店預估</span>
          <strong>NT$ ${estStayCost.toLocaleString()}</strong>
        </div>
        <div class="budget-item-row">
          <span>🚗 交通油資 / 好行票券</span>
          <strong>NT$ ${estTransport.toLocaleString()}</strong>
        </div>
        <div style="background: var(--primary-50); padding: 0.55rem 0.75rem; border-radius: var(--radius-sm); margin-top: 0.75rem; border-left: 3px solid var(--primary-500); font-size: 0.78rem; color: var(--text-sub); line-height: 1.4;">
          💡 <strong>分攤提醒</strong>：住宿以整間雙人房計。若 2 人同行分攤，每人平均約 <strong>NT$ ${perPersonShare.toLocaleString()}</strong>！
        </div>
      `;
    }

    if (this.budgetTotalDisplay) {
      this.budgetTotalDisplay.textContent = `NT$ ${grandTotal.toLocaleString()}`;
    }

    return grandTotal;
  }

  updateStatsBar() {
    let totalSpots = 0;
    this.currentPlan.days.forEach(d => {
      totalSpots += (d.items ? d.items.length : 0);
    });

    if (this.totalSpotsCountEl) this.totalSpotsCountEl.textContent = `${totalSpots} 個景點`;
    if (this.totalDaysCountEl) this.totalDaysCountEl.textContent = `${this.currentPlan.days.length} 天行程`;
    
    const grandTotal = this.renderBudgetSidebar();
    if (this.estCostEl) this.estCostEl.textContent = `約 NT$ ${grandTotal.toLocaleString()}`;
  }

  addSpotToPlan(spotId, targetDayIndex = this.currentDayIndex) {
    if (!this.currentPlan.days[targetDayIndex]) {
      targetDayIndex = 0;
    }

    const day = this.currentPlan.days[targetDayIndex];
    let newTime = '09:30';
    if (day.items.length > 0) {
      const lastTime = day.items[day.items.length - 1].time || '09:30';
      const [h, m] = lastTime.split(':').map(Number);
      const nextHour = Math.min(20, h + 2);
      newTime = `${String(nextHour).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
    }

    day.items.push({
      spotId: spotId,
      time: newTime,
      note: ''
    });

    this.savePlanToStorage();
    this.renderTimeline();
    this.updateStatsBar();
    const spot = NANTOU_DATA.spots.find(s => s.id === spotId);
    this.showToast(`✨ 已將「${spot ? spot.name : '景點'}」加入 Day ${day.dayNumber}！`);
  }

  renderFilterButtons() {
    if (this.regionFilters) {
      this.regionFilters.innerHTML = '';
      NANTOU_DATA.regions.forEach(reg => {
        const btn = document.createElement('button');
        btn.className = `filter-btn ${reg.id === this.selectedRegion ? 'active' : ''}`;
        btn.textContent = reg.name;
        btn.addEventListener('click', () => {
          this.selectedRegion = reg.id;
          this.renderFilterButtons();
          this.renderSpotsExplorer();
        });
        this.regionFilters.appendChild(btn);
      });
    }

    if (this.categoryFilters) {
      this.categoryFilters.innerHTML = '';
      NANTOU_DATA.categories.forEach(cat => {
        const btn = document.createElement('button');
        btn.className = `filter-btn ${cat.id === this.selectedCategory ? 'active' : ''}`;
        btn.innerHTML = `${cat.icon} ${cat.name}`;
        btn.addEventListener('click', () => {
          this.selectedCategory = cat.id;
          this.renderFilterButtons();
          this.renderSpotsExplorer();
        });
        this.categoryFilters.appendChild(btn);
      });
    }
  }

  renderSpotsExplorer() {
    if (!this.spotsGrid) return;

    let filtered = NANTOU_DATA.spots.filter(spot => {
      const matchRegion = this.selectedRegion === 'all' || spot.region === this.selectedRegion;
      const matchCategory = this.selectedCategory === 'all' || spot.category === this.selectedCategory;
      const matchSearch = !this.searchQuery || 
                          spot.name.toLowerCase().includes(this.searchQuery) ||
                          spot.description.toLowerCase().includes(this.searchQuery) ||
                          spot.tags.some(t => t.toLowerCase().includes(this.searchQuery));
      return matchRegion && matchCategory && matchSearch;
    });

    if (filtered.length === 0) {
      this.spotsGrid.innerHTML = `
        <div style="grid-column: 1/-1; text-align: center; padding: 4rem 1rem; color: var(--text-muted);">
          <div style="font-size: 3rem; margin-bottom: 1rem;">🔍</div>
          <h3>找不到符合條件的南投景點</h3>
          <p>請嘗試更換篩選分類或清除關鍵字搜尋</p>
        </div>
      `;
      return;
    }

    this.spotsGrid.innerHTML = '';
    filtered.forEach(spot => {
      const regionName = NANTOU_DATA.regions.find(r => r.id === spot.region)?.name || '南投';
      const card = document.createElement('div');
      card.className = 'spot-card';
      card.innerHTML = `
        <div class="spot-card-img-wrapper">
          <img src="${spot.image}" alt="${spot.name}" class="spot-card-img" loading="lazy" 
               onerror="this.src='https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80'">
          <span class="spot-region-badge">${regionName}</span>
          <span class="spot-rating-badge">★ ${spot.rating}</span>
        </div>
        <div class="spot-card-body">
          <h3 class="spot-card-title">${spot.name}</h3>
          <div class="spot-tags">
            ${spot.tags.map(t => `<span class="spot-tag">#${t}</span>`).join('')}
          </div>
          <p class="spot-card-desc">${spot.description}</p>
          <div class="spot-card-info-row">
            <span>⏱️ 停留 ~${spot.stayMinutes}分</span>
            <span>💰 ${spot.costEstimate === 0 ? '免費入園' : `約 NT$ ${spot.costEstimate}`}</span>
          </div>
          <div class="spot-card-actions">
            <button class="btn btn-outline btn-sm" style="flex: 1;" data-action="view-details" data-id="${spot.id}">
              🔍 景點詳情
            </button>
            <button class="btn btn-primary btn-sm" style="flex: 1.2;" data-action="add-to-plan" data-id="${spot.id}">
              ➕ 加入行程
            </button>
          </div>
        </div>
      `;

      card.querySelector('[data-action="view-details"]').addEventListener('click', () => {
        this.openSpotDetailsModal(spot);
      });

      card.querySelector('[data-action="add-to-plan"]').addEventListener('click', () => {
        this.addSpotToPlan(spot.id);
      });

      this.spotsGrid.appendChild(card);
    });
  }

  openSpotDetailsModal(spot) {
    if (!this.modalOverlay) return;
    this.modalTitle.textContent = spot.name;
    const regionName = NANTOU_DATA.regions.find(r => r.id === spot.region)?.name || '南投';

    this.modalBody.innerHTML = `
      <img src="${spot.image}" alt="${spot.name}" style="width: 100%; height: 220px; object-fit: cover; border-radius: var(--radius-md); margin-bottom: 1.2rem;">
      <div style="display: flex; gap: 0.5rem; margin-bottom: 1rem; flex-wrap: wrap;">
        <span class="spot-region-badge" style="position: static; background: var(--primary-700);">${regionName}</span>
        <span class="spot-rating-badge" style="position: static;">★ 評分 ${spot.rating}</span>
        <span class="spot-tag" style="padding: 0.3rem 0.6rem;">預計停留 ${spot.stayMinutes} 分鐘</span>
      </div>
      <p style="font-size: 0.95rem; color: var(--text-main); margin-bottom: 1.2rem; line-height: 1.7;">
        ${spot.description}
      </p>
      
      <div style="background: var(--primary-50); padding: 1rem; border-radius: var(--radius-md); border-left: 4px solid var(--primary-500); margin-bottom: 1.2rem;">
        <h5 style="color: var(--primary-800); font-size: 0.92rem; margin-bottom: 0.3rem; font-weight: 700;">💡 達人旅行私房 Tips</h5>
        <p style="font-size: 0.88rem; color: var(--text-sub);">${spot.tips}</p>
      </div>

      <div style="font-size: 0.88rem; color: var(--text-sub); display: flex; flex-direction: column; gap: 0.5rem;">
        <div><strong>📍 地址位置：</strong> ${spot.address}</div>
        <div><strong>🕒 開放時間：</strong> ${spot.openHours}</div>
        <div><strong>🎟️ 費用預估：</strong> ${spot.costEstimate === 0 ? '免費參觀' : `約 NT$ ${spot.costEstimate}`}</div>
      </div>
    `;

    this.modalAddBtn.onclick = () => {
      this.addSpotToPlan(spot.id);
      this.closeModal();
    };

    this.modalOverlay.classList.add('active');
  }

  closeModal() {
    if (this.modalOverlay) this.modalOverlay.classList.remove('active');
  }

  initLeafletMap() {
    const mapContainer = document.getElementById('leaflet-map');
    if (!mapContainer) return;

    if (!this.map) {
      // 南投中心座標
      this.map = L.map('leaflet-map', {
        center: [23.90, 120.94],
        zoom: 10,
        zoomControl: true
      });

      // 1. ESRI 山林自然地形圖 (預設：超高清晰南投山脈與等高立體地形)
      const esriTopoLayer = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}', {
        attribution: 'Tiles &copy; Esri &mdash; Esri, DeLorme, NAVTEQ',
        maxZoom: 18
      });

      // 2. ESRI 經典全區街道圖 (清楚顯示台灣所有公路、幹道與地名)
      const esriStreetLayer = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', {
        attribution: 'Tiles &copy; Esri &mdash; Source: Esri, DeLorme, NAVTEQ',
        maxZoom: 18
      });

      // 3. ESRI 高空實景衛星圖
      const esriSatLayer = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
        attribution: 'Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye',
        maxZoom: 18
      });

      // 4. ESRI 暗空深色夜景底圖 (暗色星空模式)
      const esriDarkLayer = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}', {
        attribution: 'Tiles &copy; Esri &mdash; Esri, DeLorme, NAVTEQ',
        maxZoom: 16
      });

      // 5. ESRI 國家地理雜誌風格圖
      const esriNatGeoLayer = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/NatGeo_World_Map/MapServer/tile/{z}/{y}/{x}', {
        attribution: 'Tiles &copy; Esri &mdash; National Geographic, Esri, DeLorme, NAVTEQ',
        maxZoom: 16
      });

      // 預設加載山林自然地形圖
      esriTopoLayer.addTo(this.map);

      // 加入圖層切換控制元件
      const baseMaps = {
        "🌲 山林自然地形": esriTopoLayer,
        "🗺️ 經典全區街道": esriStreetLayer,
        "🛰️ 高空實景衛星": esriSatLayer,
        "🌌 暗空星夜深色": esriDarkLayer,
        "🧭 國家地理地圖": esriNatGeoLayer
      };
      L.control.layers(baseMaps, null, { position: 'topright' }).addTo(this.map);
    } else {
      this.map.invalidateSize();
    }

    // 清除舊標記
    this.mapMarkers.forEach(m => this.map.removeLayer(m));
    this.mapMarkers = [];

    // 建立自訂翡翠綠精緻 SVG 圖釘 Marker Icon
    const customPinIcon = L.divIcon({
      className: 'custom-map-pin',
      html: `
        <div style="
          background: linear-gradient(135deg, #1c6b4c, #062419);
          color: #ffffff;
          width: 32px;
          height: 32px;
          border-radius: 50% 50% 50% 0;
          transform: rotate(-45deg);
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 12px rgba(0,0,0,0.3);
          border: 2px solid #ffffff;
        ">
          <span style="transform: rotate(45deg); font-size: 14px;">⛰️</span>
        </div>
      `,
      iconSize: [32, 32],
      iconAnchor: [16, 32],
      popupAnchor: [0, -32]
    });

    // 依序加入景點標記
    NANTOU_DATA.spots.forEach(spot => {
      const marker = L.marker(spot.coordinates, { icon: customPinIcon }).addTo(this.map);
      marker.bindPopup(`
        <div style="font-family: inherit; max-width: 240px; padding: 2px;">
          <img src="${spot.image}" alt="${spot.name}" style="width: 100%; height: 95px; object-fit: cover; border-radius: 6px; margin-bottom: 6px;">
          <h4 style="margin: 0 0 3px 0; color: #0d3827; font-size: 1.05rem; font-weight: 700;">${spot.name}</h4>
          <p style="font-size: 0.8rem; margin: 0 0 8px 0; color: #64748b; line-height: 1.3;">${spot.address}</p>
          <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid #f1f5f9; padding-top: 6px;">
            <span style="color: #d97706; font-weight: bold; font-size: 0.85rem;">★ ${spot.rating}</span>
            <button onclick="window.app.addSpotToPlan('${spot.id}')" 
                    style="background: linear-gradient(135deg, #1c6b4c, #144e37); color: white; border: none; padding: 5px 10px; border-radius: 6px; font-size: 0.78rem; font-weight: 600; cursor: pointer; box-shadow: 0 2px 6px rgba(28,107,76,0.3);">
              ➕ 加入行程
            </button>
          </div>
        </div>
      `);
      this.mapMarkers.push(marker);
    });
  }

  renderPresetPlans() {
    if (!this.presetsGrid) return;
    this.presetsGrid.innerHTML = '';

    NANTOU_DATA.presetPlans.forEach(preset => {
      const card = document.createElement('div');
      card.className = 'preset-card';
      card.innerHTML = `
        <span class="preset-badge">${preset.badge}</span>
        <h3 class="preset-title">${preset.name}</h3>
        <div class="preset-theme">${preset.theme}</div>
        <p class="preset-desc">${preset.description}</p>
        
        <div class="preset-days-summary">
          ${preset.days.map(d => `
            <div class="preset-day-preview-item">
              <strong>${d.title.split('：')[0]}：</strong>
              <span>${d.items.map(item => {
                const s = NANTOU_DATA.spots.find(sp => sp.id === item.spotId);
                return s ? s.name : '景點';
              }).join(' ➔ ')}</span>
            </div>
          `).join('')}
        </div>

        <div style="display: flex; justify-content: space-between; align-items: flex-end; margin-top: auto; padding-top: 1rem; border-top: 1px solid var(--border-light); flex-wrap: wrap; gap: 0.8rem;">
          <div>
            <div style="font-size: 0.78rem; color: var(--text-muted);">每人平均預算 (2人分攤)</div>
            <strong style="color: var(--primary-600); font-size: 1.2rem;">約 NT$ ${(preset.perPersonBudget || preset.estimatedBudget).toLocaleString()} <span style="font-size: 0.8rem; font-weight: normal; color: var(--text-muted);">/ 人</span></strong>
            <div style="font-size: 0.75rem; color: var(--accent-amber); margin-top: 2px;">整趟總預估約 NT$ ${(preset.totalRoomBudget || (preset.estimatedBudget * 2)).toLocaleString()}</div>
          </div>
          <button class="btn btn-primary" data-action="use-preset" data-id="${preset.id}">
            套用此行程
          </button>
        </div>
      `;

      card.querySelector('[data-action="use-preset"]').addEventListener('click', () => {
        if (confirm(`確定要將目前的行程替換為「${preset.name}」嗎？`)) {
          this.loadPresetPlan(preset.id, true);
        }
      });

      this.presetsGrid.appendChild(card);
    });
  }

  loadPresetPlan(presetId, switchTab = true) {
    const preset = NANTOU_DATA.presetPlans.find(p => p.id === presetId) || NANTOU_DATA.presetPlans[0];
    this.currentPlan = JSON.parse(JSON.stringify(preset));
    this.currentDayIndex = 0;
    this.savePlanToStorage();
    this.renderAll();
    if (switchTab) {
      this.switchTab('planner-view');
      this.showToast(`已成功套用「${preset.name}」！`);
    }
  }

  createNewEmptyPlan() {
    this.currentPlan = {
      id: 'custom-plan-' + Date.now(),
      name: '我的南投自訂自由行',
      daysCount: 1,
      days: [
        {
          dayNumber: 1,
          title: 'Day 1：南投啟程',
          items: []
        }
      ]
    };
    this.currentDayIndex = 0;
    this.savePlanToStorage();
    this.renderAll();
    this.showToast('已建立全新空白行程！');
  }

  renderPackingChecklist() {
    if (!this.checklistContainer) return;
    const savedChecks = JSON.parse(localStorage.getItem('nantou_checklist_state') || '{}');

    this.checklistContainer.innerHTML = '';
    NANTOU_DATA.packingList.forEach(group => {
      const groupDiv = document.createElement('div');
      groupDiv.className = 'checklist-group';
      groupDiv.innerHTML = `<div class="checklist-title">${group.category}</div>`;

      group.items.forEach(item => {
        const isChecked = !!savedChecks[item];
        const label = document.createElement('label');
        label.className = `check-item ${isChecked ? 'checked' : ''}`;
        label.innerHTML = `
          <input type="checkbox" ${isChecked ? 'checked' : ''}>
          <span>${item}</span>
        `;

        const checkbox = label.querySelector('input');
        checkbox.addEventListener('change', () => {
          savedChecks[item] = checkbox.checked;
          localStorage.setItem('nantou_checklist_state', JSON.stringify(savedChecks));
          if (checkbox.checked) {
            label.classList.add('checked');
          } else {
            label.classList.remove('checked');
          }
        });

        groupDiv.appendChild(label);
      });

      this.checklistContainer.appendChild(groupDiv);
    });
  }

  renderWeatherGuide() {
    const tableBody = document.getElementById('weather-guide-body');
    if (!tableBody) return;
    tableBody.innerHTML = '';

    NANTOU_DATA.weatherGuides.forEach(w => {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td><strong>${w.region}</strong></td>
        <td><span class="temp-pill">${w.tempRange}</span></td>
        <td style="color: var(--text-sub); font-size: 0.85rem;">${w.note}</td>
      `;
      tableBody.appendChild(row);
    });
  }

  renderTrafficTips() {
    const container = document.getElementById('traffic-tips-container');
    if (!container) return;
    container.innerHTML = '';

    NANTOU_DATA.trafficTips.forEach(tip => {
      const tipDiv = document.createElement('div');
      tipDiv.style.marginBottom = '1rem';
      tipDiv.innerHTML = `
        <h5 style="color: var(--primary-900); font-weight: 700; margin-bottom: 0.3rem;">${tip.title}</h5>
        <p style="font-size: 0.88rem; color: var(--text-sub); line-height: 1.6;">${tip.content}</p>
      `;
      container.appendChild(tipDiv);
    });
  }

  exportPlanJSON() {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(this.currentPlan, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `南投行程_${this.currentPlan.name || '規劃'}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    this.showToast('📁 行程檔案已成功匯出！');
  }

  importPlanJSON(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const imported = JSON.parse(e.target.result);
        if (imported && imported.days && Array.isArray(imported.days)) {
          this.currentPlan = imported;
          this.currentDayIndex = 0;
          this.savePlanToStorage();
          this.renderAll();
          this.showToast('✅ 行程已成功匯入！');
        } else {
          alert('匯入失敗：行程檔案格式不符。');
        }
      } catch (err) {
        alert('匯入失敗：無法解析 JSON 檔案。');
      }
    };
    reader.readAsText(file);
  }

  openCustomItemModal() {
    const name = prompt('請輸入自訂景點或活動名稱（例如：向山遊客中心咖啡下午茶）：');
    if (!name) return;

    const time = prompt('請輸入預計時間（例如：14:00）：', '14:00') || '14:00';
    const note = prompt('請輸入備註或注意事項：', '') || '';

    const currentDay = this.currentPlan.days[this.currentDayIndex];
    currentDay.items.push({
      spotId: 'custom-' + Date.now(),
      customName: name,
      time: time,
      note: note,
      stayMinutes: 60,
      costEstimate: 0,
      address: '南投境內'
    });

    this.savePlanToStorage();
    this.renderTimeline();
    this.updateStatsBar();
    this.showToast(`✨ 已新增「${name}」！`);
  }

  showToast(message) {
    let container = document.querySelector('.toast-container');
    if (!container) {
      container = document.createElement('div');
      container.className = 'toast-container';
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = 'toast';
    let icon = '🌲';
    if (this.currentTheme === 'starry') icon = '🌌';
    else if (this.currentTheme === 'sunrise') icon = '🌅';
    toast.innerHTML = `<span>${icon}</span><span>${message}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      toast.style.transition = '0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 2200);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.app = new NantouPlannerApp();
});

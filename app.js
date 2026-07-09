(() => {
  const STORAGE_KEY = 'quantdev_progress';

  let progress = loadProgress();
  let currentTrack = null;
  let selectedModule = null;
  let activeOverviewFilter = 'all';

  function loadProgress() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  }

  function saveProgress() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  }

  function isTopicCompleted(trackId, moduleId, topicIdx) {
    return progress[`${trackId}.${moduleId}.${topicIdx}`] === true;
  }

  function toggleTopic(trackId, moduleId, topicIdx) {
    const key = `${trackId}.${moduleId}.${topicIdx}`;
    progress[key] = !progress[key];
    saveProgress();
  }

  function getModuleProgress(trackId, moduleId) {
    const track = COURSE_DATA[trackId];
    if (!track) return { completed: 0, total: 0 };
    const mod = track.modules.find(m => m.id === moduleId);
    if (!mod) return { completed: 0, total: 0 };
    let completed = 0;
    mod.topics.forEach((_, i) => {
      if (isTopicCompleted(trackId, moduleId, i)) completed++;
    });
    return { completed, total: mod.topics.length };
  }

  function getTrackProgress(trackId) {
    const track = COURSE_DATA[trackId];
    if (!track) return { completed: 0, total: 0 };
    let completed = 0;
    let total = 0;
    track.modules.forEach(mod => {
      mod.topics.forEach((_, i) => {
        total++;
        if (isTopicCompleted(trackId, mod.id, i)) completed++;
      });
    });
    return { completed, total };
  }

  function getOverallProgress() {
    let completed = 0;
    let total = 0;
    COURSE_DATA.overview.tracks.forEach(t => {
      const p = getTrackProgress(t.id);
      completed += p.completed;
      total += p.total;
    });
    return { completed, total };
  }

  function percentStr(completed, total) {
    if (total === 0) return '0%';
    return Math.round((completed / total) * 100) + '%';
  }

  // SVG connection drawing
  function drawConnection(svg, fromEl, toEl, isCompleted) {
    if (!fromEl || !toEl) return;
    const container = svg.parentElement;
    const containerRect = container.getBoundingClientRect();

    const fromRect = fromEl.getBoundingClientRect();
    const toRect = toEl.getBoundingClientRect();

    const x1 = fromRect.left + fromRect.width / 2 - containerRect.left + container.scrollLeft;
    const y1 = fromRect.top + fromRect.height / 2 - containerRect.top + container.scrollTop;
    const x2 = toRect.left + toRect.width / 2 - containerRect.left + container.scrollLeft;
    const y2 = toRect.top + toRect.height / 2 - containerRect.top + container.scrollTop;

    const dx = x2 - x1;
    const dy = y2 - y1;
    const cx1 = x1 + dx * 0.4;
    const cy1 = y1;
    const cx2 = x2 - dx * 0.4;
    const cy2 = y2;

    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', `M ${x1} ${y1} C ${cx1} ${cy1}, ${cx2} ${cy2}, ${x2} ${y2}`);
    path.classList.add('connection-line');
    if (isCompleted) path.classList.add('completed');
    svg.appendChild(path);
  }

  function clearSvg(svg) {
    svg.innerHTML = '';
  }

  // Render overview
  function renderOverview() {
    const nodesContainer = document.getElementById('overviewNodes');
    const svg = document.getElementById('overviewSvg');
    clearSvg(svg);
    nodesContainer.innerHTML = '';

    const overall = getOverallProgress();
    const overallBar = document.getElementById('overallProgress');
    const overallPct = document.getElementById('overallPercent');
    const pct = overall.total > 0 ? Math.round((overall.completed / overall.total) * 100) : 0;
    overallBar.style.width = pct + '%';
    if (pct === 100) overallBar.classList.add('complete');
    else overallBar.classList.remove('complete');
    overallPct.textContent = pct + '%';

    const tracksToShow = activeOverviewFilter === 'all'
      ? COURSE_DATA.overview.tracks
      : COURSE_DATA.overview.tracks.filter(t => t.id === activeOverviewFilter);

    const overviewLayout = {
      cppbasics: { x: 18, y: 50 },
      csfundamentals: { x: 45, y: 35 },
      cpp: { x: 72, y: 20 },
      python: { x: 72, y: 65 }
    };

    if (activeOverviewFilter !== 'all') {
      const single = tracksToShow[0];
      if (single) {
        overviewLayout[single.id] = { x: 50, y: 50 };
      }
    }

    tracksToShow.forEach(track => {
      const pos = overviewLayout[track.id];
      if (!pos) return;

      const tp = getTrackProgress(track.id);
      const pctVal = tp.total > 0 ? Math.round((tp.completed / tp.total) * 100) : 0;
      const isComplete = pctVal === 100;

      const node = document.createElement('div');
      node.className = `skill-node overview-node${isComplete ? ' completed' : ''}`;
      node.dataset.trackId = track.id;
      node.style.left = pos.x + '%';
      node.style.top = pos.y + '%';

      node.innerHTML = `
        <div class="node-name">${track.name}</div>
        <div class="node-meta">
          <span class="node-duration">${track.duration}</span>
          <div class="node-progress-bar">
            <div class="node-progress-fill${isComplete ? ' complete' : ''}" style="width: ${pctVal}%"></div>
          </div>
          <span class="node-percent">${pctVal}%</span>
          ${isComplete ? '<span class="node-check">&#10003;</span>' : ''}
        </div>
      `;

      node.addEventListener('click', () => openRoadmap(track.id));
      nodesContainer.appendChild(node);
    });

    requestAnimationFrame(() => {
      if (activeOverviewFilter === 'all') {
        COURSE_DATA.overview.connections.forEach(conn => {
          const fromNode = nodesContainer.querySelector(`[data-track-id="${conn.from}"]`);
          const toNode = nodesContainer.querySelector(`[data-track-id="${conn.to}"]`);
          const fromProgress = getTrackProgress(conn.from);
          const isComp = fromProgress.completed === fromProgress.total && fromProgress.total > 0;
          drawConnection(svg, fromNode, toNode, isComp);
        });
      }
    });
  }

  // Render roadmap
  function renderRoadmap(trackId) {
    const track = COURSE_DATA[trackId];
    if (!track) return;

    currentTrack = trackId;
    selectedModule = null;

    document.getElementById('roadmapTitle').textContent = track.title;
    updateRoadmapProgress();

    const nodesContainer = document.getElementById('roadmapNodes');
    const svg = document.getElementById('roadmapSvg');
    clearSvg(svg);
    nodesContainer.innerHTML = '';

    track.modules.forEach(mod => {
      const pos = track.layout[mod.id];
      if (!pos) return;

      const mp = getModuleProgress(trackId, mod.id);
      const pctVal = mp.total > 0 ? Math.round((mp.completed / mp.total) * 100) : 0;
      const isComplete = pctVal === 100;

      const node = document.createElement('div');
      node.className = `skill-node${isComplete ? ' completed' : ''}`;
      node.dataset.moduleId = mod.id;
      node.style.left = pos.x + '%';
      node.style.top = pos.y + '%';

      node.innerHTML = `
        <div class="node-name">${mod.name}</div>
        <div class="node-meta">
          <div class="node-progress-bar">
            <div class="node-progress-fill${isComplete ? ' complete' : ''}" style="width: ${pctVal}%"></div>
          </div>
          <span class="node-percent">${pctVal}%</span>
          ${isComplete ? '<span class="node-check">&#10003;</span>' : ''}
        </div>
      `;

      node.addEventListener('click', () => selectModule(trackId, mod.id));
      nodesContainer.appendChild(node);
    });

    requestAnimationFrame(() => {
      track.connections.forEach(conn => {
        const fromNode = nodesContainer.querySelector(`[data-module-id="${conn.from}"]`);
        const toNode = nodesContainer.querySelector(`[data-module-id="${conn.to}"]`);
        const fromProgress = getModuleProgress(trackId, conn.from);
        const isComp = fromProgress.completed === fromProgress.total && fromProgress.total > 0;
        drawConnection(svg, fromNode, toNode, isComp);
      });
    });

    renderTopicsPlaceholder();
  }

  function updateRoadmapProgress() {
    if (!currentTrack) return;
    const tp = getTrackProgress(currentTrack);
    const pctVal = tp.total > 0 ? Math.round((tp.completed / tp.total) * 100) : 0;
    document.getElementById('roadmapProgressText').textContent = `${tp.completed}/${tp.total} topics completed`;
    const bar = document.getElementById('roadmapProgress');
    bar.style.width = pctVal + '%';
    if (pctVal === 100) bar.classList.add('complete');
    else bar.classList.remove('complete');
  }

  function renderTopicsPlaceholder() {
    document.getElementById('topicsList').innerHTML =
      '<div class="topics-placeholder">Select a module from the sidebar to view topics and study content</div>';
    const titleEl = document.getElementById('topicsTitle');
    if (titleEl) titleEl.textContent = 'Topics';
  }

  function selectModule(trackId, moduleId) {
    selectedModule = moduleId;

    document.querySelectorAll('.skill-node').forEach(n => n.classList.remove('selected'));
    const nodeEl = document.querySelector(`[data-module-id="${moduleId}"]`);
    if (nodeEl) nodeEl.classList.add('selected');

    const track = COURSE_DATA[trackId];
    const mod = track.modules.find(m => m.id === moduleId);
    if (mod) {
      const titleEl = document.getElementById('topicsTitle');
      if (titleEl) titleEl.textContent = mod.name.replace(/\n/g, ' ');
    }

    renderTopics(trackId, moduleId);
  }

  function renderTopics(trackId, moduleId) {
    const track = COURSE_DATA[trackId];
    const mod = track.modules.find(m => m.id === moduleId);
    if (!mod) return;

    const list = document.getElementById('topicsList');
    const mp = getModuleProgress(trackId, moduleId);
    const allChecked = mp.completed === mp.total;

    let html = `
      <div class="module-summary">
        <span class="module-summary-text">${mp.completed}/${mp.total}</span>
        <div class="progress-bar-container small">
          <div class="progress-bar${mp.completed === mp.total ? ' complete' : ''}" style="width: ${mp.total > 0 ? Math.round((mp.completed / mp.total) * 100) : 0}%"></div>
        </div>
        <button class="mark-all-btn" data-action="markall" data-track="${trackId}" data-module="${moduleId}">
          ${allChecked ? 'Unmark All' : 'Mark All'}
        </button>
      </div>
    `;

    mod.topics.forEach((topic, idx) => {
      const checked = isTopicCompleted(trackId, moduleId, idx);
      const diffClass = topic.difficulty.toLowerCase();
      const hasContent = topic.content && topic.content.trim().length > 0;
      html += `
        <div class="topic-item-wrapper">
          <div class="topic-item${checked ? ' checked' : ''}" data-track="${trackId}" data-module="${moduleId}" data-idx="${idx}">
            <div class="topic-checkbox${checked ? ' checked' : ''}"></div>
            <span class="topic-name">${topic.name}</span>
            ${hasContent ? `<button class="topic-expand-btn" data-expand="${idx}"><span class="arrow">&#9654;</span></button>` : ''}
            <span class="topic-difficulty ${diffClass}">${topic.difficulty}</span>
          </div>
          ${hasContent ? `<div class="topic-content" id="content-${idx}">${topic.content}</div>` : ''}
        </div>
      `;
    });

    list.innerHTML = html;

    list.querySelectorAll('.topic-checkbox').forEach(cb => {
      cb.addEventListener('click', (e) => {
        e.stopPropagation();
        const item = cb.closest('.topic-item');
        const t = item.dataset.track;
        const m = item.dataset.module;
        const i = parseInt(item.dataset.idx);
        toggleTopic(t, m, i);
        renderTopics(trackId, moduleId);
        renderRoadmap(trackId);
        if (selectedModule) {
          requestAnimationFrame(() => {
            const nodeEl = document.querySelector(`[data-module-id="${selectedModule}"]`);
            if (nodeEl) nodeEl.classList.add('selected');
          });
        }
      });
    });

    list.querySelectorAll('.topic-expand-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const idx = btn.dataset.expand;
        const contentEl = document.getElementById(`content-${idx}`);
        if (contentEl) {
          contentEl.classList.toggle('open');
          btn.classList.toggle('open');
        }
      });
    });

    list.querySelectorAll('.topic-name').forEach(nameEl => {
      nameEl.addEventListener('click', (e) => {
        e.stopPropagation();
        const item = nameEl.closest('.topic-item');
        const idx = item.dataset.idx;
        const expandBtn = item.querySelector('.topic-expand-btn');
        const contentEl = document.getElementById(`content-${idx}`);
        if (contentEl && expandBtn) {
          contentEl.classList.toggle('open');
          expandBtn.classList.toggle('open');
        }
      });
    });

    const markAllBtn = list.querySelector('[data-action="markall"]');
    if (markAllBtn) {
      markAllBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const t = markAllBtn.dataset.track;
        const m = markAllBtn.dataset.module;
        const modData = COURSE_DATA[t].modules.find(x => x.id === m);
        if (!modData) return;

        const mp2 = getModuleProgress(t, m);
        const shouldCheck = mp2.completed < mp2.total;

        modData.topics.forEach((_, i) => {
          const key = `${t}.${m}.${i}`;
          progress[key] = shouldCheck;
        });
        saveProgress();
        renderTopics(trackId, moduleId);
        renderRoadmap(trackId);
        if (selectedModule) {
          requestAnimationFrame(() => {
            const nodeEl = document.querySelector(`[data-module-id="${selectedModule}"]`);
            if (nodeEl) nodeEl.classList.add('selected');
          });
        }
      });
    }
  }

  // Navigation
  function showView(viewId) {
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    document.getElementById(viewId).classList.add('active');
  }

  function openRoadmap(trackId) {
    showView('roadmapView');
    renderRoadmap(trackId);
  }

  function goBackToOverview() {
    currentTrack = null;
    selectedModule = null;
    showView('overviewView');
    renderOverview();
  }

  // Event listeners
  document.getElementById('backBtn').addEventListener('click', goBackToOverview);

  document.getElementById('roadmapLink').addEventListener('click', () => {
    selectedModule = null;
    document.querySelectorAll('.skill-node').forEach(n => n.classList.remove('selected'));
    renderTopicsPlaceholder();
  });

  document.querySelectorAll('.track-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.track-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const trackFilter = tab.dataset.track;

      if (trackFilter === 'all') {
        activeOverviewFilter = 'all';
        renderOverview();
      } else {
        activeOverviewFilter = trackFilter;
        renderOverview();
      }
    });
  });

  // Sidebar collapse/expand
  const sidebar = document.getElementById('roadmapSidebar');
  const collapseBtn = document.getElementById('sidebarCollapseBtn');
  const expandBtn = document.getElementById('sidebarExpandBtn');
  const resizeHandle = document.getElementById('resizeHandle');

  let savedSidebarWidth = 280;

  collapseBtn.addEventListener('click', () => {
    savedSidebarWidth = sidebar.offsetWidth;
    sidebar.classList.add('collapsed');
    expandBtn.classList.add('visible');
    resizeHandle.style.display = 'none';
    redrawConnections();
  });

  expandBtn.addEventListener('click', () => {
    sidebar.classList.remove('collapsed');
    sidebar.style.width = savedSidebarWidth + 'px';
    expandBtn.classList.remove('visible');
    resizeHandle.style.display = '';
    redrawConnections();
  });

  // Draggable resize handle
  let isResizing = false;
  let startX = 0;
  let startWidth = 0;

  resizeHandle.addEventListener('mousedown', (e) => {
    isResizing = true;
    startX = e.clientX;
    startWidth = sidebar.offsetWidth;
    resizeHandle.classList.add('dragging');
    document.body.style.cursor = 'col-resize';
    document.body.style.userSelect = 'none';
    e.preventDefault();
  });

  document.addEventListener('mousemove', (e) => {
    if (!isResizing) return;
    const delta = e.clientX - startX;
    const newWidth = Math.max(180, Math.min(600, startWidth + delta));
    sidebar.style.width = newWidth + 'px';
  });

  document.addEventListener('mouseup', () => {
    if (!isResizing) return;
    isResizing = false;
    resizeHandle.classList.remove('dragging');
    document.body.style.cursor = '';
    document.body.style.userSelect = '';
    savedSidebarWidth = sidebar.offsetWidth;
    redrawConnections();
  });

  function redrawConnections() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (currentTrack) {
        const savedMod = selectedModule;
        renderRoadmap(currentTrack);
        if (savedMod) {
          selectedModule = savedMod;
          requestAnimationFrame(() => {
            const nodeEl = document.querySelector(`[data-module-id="${savedMod}"]`);
            if (nodeEl) nodeEl.classList.add('selected');
            renderTopics(currentTrack, savedMod);
          });
        }
      }
    }, 100);
  }

  // Redraw connections on window resize
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (currentTrack) {
        renderRoadmap(currentTrack);
        if (selectedModule) {
          requestAnimationFrame(() => {
            const nodeEl = document.querySelector(`[data-module-id="${selectedModule}"]`);
            if (nodeEl) nodeEl.classList.add('selected');
            renderTopics(currentTrack, selectedModule);
          });
        }
      } else {
        renderOverview();
      }
    }, 150);
  });

  // Initialize
  renderOverview();
})();

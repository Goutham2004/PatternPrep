// patternprep — main application
(async () => {

// ── state ─────────────────────────────────────────────────────────────────────
let userProblems = {};   // id → userProblem
let appState = {};       // key → value
let customData = [];     // custom groups/subgroups/problems
let selectedGroupId = 'arrays-strings';
let expandedGroups = new Set();
let expandedSubgroups = new Set();
let sidebarCollapsed = false;
let activeTab = 'problems';  // 'problems' | 'revisit'
let searchQuery = '';
let filterDifficulty = 'all';
let filterStatus = 'all';
let openProblemId = null;
let revisionTab = false;
let saveTimer = null;
let lastSaved = null;

// ── derived data helpers ───────────────────────────────────────────────────────
const { GROUPS, SUBGROUPS, PROBLEMS } = window.DATA;

function allGroups() {
  return [...GROUPS, ...customData.filter(d => d._type === 'group')];
}
function allSubgroups() {
  return [...SUBGROUPS, ...customData.filter(d => d._type === 'subgroup')];
}
function allProblems() {
  return [...PROBLEMS, ...customData.filter(d => d._type === 'problem')];
}

function getGroup(id) { return allGroups().find(g => g.id === id); }
function getSubgroup(id) { return allSubgroups().find(s => s.id === id); }
function getProblem(id) { return allProblems().find(p => p.id === id); }

function subgroupsForGroup(groupId) {
  return allSubgroups().filter(s => s.groupId === groupId);
}
function isHidden(id) { return !!(userProblems[id]?.hidden); }

function problemsForSubgroup(subgroupId) {
  return allProblems().filter(p => p.subgroups.includes(subgroupId) && !isHidden(p.id));
}
function uniqueProblems() {
  const seen = new Set();
  return allProblems().filter(p => { if (seen.has(p.id) || isHidden(p.id)) return false; seen.add(p.id); return true; });
}
function uniqueProblemsForGroup(groupId) {
  const sgIds = new Set(subgroupsForGroup(groupId).map(s => s.id));
  const seen = new Set();
  return allProblems().filter(p => {
    if (!p.subgroups.some(sg => sgIds.has(sg))) return false;
    if (seen.has(p.id) || isHidden(p.id)) return false;
    seen.add(p.id); return true;
  });
}

function up(id) { return userProblems[id] || Storage.defaultUserProblem(id); }

function groupStats(groupId) {
  const probs = uniqueProblemsForGroup(groupId);
  let solved = 0, learning = 0, todo = 0;
  for (const p of probs) {
    const s = up(p.id).status;
    if (s === 'solved') solved++;
    else if (s === 'learning') learning++;
    else todo++;
  }
  return { total: probs.length, solved, learning, todo };
}

function allStats() {
  const probs = uniqueProblems();
  let solved = 0, learning = 0, todo = 0;
  for (const p of probs) {
    const s = up(p.id).status;
    if (s === 'solved') solved++;
    else if (s === 'learning') learning++;
    else todo++;
  }
  return { total: probs.length, solved, learning, todo };
}

function revisionCount() {
  return uniqueProblems().filter(p => { const u = up(p.id); return u.revisit || u.status === 'learning'; }).length;
}

// ── debounced autosave ─────────────────────────────────────────────────────────
function scheduleSave(id, patch) {
  if (saveTimer) clearTimeout(saveTimer);
  saveTimer = setTimeout(async () => {
    await Storage.setUserProblem(id, patch);
    userProblems[id] = Object.assign(userProblems[id] || Storage.defaultUserProblem(id), patch);
    lastSaved = new Date();
    document.querySelectorAll('.save-indicator').forEach(el => {
      el.textContent = 'Saved ✓';
      el.className = 'save-indicator saved';
    });
    document.getElementById('last-saved-time') && (
      document.getElementById('last-saved-time').textContent = 'Last saved ' + lastSaved.toLocaleTimeString()
    );
    updateAllCounts();
  }, 500);
  document.querySelectorAll('.save-indicator').forEach(el => {
    el.textContent = 'Saving…';
    el.className = 'save-indicator saving';
  });
}

async function saveStateNow() {
  await Storage.setAppState('selectedGroupId', selectedGroupId);
  await Storage.setAppState('expandedGroups', [...expandedGroups]);
  await Storage.setAppState('expandedSubgroups', [...expandedSubgroups]);
  await Storage.setAppState('sidebarCollapsed', sidebarCollapsed);
  await Storage.setAppState('lastOpenProblem', openProblemId);
}

// ── init ───────────────────────────────────────────────────────────────────────
async function init() {
  await Storage.init();
  userProblems = await Storage.getAllUserProblems();
  const state = await Storage.getAllAppState();
  customData = await Storage.getCustomData();

  if (state.selectedGroupId) selectedGroupId = state.selectedGroupId;
  if (state.expandedGroups) expandedGroups = new Set(state.expandedGroups);
  if (state.expandedSubgroups) expandedSubgroups = new Set(state.expandedSubgroups);
  if (typeof state.sidebarCollapsed === 'boolean') sidebarCollapsed = state.sidebarCollapsed;
  expandedGroups.add(selectedGroupId);

  renderApp();

  if (state.lastOpenProblem) {
    const p = getProblem(state.lastOpenProblem);
    if (p) openProblemWorkspace(state.lastOpenProblem);
  }
}

// ── top-level render ───────────────────────────────────────────────────────────
function renderApp() {
  document.getElementById('app').innerHTML = `
    ${renderTopbar()}
    <div class="main-layout ${sidebarCollapsed ? 'sidebar-collapsed' : ''}">
      ${renderSidebar()}
      <div class="content-with-drawer">
        <main class="main-content" id="main-content">
          ${revisionTab ? renderRevisionQueue() : renderMainArea()}
        </main>
        <div class="add-problem-drawer hidden" id="add-problem-drawer"></div>
      </div>
    </div>
    <div id="workspace-overlay" class="workspace-overlay hidden"></div>
    <div id="notes-modal" class="notes-modal hidden"></div>
  `;
  bindTopbarEvents();
  bindSidebarEvents();
  bindMainEvents();
}

// ── topbar ─────────────────────────────────────────────────────────────────────
function renderTopbar() {
  const revCount = revisionCount();
  return `
  <header class="topbar">
    <div class="topbar-left">
      <button class="sidebar-toggle" id="sidebar-toggle" title="Toggle sidebar">
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="4" width="14" height="1.5" rx="1" fill="currentColor"/><rect x="2" y="8.25" width="14" height="1.5" rx="1" fill="currentColor"/><rect x="2" y="12.5" width="14" height="1.5" rx="1" fill="currentColor"/></svg>
      </button>
      <div class="logo">
        <span class="logo-icon">{ }</span>
        <span class="logo-text">patternprep<span class="logo-dot">.</span></span>
      </div>
      <nav class="topbar-tabs">
        <button class="tab-btn ${!revisionTab ? 'active' : ''}" data-tab="curriculum">My curriculum</button>
        <button class="tab-btn ${revisionTab ? 'active' : ''}" data-tab="revision">
          Revision queue
          ${revCount > 0 ? `<span class="badge">${revCount}</span>` : ''}
        </button>
      </nav>
    </div>
    <div class="topbar-right">
      <div class="session-indicator">
        <span class="session-dot"></span>
        <span class="session-label" id="session-label">${openProblemId ? truncate(getProblem(openProblemId)?.title || '', 28) : 'No active problem'}</span>
      </div>
      <div class="profile-menu-wrapper">
        <button class="avatar-btn" id="avatar-btn">G</button>
        <div class="profile-dropdown hidden" id="profile-dropdown">
          <button class="dropdown-item" id="export-btn">Export backup</button>
          <button class="dropdown-item" id="import-btn">Import backup</button>
          <div class="dropdown-divider"></div>
          <span class="dropdown-item disabled">patternprep v1.0</span>
          <span class="dropdown-item disabled" id="last-saved-time">${lastSaved ? 'Last saved ' + lastSaved.toLocaleTimeString() : 'Not saved yet'}</span>
        </div>
      </div>
    </div>
  </header>`;
}

function bindTopbarEvents() {
  document.getElementById('sidebar-toggle').onclick = () => {
    sidebarCollapsed = !sidebarCollapsed;
    document.querySelector('.main-layout').classList.toggle('sidebar-collapsed', sidebarCollapsed);
    saveStateNow();
  };
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.onclick = () => {
      revisionTab = btn.dataset.tab === 'revision';
      renderApp();
    };
  });
  const avatarBtn = document.getElementById('avatar-btn');
  const dropdown = document.getElementById('profile-dropdown');
  avatarBtn.onclick = e => { e.stopPropagation(); dropdown.classList.toggle('hidden'); };
  document.addEventListener('click', () => dropdown.classList.add('hidden'), { once: false });
  document.getElementById('export-btn').onclick = exportBackup;
  document.getElementById('import-btn').onclick = importBackup;
}

// ── sidebar ────────────────────────────────────────────────────────────────────
function renderSidebar() {
  const stats = allStats();
  return `
  <aside class="sidebar" id="sidebar">
    <div class="sidebar-inner">
      <div class="sidebar-section">
        <button class="sidebar-all ${!selectedGroupId ? 'active' : ''}" data-group="__all__">
          <span class="sidebar-all-label">All problems</span>
          <span class="sidebar-count">${stats.total}</span>
        </button>
      </div>
      <div class="sidebar-section">
        <div class="sidebar-heading">
          <span>TOPIC GROUPS</span>
          <button class="icon-btn" id="add-group-btn" title="Add group">+</button>
        </div>
        ${allGroups().map(g => renderSidebarGroup(g)).join('')}
      </div>
    </div>
  </aside>`;
}

function renderSidebarGroup(g) {
  const st = groupStats(g.id);
  const expanded = expandedGroups.has(g.id);
  const active = selectedGroupId === g.id;
  const sgs = subgroupsForGroup(g.id);
  const isCustom = !!customData.find(d => d._type === 'group' && d.id === g.id);
  return `
  <div class="sidebar-group ${active ? 'active' : ''}" data-group-id="${g.id}">
    <div class="sidebar-group-header" data-group-id="${g.id}">
      <span class="sg-arrow ${expanded ? 'expanded' : ''}">▶</span>
      <span class="sg-name">${esc(g.name)}</span>
      <span class="sg-chip">${st.solved}/${st.total}</span>
    </div>
    ${expanded ? `
    <div class="sidebar-group-body">
      ${sgs.map(sg => {
        const probs = problemsForSubgroup(sg.id);
        const solved = probs.filter(p => up(p.id).status === 'solved').length;
        return `<div class="sidebar-subgroup" data-sg-id="${sg.id}" data-group-id="${g.id}">
          <span class="sidebar-sg-name">${esc(sg.name)}</span>
          <span class="sidebar-sg-count">(${solved}/${probs.length})</span>
        </div>`;
      }).join('')}
      <div class="sidebar-actions">
        <button class="sidebar-action-btn" data-action="add-pattern" data-group-id="${g.id}">+ Add pattern</button>
        ${isCustom ? `<button class="sidebar-action-btn danger" data-action="delete-group" data-group-id="${g.id}">Delete group</button>` : ''}
      </div>
    </div>` : ''}
  </div>`;
}

function bindSidebarEvents() {
  document.querySelectorAll('.sidebar-group-header').forEach(el => {
    el.onclick = () => {
      const gId = el.dataset.groupId;
      if (expandedGroups.has(gId)) expandedGroups.delete(gId);
      else expandedGroups.add(gId);
      selectedGroupId = gId;
      revisionTab = false;
      activeTab = 'problems';
      renderApp();
      saveStateNow();
    };
  });
  document.querySelectorAll('.sidebar-subgroup').forEach(el => {
    el.onclick = e => {
      e.stopPropagation();
      selectedGroupId = el.dataset.groupId;
      expandedGroups.add(selectedGroupId);
      expandedSubgroups.add(el.dataset.sgId);
      revisionTab = false;
      activeTab = 'problems';
      renderApp();
      setTimeout(() => {
        const target = document.getElementById('sg-' + el.dataset.sgId);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 50);
      saveStateNow();
    };
  });
  const addGroupBtn = document.getElementById('add-group-btn');
  if (addGroupBtn) addGroupBtn.onclick = promptAddGroup;

  document.querySelectorAll('[data-action="add-pattern"]').forEach(btn => {
    btn.onclick = e => { e.stopPropagation(); promptAddPattern(btn.dataset.groupId); };
  });
  document.querySelectorAll('[data-action="delete-group"]').forEach(btn => {
    btn.onclick = e => { e.stopPropagation(); confirmDeleteGroup(btn.dataset.groupId); };
  });
}

// ── main area ──────────────────────────────────────────────────────────────────
function renderMainArea() {
  const group = getGroup(selectedGroupId);
  if (!group) return '<div class="empty-state">Select a group to begin.</div>';
  const st = groupStats(selectedGroupId);
  const pct = st.total ? Math.round((st.solved / st.total) * 100) : 0;
  const sgs = subgroupsForGroup(selectedGroupId);

  const allGroupProbs = uniqueProblemsForGroup(selectedGroupId);
  const revProbs = allGroupProbs.filter(p => { const u = up(p.id); return u.revisit || u.status === 'learning'; });

  return `
  <div class="main-area-inner">
    <div class="breadcrumb">My prep <span class="bc-sep">›</span> ${esc(group.name)}</div>
    <div class="group-header">
      <h1 class="group-title">${esc(group.name)}</h1>
      <p class="group-tagline">Learn the pattern. Solve the problem. Make it stick.</p>
      <button class="btn-primary start-btn" id="start-practice-btn">Start practice →</button>
    </div>
    <div class="progress-card">
      ${renderDonut(pct)}
      <div class="progress-info">
        <div class="progress-master">${st.solved} / ${st.total} problems mastered</div>
        <div class="progress-chips">
          <span class="chip solved"><span class="chip-dot solved"></span>Solved <strong>${st.solved}</strong></span>
          <span class="chip learning"><span class="chip-dot learning"></span>Learning <strong>${st.learning}</strong></span>
          <span class="chip todo"><span class="chip-dot todo"></span>To do <strong>${st.todo}</strong></span>
        </div>
      </div>
    </div>
    <div class="problems-toolbar">
      <div class="toolbar-tabs">
        <button class="toolbar-tab ${activeTab === 'problems' ? 'active' : ''}" data-tab="problems">Problems (${allGroupProbs.length})</button>
        <button class="toolbar-tab ${activeTab === 'revisit' ? 'active' : ''}" data-tab="revisit">To revisit (${revProbs.length})</button>
      </div>
      <div class="toolbar-controls">
        <button class="btn-secondary" id="add-problem-btn">+ Add problem</button>
        <input class="search-input" id="search-input" placeholder="Search problems or patterns…" value="${esc(searchQuery)}">
        <select class="filter-select" id="difficulty-filter">
          <option value="all" ${filterDifficulty==='all'?'selected':''}>All difficulties</option>
          <option value="Easy" ${filterDifficulty==='Easy'?'selected':''}>Easy</option>
          <option value="Medium" ${filterDifficulty==='Medium'?'selected':''}>Medium</option>
          <option value="Hard" ${filterDifficulty==='Hard'?'selected':''}>Hard</option>
        </select>
        <select class="filter-select" id="status-filter">
          <option value="all" ${filterStatus==='all'?'selected':''}>All statuses</option>
          <option value="todo" ${filterStatus==='todo'?'selected':''}>To do</option>
          <option value="learning" ${filterStatus==='learning'?'selected':''}>Learning</option>
          <option value="solved" ${filterStatus==='solved'?'selected':''}>Solved</option>
        </select>
      </div>
    </div>
    <div class="subgroups-list">
      ${sgs.map((sg, i) => renderSubgroupSection(sg, i + 1, activeTab)).join('')}
    </div>
  </div>`;
}

function renderDonut(pct) {
  const r = 36, cx = 44, cy = 44;
  const circ = 2 * Math.PI * r;
  const filled = (pct / 100) * circ;
  return `
  <div class="donut-wrap">
    <svg width="88" height="88" viewBox="0 0 88 88">
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#2A2D3A" stroke-width="8"/>
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#F9A53C" stroke-width="8"
        stroke-dasharray="${filled} ${circ}" stroke-dashoffset="${circ * 0.25}" stroke-linecap="round"
        style="transition:stroke-dasharray .5s"/>
    </svg>
    <div class="donut-pct">${pct}%</div>
  </div>`;
}

function renderSubgroupSection(sg, idx, tab) {
  let probs = problemsForSubgroup(sg.id);

  if (tab === 'revisit') {
    probs = probs.filter(p => { const u = up(p.id); return u.revisit || u.status === 'learning'; });
  }

  // apply filters
  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    probs = probs.filter(p => p.title.toLowerCase().includes(q) || sg.name.toLowerCase().includes(q));
  }
  if (filterDifficulty !== 'all') probs = probs.filter(p => p.difficulty === filterDifficulty);
  if (filterStatus !== 'all') probs = probs.filter(p => up(p.id).status === filterStatus);

  if (probs.length === 0 && (searchQuery || filterDifficulty !== 'all' || filterStatus !== 'all')) return '';

  const totalProbs = problemsForSubgroup(sg.id);
  const solved = totalProbs.filter(p => up(p.id).status === 'solved').length;
  const pct = totalProbs.length ? (solved / totalProbs.length) * 100 : 0;
  const expanded = expandedSubgroups.has(sg.id) || searchQuery;

  return `
  <div class="subgroup-section" id="sg-${sg.id}">
    <div class="subgroup-header" data-sg="${sg.id}">
      <span class="sg-idx">${idx}</span>
      <span class="sg-title">${esc(sg.name)}</span>
      <span class="sg-solved-chip">${solved}/${totalProbs.length}</span>
      <div class="sg-bar"><div class="sg-bar-fill" style="width:${pct}%"></div></div>
      <span class="sg-chevron ${expanded ? 'expanded' : ''}">▾</span>
    </div>
    ${expanded ? `
    <div class="subgroup-body">
      <table class="problems-table">
        <thead><tr>
          <th class="col-status">STATUS</th>
          <th class="col-problem">PROBLEM</th>
          <th class="col-diff">DIFFICULTY</th>
          <th class="col-notes">NOTES</th>
          <th class="col-delete"></th>
        </tr></thead>
        <tbody>
          ${probs.map(p => renderProblemRow(p, sg)).join('')}
        </tbody>
      </table>
    </div>` : ''}
  </div>`;
}

function renderProblemRow(p, sg) {
  const u = up(p.id);
  const statusIcon = { todo: '○', learning: '◑', solved: '●' }[u.status];
  const statusClass = u.status;
  const hasNote = !!(u.notes || u.codeNotes);
  const isAlias = p.subgroups.length > 1;
  const otherSgs = isAlias ? p.subgroups.filter(id => id !== sg.id).map(id => getSubgroup(id)?.name).filter(Boolean) : [];
  return `
  <tr class="problem-row" data-problem-id="${p.id}" data-sg-id="${sg.id}">
    <td class="col-status">
      <button class="status-btn status-${statusClass}" data-problem-id="${p.id}" title="Cycle status">${statusIcon}</button>
    </td>
    <td class="col-problem">
      <span class="problem-title">${esc(p.title)}</span>
      ${u.revisit ? '<span class="revisit-tag">🔖</span>' : ''}
      ${otherSgs.length ? `<span class="alias-tag">Also in: ${otherSgs.map(esc).join(', ')}</span>` : ''}
    </td>
    <td class="col-diff"><span class="diff-badge diff-${p.difficulty.toLowerCase()}">${p.difficulty}</span></td>
    <td class="col-notes">
      <button class="notes-btn ${hasNote ? 'has-note' : ''}" data-problem-id="${p.id}" title="Open notes">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 2h10a1 1 0 011 1v8l-3 3H3a1 1 0 01-1-1V3a1 1 0 011-1z" stroke="currentColor" stroke-width="1.3"/><path d="M11 13v-2.5a.5.5 0 01.5-.5H14" stroke="currentColor" stroke-width="1.3"/><line x1="4" y1="6" x2="9" y2="6" stroke="currentColor" stroke-width="1.3"/><line x1="4" y1="9" x2="8" y2="9" stroke="currentColor" stroke-width="1.3"/></svg>
      </button>
    </td>
    <td class="col-delete">
      <button class="delete-problem-btn" data-problem-id="${p.id}" title="Remove problem">
        <svg width="13" height="13" viewBox="0 0 14 14" fill="none"><path d="M2 3.5h10M5.5 3.5V2.5a.5.5 0 01.5-.5h2a.5.5 0 01.5.5v1M11 3.5l-.7 7.5a1 1 0 01-1 .9H4.7a1 1 0 01-1-.9L3 3.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>
        Delete
      </button>
    </td>
  </tr>`;
}

function renderRevisionQueue() {
  const probs = uniqueProblems().filter(p => { const u = up(p.id); return u.revisit || u.status === 'learning'; });
  return `
  <div class="main-area-inner">
    <div class="breadcrumb">My prep <span class="bc-sep">›</span> Revision queue</div>
    <h1 class="group-title">Revision Queue</h1>
    <p class="group-tagline">${probs.length} problem${probs.length !== 1 ? 's' : ''} to revisit or still learning.</p>
    ${probs.length === 0 ? '<div class="empty-state">No problems in revision queue yet. Mark problems "Learning" or use the 🔖 bookmark to add them here.</div>' : `
    <div class="subgroups-list">
      <div class="subgroup-body" style="margin-top:16px">
        <table class="problems-table">
          <thead><tr>
            <th class="col-status">STATUS</th>
            <th class="col-problem">PROBLEM</th>
            <th class="col-diff">DIFFICULTY</th>
            <th class="col-notes">NOTES</th>
          </tr></thead>
          <tbody>
            ${probs.map(p => {
              const sg = getSubgroup(p.subgroups[0]);
              return renderProblemRow(p, sg || { id: p.subgroups[0] });
            }).join('')}
          </tbody>
        </table>
      </div>
    </div>`}
  </div>`;
}

function bindMainEvents() {
  const sp = document.getElementById('start-practice-btn');
  if (sp) sp.onclick = () => {
    const probs = uniqueProblemsForGroup(selectedGroupId);
    const first = probs.find(p => up(p.id).status !== 'solved');
    if (first) openProblemWorkspace(first.id);
  };

  const ap = document.getElementById('add-problem-btn');
  if (ap) ap.onclick = () => promptAddProblem();

  const si = document.getElementById('search-input');
  if (si) si.oninput = e => { searchQuery = e.target.value; renderMainContent(); };

  const df = document.getElementById('difficulty-filter');
  if (df) df.onchange = e => { filterDifficulty = e.target.value; renderMainContent(); };

  const sf = document.getElementById('status-filter');
  if (sf) sf.onchange = e => { filterStatus = e.target.value; renderMainContent(); };

  document.querySelectorAll('.toolbar-tab').forEach(btn => {
    btn.onclick = () => { activeTab = btn.dataset.tab; renderMainContent(); };
  });

  document.querySelectorAll('.subgroup-header').forEach(el => {
    el.onclick = () => {
      const sgId = el.dataset.sg;
      if (expandedSubgroups.has(sgId)) expandedSubgroups.delete(sgId);
      else expandedSubgroups.add(sgId);
      renderMainContent();
    };
  });

  document.querySelectorAll('.status-btn').forEach(btn => {
    btn.onclick = e => {
      e.stopPropagation();
      cycleStatus(btn.dataset.problemId);
    };
  });

  document.querySelectorAll('.problem-row').forEach(row => {
    row.onclick = e => {
      if (e.target.closest('.status-btn') || e.target.closest('.notes-btn')) return;
      openProblemWorkspace(row.dataset.problemId);
    };
  });

  document.querySelectorAll('.notes-btn').forEach(btn => {
    btn.onclick = e => { e.stopPropagation(); openNotesModal(btn.dataset.problemId); };
  });

  document.querySelectorAll('.delete-problem-btn').forEach(btn => {
    btn.onclick = e => { e.stopPropagation(); confirmDeleteProblem(btn.dataset.problemId); };
  });
}

function renderMainContent() {
  const mc = document.getElementById('main-content');
  if (mc) {
    mc.innerHTML = revisionTab ? renderRevisionQueue() : renderMainArea();
    bindMainEvents();
  }
}

function updateAllCounts() {
  renderMainContent();
  const sidebar = document.getElementById('sidebar');
  if (sidebar) {
    sidebar.outerHTML = renderSidebar();
    bindSidebarEvents();
  }
  // update revision badge
  const revCount = revisionCount();
  document.querySelectorAll('.tab-btn[data-tab="revision"] .badge').forEach(el => el.textContent = revCount);
  if (!document.querySelector('.tab-btn[data-tab="revision"] .badge') && revCount > 0) {
    const btn = document.querySelector('.tab-btn[data-tab="revision"]');
    if (btn) btn.innerHTML = `Revision queue <span class="badge">${revCount}</span>`;
  }
}

// ── status cycling ─────────────────────────────────────────────────────────────
async function cycleStatus(problemId) {
  const current = up(problemId).status;
  const next = { todo: 'learning', learning: 'solved', solved: 'todo' }[current];
  if (!userProblems[problemId]) userProblems[problemId] = Storage.defaultUserProblem(problemId);
  userProblems[problemId].status = next;
  userProblems[problemId].lastEdited = Date.now();
  await Storage.setUserProblem(problemId, { status: next });
  lastSaved = new Date();
  updateAllCounts();
  if (openProblemId === problemId) {
    const dd = document.getElementById('ws-status-dropdown');
    if (dd) dd.value = next;
  }
}

// ── problem workspace ──────────────────────────────────────────────────────────
function openProblemWorkspace(problemId) {
  openProblemId = problemId;
  const overlay = document.getElementById('workspace-overlay');
  overlay.classList.remove('hidden');
  overlay.innerHTML = renderWorkspace(problemId);
  bindWorkspaceEvents(problemId);
  saveStateNow();
  document.getElementById('session-label') && (document.getElementById('session-label').textContent = truncate(getProblem(problemId)?.title || '', 28));
}

function closeWorkspace() {
  openProblemId = null;
  document.getElementById('workspace-overlay').classList.add('hidden');
  document.getElementById('session-label') && (document.getElementById('session-label').textContent = 'No active problem');
  saveStateNow();
}

function renderWorkspace(problemId) {
  const p = getProblem(problemId);
  if (!p) return '';
  const u = up(problemId);
  const sg = getSubgroup(p.subgroups[0]);
  const g = sg ? getGroup(sg.groupId) : null;
  const c = p.content;

  const descHtml = c.description === 'Statement coming soon. Click "Open on LeetCode" to view the original problem.'
    ? `<p class="placeholder-desc">${esc(c.description)}</p>`
    : `<p>${esc(c.description)}</p>`;

  const examplesHtml = c.examples.length ? c.examples.map((ex, i) => `
    <div class="example-block">
      <div class="ex-label">Example ${i + 1}</div>
      <div class="ex-row"><span class="ex-key">Input:</span> <code>${esc(ex.input)}</code></div>
      <div class="ex-row"><span class="ex-key">Output:</span> <code>${esc(ex.output)}</code></div>
      <div class="ex-row"><span class="ex-key">Explanation:</span> ${esc(ex.explanation)}</div>
    </div>`).join('') : '';

  const constraintsHtml = c.constraints.length ? `
    <div class="ws-section">
      <div class="ws-section-title">Constraints</div>
      <ul class="constraints-list">${c.constraints.map(x => `<li><code>${esc(x)}</code></li>`).join('')}</ul>
    </div>` : '';

  const hintsHtml = c.hints.length ? `
    <div class="ws-section">
      <div class="ws-section-title">Hints</div>
      ${c.hints.map((h, i) => `
        <details class="hint-details">
          <summary>Hint ${i + 1}</summary>
          <p>${esc(h)}</p>
        </details>`).join('')}
    </div>` : '';

  const lcSlug = c.leetcodeSlug || p.id;
  const gfgSlug = c.gfgSlug || p.id;

  return `
  <div class="workspace">
    <div class="workspace-header">
      <button class="ws-close-btn" id="ws-close">✕</button>
    </div>
    <div class="workspace-body" id="ws-body">
      <div class="ws-panel ws-left" id="ws-left">
        <div class="ws-panel-inner">
          <div class="ws-breadcrumb">${g ? esc(g.name) : ''} <span class="bc-sep">/</span> ${sg ? esc(sg.name) : ''}</div>
          <div class="ws-title-row">
            <h2 class="ws-title">${esc(p.title)}</h2>
            <span class="diff-badge diff-${p.difficulty.toLowerCase()}">${p.difficulty}</span>
          </div>
          <div class="ws-section">${descHtml}</div>
          ${examplesHtml ? `<div class="ws-section"><div class="ws-section-title">Examples</div>${examplesHtml}</div>` : ''}
          ${constraintsHtml}
          ${hintsHtml}
          <div class="ws-section ws-links">
            <a class="ws-link" href="https://leetcode.com/problems/${lcSlug}/" target="_blank" rel="noopener">Open on LeetCode →</a>
            <a class="ws-link" href="https://www.geeksforgeeks.org/${gfgSlug}/" target="_blank" rel="noopener">Open on GeeksforGeeks →</a>
          </div>
        </div>
      </div>
      <div class="ws-divider" id="ws-divider"></div>
      <div class="ws-panel ws-right" id="ws-right">
        <div class="ws-panel-inner">
          <div class="ws-editor-header">
            <span class="ws-editor-title">Python Notes</span>
            <button class="btn-secondary btn-sm" id="insert-starter">Insert starter</button>
          </div>
          <div class="code-editor-wrap">
            <div class="line-numbers" id="line-numbers">1</div>
            <textarea class="code-editor" id="code-editor" spellcheck="false" autocorrect="off" autocapitalize="off">${esc(u.myCode || 'class Solution:\n    def solve(self, *args):\n        # Your Python solution\n        pass\n')}</textarea>
          </div>
          <p class="editor-caption">Python notes editor · four-space Tab indentation · no execution</p>
        </div>
      </div>
    </div>
    <div class="workspace-footer">
      <div class="ws-footer-left">
        <label class="ws-label">Status</label>
        <select class="ws-status-select" id="ws-status-dropdown">
          <option value="todo" ${u.status==='todo'?'selected':''}>To do</option>
          <option value="learning" ${u.status==='learning'?'selected':''}>Learning</option>
          <option value="solved" ${u.status==='solved'?'selected':''}>Solved</option>
        </select>
        <button class="revisit-btn ${u.revisit ? 'active' : ''}" id="ws-revisit-btn" title="Revisit later">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="${u.revisit ? '#F9A53C' : 'none'}" stroke="${u.revisit ? '#F9A53C' : 'currentColor'}" stroke-width="1.5"><path d="M3 2h10a1 1 0 011 1v9l-3 3H3a1 1 0 01-1-1V3a1 1 0 011-1z"/><path d="M8 5v4M8 10.5v.5" stroke-linecap="round"/></svg>
          Revisit later
        </button>
      </div>
      <span class="save-indicator saved">Saved ✓</span>
    </div>
  </div>`;
}

function bindWorkspaceEvents(problemId) {
  document.getElementById('ws-close').onclick = closeWorkspace;
  document.addEventListener('keydown', wsEscHandler);

  const statusDd = document.getElementById('ws-status-dropdown');
  statusDd.onchange = async () => {
    if (!userProblems[problemId]) userProblems[problemId] = Storage.defaultUserProblem(problemId);
    userProblems[problemId].status = statusDd.value;
    await Storage.setUserProblem(problemId, { status: statusDd.value });
    lastSaved = new Date();
    updateAllCounts();
  };

  const revisitBtn = document.getElementById('ws-revisit-btn');
  revisitBtn.onclick = async () => {
    const current = up(problemId).revisit;
    if (!userProblems[problemId]) userProblems[problemId] = Storage.defaultUserProblem(problemId);
    userProblems[problemId].revisit = !current;
    await Storage.setUserProblem(problemId, { revisit: !current });
    lastSaved = new Date();
    // update btn appearance
    const svg = revisitBtn.querySelector('svg');
    if (svg) { const c = !current ? '#F9A53C' : 'currentColor'; svg.setAttribute('fill', !current ? '#F9A53C' : 'none'); svg.setAttribute('stroke', c); }
    revisitBtn.classList.toggle('active', !current);
    updateAllCounts();
  };

  const editor = document.getElementById('code-editor');
  updateLineNumbers(editor);
  editor.addEventListener('input', () => {
    updateLineNumbers(editor);
    if (!userProblems[problemId]) userProblems[problemId] = Storage.defaultUserProblem(problemId);
    userProblems[problemId].myCode = editor.value;
    scheduleSave(problemId, { myCode: editor.value });
  });
  editor.addEventListener('scroll', () => {
    const ln = document.getElementById('line-numbers');
    if (ln) ln.scrollTop = editor.scrollTop;
  });
  editor.addEventListener('keydown', e => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const start = editor.selectionStart, end = editor.selectionEnd;
      editor.value = editor.value.substring(0, start) + '    ' + editor.value.substring(end);
      editor.selectionStart = editor.selectionEnd = start + 4;
      editor.dispatchEvent(new Event('input'));
    }
    if (e.key === 'Enter') {
      const before = editor.value.substring(0, editor.selectionStart);
      const lastLine = before.split('\n').pop();
      const indent = lastLine.match(/^(\s*)/)[1];
      const extra = lastLine.trimEnd().endsWith(':') ? '    ' : '';
      if (indent || extra) {
        e.preventDefault();
        const ins = '\n' + indent + extra;
        const pos = editor.selectionStart;
        editor.value = editor.value.substring(0, pos) + ins + editor.value.substring(editor.selectionEnd);
        editor.selectionStart = editor.selectionEnd = pos + ins.length;
        editor.dispatchEvent(new Event('input'));
      }
    }
  });

  document.getElementById('insert-starter').onclick = () => {
    editor.value = 'class Solution:\n    def solve(self, *args):\n        # Your Python solution\n        pass\n';
    updateLineNumbers(editor);
    scheduleSave(problemId, { myCode: editor.value });
  };

  // draggable divider
  const divider = document.getElementById('ws-divider');
  const body = document.getElementById('ws-body');
  const left = document.getElementById('ws-left');
  const right = document.getElementById('ws-right');
  let dragging = false, startX, startW;
  divider.addEventListener('mousedown', e => {
    dragging = true; startX = e.clientX; startW = left.getBoundingClientRect().width;
    document.body.style.cursor = 'col-resize'; document.body.style.userSelect = 'none';
  });
  document.addEventListener('mousemove', e => {
    if (!dragging) return;
    const totalW = body.getBoundingClientRect().width;
    const newW = Math.max(300, Math.min(startW + (e.clientX - startX), totalW - 300));
    left.style.flex = 'none'; left.style.width = newW + 'px';
    right.style.flex = '1';
  });
  document.addEventListener('mouseup', () => { dragging = false; document.body.style.cursor = ''; document.body.style.userSelect = ''; });
}

function wsEscHandler(e) {
  if (e.key === 'Escape' && openProblemId) { closeWorkspace(); document.removeEventListener('keydown', wsEscHandler); }
}

function updateLineNumbers(textarea) {
  const ln = document.getElementById('line-numbers');
  if (!ln) return;
  const lines = textarea.value.split('\n').length;
  ln.innerHTML = Array.from({ length: lines }, (_, i) => i + 1).join('<br>');
}

// ── notes modal ────────────────────────────────────────────────────────────────
function openNotesModal(problemId) {
  const p = getProblem(problemId);
  const u = up(problemId);
  const modal = document.getElementById('notes-modal');
  modal.classList.remove('hidden');
  modal.innerHTML = `
  <div class="notes-modal-box">
    <div class="notes-modal-header">
      <span class="notes-modal-title">${esc(p?.title || '')} — Notes</span>
      <div style="display:flex;align-items:center;gap:10px">
        <span class="save-indicator saved" style="font-size:12px">Saved ✓</span>
        <button class="ws-close-btn" id="notes-close">✕</button>
      </div>
    </div>
    <div class="notes-modal-body">
      <label class="notes-label">Approach & Notes</label>
      <textarea class="notes-textarea" id="notes-text" placeholder="Approach, time/space complexity, mistakes, edge cases…">${esc(u.notes || '')}</textarea>
      <label class="notes-label" style="margin-top:16px">Code Notes (Python)</label>
      <div class="code-editor-wrap" style="height:200px">
        <div class="line-numbers" id="notes-line-numbers">1</div>
        <textarea class="code-editor" id="notes-code-editor" spellcheck="false">${esc(u.codeNotes || '')}</textarea>
      </div>
    </div>
  </div>`;

  document.getElementById('notes-close').onclick = () => modal.classList.add('hidden');
  document.addEventListener('keydown', notesEscHandler);

  const notesText = document.getElementById('notes-text');
  notesText.oninput = () => {
    if (!userProblems[problemId]) userProblems[problemId] = Storage.defaultUserProblem(problemId);
    userProblems[problemId].notes = notesText.value;
    scheduleSave(problemId, { notes: notesText.value });
    updateNoteIcon(problemId);
  };

  const codeEditor = document.getElementById('notes-code-editor');
  updateLineNumbers2(codeEditor, 'notes-line-numbers');
  codeEditor.oninput = () => {
    updateLineNumbers2(codeEditor, 'notes-line-numbers');
    if (!userProblems[problemId]) userProblems[problemId] = Storage.defaultUserProblem(problemId);
    userProblems[problemId].codeNotes = codeEditor.value;
    scheduleSave(problemId, { codeNotes: codeEditor.value });
    updateNoteIcon(problemId);
  };
  codeEditor.addEventListener('scroll', () => {
    const ln = document.getElementById('notes-line-numbers');
    if (ln) ln.scrollTop = codeEditor.scrollTop;
  });
  codeEditor.addEventListener('keydown', e => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const s = codeEditor.selectionStart;
      codeEditor.value = codeEditor.value.substring(0, s) + '    ' + codeEditor.value.substring(codeEditor.selectionEnd);
      codeEditor.selectionStart = codeEditor.selectionEnd = s + 4;
      codeEditor.dispatchEvent(new Event('input'));
    }
  });
}

function notesEscHandler(e) {
  if (e.key === 'Escape') {
    document.getElementById('notes-modal')?.classList.add('hidden');
    document.removeEventListener('keydown', notesEscHandler);
  }
}

function updateLineNumbers2(textarea, containerId) {
  const ln = document.getElementById(containerId);
  if (!ln) return;
  const lines = textarea.value.split('\n').length;
  ln.innerHTML = Array.from({ length: lines }, (_, i) => i + 1).join('<br>');
}

function updateNoteIcon(problemId) {
  const u = up(problemId);
  const hasNote = !!(u.notes || u.codeNotes);
  document.querySelectorAll(`.notes-btn[data-problem-id="${problemId}"]`).forEach(btn => {
    btn.classList.toggle('has-note', hasNote);
  });
}

// ── add/delete custom items ────────────────────────────────────────────────────
function promptAddGroup() {
  const name = prompt('New group name:');
  if (!name || !name.trim()) return;
  const id = 'custom-group-' + Date.now();
  const item = { _type: 'group', id, name: name.trim(), icon: '★' };
  customData.push(item);
  Storage.putCustomItem(item);
  selectedGroupId = id;
  expandedGroups.add(id);
  renderApp();
}

function promptAddPattern(groupId) {
  const name = prompt('New pattern (sub-group) name:');
  if (!name || !name.trim()) return;
  const id = 'custom-sg-' + Date.now();
  const item = { _type: 'subgroup', id, groupId, name: name.trim() };
  customData.push(item);
  Storage.putCustomItem(item);
  renderApp();
}

function confirmDeleteGroup(groupId) {
  if (!confirm('Delete this group and all its patterns? This cannot be undone.')) return;
  customData = customData.filter(d => !(d._type === 'group' && d.id === groupId) && !(d._type === 'subgroup' && d.groupId === groupId));
  Storage.deleteCustomItem(groupId);
  if (selectedGroupId === groupId) selectedGroupId = 'arrays-strings';
  renderApp();
}

async function confirmDeleteProblem(problemId) {
  const p = getProblem(problemId);
  const isCustom = !!customData.find(d => d._type === 'problem' && d.id === problemId);
  if (!confirm(`Remove "${p?.title}" from your list?`)) return;
  if (isCustom) {
    customData = customData.filter(d => !(d._type === 'problem' && d.id === problemId));
    Storage.deleteCustomItem(problemId);
  } else {
    // seed problem — mark hidden in user data
    if (!userProblems[problemId]) userProblems[problemId] = Storage.defaultUserProblem(problemId);
    userProblems[problemId].hidden = true;
    await Storage.setUserProblem(problemId, { hidden: true });
  }
  if (openProblemId === problemId) closeWorkspace();
  renderApp();
}

function promptAddProblem(prefilledSgId) {
  const sgs = subgroupsForGroup(selectedGroupId);
  if (!sgs.length) { alert('Add a pattern (sub-group) first.'); return; }

  const drawer = document.getElementById('add-problem-drawer');
  if (!drawer) return;

  drawer.innerHTML = `
    <div class="drawer-inner">
      <div class="drawer-header">
        <span class="drawer-title">New Problem</span>
        <button class="ws-close-btn" id="ap-close">✕</button>
      </div>
      <div class="drawer-body">

        <div class="ap-row">
          <label class="ap-label">Title *</label>
          <input class="ap-input" id="ap-title" placeholder="e.g. Two Sum" autocomplete="off">
        </div>

        <div class="ap-row ap-row-2col">
          <div>
            <label class="ap-label">Difficulty *</label>
            <select class="ap-select" id="ap-diff">
              <option value="Easy">Easy</option>
              <option value="Medium" selected>Medium</option>
              <option value="Hard">Hard</option>
            </select>
          </div>
          <div>
            <label class="ap-label">Sub-group *</label>
            <select class="ap-select" id="ap-sg">
              ${sgs.map(s => `<option value="${esc(s.id)}" ${s.id === prefilledSgId ? 'selected' : ''}>${esc(s.name)}</option>`).join('')}
            </select>
          </div>
        </div>

        <div class="ap-row">
          <label class="ap-label">
            Problem Description *
            <span class="ap-optional"> — paste from ChatGPT, LeetCode, anywhere</span>
          </label>
          <textarea class="ap-textarea ap-desc-big" id="ap-desc"
            placeholder="Paste the full problem statement here…&#10;&#10;e.g. Given an array of integers nums and an integer target, return indices of the two numbers that add up to target…"></textarea>
        </div>

        <details class="ap-extras">
          <summary class="ap-extras-summary">Examples, constraints, hints &amp; links <span class="ap-optional">(optional)</span></summary>
          <div class="ap-extras-body">

            <div class="ap-row">
              <label class="ap-label">Example 1 — Input</label>
              <input class="ap-input" id="ap-ex1-in" placeholder="e.g. nums = [2,7,11,15], target = 9">
            </div>
            <div class="ap-row ap-row-2col">
              <div>
                <label class="ap-label">Output</label>
                <input class="ap-input" id="ap-ex1-out" placeholder="[0,1]">
              </div>
              <div>
                <label class="ap-label">Explanation</label>
                <input class="ap-input" id="ap-ex1-exp" placeholder="nums[0]+nums[1]=9">
              </div>
            </div>

            <div class="ap-row" style="margin-top:8px">
              <label class="ap-label">Example 2 — Input</label>
              <input class="ap-input" id="ap-ex2-in" placeholder="e.g. nums = [3,2,4], target = 6">
            </div>
            <div class="ap-row ap-row-2col">
              <div>
                <label class="ap-label">Output</label>
                <input class="ap-input" id="ap-ex2-out" placeholder="[1,2]">
              </div>
              <div>
                <label class="ap-label">Explanation</label>
                <input class="ap-input" id="ap-ex2-exp" placeholder="optional">
              </div>
            </div>

            <div class="ap-row" style="margin-top:8px">
              <label class="ap-label">Constraints <span class="ap-optional">(one per line)</span></label>
              <textarea class="ap-textarea" id="ap-constraints" rows="3"
                placeholder="2 <= nums.length <= 10^4&#10;-10^9 <= nums[i] <= 10^9"></textarea>
            </div>

            <div class="ap-row">
              <label class="ap-label">Hints <span class="ap-optional">(one per line)</span></label>
              <textarea class="ap-textarea" id="ap-hints" rows="3"
                placeholder="Try using a hash map.&#10;Think about what to look up for each element."></textarea>
            </div>

            <div class="ap-row">
              <label class="ap-label">LeetCode URL</label>
              <input class="ap-input" id="ap-lc" placeholder="https://leetcode.com/problems/two-sum/">
            </div>
            <div class="ap-row">
              <label class="ap-label">GeeksforGeeks URL</label>
              <input class="ap-input" id="ap-gfg" placeholder="https://www.geeksforgeeks.org/...">
            </div>

          </div>
        </details>

      </div>
      <div class="drawer-footer">
        <span class="ap-error hidden" id="ap-error"></span>
        <div style="display:flex;gap:10px;justify-content:flex-end">
          <button class="btn-secondary" id="ap-cancel">Cancel</button>
          <button class="btn-primary" id="ap-save">Add Problem</button>
        </div>
      </div>
    </div>
  `;

  drawer.classList.remove('hidden');
  // push main content to make room
  document.getElementById('main-content')?.classList.add('drawer-open');

  const close = () => {
    drawer.classList.add('hidden');
    drawer.innerHTML = '';
    document.getElementById('main-content')?.classList.remove('drawer-open');
  };

  document.getElementById('ap-close').onclick = close;
  document.getElementById('ap-cancel').onclick = close;

  document.getElementById('ap-save').onclick = () => {
    const title = document.getElementById('ap-title').value.trim();
    const desc = document.getElementById('ap-desc').value.trim();
    const errEl = document.getElementById('ap-error');

    if (!title || !desc) {
      errEl.textContent = 'Title and description are required.';
      errEl.classList.remove('hidden');
      return;
    }

    const diff = document.getElementById('ap-diff').value;
    const sgId = document.getElementById('ap-sg').value;
    const lcUrl = document.getElementById('ap-lc').value.trim();
    const gfgUrl = document.getElementById('ap-gfg').value.trim();

    const lcSlug = lcUrl ? (lcUrl.replace(/\/$/, '').split('/problems/')[1] || lcUrl) : title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const gfgSlug = gfgUrl ? (gfgUrl.replace(/\/$/, '').split('/').pop() || gfgUrl) : title.toLowerCase().replace(/[^a-z0-9]+/g, '-');

    const examples = [];
    const ex1in = document.getElementById('ap-ex1-in').value.trim();
    const ex1out = document.getElementById('ap-ex1-out').value.trim();
    if (ex1in || ex1out) examples.push({ input: ex1in, output: ex1out, explanation: document.getElementById('ap-ex1-exp').value.trim() });
    const ex2in = document.getElementById('ap-ex2-in').value.trim();
    const ex2out = document.getElementById('ap-ex2-out').value.trim();
    if (ex2in || ex2out) examples.push({ input: ex2in, output: ex2out, explanation: document.getElementById('ap-ex2-exp').value.trim() });

    const constraints = document.getElementById('ap-constraints').value.split('\n').map(s => s.trim()).filter(Boolean);
    const hints = document.getElementById('ap-hints').value.split('\n').map(s => s.trim()).filter(Boolean);

    const id = 'custom-prob-' + Date.now();
    const item = { _type: 'problem', id, title, difficulty: diff, subgroups: [sgId], content: { description: desc, examples, constraints, hints, leetcodeSlug: lcSlug, gfgSlug } };
    customData.push(item);
    Storage.putCustomItem(item);
    expandedSubgroups.add(sgId);
    close();
    renderApp();
  };

  setTimeout(() => document.getElementById('ap-title')?.focus(), 50);
}

// ── backup ─────────────────────────────────────────────────────────────────────
async function exportBackup() {
  const data = await Storage.exportBackup();
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = `patternprep-backup-${new Date().toISOString().slice(0,10)}.json`;
  a.click(); URL.revokeObjectURL(url);
}

function importBackup() {
  if (!confirm('Import will overwrite all your current data. Continue?')) return;
  const input = document.createElement('input');
  input.type = 'file'; input.accept = '.json';
  input.onchange = async e => {
    const file = e.target.files[0];
    if (!file) return;
    const text = await file.text();
    try {
      const json = JSON.parse(text);
      await Storage.importBackup(json);
      userProblems = await Storage.getAllUserProblems();
      customData = await Storage.getCustomData();
      const state = await Storage.getAllAppState();
      if (state.selectedGroupId) selectedGroupId = state.selectedGroupId;
      renderApp();
      alert('Backup imported successfully.');
    } catch (err) {
      alert('Import failed: ' + err.message);
    }
  };
  input.click();
}

// ── utilities ──────────────────────────────────────────────────────────────────
function esc(s) {
  if (s == null) return '';
  return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

function truncate(s, n) { return s.length > n ? s.slice(0, n) + '…' : s; }

// ── boot ───────────────────────────────────────────────────────────────────────
init().catch(err => {
  document.getElementById('app').innerHTML = `<div style="color:#E05C5C;padding:40px;font-family:monospace">Failed to load: ${err.message}</div>`;
});

})();

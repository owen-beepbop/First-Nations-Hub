const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

const state = {
  marketWeight: 40,
  qualityWeight: 35,
  riskTolerance: 'balanced',
  modelFilter: 'all',
  portfolio: loadPortfolio()
};

function loadPortfolio() {
  const saved = localStorage.getItem('melbourne-global-portfolio');
  return saved ? JSON.parse(saved) : structuredClone(initialPortfolio);
}

function savePortfolio() {
  localStorage.setItem('melbourne-global-portfolio', JSON.stringify(state.portfolio));
}

function init() {
  bindTabs();
  bindControls();
  renderAll();
}

function bindTabs() {
  $$('#tabs .tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      $$('#tabs .tab').forEach((button) => button.classList.remove('active'));
      $$('.tab-panel').forEach((panel) => panel.classList.remove('active'));
      tab.classList.add('active');
      $(`#${tab.dataset.tab}`).classList.add('active');
    });
  });
}

function bindControls() {
  $('#riskTolerance').addEventListener('change', (event) => {
    state.riskTolerance = event.target.value;
    renderAll();
  });
  $('#modelFilter').addEventListener('change', (event) => {
    state.modelFilter = event.target.value;
    renderAll();
  });
  $('#marketWeight').addEventListener('input', (event) => {
    state.marketWeight = Number(event.target.value);
    $('#marketWeightValue').textContent = `${state.marketWeight}%`;
    renderAll();
  });
  $('#qualityWeight').addEventListener('input', (event) => {
    state.qualityWeight = Number(event.target.value);
    $('#qualityWeightValue').textContent = `${state.qualityWeight}%`;
    renderAll();
  });
  $('#institutionSearch').addEventListener('input', renderInstitutions);
  $('#resetPortfolio').addEventListener('click', () => {
    state.portfolio = structuredClone(initialPortfolio);
    savePortfolio();
    renderAll();
  });
  $('#addInitiative').addEventListener('click', () => {
    const nextId = Math.max(...state.portfolio.map((item) => item.id), 0) + 1;
    state.portfolio.unshift({
      id: nextId,
      title: 'New pathway initiative',
      market: 'Select market',
      partner: 'Partner institution',
      model: 'Articulation',
      discipline: 'Discipline area',
      priority: 'Medium',
      stage: 'Concept',
      owner: 'Owner',
      notes: 'Add evidence, decision owner, and next action.'
    });
    savePortfolio();
    renderPortfolio();
  });
}

function renderAll() {
  renderKpis();
  renderScatter();
  renderStrategyStack();
  renderMarkets();
  renderInstitutions();
  renderDisciplines();
  renderPortfolio();
  renderSources();
}

function riskPenalty(risk) {
  if (state.riskTolerance === 'low') return risk * 0.45;
  if (state.riskTolerance === 'growth') return risk * 0.15;
  return risk * 0.28;
}

function weightedMarketScore(market) {
  const modelBoost = state.modelFilter === 'all' || market.models.includes(state.modelFilter) ? 0 : -12;
  return Math.max(0, Math.round(market.score - riskPenalty(market.risk) + modelBoost));
}

function weightedInstitutionScore(institution) {
  const market = markets.find((item) => item.country === institution.country);
  const marketComponent = market ? weightedMarketScore(market) * (state.marketWeight / 100) : 0;
  const qualityComponent = institution.score * (state.qualityWeight / 100);
  const feasibilityComponent = (100 - (market?.risk ?? 45)) * ((100 - state.marketWeight - state.qualityWeight) / 100);
  const modelBoost = state.modelFilter === 'all' || institution.models.includes(state.modelFilter) ? 4 : -10;
  return Math.round(marketComponent + qualityComponent + feasibilityComponent + modelBoost);
}

function renderKpis() {
  const topMarkets = [...markets].sort((a, b) => weightedMarketScore(b) - weightedMarketScore(a));
  const topInstitutions = [...institutions].sort((a, b) => weightedInstitutionScore(b) - weightedInstitutionScore(a));
  const highPriority = state.portfolio.filter((item) => item.priority === 'High').length;
  const kpis = [
    { label: 'Top market', value: topMarkets[0].country, detail: `${weightedMarketScore(topMarkets[0])}/100 risk-adjusted` },
    { label: 'Top partner', value: topInstitutions[0].name, detail: `${weightedInstitutionScore(topInstitutions[0])}/100 weighted` },
    { label: 'High-priority initiatives', value: highPriority, detail: 'Ready for executive focus' },
    { label: 'Portfolio diversification', value: new Set(state.portfolio.map((item) => item.market)).size, detail: 'Markets represented' }
  ];
  $('#kpis').innerHTML = kpis.map((kpi) => `
    <article class="kpi-card">
      <span>${kpi.label}</span>
      <strong>${kpi.value}</strong>
      <p>${kpi.detail}</p>
    </article>
  `).join('');
}

function renderScatter() {
  $('#marketScatter').innerHTML = markets.map((market) => {
    const x = market.risk;
    const y = 100 - weightedMarketScore(market);
    return `<button class="scatter-point" style="left:${x}%; top:${y}%" title="${market.country}: ${weightedMarketScore(market)}/100, risk ${market.risk}/100"><span>${market.country}</span></button>`;
  }).join('') + '<div class="axis x">Higher execution risk →</div><div class="axis y">Higher attractiveness ↑</div>';
}

function renderStrategyStack() {
  const recommended = [...markets].sort((a, b) => weightedMarketScore(b) - weightedMarketScore(a)).slice(0, 5);
  $('#strategyStack').innerHTML = recommended.map((market, index) => `
    <div class="strategy-item">
      <div class="rank-badge">${index + 1}</div>
      <div>
        <strong>${market.country}</strong>
        <p>${market.models.slice(0, 2).join(' + ')} · ${market.demand}</p>
      </div>
      <span>${weightedMarketScore(market)}</span>
    </div>
  `).join('');
}

function renderMarkets() {
  const ranked = [...markets].sort((a, b) => weightedMarketScore(b) - weightedMarketScore(a));
  $('#marketRows').innerHTML = ranked.map((market, index) => `
    <tr>
      <td><span class="rank-badge">${index + 1}</span></td>
      <td><strong>${market.country}</strong><br><small>${market.demand}</small></td>
      <td><div class="score-bar"><span style="width:${weightedMarketScore(market)}%"></span></div><strong>${weightedMarketScore(market)}</strong></td>
      <td>${market.models.map(tag).join('')}</td>
      <td>${market.signals.map((signal) => `<div class="signal">${signal}</div>`).join('')}</td>
      <td><span class="risk ${market.risk > 50 ? 'high' : market.risk > 38 ? 'medium' : 'low'}">${market.risk}/100</span></td>
    </tr>
  `).join('');
}

function renderInstitutions() {
  const query = $('#institutionSearch').value.toLowerCase();
  const filtered = institutions
    .filter((institution) => [institution.name, institution.country, institution.models.join(' '), institution.disciplines.join(' ')].join(' ').toLowerCase().includes(query))
    .sort((a, b) => weightedInstitutionScore(b) - weightedInstitutionScore(a));
  $('#institutionGrid').innerHTML = filtered.map((institution) => `
    <article class="institution-card">
      <div class="card-score">${weightedInstitutionScore(institution)}</div>
      <p class="eyebrow">${institution.country} · ${institution.rankBand}</p>
      <h3>${institution.name}</h3>
      <p>${institution.rationale}</p>
      <div class="tag-row">${institution.models.map(tag).join('')}</div>
      <div class="discipline-list">${institution.disciplines.map((item) => `<span>${item}</span>`).join('')}</div>
    </article>
  `).join('');
}

function renderDisciplines() {
  $('#disciplineGrid').innerHTML = disciplines.map((discipline) => `
    <article class="discipline-card">
      <div class="discipline-header">
        <h3>${discipline.name}</h3>
        <strong>${discipline.score}</strong>
      </div>
      <p>${discipline.why}</p>
      <div class="score-bar"><span style="width:${discipline.score}%"></span></div>
      <div class="tag-row">${discipline.bestModels.map(tag).join('')}</div>
    </article>
  `).join('');
}

function renderPortfolio() {
  $('#portfolioBoard').innerHTML = state.portfolio.map((item) => `
    <article class="portfolio-item" data-id="${item.id}">
      <div class="portfolio-topline">
        <input class="portfolio-title" value="${escapeAttr(item.title)}" data-field="title" />
        <select data-field="priority">
          ${['High', 'Medium', 'Watch'].map((priority) => `<option ${priority === item.priority ? 'selected' : ''}>${priority}</option>`).join('')}
        </select>
      </div>
      <div class="portfolio-meta">
        <input value="${escapeAttr(item.market)}" data-field="market" aria-label="Market" />
        <input value="${escapeAttr(item.partner)}" data-field="partner" aria-label="Partner" />
        <select data-field="model">${['Dual degree', 'Joint degree', 'Structured transfer', 'Articulation', 'Joint institute'].map((model) => `<option ${model === item.model ? 'selected' : ''}>${model}</option>`).join('')}</select>
        <input value="${escapeAttr(item.discipline)}" data-field="discipline" aria-label="Discipline" />
        <input value="${escapeAttr(item.stage)}" data-field="stage" aria-label="Stage" />
        <input value="${escapeAttr(item.owner)}" data-field="owner" aria-label="Owner" />
      </div>
      <textarea data-field="notes" aria-label="Notes">${item.notes}</textarea>
      <button class="ghost-action" data-remove="${item.id}">Remove</button>
    </article>
  `).join('');

  $$('#portfolioBoard input, #portfolioBoard select, #portfolioBoard textarea').forEach((field) => {
    field.addEventListener('input', updatePortfolioField);
  });
  $$('[data-remove]').forEach((button) => {
    button.addEventListener('click', () => {
      state.portfolio = state.portfolio.filter((item) => item.id !== Number(button.dataset.remove));
      savePortfolio();
      renderAll();
    });
  });
}

function updatePortfolioField(event) {
  const id = Number(event.target.closest('.portfolio-item').dataset.id);
  const field = event.target.dataset.field;
  const item = state.portfolio.find((entry) => entry.id === id);
  item[field] = event.target.value;
  savePortfolio();
  renderKpis();
}

function renderSources() {
  $('#sourceGrid').innerHTML = sources.map((source) => `
    <article class="source-card">
      <h3>${source.name}</h3>
      <p>${source.use}</p>
      <a href="${source.url}" target="_blank" rel="noreferrer">Open source</a>
    </article>
  `).join('');
}

function tag(text) {
  return `<span class="tag">${text}</span>`;
}

function escapeAttr(value) {
  return String(value).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

document.addEventListener('DOMContentLoaded', init);

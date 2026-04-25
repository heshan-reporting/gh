/* ══════════════════════════════════════════════════════
   kl Facebook Ads Dashboard — script.js
   Full interactivity: charts, animations, search, sort, pagination
════════════════════════════════════════════════════════ */

/* ── STATE ── */
let currentWeekMode = 'current';
let cplView = 'daily';
let campMetric = 'cpm';
let tableSort = { col: 2, dir: 'desc' };
let tablePage = 1;
const ROWS_PER_PAGE = 8;
let chartCpl = null, chartCamp = null, chartTrend = null;
let chart4 = null, chart5 = null, chart6 = null, chart7 = null;
let typeFilter = 'all';
let searchQuery = '';
let openInsights = {};

/* ── CHART.JS DEFAULTS ── */
Chart.defaults.color = '#8A8A9A';
Chart.defaults.borderColor = '#2A2A38';
Chart.defaults.font.family = "'Inter', sans-serif";
Chart.defaults.font.size = 11;

const CHART_COLORS = ['#4F6EF7','#10B981','#F59E0B','#8B5CF6','#EF4444','#06B6D4','#EC4899','#84CC16'];

const darkTooltip = {
  backgroundColor: '#111118',
  borderColor: '#333344',
  borderWidth: 1,
  titleColor: '#F0F0F5',
  bodyColor: '#8A8A9A',
  padding: 10,
  cornerRadius: 8,
  displayColors: true,
  boxPadding: 4
};

/* ── UTILS ── */
function fmt(val, type) {
  if (val === null || val === undefined) return '—';
  if (type === 'currency') return '$' + num(val, 2);
  if (type === 'currency0') return '$' + num(val, 0);
  if (type === 'pct') return (val >= 0 ? '+' : '') + val.toFixed(1) + '%';
  if (type === 'int') return num(val, 0);
  if (type === 'float2') return val.toFixed(2);
  if (type === 'float3') return val.toFixed(3);
  return val;
}
function num(v, d) {
  return parseFloat(v).toLocaleString('en-AU', { minimumFractionDigits: d, maximumFractionDigits: d });
}
function fmtK(v) {
  if (Math.abs(v) >= 1000000) return (v/1000000).toFixed(1) + 'M';
  if (Math.abs(v) >= 1000)    return (v/1000).toFixed(1) + 'K';
  return Math.round(v).toString();
}
function pctChange(curr, prev) {
  if (!prev) return null;
  return ((curr - prev) / prev) * 100;
}
function deltaClass(val, invertPositive) {
  if (val === null) return 'neutral';
  if (invertPositive) return val <= 0 ? 'positive' : 'negative';
  return val >= 0 ? 'positive' : 'negative';
}
function deltaArrow(val) {
  if (val === null) return '—';
  return (val >= 0 ? '▲ +' : '▼ ') + Math.abs(val).toFixed(1) + '%';
}
function truncate(str, n) {
  return str.length > n ? str.slice(0, n) + '…' : str;
}

/* ── WEEK DATA GETTER ── */
function getWeekData(mode) {
  return mode === 'current' ? dashboardData.weekly.current : dashboardData.weekly.previous;
}
function getCompData(mode) {
  return mode === 'current' ? dashboardData.weekly.previous : null;
}

/* ── SPARKLINE ── */
function drawSparkline(svgId, values, positive) {
  const svg = document.getElementById(svgId);
  if (!svg || !values || values.length < 2) return;
  const W = 56, H = 28, PAD = 3;
  const mn = Math.min(...values), mx = Math.max(...values);
  const range = mx - mn || 1;
  const pts = values.map((v, i) => {
    const x = PAD + (i / (values.length - 1)) * (W - 2 * PAD);
    const y = PAD + ((mx - v) / range) * (H - 2 * PAD);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });
  const color = positive ? '#10B981' : '#EF4444';
  svg.innerHTML = `<polyline points="${pts.join(' ')}" fill="none" stroke="${color}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" opacity="0.8"/>`;
}

/* ── COUNT-UP ── */
function countUp(el, target, prefix, suffix, decimals) {
  if (!el) return;
  const start = 0;
  const dur = 800;
  const startTime = performance.now();
  function step(now) {
    const t = Math.min((now - startTime) / dur, 1);
    const ease = 1 - Math.pow(1 - t, 3);
    const val = start + (target - start) * ease;
    const formatted = prefix + (decimals ? val.toFixed(decimals) : fmtK(Math.round(val))) + suffix;
    el.textContent = formatted;
    if (t < 1) requestAnimationFrame(step);
    else el.textContent = prefix + (decimals ? target.toFixed(decimals) : fmtK(target)) + suffix;
  }
  requestAnimationFrame(step);
}

/* ── RENDER KPIs ── */
function renderKPIs(mode) {
  const curr = getWeekData(mode);
  const prev = mode === 'current' ? dashboardData.weekly.previous : null;
  const invertCpl = true, invertCpm = true;

  function setKPI(key, value, prevVal, prefix, suffix, decimals, invert, secondary) {
    const el = document.getElementById(`kv-${key}`);
    const compEl = document.getElementById(`kcomp-${key}`);
    const deltaEl = document.getElementById(`kdelta-${key}`);
    const kbCurr = document.getElementById(`kb-${key}-curr`);
    const kbPrev = document.getElementById(`kb-${key}-prev`);
    const kbAbs  = document.getElementById(`kb-${key}-abs`);
    const kbPct  = document.getElementById(`kb-${key}-pct`);
    if (el) countUp(el, value, prefix, suffix, decimals);
    const pct = prevVal !== null ? pctChange(value, prevVal) : null;
    if (compEl && prevVal !== null) {
      const prevFmt = prefix + (decimals ? prevVal.toFixed(decimals) : fmtK(prevVal)) + suffix;
      compEl.textContent = `vs ${prevFmt} last week`;
    } else if (compEl) { compEl.textContent = 'No prior week data'; }
    if (deltaEl) {
      deltaEl.className = `delta-pill ${deltaClass(pct, invert)}`;
      deltaEl.textContent = deltaArrow(pct);
      deltaEl.style.animation = 'none';
      void deltaEl.offsetWidth;
      deltaEl.style.animation = '';
    }
    if (kbCurr) kbCurr.textContent = prefix + (decimals ? value.toFixed(decimals) : num(value, 0)) + suffix;
    if (kbPrev && prevVal !== null) kbPrev.textContent = prefix + (decimals ? prevVal.toFixed(decimals) : num(prevVal, 0)) + suffix;
    if (kbAbs && prevVal !== null) {
      const abs = value - prevVal;
      kbAbs.textContent = (abs >= 0 ? '+' : '') + prefix + (decimals ? Math.abs(abs).toFixed(decimals) : num(Math.abs(abs), 0)) + suffix;
    }
    if (kbPct && pct !== null) kbPct.textContent = (pct >= 0 ? '+' : '') + pct.toFixed(1) + '%';
  }

  const prevData = prev;
  setKPI('spend', curr.spend, prevData?.spend, '$', '', 2, false);
  setKPI('leads', curr.leads, prevData?.leads, '', '', 0, false);
  setKPI('cpl',   curr.cpl,   prevData?.cpl,   '$', '', 2, true);
  setKPI('cpm',   curr.cpm,   prevData?.cpm,   '$', '', 2, true);
  setKPI('reach', curr.reach, prevData?.reach, '', '', 0, false);

  document.getElementById('ksec-leads').textContent =
    dashboardData.campaigns.filter(c => (mode === 'current' ? c.weekly.current.leads : c.weekly.previous.leads) > 0).length + ' campaigns generating leads';

  // Sparklines
  const spendVals = [dashboardData.weekly.previous.spend, dashboardData.weekly.current.spend];
  const leadsVals = [dashboardData.weekly.previous.leads, dashboardData.weekly.current.leads];
  const cplVals   = [dashboardData.weekly.previous.cpl,   dashboardData.weekly.current.cpl];
  const cpmVals   = [dashboardData.weekly.previous.cpm,   dashboardData.weekly.current.cpm];
  const reachVals = [dashboardData.weekly.previous.reach, dashboardData.weekly.current.reach];

  drawSparkline('spark-spend', spendVals, spendVals[1] >= spendVals[0]);
  drawSparkline('spark-leads', leadsVals, leadsVals[1] >= leadsVals[0]);
  drawSparkline('spark-cpl',   cplVals,   cplVals[1] <= cplVals[0]); // lower = good
  drawSparkline('spark-cpm',   cpmVals,   cpmVals[1] <= cpmVals[0]);
  drawSparkline('spark-reach', reachVals, reachVals[1] >= reachVals[0]);

  // Insight texts
  const insights = dashboardData.kpiInsights;
  document.getElementById('insight-text-spend').textContent = insights.spend;
  document.getElementById('insight-text-leads').textContent = insights.leads;
  document.getElementById('insight-text-cpl').textContent   = insights.cpl;
  document.getElementById('insight-text-cpm').textContent   = insights.cpm;
  document.getElementById('insight-text-reach').textContent = insights.reach;
}

/* ── INSIGHT PANEL TOGGLE ── */
function toggleInsight(key) {
  const panel = document.getElementById(`insight-${key}`);
  if (!panel) return;
  openInsights[key] = !openInsights[key];
  panel.classList.toggle('open', openInsights[key]);
}

/* ── SNAPSHOT CARDS ── */
function renderSnapshot(mode) {
  const curr = getWeekData(mode);
  const prev = dashboardData.weekly.previous;

  function setSnap(key, currVal, prevVal, prefix, suffix, decimals, invert, compLabel) {
    const el = document.getElementById(`sv-${key}`);
    const dEl = document.getElementById(`sdelta-${key}`);
    const cEl = document.getElementById(`scomp-${key}`);
    if (el) countUp(el, currVal, prefix, suffix, decimals);
    const pct = prevVal ? pctChange(currVal, prevVal) : null;
    if (dEl) {
      dEl.className = `delta-pill ${deltaClass(pct, invert)}`;
      dEl.textContent = deltaArrow(pct);
    }
    if (cEl && prevVal) cEl.textContent = `vs ${prefix}${decimals ? prevVal.toFixed(decimals) : fmtK(prevVal)}${suffix}`;

    // Mini bars
    const maxVal = Math.max(currVal, prevVal || 0) || 1;
    const cBar = document.getElementById(`mbar-${key}-curr`);
    const pBar = document.getElementById(`mbar-${key}-prev`);
    const cVal = document.getElementById(`mval-${key}-curr`);
    const pVal = document.getElementById(`mval-${key}-prev`);
    if (cBar) setTimeout(() => { cBar.style.width = (currVal / maxVal * 100) + '%'; }, 100);
    if (pBar) setTimeout(() => { pBar.style.width = ((prevVal || 0) / maxVal * 100) + '%'; }, 150);
    if (cVal) cVal.textContent = prefix + fmtK(currVal) + suffix;
    if (pVal) pVal.textContent = prefix + fmtK(prevVal || 0) + suffix;
  }

  setSnap('impr', curr.impressions,      prev.impressions,      '', '', 0, false);
  setSnap('freq', curr.frequency,        prev.frequency,        '', 'x', 3, true);
  setSnap('lc',   curr.linkClicks,       prev.linkClicks,       '', '', 0, false);
  setSnap('lpv',  curr.landingPageViews, prev.landingPageViews, '', '', 0, false);

  // Snapshot insights
  const si = dashboardData.snapshotInsights;
  document.getElementById('insight-text-impressions').textContent    = si.impressions;
  document.getElementById('insight-text-frequency').textContent      = si.frequency;
  document.getElementById('insight-text-linkClicks').textContent     = si.linkClicks;
  document.getElementById('insight-text-landingPageViews').textContent = si.landingPageViews;
}

/* ── WEEKLY SUMMARY TYPEWRITER ── */
let typewriterTimer = null;
function renderWeeklySummary(mode) {
  const text = mode === 'current' ? dashboardData.weeklySummary : dashboardData.reachSummaryPrev || dashboardData.weeklySummary;
  const el = document.getElementById('summaryText');
  const cursor = document.getElementById('summaryCursor');
  const weekLabel = document.getElementById('summaryWeekLabel');
  if (weekLabel) weekLabel.textContent = mode === 'current' ? dashboardData.meta.currentWeek : dashboardData.meta.previousWeek;

  if (typewriterTimer) clearInterval(typewriterTimer);
  el.textContent = '';
  cursor.style.display = 'inline-block';

  if (text.length > 400) {
    el.style.opacity = 0;
    el.textContent = text;
    cursor.style.display = 'none';
    el.style.transition = 'opacity 0.6s ease';
    setTimeout(() => { el.style.opacity = 1; }, 50);
    setTimeout(() => renderQuickStats(mode), 650);
    return;
  }

  let i = 0;
  typewriterTimer = setInterval(() => {
    el.textContent = text.slice(0, i);
    i++;
    if (i > text.length) {
      clearInterval(typewriterTimer);
      cursor.style.display = 'none';
      renderQuickStats(mode);
    }
  }, 18);
}

function renderQuickStats(mode) {
  const curr = getWeekData(mode);
  const prev = dashboardData.weekly.previous;
  const el = document.getElementById('quickStats');
  const metrics = [
    { label: 'Leads',  val: pctChange(curr.leads, prev.leads) },
    { label: 'CPL',    val: pctChange(curr.cpl,   prev.cpl), invert: true },
    { label: 'Reach',  val: pctChange(curr.reach, prev.reach) },
    { label: 'Spend',  val: pctChange(curr.spend, prev.spend) }
  ];
  el.innerHTML = metrics.map(m => {
    const pct = m.val;
    const cls = pct === null ? 'flat' : (m.invert ? (pct <= 0 ? 'up' : 'down') : (pct >= 0 ? 'up' : 'down'));
    const arrow = pct === null ? '—' : (pct >= 0 ? '▲' : '▼');
    const val = pct === null ? '—' : Math.abs(pct).toFixed(1) + '%';
    return `<span class="quick-stat-pill ${cls}">${m.label} ${arrow} ${val}</span>`;
  }).join('');
}

/* ── REACH SUMMARY ── */
function renderReachSummary(mode) {
  const text = mode === 'current' ? dashboardData.reachSummary : dashboardData.reachSummaryPrev || 'No prior comparison available.';
  const el = document.getElementById('reachSummaryText');
  const sub = document.getElementById('reachSubtitle');
  if (sub) sub.textContent = mode === 'current'
    ? `${dashboardData.meta.previousWeek} → ${dashboardData.meta.currentWeek}`
    : `Prior period view — ${dashboardData.meta.previousWeek}`;
  if (el) {
    el.style.animation = 'none';
    void el.offsetWidth;
    el.style.animation = 'fadeSlideUp 0.7s ease-out 0.2s forwards';
    el.textContent = text;
  }
  renderWowTable(mode);
}

function renderWowTable(mode) {
  const curr = getWeekData(mode);
  const prev = dashboardData.weekly.previous;
  const tbody = document.getElementById('wowTableBody');
  const rows = [
    { label: 'Impressions',       currVal: curr.impressions,      prevVal: prev.impressions,      fmt: (v) => fmtK(v), invert: false },
    { label: 'Avg Frequency',     currVal: curr.frequency,        prevVal: prev.frequency,        fmt: (v) => v.toFixed(3) + 'x', invert: true },
    { label: 'Link Clicks',       currVal: curr.linkClicks,       prevVal: prev.linkClicks,       fmt: (v) => fmtK(v), invert: false },
    { label: 'Landing Page Views',currVal: curr.landingPageViews, prevVal: prev.landingPageViews, fmt: (v) => fmtK(v), invert: false },
  ];
  tbody.innerHTML = rows.map((r, i) => {
    const pct = r.prevVal ? pctChange(r.currVal, r.prevVal) : null;
    const cls = deltaClass(pct, r.invert);
    const pillHtml = pct !== null
      ? `<span class="delta-pill ${cls}" style="animation-delay:${i*60}ms;font-size:10px">${deltaArrow(pct)}</span>`
      : '—';
    return `<tr><td>${r.label}</td><td style="animation-delay:${i*60+20}ms">${r.fmt(r.prevVal)}</td><td style="animation-delay:${i*60+40}ms">${r.fmt(r.currVal)}</td><td style="animation-delay:${i*60+60}ms">${pillHtml}</td></tr>`;
  }).join('');
}

/* ── CHART 1: CPL TREND ── */
function buildCplChart(view) {
  const ctx = document.getElementById('cplChart');
  if (!ctx) return;
  if (chartCpl) { chartCpl.destroy(); chartCpl = null; }

  let labels, cplData, leadsData;
  if (view === 'daily') {
    labels    = dashboardData.cplDailyTrend.map(d => d.date);
    cplData   = dashboardData.cplDailyTrend.map(d => d.cpl);
    leadsData = dashboardData.cplDailyTrend.map(d => d.leads);
  } else {
    // Aggregate to weekly buckets
    const weeks = {};
    dashboardData.cplDailyTrend.forEach(d => {
      const wk = d.date <= 'Apr 12' ? 'Apr 6–12' : 'Apr 13–19';
      if (!weeks[wk]) weeks[wk] = { cplSum: 0, leads: 0, cnt: 0 };
      weeks[wk].cplSum += d.cpl;
      weeks[wk].leads  += d.leads;
      weeks[wk].cnt++;
    });
    labels    = Object.keys(weeks);
    cplData   = labels.map(k => weeks[k].cplSum / weeks[k].cnt);
    leadsData = labels.map(k => weeks[k].leads);
  }

  chartCpl = new Chart(ctx, {
    data: {
      labels,
      datasets: [
        {
          type: 'line',
          label: 'True CPL (AUD)',
          data: cplData,
          borderColor: '#10B981',
          backgroundColor: 'rgba(16,185,129,0.06)',
          fill: true,
          tension: 0.35,
          pointRadius: 3,
          pointHoverRadius: 5,
          yAxisID: 'y'
        },
        {
          type: 'line',
          label: 'Daily Leads',
          data: leadsData,
          borderColor: '#4F6EF7',
          borderDash: [5, 3],
          backgroundColor: 'transparent',
          fill: false,
          tension: 0.35,
          pointRadius: 2,
          pointHoverRadius: 4,
          yAxisID: 'y2'
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: { duration: 600 },
      interaction: { mode: 'index', intersect: false },
      plugins: { legend: { display: false }, tooltip: { ...darkTooltip } },
      scales: {
        x: { grid: { color: '#1E1E28' }, ticks: { maxRotation: 0, font: { size: 10 } } },
        y: {
          grid: { color: '#1E1E28' },
          ticks: { callback: v => '$' + v.toFixed(2) }
        },
        y2: {
          position: 'right',
          grid: { drawOnChartArea: false },
          ticks: { callback: v => Math.round(v) }
        }
      }
    }
  });
}

window.setCplView = function(btn, view) {
  document.querySelectorAll('#cplToggle .toggle-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  cplView = view;
  buildCplChart(view);
};

/* ── CHART 2: CAMPAIGN PERFORMANCE ── */
function buildCampChart(metric, mode) {
  const ctx = document.getElementById('campChart');
  if (!ctx) return;
  if (chartCamp) { chartCamp.destroy(); chartCamp = null; }

  const wkKey = mode === 'current' ? 'current' : 'previous';
  let campaigns = dashboardData.campaigns
    .filter(c => c.weekly[wkKey].spend > 0)
    .sort((a, b) => b.weekly[wkKey][metric] - a.weekly[wkKey][metric])
    .slice(0, 8);

  const fullNames = campaigns.map(c => c.name);
  const labels    = campaigns.map(c => truncate(c.name, 14));
  const values    = campaigns.map(c => c.weekly[wkKey][metric]);
  const colors    = campaigns.map((_, i) => CHART_COLORS[i % CHART_COLORS.length]);

  const yLabel = metric === 'spend' ? 'Spend (AUD)' : metric === 'cpm' ? 'CPM (AUD)' : 'Leads';
  const prefix = (metric === 'spend' || metric === 'cpm') ? '$' : '';

  chartCamp = new Chart(ctx, {
    type: 'bar',
    data: {
      labels,
      datasets: [{
        label: yLabel,
        data: values,
        backgroundColor: colors,
        borderRadius: 6,
        borderSkipped: false
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: { duration: 400 },
      layout: { padding: { bottom: 20 } },
      plugins: {
        legend: { display: false },
        tooltip: {
          ...darkTooltip,
          callbacks: {
            title: (items) => fullNames[items[0].dataIndex],
            label: (item) => ` ${yLabel}: ${prefix}${item.raw.toFixed(metric === 'leads' ? 0 : 2)}`
          }
        }
      },
      scales: {
        x: {
          grid: { color: '#1E1E28' },
          ticks: { maxRotation: 45, minRotation: 45, font: { size: 10 } }
        },
        y: {
          grid: { color: '#1E1E28' },
          ticks: { callback: v => prefix + (v >= 1000 ? (v/1000).toFixed(1)+'K' : v.toFixed(metric==='leads'?0:2)) }
        }
      }
    }
  });
}

window.setCampMetric = function(btn, metric) {
  document.querySelectorAll('#campToggle .toggle-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  campMetric = metric;
  buildCampChart(metric, currentWeekMode);
};

/* ── CHART 3: SPEND & REACH TREND ── */
function buildTrendChart() {
  const ctx = document.getElementById('trendChart');
  if (!ctx) return;
  if (chartTrend) { chartTrend.destroy(); chartTrend = null; }

  const labels = ['Apr 6–12', 'Apr 13–19'];
  const spendData = [dashboardData.weekly.previous.spend, dashboardData.weekly.current.spend];
  const reachData = [dashboardData.weekly.previous.reach, dashboardData.weekly.current.reach];
  const leadsData = [dashboardData.weekly.previous.leads, dashboardData.weekly.current.leads];

  chartTrend = new Chart(ctx, {
    type: 'line',
    data: {
      labels,
      datasets: [
        {
          label: 'Total Spend (AUD)',
          data: spendData,
          borderColor: '#4F6EF7',
          backgroundColor: 'rgba(79,110,247,0.08)',
          fill: true,
          tension: 0.4,
          pointRadius: 4,
          yAxisID: 'y'
        },
        {
          label: 'Total Reach',
          data: reachData,
          borderColor: '#10B981',
          backgroundColor: 'rgba(16,185,129,0.08)',
          fill: true,
          tension: 0.4,
          pointRadius: 4,
          yAxisID: 'y2'
        },
        {
          label: 'Leads',
          data: leadsData,
          borderColor: '#F59E0B',
          borderDash: [6, 4],
          backgroundColor: 'transparent',
          fill: false,
          tension: 0.4,
          pointRadius: 4,
          yAxisID: 'y2'
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: { duration: 800 },
      interaction: { mode: 'index', intersect: false },
      plugins: { legend: { display: false }, tooltip: { ...darkTooltip } },
      scales: {
        x: { grid: { color: '#1E1E28' } },
        y: {
          grid: { color: '#1E1E28' },
          ticks: { callback: v => '$' + fmtK(v) }
        },
        y2: {
          position: 'right',
          grid: { drawOnChartArea: false },
          ticks: { callback: v => fmtK(v) }
        }
      }
    }
  });
}

/* ── CHART 4: CPL BY CAMPAIGN ── */
function buildChart4() {
  const ctx = document.getElementById('chart4');
  if (!ctx) return;
  if (chart4) { chart4.destroy(); chart4 = null; }

  const lgCampaigns = dashboardData.campaigns.filter(c => c.type === 'lead_gen' && (c.weekly.current.leads > 0 || c.weekly.previous.leads > 0));

  const datasets = lgCampaigns.map((c, i) => ({
    label: c.shortName,
    data: [
      c.weekly.previous.cpl || null,
      c.weekly.current.cpl || null
    ],
    borderColor: CHART_COLORS[i],
    backgroundColor: CHART_COLORS[i] + '20',
    tension: 0.3,
    pointRadius: 4
  }));

  chart4 = new Chart(ctx, {
    type: 'line',
    data: { labels: ['Apr 6–12', 'Apr 13–19'], datasets },
    options: {
      responsive: true, maintainAspectRatio: false,
      animation: { duration: 600 },
      interaction: { mode: 'index', intersect: false },
      plugins: {
        legend: { position: 'bottom', labels: { boxWidth: 10, padding: 12 } },
        tooltip: { ...darkTooltip, callbacks: { label: (i) => ` ${i.dataset.label}: $${i.raw?.toFixed(2) || 'N/A'}` } }
      },
      scales: {
        x: { grid: { color: '#1E1E28' } },
        y: { grid: { color: '#1E1E28' }, ticks: { callback: v => '$' + v.toFixed(2) } }
      }
    }
  });
}

/* ── CHART 5: LEAD VOLUME ── */
function buildChart5() {
  const ctx = document.getElementById('chart5');
  if (!ctx) return;
  if (chart5) { chart5.destroy(); chart5 = null; }

  const lgCampaigns = dashboardData.campaigns.filter(c => c.type === 'lead_gen');
  const labels = lgCampaigns.map(c => truncate(c.shortName, 18));
  const fullNames = lgCampaigns.map(c => c.name);
  const currLeads = lgCampaigns.map(c => c.weekly.current.leads);
  const prevLeads = lgCampaigns.map(c => c.weekly.previous.leads);

  chart5 = new Chart(ctx, {
    type: 'bar',
    data: {
      labels,
      datasets: [
        { label: 'Current Week', data: currLeads, backgroundColor: '#4F6EF7', borderRadius: 4 },
        { label: 'Previous Week', data: prevLeads, backgroundColor: '#333344', borderRadius: 4 }
      ]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      animation: { duration: 600 },
      layout: { padding: { bottom: 10 } },
      plugins: {
        legend: { position: 'bottom', labels: { boxWidth: 10, padding: 12 } },
        tooltip: { ...darkTooltip, callbacks: { title: (i) => fullNames[i[0].dataIndex] } }
      },
      scales: {
        x: { grid: { color: '#1E1E28' }, ticks: { maxRotation: 20, font: { size: 10 } } },
        y: { grid: { color: '#1E1E28' } }
      }
    }
  });
}

/* ── CHART 6: REACH GROWTH ── */
function buildChart6() {
  const ctx = document.getElementById('chart6');
  if (!ctx) return;
  if (chart6) { chart6.destroy(); chart6 = null; }

  const labels = ['Apr 6–12', 'Apr 13–19'];

  chart6 = new Chart(ctx, {
    type: 'bar',
    data: {
      labels,
      datasets: [
        { label: 'Total Reach', data: [dashboardData.weekly.previous.reach, dashboardData.weekly.current.reach], backgroundColor: '#4F6EF7', borderRadius: 4 },
        { label: 'Impressions', data: [dashboardData.weekly.previous.impressions, dashboardData.weekly.current.impressions], backgroundColor: '#10B981', borderRadius: 4 }
      ]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      animation: { duration: 600 },
      plugins: { legend: { position: 'bottom', labels: { boxWidth: 10 } }, tooltip: { ...darkTooltip } },
      scales: {
        x: { grid: { color: '#1E1E28' } },
        y: { grid: { color: '#1E1E28' }, ticks: { callback: v => fmtK(v) } }
      }
    }
  });
}

/* ── CHART 7: CPM TREND ── */
function buildChart7() {
  const ctx = document.getElementById('chart7');
  if (!ctx) return;
  if (chart7) { chart7.destroy(); chart7 = null; }

  chart7 = new Chart(ctx, {
    type: 'line',
    data: {
      labels: ['Apr 6–12', 'Apr 13–19'],
      datasets: [{
        label: 'Blended CPM',
        data: [dashboardData.weekly.previous.cpm, dashboardData.weekly.current.cpm],
        borderColor: '#8B5CF6',
        backgroundColor: 'rgba(139,92,246,0.08)',
        fill: true,
        tension: 0.4,
        pointRadius: 5
      }]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      animation: { duration: 600 },
      plugins: { legend: { display: false }, tooltip: { ...darkTooltip, callbacks: { label: i => ` CPM: $${i.raw.toFixed(2)}` } } },
      scales: {
        x: { grid: { color: '#1E1E28' } },
        y: { grid: { color: '#1E1E28' }, ticks: { callback: v => '$' + v.toFixed(2) } }
      }
    }
  });
}

/* ── CAMPAIGN CARDS ── */
function buildCampaignCard(c, mode) {
  const wk = mode === 'current' ? c.weekly.current : c.weekly.previous;
  const prevWk = c.weekly.previous;
  const typeLabel = { awareness: 'Awareness', lead_gen: 'Lead Gen', engagement: 'Engagement', traffic: 'Traffic' };
  const typeDotCls = `type-${c.type}`;
  const statusCls = c.status === 'Active' ? 'status-active' : 'status-inactive';

  const spendPct = prevWk.spend ? pctChange(wk.spend, prevWk.spend) : null;
  const reachFmt = wk.reach > 0 ? fmtK(wk.reach) : '—';
  const leadsDisp = c.type === 'lead_gen' ? (wk.leads > 0 ? wk.leads : '—') : '—';
  const cplDisp   = c.type === 'lead_gen' && wk.cpl > 0 ? '$' + wk.cpl.toFixed(2) : '—';

  const m1Label = c.type === 'lead_gen' ? 'Leads' : 'Reach';
  const m1Val   = c.type === 'lead_gen' ? leadsDisp : reachFmt;
  const m2Label = 'CPM';
  const m2Val   = wk.cpm > 0 ? '$' + wk.cpm.toFixed(2) : '—';

  const deltaHtml = spendPct !== null
    ? `<span class="delta-pill ${deltaClass(spendPct, false)}" style="font-size:10px">${deltaArrow(spendPct)}</span>`
    : '';

  const flagHtml = c.flag
    ? `<div class="campaign-flag">⚠️ ${c.flag}</div>`
    : '';

  return `
  <div class="campaign-card searchable-item" data-name="${c.name.toLowerCase()}" data-type="${c.type}">
    <div class="campaign-card-header">
      <span class="campaign-type-dot ${typeDotCls}"></span>
      <span class="campaign-name">${c.name}</span>
      <span class="status-badge ${statusCls}">${c.status}</span>
    </div>
    <div class="campaign-metrics">
      <div class="camp-metric">
        <div class="camp-metric-label">Spend</div>
        <div class="camp-metric-value">$${fmtK(wk.spend)}</div>
        <div class="camp-metric-comp">${prevWk.spend > 0 ? 'vs $' + fmtK(prevWk.spend) : 'New campaign'} ${deltaHtml}</div>
      </div>
      <div class="camp-metric">
        <div class="camp-metric-label">${m1Label}</div>
        <div class="camp-metric-value">${m1Val}</div>
        <div class="camp-metric-comp">${c.type === 'lead_gen' ? (prevWk.leads > 0 ? 'vs ' + prevWk.leads + ' prev' : 'No prev data') : (prevWk.reach > 0 ? 'vs ' + fmtK(prevWk.reach) + ' prev' : 'New campaign')}</div>
      </div>
      <div class="camp-metric">
        <div class="camp-metric-label">${c.type === 'lead_gen' ? 'Cost per Lead' : 'CPM'}</div>
        <div class="camp-metric-value">${c.type === 'lead_gen' ? cplDisp : m2Val}</div>
        <div class="camp-metric-comp">${c.type === 'lead_gen' ? (prevWk.cpl > 0 ? 'vs $' + prevWk.cpl.toFixed(2) + ' prev' : '—') : (prevWk.cpm > 0 ? 'vs $' + prevWk.cpm.toFixed(2) + ' prev' : '—')}</div>
      </div>
      <div class="camp-metric">
        <div class="camp-metric-label">Frequency</div>
        <div class="camp-metric-value">${wk.frequency > 0 ? wk.frequency.toFixed(2) + 'x' : '—'}</div>
        <div class="camp-metric-comp">${prevWk.frequency > 0 ? 'vs ' + prevWk.frequency.toFixed(2) + 'x prev' : '—'}</div>
      </div>
    </div>
    ${flagHtml}
  </div>`;
}

function renderCampaignCards(containerId, filter, mode) {
  const el = document.getElementById(containerId);
  if (!el) return;
  const campaigns = dashboardData.campaigns.filter(c => {
    if (filter && c.type !== filter) return false;
    const wk = mode === 'current' ? c.weekly.current : c.weekly.previous;
    return wk.spend > 0;
  });
  el.innerHTML = campaigns.map(c => buildCampaignCard(c, mode)).join('');
  animateCards(el);
}

function animateCards(container) {
  const cards = container.querySelectorAll('.campaign-card');
  cards.forEach((card, i) => {
    card.style.opacity = 0;
    card.style.transform = 'translateY(16px)';
    setTimeout(() => {
      card.style.transition = 'opacity 0.4s ease, transform 0.4s cubic-bezier(0.16,1,0.3,1)';
      card.style.opacity = 1;
      card.style.transform = 'translateY(0)';
    }, i * 50);
  });
}

/* ── TABLE ── */
function getFilteredCampaigns() {
  return dashboardData.campaigns.filter(c => {
    const wk = currentWeekMode === 'current' ? c.weekly.current : c.weekly.previous;
    if (wk.spend <= 0 && c.weekly.previous.spend <= 0) return false;
    if (typeFilter !== 'all' && c.type !== typeFilter) return false;
    if (searchQuery && !c.name.toLowerCase().includes(searchQuery)) return false;
    return true;
  });
}

function renderTable() {
  const campaigns = getFilteredCampaigns();
  const wkKey = currentWeekMode === 'current' ? 'current' : 'previous';
  const prevKey = 'previous';

  // Sort
  const sorted = [...campaigns].sort((a, b) => {
    const fields = ['name', 'type', 'spend', 'impressions', 'reach', 'frequency', 'cpm', 'leads', 'cpl', 'spendDelta'];
    const field = fields[tableSort.col];
    let va, vb;
    if (field === 'name' || field === 'type') {
      va = (a[field] || '').toLowerCase();
      vb = (b[field] || '').toLowerCase();
    } else if (field === 'spendDelta') {
      va = a.weekly[prevKey].spend ? pctChange(a.weekly[wkKey].spend, a.weekly[prevKey].spend) : -999;
      vb = b.weekly[prevKey].spend ? pctChange(b.weekly[wkKey].spend, b.weekly[prevKey].spend) : -999;
    } else {
      va = a.weekly[wkKey][field] || 0;
      vb = b.weekly[wkKey][field] || 0;
    }
    if (va < vb) return tableSort.dir === 'asc' ? -1 : 1;
    if (va > vb) return tableSort.dir === 'asc' ? 1 : -1;
    return 0;
  });

  const total = sorted.length;
  const start = (tablePage - 1) * ROWS_PER_PAGE;
  const page  = sorted.slice(start, start + ROWS_PER_PAGE);

  document.getElementById('tableInfo').textContent = `${total} campaigns · Page ${tablePage} of ${Math.ceil(total / ROWS_PER_PAGE)}`;

  const tbody = document.getElementById('tableBody');
  tbody.innerHTML = page.map((c, ri) => {
    const wk   = c.weekly[wkKey];
    const prev = c.weekly[prevKey];
    const spendDelta = prev.spend ? pctChange(wk.spend, prev.spend) : null;
    const cplClass = c.type === 'lead_gen' && wk.cpl > 0 ? (wk.cpl < 10 ? 'cell-cpl-good' : wk.cpl <= 30 ? 'cell-cpl-warn' : 'cell-cpl-bad') : '';
    const freqClass = wk.frequency > 3.5 ? 'cell-freq-bad' : wk.frequency > 2.0 ? 'cell-freq-warn' : '';
    const delay = ri * 20;
    return `<tr>
      <td style="animation-delay:${delay}ms;max-width:200px;overflow:hidden;text-overflow:ellipsis">${truncate(c.name, 40)}</td>
      <td style="animation-delay:${delay}ms"><span class="cell-type-badge badge-${c.type}">${c.type.replace('_',' ')}</span></td>
      <td style="animation-delay:${delay}ms">$${num(wk.spend, 2)}</td>
      <td style="animation-delay:${delay}ms">${fmtK(wk.impressions)}</td>
      <td style="animation-delay:${delay}ms">${fmtK(wk.reach)}</td>
      <td style="animation-delay:${delay}ms" class="${freqClass}">${wk.frequency > 0 ? wk.frequency.toFixed(2) + 'x' : '—'}</td>
      <td style="animation-delay:${delay}ms">${wk.cpm > 0 ? '$' + wk.cpm.toFixed(2) : '—'}</td>
      <td style="animation-delay:${delay}ms">${wk.leads > 0 ? wk.leads : '—'}</td>
      <td style="animation-delay:${delay}ms" class="${cplClass}">${c.type === 'lead_gen' && wk.cpl > 0 ? '$' + wk.cpl.toFixed(2) : '—'}</td>
      <td style="animation-delay:${delay}ms">${spendDelta !== null ? `<span class="delta-pill ${deltaClass(spendDelta,false)}" style="font-size:10px">${deltaArrow(spendDelta)}</span>` : 'New'}</td>
    </tr>`;
  }).join('');

  renderPagination(total);
}

window.sortTable = function(col) {
  const ths = document.querySelectorAll('.data-table th');
  ths.forEach(th => { th.classList.remove('sort-asc','sort-desc'); });
  if (tableSort.col === col) {
    tableSort.dir = tableSort.dir === 'asc' ? 'desc' : 'asc';
  } else {
    tableSort.col = col;
    tableSort.dir = 'desc';
  }
  ths[col].classList.add('sort-' + tableSort.dir);
  tablePage = 1;
  renderTable();
};

function renderPagination(total) {
  const pages = Math.ceil(total / ROWS_PER_PAGE);
  const el = document.getElementById('pagination');
  if (!el) return;
  let html = `<button class="page-btn" onclick="goPage(${tablePage-1})" ${tablePage===1?'disabled':''}>‹ Prev</button>`;
  for (let p = 1; p <= pages; p++) {
    if (pages > 7 && p > 2 && p < pages - 1 && Math.abs(p - tablePage) > 1) {
      if (p === 3 || p === pages - 2) html += '<span style="color:var(--text-muted);padding:0 4px">…</span>';
      continue;
    }
    html += `<button class="page-btn ${p===tablePage?'active':''}" onclick="goPage(${p})">${p}</button>`;
  }
  html += `<button class="page-btn" onclick="goPage(${tablePage+1})" ${tablePage===pages?'disabled':''}>Next ›</button>`;
  el.innerHTML = html;
}

window.goPage = function(p) {
  const total = getFilteredCampaigns().length;
  const pages = Math.ceil(total / ROWS_PER_PAGE);
  if (p < 1 || p > pages) return;
  tablePage = p;
  renderTable();
};

/* ── ALERTS ── */
function renderAlerts() {
  const el = document.getElementById('alertsGrid');
  if (!el) return;
  el.innerHTML = dashboardData.alerts.map(a => `
    <div class="alert-card type-${a.type}">
      <div class="alert-icon">${a.icon}</div>
      <div class="alert-content">
        <div class="alert-title">${a.title}</div>
        <div class="alert-message">${a.message}</div>
        <div class="alert-action">→ ${a.action}</div>
      </div>
    </div>
  `).join('');
}

/* ── RECOMMENDATIONS ── */
function renderRecs() {
  const el = document.getElementById('recsGrid');
  if (!el) return;
  const effortCls = e => e === 'Low' ? 'effort-low' : e === 'Medium' ? 'effort-med' : 'effort-high';
  const impactCls = i => i === 'High' ? 'impact-high' : i === 'Medium' ? 'impact-med' : 'impact-low';
  el.innerHTML = dashboardData.recommendations.map(r => `
    <div class="rec-card">
      <div class="rec-priority-badge">${r.priority}</div>
      <div class="rec-content">
        <div class="rec-title">${r.title}</div>
        <div class="rec-desc">${r.description}</div>
        <div class="rec-tags">
          <span class="rec-tag ${effortCls(r.effort)}">Effort: ${r.effort}</span>
          <span class="rec-tag ${impactCls(r.impact)}">Impact: ${r.impact}</span>
        </div>
      </div>
    </div>
  `).join('');
}

/* ── NAVIGATION ── */
const navItems = document.querySelectorAll('.nav-item');
const sections = document.querySelectorAll('.section');
const pageTitleEl = document.getElementById('pageTitle');

function showSection(id) {
  sections.forEach(s => s.classList.remove('active'));
  navItems.forEach(n => n.classList.remove('active'));
  const sec = document.getElementById('section-' + id);
  if (sec) sec.classList.add('active');
  const nav = document.querySelector(`.nav-item[data-section="${id}"]`);
  if (nav) nav.classList.add('active');
  const titles = {
    overview: 'Overview', leadgen: 'Lead Generation',
    awareness: 'Reach & Awareness', campaigns: 'All Campaigns',
    alerts: 'Alerts & Actions', recommendations: 'Recommendations'
  };
  if (pageTitleEl) pageTitleEl.textContent = titles[id] || 'Dashboard';

  // Lazy build section charts
  if (id === 'leadgen') {
    setTimeout(() => { buildChart4(); buildChart5(); renderCampaignCards('leadgenCards', 'lead_gen', currentWeekMode); }, 50);
  }
  if (id === 'awareness') {
    setTimeout(() => { buildChart6(); buildChart7(); renderCampaignCards('awarenessCards', 'awareness', currentWeekMode); }, 50);
  }
  if (id === 'campaigns') {
    renderCampaignCards('allCampaignCards', null, currentWeekMode);
    renderTable();
  }
}

navItems.forEach(item => {
  item.addEventListener('click', () => {
    showSection(item.dataset.section);
    // Close sidebar on mobile
    if (window.innerWidth < 900) {
      document.getElementById('sidebar').classList.remove('open');
    }
  });
});

/* ── HAMBURGER ── */
document.getElementById('hamburger')?.addEventListener('click', () => {
  document.getElementById('sidebar').classList.toggle('open');
});

/* ── WEEK SELECTOR ── */
document.getElementById('weekSelector')?.addEventListener('change', function() {
  currentWeekMode = this.value;
  const labelEl = document.getElementById('weekLabel');
  if (labelEl) labelEl.textContent = currentWeekMode === 'current' ? dashboardData.meta.currentWeek : dashboardData.meta.previousWeek;
  updateAll();
});

function updateAll() {
  renderKPIs(currentWeekMode);
  renderSnapshot(currentWeekMode);
  renderWeeklySummary(currentWeekMode);
  renderReachSummary(currentWeekMode);
  buildCampChart(campMetric, currentWeekMode);
  buildCplChart(cplView);
  // Rebuild section-specific content if visible
  const active = document.querySelector('.section.active');
  if (active) {
    const id = active.id.replace('section-', '');
    if (id === 'campaigns') { renderCampaignCards('allCampaignCards', null, currentWeekMode); renderTable(); }
    if (id === 'leadgen')   { renderCampaignCards('leadgenCards', 'lead_gen', currentWeekMode); }
    if (id === 'awareness') { renderCampaignCards('awarenessCards', 'awareness', currentWeekMode); }
  }
}

/* ── SEARCH ── */
let searchTimer = null;
document.getElementById('searchInput')?.addEventListener('input', function() {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => {
    searchQuery = this.value.trim().toLowerCase();
    tablePage = 1;
    filterCampaignCards();
    renderTable();
  }, 120);
});

function filterCampaignCards() {
  document.querySelectorAll('.searchable-item').forEach(card => {
    const name = card.dataset.name || '';
    const type = card.dataset.type || '';
    const matchSearch = !searchQuery || name.includes(searchQuery);
    const matchType   = typeFilter === 'all' || type === typeFilter;
    card.style.display = (matchSearch && matchType) ? '' : 'none';
  });
}

/* ── TYPE FILTER ── */
document.getElementById('typeFilter')?.addEventListener('change', function() {
  typeFilter = this.value;
  tablePage = 1;
  filterCampaignCards();
  renderTable();
});

/* ── INIT ── */
function init() {
  renderKPIs('current');
  renderSnapshot('current');
  renderWeeklySummary('current');
  renderReachSummary('current');
  buildCplChart('daily');
  buildCampChart('cpm', 'current');
  buildTrendChart();
  renderAlerts();
  renderRecs();

  // Stagger KPI card animation
  document.querySelectorAll('.kpi-wrapper').forEach((el, i) => {
    el.style.animationDelay = `${i * 50}ms`;
  });
}

// Wait for DOM + Chart.js
window.addEventListener('load', init);

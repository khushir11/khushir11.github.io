/* Khushi Rai, portfolio
   Content lives in the PROJECTS and CERTIFICATIONS arrays below.
   Edit those to update the site; the markup is rendered from them. */

'use strict';

const GITHUB_USER = 'khushir11';

const PROJECTS = [
  {
    id: 'sleep360',
    title: 'Sleep360',
    kind: 'AI-powered smart sleep monitoring system',
    summary: 'A student wellness platform that connects sleep, attendance and study planning. Students log a night in about 20 seconds and mark classes as they go; Sleep360 turns that into attendance forecasts, a fatigue estimate and recommendations, and explains every number it shows.',
    highlights: [
      'Sleep monitoring with a transparent four-part sleep score',
      'Attendance analytics with end-of-semester forecasting',
      'Safe-skip and classes-needed analysis per subject',
      'Machine-learning fatigue prediction with per-user explanations',
      'Personalised wellness recommendations from a 15-rule engine',
      'Claude-powered assistant grounded in the user’s own data',
      'Interactive dashboards and a weekly PDF report'
    ],
    tech: ['Python', 'Flask', 'PostgreSQL', 'Pandas', 'NumPy', 'Scikit-learn', 'HTML', 'CSS', 'JavaScript'],
    problem: 'Students juggle attendance rules, deadlines and irregular sleep, but the tools they use treat these separately. Attendance calculators don’t know an institution’s rules, sleep trackers don’t know about exams, and neither explains why a number changed.',
    implementation: [
      'Flask application factory with REST blueprints, Pydantic request validation and a service layer of plain, unit-tested Python modules (sleep metrics, attendance maths, planner, recommendations, reports).',
      'SQLAlchemy 2.0 models with Alembic migrations, running on PostgreSQL in production and SQLite in development.',
      'Fatigue model pipeline comparing logistic regression, random forest and gradient boosting with grouped cross-validation; logistic regression was selected because the tree models did not beat it. One shared feature function is used for training and serving.',
      'AI assistant that calls Claude through the Anthropic API with a compact numeric context, runs a crisis-language check first, and falls back to a deterministic, data-grounded answer engine when no API key is configured.',
      'Server-rendered page shells with ES-module JavaScript and Chart.js, a strict Content Security Policy, a pytest suite and GitHub Actions CI, Docker and a Render blueprint.'
    ],
    note: 'The fatigue model is trained on simulated data, because no real student dataset was available. The app says so wherever the estimate appears.',
    github: 'https://github.com/khushir11/Sleep360',
    demo: null,
    shots: [
      { src: 'assets/projects/sleep360-dashboard.jpg', w: 1200, h: 1230, label: 'Dashboard', alt: 'Sleep360 dashboard showing last night’s sleep, sleep score breakdown, a 14-night chart and attendance by subject' },
      { src: 'assets/projects/sleep360-attendance.jpg', w: 1200, h: 966, label: 'Attendance', alt: 'Sleep360 attendance page with per-subject percentages, safe skips and classes needed' },
      { src: 'assets/projects/sleep360-insights.jpg', w: 1200, h: 1318, label: 'Insights', alt: 'Sleep360 insights page with sleep duration, schedule and attendance trend charts' },
      { src: 'assets/projects/sleep360-assistant.jpg', w: 1200, h: 791, label: 'Assistant', alt: 'Sleep360 AI assistant chat with suggested questions about sleep and attendance' }
    ]
  },
  {
    id: 'studynotion',
    title: 'StudyNotion',
    kind: 'MERN stack EdTech platform',
    summary: 'A full-stack e-learning platform that connects instructors and students. Instructors create and manage courses; students enrol, learn through video lessons and track their progress.',
    highlights: [
      'Instructor and student interaction',
      'Course creation and management',
      'User authentication',
      'Video-based learning',
      'Progress tracking',
      'REST API integration'
    ],
    tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'JavaScript', 'REST APIs'],
    problem: 'Instructors need a simple way to publish structured video courses, and learners need one place to find a course, follow it lesson by lesson and see how far they have got.',
    implementation: [
      'React.js interfaces for browsing, course creation and the learning view.',
      'RESTful APIs built with Node.js and Express.js connecting the frontend and backend.',
      'MongoDB for storing users, courses and learning data.',
      'User authentication and course management functionality.'
    ],
    note: null,
    github: null,
    demo: 'https://studynotion-frontend.vercel.app/',
    shots: []
  },
  {
    id: 'recalliq',
    title: 'RecallIQ',
    kind: 'AI customer re-engagement platform',
    summary: 'RecallIQ finds customers who are at risk of churning, explains why, recommends what to do, and sends personalised, consent-checked re-engagement emails from the business owner’s own Gmail account. Every result it reports comes from stored records.',
    highlights: [
      'AI-powered customer churn-risk prediction',
      'Customer segmentation with reachability and exclusions',
      'Personalised email campaigns with preview and test send',
      'Gmail integration through OAuth 2.0',
      'Customer analytics dashboard',
      'Secure multi-user access with per-user data isolation'
    ],
    tech: ['Node.js', 'Express.js', 'HTML', 'CSS', 'JavaScript', 'Python', 'FastAPI', 'Scikit-learn', 'MongoDB Atlas', 'Gmail API', 'Google OAuth 2.0'],
    problem: 'Small businesses lose repeat customers quietly. Generic email blasts ignore purchase history and consent, and many tools report opens or revenue they can’t actually measure.',
    implementation: [
      'Three services: a browser frontend in HTML, CSS and JavaScript, a Node.js and Express API, and a Python FastAPI service that serves the churn model.',
      'Churn model returns a probability, a risk level and the factors that raised or lowered it, computed from the model’s own coefficients.',
      'Six segments computed from the customer data, each showing its rule, audience size, who is reachable and who is excluded and why.',
      'Per-user Gmail connections over OAuth 2.0 with encrypted token storage, retries with backoff for rate limits, a daily send cap and protection against double sends.',
      'Passwords hashed with scrypt, opaque bearer tokens stored hashed, every query scoped to the signed-in user. Integration tests cover auth, isolation, campaigns and the Gmail transport.'
    ],
    note: 'The churn model is a demonstration model trained on synthetic customers unless it is retrained on real data. RecallIQ labels it that way in the interface. The screenshots use fictional sample customers.',
    github: 'https://github.com/khushir11/RecallIQ',
    demo: 'https://recalliq-garo.onrender.com',
    demoNote: 'Hosted on a free plan, so the first load can take about a minute.',
    shots: [
      { src: 'assets/projects/recalliq-dashboard.jpg', w: 1400, h: 875, label: 'Dashboard', alt: 'RecallIQ dashboard with customer totals, at-risk counts and a days-since-last-order chart' },
      { src: 'assets/projects/recalliq-segments.jpg', w: 1400, h: 875, label: 'Recommendations', alt: 'RecallIQ recommendations page showing the Sleeping loyalists segment with reachability and a personalised email' },
      { src: 'assets/projects/recalliq-risk.jpg', w: 1400, h: 875, label: 'Churn risk', alt: 'RecallIQ churn risk table listing customers with risk percentage, top reason and next best action' }
    ]
  }
];

const CERTIFICATIONS = [
  {
    name: 'Salesforce Certified Agentforce Specialist',
    issuer: 'Salesforce',
    date: 'December 2025',
    credential: 'Credential ID 7320030',
    image: 'assets/certificates/salesforce-agentforce-specialist.jpg',
    links: [
      { label: 'Verify (search by name)', href: 'https://sforce.co/verifycerts' },
      { label: 'Certificate', href: 'assets/salesforce-agentforce-specialist.pdf' }
    ]
  },
  {
    name: 'AWS Academy Graduate: Generative AI Foundations',
    issuer: 'AWS Academy',
    date: 'October 2025',
    credential: null,
    image: null,
    links: [{ label: 'Verify on Credly', href: 'https://www.credly.com/badges/c7f85fce-8afe-46cd-b953-7f28200f90af' }]
  },
  {
    name: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services',
    date: 'February 2026, valid to February 2029',
    credential: 'Validation number c34d5e2565b745129d179e1dde58bcde',
    image: 'assets/certificates/aws-cloud-practitioner.png',
    badge: true,
    links: [
      { label: 'Verify (enter validation number)', href: 'https://aws.amazon.com/verification' },
      { label: 'Certificate', href: 'https://drive.google.com/file/d/1EB8ybvULoaKtwLzUuHs-PlCohYt3KIrZ/view' }
    ]
  },
  {
    name: 'Networking Basics',
    issuer: 'Cisco Networking Academy',
    date: 'October 2025',
    credential: null,
    image: 'assets/certificates/cisco-networking-basics.jpg',
    links: [{ label: 'Certificate', href: 'assets/cisco-networking-basics.pdf' }]
  }
];

/* ---------- Helpers ---------- */
const $ = (sel, root = document) => root.querySelector(sel);
const esc = (value) => String(value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const icon = (name) => `<svg class="icon" aria-hidden="true"><use href="#i-${name}"/></svg>`;
const ext = (href) => /^https?:/.test(href) ? ' target="_blank" rel="noopener"' : ' target="_blank"';

/* ---------- Projects ---------- */
function projectLinks(p, primaryDetails = true) {
  const parts = [];
  if (primaryDetails) parts.push(`<button class="button button-primary" type="button" data-case="${p.id}">Read the case study</button>`);
  if (p.github) parts.push(`<a class="button" href="${p.github}" target="_blank" rel="noopener">${icon('github')}View code</a>`);
  if (p.demo) parts.push(`<a class="button" href="${p.demo}" target="_blank" rel="noopener">${icon('external')}Live demo</a>`);
  return parts.join('');
}

function renderProjects() {
  const list = $('#projectList');
  list.innerHTML = PROJECTS.map((p) => {
    const media = p.shots.length
      ? `<div class="shots" data-project="${p.id}">
          <div class="shot-frame"><img src="${p.shots[0].src}" width="${p.shots[0].w}" height="${p.shots[0].h}" alt="${esc(p.shots[0].alt)}" loading="lazy" decoding="async"></div>
          ${p.shots.length > 1 ? `<div class="shot-tabs" role="tablist" aria-label="${esc(p.title)} screenshots">
            ${p.shots.map((s, i) => `<button class="shot-tab" type="button" role="tab" aria-selected="${i === 0}" data-index="${i}">${esc(s.label)}</button>`).join('')}
          </div>` : ''}
        </div>`
      : `<a class="demo-panel" href="${p.demo}" target="_blank" rel="noopener">
          <span class="demo-url">${esc(p.demo.replace(/^https:\/\//, '').replace(/\/$/, ''))}</span>
          <span class="demo-hint">${icon('external')}Open the live app</span>
        </a>`;

    return `<article class="project" id="project-${p.id}" aria-labelledby="title-${p.id}">
      <div class="project-top">
        <h3 class="project-title" id="title-${p.id}">${esc(p.title)}</h3>
        <p class="project-kind">${esc(p.kind)}</p>
      </div>
      ${media}
      <div class="project-grid">
        <div>
          <p class="project-summary">${esc(p.summary)}</p>
          <ul class="project-highlights">${p.highlights.map((h) => `<li>${esc(h)}</li>`).join('')}</ul>
        </div>
        <dl class="project-side">
          <dt>Built with</dt>
          <dd><ul class="stack">${p.tech.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></dd>
          ${p.demoNote ? `<dt>Live demo</dt><dd class="muted">${esc(p.demoNote)}</dd>` : ''}
        </dl>
      </div>
      <div class="actions">${projectLinks(p)}</div>
    </article>`;
  }).join('');

  // Screenshot tabs: swap the image in place (user-triggered only).
  list.querySelectorAll('.shots').forEach((wrap) => {
    const project = PROJECTS.find((p) => p.id === wrap.dataset.project);
    const img = $('img', wrap);
    const tabs = [...wrap.querySelectorAll('.shot-tab')];
    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => select(i));
      tab.addEventListener('keydown', (e) => {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        const next = (i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
        tabs[next].focus();
        select(next);
      });
    });
    function select(i) {
      const s = project.shots[i];
      img.src = s.src; img.alt = s.alt; img.width = s.w; img.height = s.h;
      tabs.forEach((t, j) => t.setAttribute('aria-selected', String(i === j)));
    }
  });
}

/* ---------- Case study dialog ---------- */
const caseDialog = $('#caseDialog');
let lastFocus = null;

function openCase(id) {
  const p = PROJECTS.find((x) => x.id === id);
  if (!p) return;
  $('#caseContent').innerHTML = `
    <h2 id="caseTitle">${esc(p.title)}</h2>
    <p class="case-kind">${esc(p.kind)}</p>
    <h3>Overview</h3>
    <p>${esc(p.summary)}</p>
    <h3>Problem</h3>
    <p>${esc(p.problem)}</p>
    <h3>Key features</h3>
    <ul>${p.highlights.map((h) => `<li>${esc(h)}</li>`).join('')}</ul>
    <h3>Technologies</h3>
    <ul class="stack">${p.tech.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
    <h3>My implementation</h3>
    <ul>${p.implementation.map((h) => `<li>${esc(h)}</li>`).join('')}</ul>
    ${p.note ? `<p class="case-note">${esc(p.note)}</p>` : ''}
    ${p.shots.length ? `<h3>Screenshots</h3><div class="case-shots">${p.shots.map((s) => `
      <figure><img src="${s.src}" width="${s.w}" height="${s.h}" alt="${esc(s.alt)}" loading="lazy" decoding="async"><figcaption>${esc(s.label)}</figcaption></figure>`).join('')}</div>` : ''}
    <div class="actions">${projectLinks(p, false)}</div>`;
  lastFocus = document.activeElement;
  caseDialog.showModal();
  caseDialog.scrollTop = 0;
  $('.case-inner', caseDialog).scrollTop = 0;
  $('#caseClose').focus();
}

document.addEventListener('click', (e) => {
  const trigger = e.target.closest('[data-case]');
  if (trigger) openCase(trigger.dataset.case);
});
$('#caseClose').addEventListener('click', () => caseDialog.close());
caseDialog.addEventListener('click', (e) => { if (e.target === caseDialog) caseDialog.close(); });
caseDialog.addEventListener('close', () => { if (lastFocus) lastFocus.focus(); });

/* ---------- Certifications ---------- */
const lightbox = $('#lightbox');

function renderCerts() {
  $('#certList').innerHTML = CERTIFICATIONS.map((c, i) => `
    <li class="cert">
      ${c.image
        ? `<button class="cert-thumb${c.badge ? ' is-badge' : ''}" type="button" data-cert="${i}" aria-label="View ${esc(c.name)} certificate image"><img src="${c.image}" alt="" loading="lazy" decoding="async"></button>`
        : `<span class="cert-thumb-empty" aria-hidden="true">${esc(c.issuer)}</span>`}
      <div>
        <div class="cert-name">${esc(c.name)}</div>
        <div class="cert-meta">${esc(c.issuer)}, ${esc(c.date)}${c.credential ? `<br>${esc(c.credential)}` : ''}</div>
      </div>
      <div class="cert-links">${c.links.map((l) => `<a href="${l.href}"${ext(l.href)}>${icon('external')}${esc(l.label)}</a>`).join('')}</div>
    </li>`).join('');

  $('#certList').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-cert]');
    if (!btn) return;
    const c = CERTIFICATIONS[Number(btn.dataset.cert)];
    const img = $('#lightboxImg');
    img.src = c.image;
    img.alt = `${c.name} certificate`;
    lastFocus = btn;
    lightbox.showModal();
  });
}
$('#lightboxClose').addEventListener('click', () => lightbox.close());
lightbox.addEventListener('click', (e) => { if (e.target === lightbox) lightbox.close(); });
lightbox.addEventListener('close', () => { if (lastFocus) lastFocus.focus(); });

/* ---------- GitHub (live, no invented fallbacks) ---------- */
async function loadGitHub() {
  const CACHE_KEY = 'gh-cache-v1';
  let data = null;
  try {
    const cached = JSON.parse(sessionStorage.getItem(CACHE_KEY) || 'null');
    if (cached && Date.now() - cached.at < 30 * 60 * 1000) data = cached.data;
  } catch (e) { /* storage unavailable */ }

  try {
    if (!data) {
      const [userRes, reposRes] = await Promise.all([
        fetch(`https://api.github.com/users/${GITHUB_USER}`),
        fetch(`https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=pushed`)
      ]);
      if (!userRes.ok || !reposRes.ok) throw new Error('GitHub API unavailable');
      data = { user: await userRes.json(), repos: await reposRes.json() };
      try { sessionStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), data })); } catch (e) { /* ignore */ }
    }

    const own = data.repos.filter((r) => !r.fork && r.name.toLowerCase() !== `${GITHUB_USER}`.toLowerCase());
    const counts = {};
    own.forEach((r) => { if (r.language) counts[r.language] = (counts[r.language] || 0) + 1; });
    const langs = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 3);
    const lastPush = own.map((r) => r.pushed_at).sort().pop();
    const fmt = (iso) => new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

    $('#ghRepos').textContent = data.user.public_repos;
    $('#ghFollowers').textContent = data.user.followers;
    const langEl = $('#ghLangs');
    langEl.classList.add('is-text');
    langEl.textContent = langs.length ? langs.map(([l, n]) => `${l} (${n})`).join(', ') : 'Not reported';
    langEl.title = 'Primary language of each public, non-fork repository';
    const pushEl = $('#ghLastPush');
    pushEl.classList.add('is-text');
    pushEl.textContent = lastPush ? fmt(lastPush) : 'Not reported';

    $('#repoList').innerHTML = own.slice(0, 6).map((r) => `
      <li><a href="${r.html_url}" target="_blank" rel="noopener">
        <span class="repo-name">${esc(r.name)}</span>
        <span class="repo-desc">${esc(r.description || 'No description yet')}</span>
        <span class="repo-meta">${r.language ? esc(r.language) + ', ' : ''}updated ${fmt(r.pushed_at)}</span>
      </a></li>`).join('');
  } catch (err) {
    ['ghRepos', 'ghFollowers', 'ghLangs', 'ghLastPush'].forEach((id) => { $('#' + id).textContent = '—'; });
    $('#repoList').hidden = true;
    $('#ghError').hidden = false;
  }
}

// Hide the contribution chart cleanly if the image service is down.
const ghImg = $('#ghGraph img');
ghImg.addEventListener('error', () => { $('#ghGraph').hidden = true; });
if (ghImg.complete && ghImg.naturalWidth === 0) $('#ghGraph').hidden = true;

/* ---------- Header, nav, theme ---------- */
const header = $('.site-header');
const navList = $('#navList');
const menuToggle = $('#menuToggle');

menuToggle.addEventListener('click', () => {
  const open = navList.classList.toggle('is-open');
  menuToggle.setAttribute('aria-expanded', String(open));
});
navList.addEventListener('click', (e) => {
  if (e.target.closest('a')) {
    navList.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
  }
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && navList.classList.contains('is-open')) {
    navList.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.focus();
  }
});

window.addEventListener('scroll', () => header.classList.toggle('is-scrolled', window.scrollY > 8), { passive: true });

// Highlight the nav link for the section in view.
const navLinks = [...navList.querySelectorAll('a')];
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navLinks.forEach((a) => {
      if (a.getAttribute('href') === `#${entry.target.id}`) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  });
}, { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('main section[id]').forEach((s) => observer.observe(s));

const themeToggle = $('#themeToggle');
function syncThemeLabel() {
  const dark = document.documentElement.getAttribute('data-theme') !== 'light';
  themeToggle.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
}
themeToggle.addEventListener('click', () => {
  const next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', next);
  try { localStorage.setItem('theme', next); } catch (e) { /* ignore */ }
  syncThemeLabel();
});
syncThemeLabel();

$('#year').textContent = new Date().getFullYear();

/* ---------- Init ---------- */
renderProjects();
renderCerts();
loadGitHub();

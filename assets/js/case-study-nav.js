/* ==========================================================================
   Case study switcher: the left-hand list of case studies.
   One list for every case study page, so a new case study only needs a line
   here. Desktop (1100px+): fixed sidebar on the left. Smaller screens: a
   "Case studies" button in the top bar opens the same list as a panel.

   Adding a case study: add an entry below with its slug (the folder name in
   /case-studies/). Leave slug null to show it as "Coming soon".
   ========================================================================== */
(function () {
  var CASE_STUDIES = [
    { title: 'Coverage Checker', meta: 'Health IT · 2021–Present', slug: 'coverage-checker' },
    { title: 'Patient impact stories', meta: 'Patient leadership · 2023–Present', slug: 'patient-stories' },
    { title: 'State prevention partnership', meta: 'Public health · 2022–Present', slug: null },
    { title: 'In-house design & engineering team', meta: 'Team building · 2021–Present', slug: null },
    { title: 'Medical journal modernization', meta: 'Engagement · 2019–2021', slug: null }
  ];

  var nav = document.getElementById('cs-sidebar');
  var toggle = document.querySelector('.cs-menu-toggle');
  if (!nav) return;

  var here = location.pathname.replace(/index\.html$/, '');
  var items = CASE_STUDIES.map(function (cs) {
    var title = '<span class="cs-sidebar-title">' + cs.title + '</span>';
    var meta = '<span class="cs-sidebar-meta">' + (cs.slug ? cs.meta : 'Coming soon') + '</span>';
    if (!cs.slug) return '<li class="is-soon">' + title + meta + '</li>';
    var href = '/case-studies/' + cs.slug + '/';
    var current = here === href ? ' aria-current="page"' : '';
    return '<li><a href="' + href + '"' + current + '>' + title + meta + '</a></li>';
  }).join('');

  nav.innerHTML =
    '<p class="cs-sidebar-label" id="cs-sidebar-label">Case studies</p>' +
    '<ol aria-labelledby="cs-sidebar-label">' + items + '</ol>' +
    '<a class="cs-sidebar-all" href="/#projects">All work</a>';
  document.body.classList.add('has-cs-sidebar');

  if (!toggle) return;
  toggle.hidden = false;
  function setOpen(open) {
    toggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
  }
  toggle.addEventListener('click', function () {
    setOpen(toggle.getAttribute('aria-expanded') !== 'true');
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) { setOpen(false); toggle.focus(); }
  });
  document.addEventListener('click', function (e) {
    if (nav.classList.contains('is-open') && !nav.contains(e.target) && !toggle.contains(e.target)) setOpen(false);
  });
})();

(() => {
  const root = document.querySelector('[data-publication-archive]');
  if (!root) return;
  const controls = root.querySelector('[data-archive-modes]');
  const yearNav = root.querySelector('[data-year-nav]');
  const topicNav = root.querySelector('[data-topic-nav]');
  const buttons = [...controls.querySelectorAll('[data-mode]')];
  const yearGroups = [...root.querySelectorAll('[data-year-group]')];
  const topicGroups = [...root.querySelectorAll('[data-topic-group]')];
  const topics = new Map(
    topicGroups.map((group) => [group.dataset.topicGroup, group.querySelector('ol')])
  );
  const papers = [...root.querySelectorAll('[data-paper-topic]')]
    .map((node) => ({ node, year: node.parentElement, topic: topics.get(node.dataset.paperTopic) }));
  if (!papers.length || papers.some(({ topic }) => !topic)) return;

  let activeMode;
  function view(mode) {
    if (activeMode === mode) return;
    activeMode = mode;
    const byTopic = mode === 'topic';
    for (const item of papers) {
      (byTopic ? item.topic : item.year).append(item.node);
    }
    yearGroups.forEach((group) => { group.hidden = byTopic; });
    topicGroups.forEach((group) => {
      group.hidden = !byTopic || !group.querySelector('li');
    });
    for (const jump of topicNav.querySelectorAll('a')) {
      jump.hidden = !root.querySelector(jump.hash)?.querySelector('li');
    }
    let start = 1;
    for (const group of (byTopic ? topicGroups : yearGroups)) {
      const list = group.querySelector('ol');
      list.start = start;
      start += list.children.length;
    }
    yearNav.hidden = byTopic;
    topicNav.hidden = !byTopic;
    buttons.forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.mode === mode));
    });
  }

  function route() {
    const params = new URLSearchParams(location.search);
    view(location.hash.startsWith('#topic-') ||
      (!location.hash.startsWith('#year-') && params.get('view') === 'topic')
      ? 'topic' : 'year');
  }

  for (const button of buttons) {
    button.addEventListener('click', () => {
      const mode = button.dataset.mode;
      const url = new URL(location.href);
      if (mode === 'topic') url.searchParams.set('view', 'topic');
      else url.searchParams.delete('view');
      if (url.hash.startsWith('#year-') || url.hash.startsWith('#topic-')) url.hash = '';
      history.replaceState(null, '', url);
      view(mode);
    });
  }
  addEventListener('hashchange', route);
  route();
  controls.hidden = false;
  if (location.hash.startsWith('#topic-')) {
    document.getElementById(location.hash.slice(1))?.scrollIntoView();
  }
})();

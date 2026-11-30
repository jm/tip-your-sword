// Nicknames for the headline. One is picked at random on each page load.
const NICKNAMES = ['boss', 'bud', 'champ', 'tiger', 'pal', 'sport', 'buddy', 'chief', 'slugger', 'ace', 'hotshot', 'maestro', 'partner', 'friend'];

document.getElementById('nickname').textContent =
  NICKNAMES[Math.floor(Math.random() * NICKNAMES.length)];

// Tabs, following the WAI-ARIA tabs pattern. Each tab's aria-controls is
// its panel id, which is also the URL hash (#reason, #making, #remedies).

const tablist = document.querySelector('[role="tablist"]');
const tabs = [...tablist.querySelectorAll('[role="tab"]')];

function tabFor(id) {
  return tabs.find((tab) => tab.getAttribute('aria-controls') === id);
}

function select(selected) {
  for (const tab of tabs) {
    const on = tab === selected;
    tab.setAttribute('aria-selected', on);
    tab.tabIndex = on ? 0 : -1;
    document.getElementById(tab.getAttribute('aria-controls')).hidden = !on;
  }
}

function open(tab) {
  select(tab);
  history.replaceState(null, '', '#' + tab.getAttribute('aria-controls'));
}

tablist.addEventListener('click', (event) => {
  const tab = event.target.closest('[role="tab"]');
  if (tab) open(tab);
});

tablist.addEventListener('keydown', (event) => {
  const i = tabs.indexOf(event.target);
  const last = tabs.length - 1;
  const next = { ArrowLeft: i === 0 ? last : i - 1, ArrowRight: i === last ? 0 : i + 1, Home: 0, End: last }[event.key];
  if (next === undefined) return;
  event.preventDefault();
  open(tabs[next]);
  tabs[next].focus();
});

// In-page links to a panel (like the hero buttons) open that tab and
// scroll to the tab bar. The smooth scroll comes from CSS, which turns it
// off under prefers-reduced-motion.
document.addEventListener('click', (event) => {
  const link = event.target.closest('a[href^="#"]');
  const tab = link && tabFor(link.hash.slice(1));
  if (!tab) return;
  event.preventDefault();
  open(tab);
  tablist.scrollIntoView();
});

// Open the tab named in the URL hash on load and when the hash changes.
select(tabFor(location.hash.slice(1)) || tabs[0]);
addEventListener('hashchange', () => {
  const tab = tabFor(location.hash.slice(1));
  if (tab) select(tab);
});

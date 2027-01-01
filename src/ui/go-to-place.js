import { planner, stations } from '../state.js';
import { t } from '../i18n/index.js';
import { $, esc, isPhone } from './base.js';
import { icons } from './icons.js';
import { resultRow } from './search.js';
import { lookPlace } from './look.js';

/** The search in the list of ways to see the city: choose an area, a sight or a station, and the camera flies there */
let found = [],
  highlighted = -1;

export const placeSearchHtml = () =>
  `<div id="place-search"><label for="place-query"><small>${t('Go to a place')}</small></label>` +
  `<div class="field">${icons.find}<input id="place-query" role="combobox" aria-controls="place-results" aria-expanded="false" ` +
  'aria-autocomplete="list" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="go" ' +
  `placeholder="${stations.length ? t('Station or place') : t('Area or sight')}"><button class="clear" id="clear-place" aria-label="${t('Clear')}" hidden>${icons.x}</button></div>` +
  '<div id="place-results"></div></div>';

const showFound = () => {
  const input = $('place-query'),
    query = input.value.trim(),
    rows = found.map((entry, index) =>
      resultRow(entry, `id="place-${index}" data-place="${index}" aria-selected="${index == highlighted}"`, true),
    );
  $('place-results').innerHTML = rows.length
    ? `<div class="list" role="listbox" aria-label="${t('Suggestions')}">${rows.join('')}</div>`
    : query && `<p class="note" role="status">${t('No place called “{q}”.', { q: esc(query) })}</p>`;
  $('clear-place').hidden = !input.value;
  $('ways-to-see').hidden = Boolean(query); // the results take its room
  input.setAttribute('aria-expanded', rows.length > 0);
  if (highlighted >= 0) input.setAttribute('aria-activedescendant', 'place-' + highlighted);
  else input.removeAttribute('aria-activedescendant');
};
const find = () => {
  found = planner.search($('place-query').value, isPhone() ? 6 : 7);
  highlighted = found.length ? 0 : -1;
  showFound();
};
const clear = () => {
  $('place-query').value = '';
  find();
  $('place-query').focus();
};

/** index: which of the results */
export const goToPlace = (index) => lookPlace(found[index]);

/** close: puts the list of ways to see the city away */
export const listenToPlaceSearch = (close) => {
  const input = $('place-query');
  found = [];
  highlighted = -1;
  input.addEventListener('input', find);
  $('clear-place').onclick = clear;
  input.addEventListener('keydown', (event) => {
    const { key, isComposing } = event;
    if (key == 'Tab') return;
    event.stopPropagation(); // W, A, S and D steer while the camera is on its own way
    if (isComposing) return;
    if ((key == 'ArrowDown' || key == 'ArrowUp') && found.length) {
      event.preventDefault();
      highlighted = (highlighted + (key == 'ArrowDown' ? 1 : -1) + found.length) % found.length;
      showFound();
      $('place-' + highlighted).scrollIntoView({ block: 'nearest' });
    } else if (key == 'Enter') $('place-' + highlighted)?.click();
    else if (key == 'Escape') {
      if (input.value) return clear();
      close();
      $('camera-button').focus();
    }
  });
};

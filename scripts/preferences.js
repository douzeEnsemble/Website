import { PARTAGE_BOUTON_MARKER } from './partage.js';

export const PREFERENCES_MARKER = '<!--PREFERENCES-->';

// Disque à moitié plein : apparence. La même icône que dans les applications.
const APPARENCE_ICON =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor"/></svg>';

const THEMES = [
  ['auto', 'Auto'],
  ['light', 'Clair'],
  ['dark', 'Sombre'],
];

const REGLAGES = [
  ['largeText', 'Texte plus grand'],
  ['highContrast', 'Contraste élevé'],
  ['reduceMotion', 'Réduire les animations'],
];

// Bouton unique en haut à droite et son dialogue natif : thème et réglages
// d'accessibilité (A11Y-11). Le partage (scripts/partage.js) reste à part, en
// bas à droite.
export function preferencesHtml() {
  const themes = THEMES.map(
    ([value, label]) =>
      `<label class="preferences-segment"><input type="radio" name="theme" value="${value}" data-theme-choix><span>${label}</span></label>`,
  ).join('\n          ');
  const cases = REGLAGES.map(
    ([name, label]) =>
      `<label class="preferences-case"><input type="checkbox" data-preference="${name}"> ${label}</label>`,
  ).join('\n          ');
  return `<button type="button" class="preferences-bouton preferences-ouvrir" aria-label="Apparence et accessibilité" aria-haspopup="dialog">${APPARENCE_ICON}</button>
    <div class="preferences">
      ${PARTAGE_BOUTON_MARKER}
    </div>
    <dialog class="preferences-dialogue" aria-labelledby="preferences-titre">
      <div class="preferences-contenu">
        <form method="dialog"><button class="preferences-fermer" aria-label="Fermer">×</button></form>
        <h2 id="preferences-titre">Apparence et accessibilité</h2>
        <fieldset class="preferences-themes">
          <legend class="invisible">Thème</legend>
          ${themes}
        </fieldset>
        <fieldset class="preferences-reglages">
          <legend class="invisible">Réglages d’accessibilité</legend>
          ${cases}
        </fieldset>
      </div>
    </dialog>`;
}

export function injectPreferences(html) {
  return html.replace(PREFERENCES_MARKER, () => preferencesHtml());
}

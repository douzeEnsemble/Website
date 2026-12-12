import { describe, expect, it } from 'vitest';
import { PARTAGE_BOUTON_MARKER } from '../scripts/partage.js';
import {
  PREFERENCES_MARKER,
  injectPreferences,
  preferencesHtml,
} from '../scripts/preferences.js';

describe('preferencesHtml', () => {
  const html = preferencesHtml();
  const doc = new DOMParser().parseFromString(html, 'text/html');

  it('pose un bouton nommé, qui annonce un dialogue', () => {
    const button = doc.querySelector('button.preferences-ouvrir');
    expect(button.getAttribute('type')).toBe('button');
    expect(button.getAttribute('aria-label')).toBe('Apparence et accessibilité');
    expect(button.getAttribute('aria-haspopup')).toBe('dialog');
    expect(button.querySelector('svg[aria-hidden="true"]').childElementCount).toBe(2);
  });

  it('garde à part la place du bouton de partage', () => {
    expect(html).toContain(`<div class="preferences">\n      ${PARTAGE_BOUTON_MARKER}\n    </div>`);
  });

  it('sépare les choix par un retour à la ligne', () => {
    expect(html.match(/<\/label>\n {10}<label/g)).toHaveLength(4);
  });

  it('propose le thème et les trois réglages dans un dialogue natif nommé', () => {
    const dialog = doc.querySelector('dialog.preferences-dialogue');
    expect(dialog.getAttribute('aria-labelledby')).toBe('preferences-titre');
    expect(doc.querySelector('#preferences-titre').textContent).toBe('Apparence et accessibilité');
    const themes = [...dialog.querySelectorAll('input[type="radio"][data-theme-choix]')].map((r) => [
      r.name,
      r.value,
      r.parentElement.textContent,
    ]);
    expect(themes).toEqual([
      ['theme', 'auto', 'Auto'],
      ['theme', 'light', 'Clair'],
      ['theme', 'dark', 'Sombre'],
    ]);
    const labels = [...dialog.querySelectorAll('input[type="checkbox"]')].map((box) => [
      box.dataset.preference,
      box.parentElement.textContent.trim(),
    ]);
    expect(labels).toEqual([
      ['largeText', 'Texte plus grand'],
      ['highContrast', 'Contraste élevé'],
      ['reduceMotion', 'Réduire les animations'],
    ]);
    expect(dialog.querySelector('form[method="dialog"] button').getAttribute('aria-label')).toBe('Fermer');
  });
});

describe('injectPreferences', () => {
  it('remplace le marqueur', () => {
    const out = injectPreferences(`a ${PREFERENCES_MARKER} b`);
    expect(PREFERENCES_MARKER).toBe('<!--PREFERENCES-->');
    expect(out).not.toContain(PREFERENCES_MARKER);
    expect(out).toContain('class="preferences"');
  });

  it('laisse une page sans marqueur intacte', () => {
    expect(injectPreferences('rien')).toBe('rien');
  });
});


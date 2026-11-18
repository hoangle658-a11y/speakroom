import { lookupInContext } from './lesson-glossary.js';

const dictionaryOrigin = 'https://www.merriam-webster.com/dictionary/';
const buttonIcon = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 8 6 6M4 14l6-6 2-3M2 5h13M7 2v3"/><path d="m12 21 4.5-11L21 21m-7.4-4h5.8"/></svg>';
const closeIcon = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M6 18 18 6"/></svg>';
const linkIcon = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h6v6m0-6-9 9m-1-7H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-4"/></svg>';

let currentSelection = null;
let translation = null;
let pendingFrame = 0;
let selectionPointer = false;
let returnFocus = null;

const toolbar = document.createElement('div');
toolbar.className = 'sr-translate-toolbar';
toolbar.hidden = true;
const translateButton = document.createElement('button');
translateButton.type = 'button';
translateButton.innerHTML = buttonIcon + 'Dịch';
translateButton.setAttribute('aria-label', 'Dịch phần được bôi đen');
toolbar.append(translateButton);

const panel = document.createElement('section');
panel.className = 'sr-translate-panel';
panel.setAttribute('aria-label', 'Bản dịch theo ngữ cảnh');
panel.hidden = true;
panel.innerHTML = `
  <div class="sr-translate-heading">
    <div class="sr-translate-title">${buttonIcon}<h2 tabindex="-1">Dịch theo ngữ cảnh</h2></div>
    <button class="sr-translate-close" type="button" aria-label="Đóng bản dịch">${closeIcon}</button>
  </div>
  <div class="sr-translate-body"></div>`;

function sourceElement(node) {
  const element = node?.nodeType === Node.ELEMENT_NODE ? node : node?.parentElement;
  return element?.closest('[data-translate][data-translation]');
}

function owner(source) {
  return source.closest('dialog[open]') ?? document.body;
}

function getSelection() {
  const selection = window.getSelection();
  if (!selection || selection.isCollapsed || !selection.rangeCount) return null;

  const range = selection.getRangeAt(0);
  const source = sourceElement(range.startContainer);
  if (!source || source !== sourceElement(range.endContainer)) return null;

  const selected = selection.toString().trim();
  if (!/[a-z]/i.test(selected)) return null;

  const rects = range.getClientRects();
  return { source, selected, rect: rects[rects.length - 1] ?? range.getBoundingClientRect() };
}

function visibleBounds(source) {
  const viewport = window.visualViewport;
  const dialog = source.closest('dialog[open]');
  const dialogRect = dialog?.getBoundingClientRect();
  const left = viewport?.offsetLeft ?? 0;
  const top = viewport?.offsetTop ?? 0;
  return {
    left: Math.max(left, dialogRect?.left ?? 0) + 8,
    top: Math.max(top, dialogRect?.top ?? 0) + 8,
    right: Math.min(left + (viewport?.width ?? window.innerWidth), dialogRect?.right ?? Infinity) - 8,
    bottom: Math.min(top + (viewport?.height ?? window.innerHeight), dialogRect?.bottom ?? Infinity) - 8,
  };
}

function placeToolbar(selection) {
  const { source, rect } = selection;
  const bounds = visibleBounds(source);
  if (rect.bottom < bounds.top || rect.top > bounds.bottom) {
    toolbar.hidden = true;
    return;
  }
  const host = owner(source);
  if (toolbar.parentElement !== host) host.append(toolbar);
  toolbar.hidden = false;
  const width = toolbar.offsetWidth;
  const height = toolbar.offsetHeight;
  const left = Math.max(bounds.left, Math.min(rect.left + (rect.width - width) / 2, bounds.right - width));
  const below = rect.bottom + 12;
  const above = rect.top - height - 12;
  const top = below + height <= bounds.bottom ? below : Math.max(bounds.top, above);
  toolbar.style.left = left + 'px';
  toolbar.style.top = top + 'px';
}

function updateToolbar() {
  pendingFrame = 0;
  if (selectionPointer || translation) return;
  currentSelection = getSelection();
  if (currentSelection) placeToolbar(currentSelection);
  else toolbar.hidden = true;
}

function scheduleToolbar() {
  if (!pendingFrame) pendingFrame = requestAnimationFrame(updateToolbar);
}

function addText(parent, name, className, value, lang) {
  const element = document.createElement(name);
  element.className = className;
  element.textContent = value;
  if (lang) element.lang = lang;
  parent.append(element);
  return element;
}

function dictionaryLink(headword) {
  const link = document.createElement('a');
  link.textContent = headword;
  link.href = dictionaryOrigin + encodeURIComponent(headword);
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.lang = 'en-US';
  link.insertAdjacentHTML('beforeend', linkIcon);
  return link;
}

function placePanel(source, rect) {
  const bounds = visibleBounds(source);
  const width = Math.min(384, bounds.right - bounds.left);
  panel.style.width = width + 'px';
  panel.style.maxHeight = Math.max(140, bounds.bottom - bounds.top) + 'px';
  const height = panel.offsetHeight;
  const left = Math.max(bounds.left, Math.min(rect.left, bounds.right - width));
  const top = rect.bottom + height + 9 < bounds.bottom
    ? rect.bottom + 9
    : Math.max(bounds.top, rect.top - height - 9);
  panel.style.left = left + 'px';
  panel.style.top = top + 'px';
}

function renderTranslation(source, selected, rect) {
  const body = panel.querySelector('.sr-translate-body');
  const english = source.textContent.trim();
  const vietnamese = source.dataset.translation;
  const context = [source.dataset.lessonId, source.dataset.turnIndex, source.dataset.field].join(':');
  const result = lookupInContext(selected, english, vietnamese, context);

  body.replaceChildren();
  addText(body, 'p', 'sr-translate-original', selected, 'en-US');
  if (result.translation) addText(body, 'p', 'sr-translate-meaning', result.translation);
  if (result.contextNote) addText(body, 'p', 'sr-translate-note', result.contextNote);
  if (result.dictionaryMeaning) {
    const meaning = addText(body, 'div', 'sr-translate-dictionary', '');
    addText(meaning, 'h3', '', 'Nghĩa trong từ điển');
    addText(meaning, 'p', 'sr-translate-dictionary-text', result.dictionaryMeaning);
  }
  if (result.parts?.length) {
    const parts = addText(body, 'dl', 'sr-translate-parts', '');
    for (const part of result.parts) {
      const row = addText(parts, 'div', '', '');
      addText(row, 'dt', '', part.term, 'en-US');
      addText(row, 'dd', '', part.meaning);
    }
  }
  if (!result.wholeSentence) {
    const contextBlock = addText(body, 'div', 'sr-translate-context', '');
    addText(contextBlock, 'h3', '', 'Câu đầy đủ');
    addText(contextBlock, 'p', 'sr-translate-context-en', english, 'en-US');
    addText(contextBlock, 'p', 'sr-translate-context-vi', vietnamese);
  }
  if (result.headwords.length) {
    const sources = addText(body, 'div', 'sr-translate-sources', '');
    addText(sources, 'h3', '', 'Từ điển Anh–Mỹ · Merriam-Webster');
    const row = addText(sources, 'div', 'sr-translate-links', '');
    for (const headword of result.headwords) row.append(dictionaryLink(headword));
  }

  const active = document.activeElement;
  returnFocus = active instanceof HTMLElement && !toolbar.contains(active) ? active : null;
  translation = { source };
  currentSelection = null;
  toolbar.hidden = true;
  window.getSelection()?.removeAllRanges();
  owner(source).append(panel);
  panel.hidden = false;
  placePanel(source, rect);
  panel.querySelector('h2').focus({ preventScroll: true });
}

function closePanel(restoreFocus = true) {
  if (!translation) return;
  const { source } = translation;
  translation = null;
  panel.hidden = true;
  if (restoreFocus && returnFocus?.isConnected) returnFocus.focus({ preventScroll: true });
  else if (restoreFocus && source.isConnected) {
    source.tabIndex = -1;
    source.focus({ preventScroll: true });
  }
  returnFocus = null;
}

function open(source) {
  if (!source?.matches('[data-translate][data-translation]')) return;
  renderTranslation(source, source.textContent.trim(), source.getBoundingClientRect());
}

translateButton.addEventListener('pointerdown', (event) => {
  selectionPointer = true;
  event.preventDefault();
});
translateButton.addEventListener('pointercancel', () => {
  selectionPointer = false;
  scheduleToolbar();
});
translateButton.addEventListener('click', () => {
  selectionPointer = false;
  if (!currentSelection) return;
  const { source, selected, rect } = currentSelection;
  renderTranslation(source, selected, rect);
});
panel.querySelector('.sr-translate-close').addEventListener('click', () => closePanel());

document.addEventListener('selectionchange', scheduleToolbar);
document.addEventListener('pointerup', scheduleToolbar);
document.addEventListener('keyup', scheduleToolbar);
document.addEventListener('pointerdown', (event) => {
  if (!toolbar.contains(event.target)) selectionPointer = false;
  if (translation && !panel.contains(event.target)) closePanel(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  const active = translation?.source ?? currentSelection?.source;
  if (!active?.isConnected || !active.closest('dialog[open]')) return;
  if (!translation && toolbar.hidden) return;
  event.preventDefault();
  event.stopPropagation();
  closePanel();
  currentSelection = null;
  toolbar.hidden = true;
  window.getSelection()?.removeAllRanges();
}, true);
document.addEventListener('close', (event) => {
  if (!event.target.contains(toolbar) && !event.target.contains(panel)) return;
  closePanel(false);
  toolbar.hidden = true;
  selectionPointer = false;
  currentSelection = null;
  window.getSelection()?.removeAllRanges();
}, true);

function reposition() {
  if (!translation) {
    scheduleToolbar();
    return;
  }
  if (!translation.source.isConnected) {
    closePanel(false);
    return;
  }
  placePanel(translation.source, translation.source.getBoundingClientRect());
}

window.addEventListener('resize', reposition);
window.addEventListener('scroll', reposition, true);
window.visualViewport?.addEventListener('resize', reposition);
window.DialogueTranslate = { open };

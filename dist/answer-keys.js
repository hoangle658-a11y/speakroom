export function isAnswerEnter(event) {
  return event.key === 'Enter' && !event.defaultPrevented && !event.isComposing && event.keyCode !== 229 &&
    !event.shiftKey && !event.altKey && !event.metaKey && !event.ctrlKey;
}

export function enableAnswerKeys() {
  document.addEventListener('keydown', event => {
    const field = event.target;
    if (!isAnswerEnter(event) || !field.matches?.('[data-enter-submit]') || !field.form || field.disabled || field.readOnly) return;
    event.preventDefault();
    if (!event.repeat) field.form.requestSubmit();
  });
}

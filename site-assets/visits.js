(() => {
  'use strict';

  const page = document.currentScript?.dataset.page;
  const params = new URLSearchParams(location.search);
  const isCheck = params.get('pk_qa') === '1';
  if (!page || location.origin !== 'https://muhomorvpn.ru' || (navigator.webdriver && !isCheck) ||
      navigator.doNotTrack === '1' || window.doNotTrack === '1' || navigator.globalPrivacyControl) return;

  function record() {
    if (document.visibilityState !== 'visible' || document.prerendering) return;
    document.removeEventListener('visibilitychange', record);
    document.removeEventListener('prerenderingchange', record);

    const event = new URLSearchParams({page});
    if (isCheck) event.set('qa', '1');
    const source = (params.get('utm_source') || '').trim().toLowerCase();
    if (['chatgpt', 'chatgpt.com', 'chat.openai.com'].includes(source)) event.set('source', 'chatgpt.com');
    if (source === 'google' || source === 'google.com') event.set('source', 'google');

    if (document.referrer) {
      try {
        const ref = new URL(document.referrer);
        if (['http:', 'https:'].includes(ref.protocol)) event.set('ref', ref.hostname);
      } catch {}
    }
    // Нейросети с меткой utm_source, но без реферера: счётчик узнаёт их по адресу сервиса.
    const assistant = [
      [/^(www\.)?perplexity(\.ai)?$/, 'www.perplexity.ai'], [/^claude(\.ai)?$/, 'claude.ai'],
      [/^gemini(\.google\.com)?$/, 'gemini.google.com'], [/^copilot(\.microsoft\.com)?$/, 'copilot.microsoft.com'],
      [/^(chat\.)?deepseek(\.com)?$/, 'chat.deepseek.com'], [/^grok(\.com)?$/, 'grok.com'],
      [/^(chat\.)?mistral(\.ai)?$/, 'chat.mistral.ai'], [/^(chat\.)?qwen(\.ai)?$/, 'chat.qwen.ai']
    ].find(([mark]) => mark.test(source));
    if (assistant) event.set('ref', assistant[1]);
    fetch('/_m/e', {method: 'POST', body: event, mode: 'same-origin',
      credentials: 'omit', referrerPolicy: 'origin', keepalive: true}).catch(() => {});
  }

  document.addEventListener('visibilitychange', record);
  document.addEventListener('prerenderingchange', record);
  record();
})();

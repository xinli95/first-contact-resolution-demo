import { cases, topics } from './corpus.mjs';
import { citationIds, composeDraft, copyableDraft, limits, retrieve } from './rag.mjs';
import { model } from './runtime.mjs';

const paths = {
  stack: '<path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  search: '<circle cx="10.5" cy="10.5" r="5.5"/><path d="m15 15 5 5"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  inbox: '<path d="M5 4h14l3 9v5a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-5l3-9Zm-3 9h6l1.5 2h5l1.5-2h6"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  edit: '<path d="m13 6 5 5m-9 6-5 1 1-5L15 3a2 2 0 0 1 3 0l2 2a2 2 0 0 1 0 3L9 17ZM4 22h16"/>',
  spark: '<path d="M12 3l2.3 6.7L21 12l-6.7 2.3L12 21l-2.3-6.7L3 12l6.7-2.3L12 3Zm7-1v4m-2-2h4"/>',
  boxes: '<path d="M4 8l8-4 8 4v8l-8 4-8-4V8Zm0 0 8 4 8-4m-8 4v8M8 6l8 4"/>',
  truck: '<path d="M3 5h12v12H3V5Zm12 4h4l3 4v4h-7"/><circle cx="7" cy="18" r="2" fill="white"/><circle cx="18" cy="18" r="2" fill="white"/>',
  return: '<path d="M5 9h10a4 4 0 0 1 0 8h-3M9 5 5 9l4 4"/>',
  tag: '<path d="M3 4h8l10 10-7 7L4 11 3 4Zm5 4h.01"/>',
  user: '<circle cx="12" cy="8" r="3"/><path d="M5 20v-1a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v1H5Z"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  file: '<path d="M6 3h8l4 4v14H6V3Zm8 0v5h4M9 12h6m-6 4h6"/>',
};

const $ = id => document.getElementById(id);
function el(name, attributes, ...children) {
  const node = document.createElement(name);
  for (const [key, value] of Object.entries(attributes ?? {})) node.setAttribute(key, value);
  node.append(...children);
  return node;
}

function drawIcon(node) {
  const path = paths[node.dataset.icon];
  node.setAttribute('aria-hidden', 'true');
  node.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" focusable="false">${path}</svg>`;
}

function icon(name, className = '') {
  const node = el('span', { 'data-icon': name, class: className });
  drawIcon(node);
  return node;
}
document.querySelectorAll('[data-icon]').forEach(drawIcon);

const custom = { id: 'CUSTOM', topic: 'unknown', subject: '', message: '' };
const drafts = new Map();
let active = cases[0];
let view = 'help';
let focusSource;
const say = message => { $('live').textContent = message; };

function renderCases() {
  const items = cases.map(contact => {
    const topic = topics[contact.topic] ?? { name: 'Unclear request', category: 'Needs more detail', icon: 'info' };
    const button = el('button', { type: 'button', class: 'case-button', 'aria-pressed': String(active === contact) },
      icon(topic.icon, 'case-icon'),
      el('span', {}, el('strong', { class: 'case-name' }, topic.name), el('small', { class: 'case-category' }, topic.category))
    );
    if (drafts.get(contact.id)?.reviewed) {
      button.append(icon('check', 'case-reviewed'), el('span', { class: 'sr-only' }, 'Reviewed'));
    }
    button.addEventListener('click', () => {
      selectCase(contact);
      $('cases').children[cases.indexOf(contact)].focus();
    });
    return button;
  });
  $('cases').replaceChildren(...items);
  $('write-contact').setAttribute('aria-pressed', String(active === custom));
}

function renderContact() {
  $('case-id').textContent = active.id;
  if (active === custom) {
    const subject = el('input', { id: 'custom-subject', placeholder: 'e.g. FBA shipment still says Receiving', maxlength: limits.subject });
    const message = el('textarea', { id: 'custom-message', rows: 6, placeholder: 'Enter a fictional seller email…', maxlength: limits.message, 'aria-describedby': 'input-note' });
    subject.value = custom.subject;
    message.value = custom.message;
    for (const [field, input] of Object.entries({ subject, message })) {
      input.addEventListener('input', () => {
        custom[field] = input.value;
        drafts.get(custom.id)?.controller?.abort();
        if (drafts.delete(custom.id)) {
          view = 'help';
          renderDraft();
          renderEvidence();
        }
        $('generate').disabled = !custom.message.trim();
      });
    }
    $('contact-body').replaceChildren(el('div', { class: 'editor' },
      el('label', { for: subject.id }, 'Subject'), subject,
      el('label', { for: message.id }, 'Message'), message,
      el('p', { class: 'editor-note', id: 'input-note' }, 'Use fictional details. Enter a message to generate a draft.')
    ));
    return;
  }

  const initials = active.seller.split(' ').map(name => name[0]).join('');
  $('contact-body').replaceChildren(
    el('div', { class: 'sender' },
      el('span', { class: 'avatar', 'aria-hidden': 'true' }, initials),
      el('div', {}, el('strong', {}, active.seller), el('small', {}, active.shop, ' · US marketplace'))
    ),
    el('h3', { class: 'subject' }, active.subject),
    el('p', { class: 'message' }, active.message)
  );
}

function selectCase(contact) {
  active = contact;
  view = 'help';
  focusSource = undefined;
  renderCases();
  renderContact();
  renderDraft();
  renderEvidence();
}

function setStatus(state) {
  const status = $('draft-status');
  status.className = 'badge status';
  if (!state) status.textContent = 'Awaiting draft';
  else if (state.pending) status.textContent = 'Drafting…';
  else if (state.reviewed) {
    status.classList.add('reviewed');
    status.textContent = 'Reviewed';
  } else if (state.result.needsClarification) {
    status.classList.add('clarify');
    status.textContent = 'Needs details';
  } else {
    status.classList.add('ready');
    status.textContent = 'Ready for review';
  }
}

function updateCitations(state) {
  const sourceIds = new Set(citationIds(state.draft));
  const sources = state.result.articles.filter(article => sourceIds.has(article.id));
  const label = state.mode === 'model' ? `LLM draft · ${model}` : state.mode === 'fallback' ? 'Composed draft · Model unavailable' : 'Composed draft';
  const meta = $('draft-meta');
  meta.replaceChildren(el('span', {}, sources.length ? `${label} · Sources` : label));
  for (const source of sources) {
    const link = el('a', { href: `#source-${source.id}`, 'aria-label': `Inspect ${source.id}, ${source.title}` }, source.id);
    link.addEventListener('click', event => {
      event.preventDefault();
      view = 'help';
      focusSource = source.id;
      renderEvidence();
      $(`source-${source.id}`).querySelector('summary').focus();
    });
    meta.append(link);
  }
}

function renderDraft() {
  const state = drafts.get(active.id);
  const hasDraft = Boolean(state?.draft);
  $('draft-body').setAttribute('aria-busy', String(Boolean(state?.pending)));
  setStatus(state);
  $('generate').disabled = Boolean(state?.pending) || (active === custom && !custom.message.trim());
  $('generate').lastElementChild.textContent = hasDraft ? 'Regenerate' : state?.pending ? 'Drafting…' : 'Generate draft';
  $('review').hidden = !hasDraft;
  $('review').disabled = Boolean(state?.reviewed);
  $('copy').hidden = !hasDraft;
  if (!hasDraft) {
    const desc = state?.pending ? 'The model is drafting a reply from the retrieved context.' : 'Generate a reply to review, edit, and copy for this contact.';
    $('draft-body').replaceChildren(el('div', { class: 'draft-placeholder' },
      icon('edit', 'placeholder-icon'), el('h3', {}, state?.pending ? 'Preparing your reply' : 'Ready when you are'), el('p', {}, desc)
    ));
    return;
  }

  const editor = el('textarea', { id: 'reply-editor', class: 'draft-text', 'aria-label': 'Edit the seller reply', spellcheck: 'false' });
  editor.value = state.draft;
  editor.addEventListener('input', () => {
    state.draft = editor.value;
    if (state.reviewed) {
      state.reviewed = false;
      setStatus(state);
      renderCases();
    }
    $('review').disabled = !copyableDraft(state.draft);
    $('copy').disabled = $('review').disabled;
    updateCitations(state);
  });
  $('draft-body').replaceChildren(editor, el('div', { class: 'draft-meta', id: 'draft-meta' }));
  $('review').disabled = state.reviewed || !copyableDraft(state.draft);
  $('copy').disabled = !copyableDraft(state.draft);
  updateCitations(state);
}

function sourceCard(item, kind) {
  const isHelp = kind === 'help';
  const details = isHelp ?
    el('div', { class: 'source-details' },
      el('p', {}, item.summary),
      el('a', { href: item.url, target: '_blank', rel: 'noopener noreferrer' }, item.publisher)
    ) :
    el('div', { class: 'source-details' },
      el('p', {}, el('strong', {}, 'Past contact'), el('br'), item.message),
      el('p', {}, el('strong', {}, 'Past reply'), el('br'), item.reply)
    );
  const card = el('details', { class: 'source-card', id: `source-${item.id}` },
    el('summary', {},
      el('span', { class: 'badge' }, item.id),
      el('div', {}, el('h3', {}, item.title), el('p', { class: 'source-label' }, `${isHelp ? item.publisher : 'Synthetic example'} · BM25 ${item.score.toFixed(2)}`)),
      icon('chevron', 'chevron')
    ), details
  );
  card.open = item.id === focusSource;
  return card;
}

function renderEvidence() {
  const result = drafts.get(active.id)?.result;
  const showRecords = Boolean(result?.articles.length && !result.needsClarification);
  $('evidence-controls').hidden = !showRecords;
  if (!showRecords) {
    const message = result ? 'The evidence is too limited or broad to give reliable steps. The draft asks the seller for more detail.' : 'Matched help articles and past replies appear here after retrieval.';
    $('evidence-body').replaceChildren(el('p', { class: 'evidence-empty' }, icon('info'), message));
    return;
  }
  $('help-tab').setAttribute('aria-pressed', String(view === 'help'));
  $('examples-tab').setAttribute('aria-pressed', String(view === 'examples'));
  $('help-tab').replaceChildren('Help articles', el('span', { class: 'tab-count' }, String(result.articles.length)));
  $('examples-tab').replaceChildren('Similar replies', el('span', { class: 'tab-count' }, String(result.examples.length)));
  const records = view === 'help' ? result.articles : result.examples;
  $('evidence-body').replaceChildren(el('div', { class: 'source-grid' }, ...records.map(item => sourceCard(item, view))));
}

async function generate() {
  const contact = active;
  const payload = { subject: contact.subject.trim(), message: contact.message.trim() };
  if (!payload.message) return;

  const result = retrieve(payload);
  const controller = new AbortController();
  const useModel = Boolean(model && !result.needsClarification);
  const state = {
    result,
    controller,
    pending: useModel,
    draft: useModel ? '' : composeDraft(result),
    reviewed: false,
    mode: 'composed',
  };
  drafts.set(contact.id, state);
  view = 'help';
  focusSource = undefined;
  renderCases();
  renderDraft();
  renderEvidence();

  if (useModel) {
    try {
      const response = await fetch('/api/draft', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload), signal: controller.signal,
      });
      if (!response.ok) throw new Error('Draft request failed');
      state.draft = (await response.json()).draft;
      if (!state.draft) throw new Error('Empty draft');
      state.mode = 'model';
    } catch {
      if (controller.signal.aborted) return;
      state.draft = composeDraft(result);
      state.mode = 'fallback';
    } finally {
      state.pending = false;
    }
  }

  if (active !== contact || drafts.get(contact.id) !== state) return;
  if (useModel) renderDraft();
  const editor = $('reply-editor');
  editor.setSelectionRange(0, 0);
  editor.focus();
  editor.scrollTop = 0;
  say(result.needsClarification ? 'Clarification draft ready for review.' : 'Draft ready. Help articles and similar replies are available.');
}

$('generate').addEventListener('click', generate);
$('review').addEventListener('click', () => {
  const state = drafts.get(active.id);
  if (!state || !copyableDraft(state.draft)) return;
  state.reviewed = true;
  setStatus(state);
  $('copy').focus();
  $('review').disabled = true;
  renderCases();
  say('Draft marked reviewed in this session.');
});
$('copy').addEventListener('click', async () => {
  const button = $('copy');
  try {
    await navigator.clipboard.writeText(copyableDraft(drafts.get(active.id).draft));
    button.title = 'Copied';
    button.setAttribute('aria-label', 'Reply copied');
    say('Seller reply copied.');
    window.setTimeout(() => {
      button.title = 'Copy seller reply';
      button.setAttribute('aria-label', 'Copy seller reply');
    }, 1600);
  } catch {
    $('reply-editor').focus();
    $('reply-editor').select();
    say('Copy is unavailable. The draft is selected for manual copying.');
  }
});
for (const id of ['add-contact', 'write-contact']) {
  $(id).addEventListener('click', () => {
    selectCase(custom);
    $('custom-subject').focus();
  });
}
for (const [id, nextView] of [['help-tab', 'help'], ['examples-tab', 'examples']]) {
  $(id).addEventListener('click', () => {
    view = nextView;
    focusSource = undefined;
    renderEvidence();
  });
}
selectCase(active);

import { articles, history, topics } from './corpus.mjs';

export const limits = { subject: 180, message: 4000 };
const stopwords = new Set('a an and are at be been can could did do does for from had has have how i if in is it its me my of on or our should so that the them there they this to up us was we what when where which who will with would you your hi hello thanks please'.split(' '));

function words(text) {
  return text.toLowerCase().match(/[a-z0-9]+/g) ?? [];
}

function terms(text) {
  return words(text).filter(word => !stopwords.has(word));
}

function buildIndex(records, textFor) {
  const entries = records.map(record => {
    const tokens = terms(textFor(record));
    const frequency = new Map();
    for (const token of tokens) frequency.set(token, (frequency.get(token) ?? 0) + 1);
    return { record, frequency, length: tokens.length };
  });
  const averageLength = entries.reduce((sum, entry) => sum + entry.length, 0) / entries.length;

  return query => {
    const weights = new Map([...new Set(terms(query))].map(token => {
      const count = entries.filter(entry => entry.frequency.has(token)).length;
      return [token, Math.log(1 + (entries.length - count + 0.5) / (count + 0.5))];
    }));
    return entries.map(({ record, frequency, length }) => {
      let score = 0;
      for (const [token, weight] of weights) {
        const count = frequency.get(token) ?? 0;
        score += weight * (count * 2.2) / (count + 1.2 * (0.25 + 0.75 * length / averageLength));
      }
      return { ...record, score: Math.round(score * 100) / 100 };
    }).sort((a, b) => b.score - a.score || a.id.localeCompare(b.id));
  };
}

const searchHelp = buildIndex(articles, item => [item.title, item.keywords, item.summary].join(' '));
const searchHistory = buildIndex(history, item => [item.title, item.message].join(' '));

function topicMatches(query, rankedHelp, rankedHistory) {
  const phrase = ` ${words(query).join(' ')} `;
  return Object.entries(topics).flatMap(([id, topic]) => {
    const matches = topic.signals.filter(signal => phrase.includes(` ${signal} `));
    const hasSpecificMatch = matches.some(match => match.includes(' '));
    const helpScore = rankedHelp.find(record => record.topic === id).score;
    const historyScore = rankedHistory.find(record => record.topic === id).score;
    const supported = matches.includes('stranded') || matches.includes('suppressed') ||
      matches.includes('coupon') || matches.includes('coupons');
    const enoughEvidence = hasSpecificMatch || matches.length >= 2 || (matches.length === 1 && supported);
    if (!enoughEvidence || helpScore < 1.3 || historyScore < 1.0) return [];
    return [{ id, ...topic, strength: helpScore + historyScore, matches }];
  }).sort((a, b) => b.strength - a.strength);
}

export function retrieve(contact) {
  const query = [contact.subject, contact.message].filter(Boolean).join('\n');
  const rankedHelp = searchHelp(query);
  const rankedHistory = searchHistory(query);
  const matches = topicMatches(query, rankedHelp, rankedHistory);
  const selectedTopics = matches.slice(0, 2);
  const sourceGroups = selectedTopics.map(topic => ({
    topic,
    // Keep the procedural sequence defined by the source authors after retrieval.
    articles: rankedHelp.filter(record => record.topic === topic.id).slice(0, 2),
    examples: rankedHistory.filter(record => record.topic === topic.id && record.score > 0).slice(0, 2),
  }));
  const evidence = sourceGroups.flatMap(group => group.articles);
  return {
    sourceGroups,
    articles: evidence,
    examples: sourceGroups.flatMap(group => group.examples),
    needsClarification: evidence.length === 0 || matches.length > selectedTopics.length,
  };
}

const greetings = {
  stranded: 'I can help you check why the FBA units are stranded and what action is available for the affected SKU.',
  inbound: 'Here is how to check the inbound shipment and follow up on any remaining discrepancy.',
  returns: 'You can use the return request in Seller Central to see whether it needs any action from you.',
  listing: 'Here is how to check what is affecting the listing’s visibility.',
  account: 'Here is what to prepare for the identity verification step.',
  coupons: 'Here is how to set up a coupon and review its costs before submitting it.',
};

export function workflowArticles({ topic, articles }) {
  return [...articles].sort((a, b) => {
    if (topic.id === 'returns') return b.id.localeCompare(a.id);
    return a.id.localeCompare(b.id);
  });
}

export function composeDraft(result) {
  if (result.needsClarification) {
    return 'Hello,\n\nThanks for reaching out. Could you share which part of Seller Central you were using, what you were trying to do, and the exact status or error message you saw? If it is relevant, you can also share the affected SKU or shipment ID. Please keep passwords, payment details, and identity documents out of your reply.\n\nBest,\nSeller Support';
  }

  const topExample = result.examples[0]?.reply ?? '';
  const opener = topExample.startsWith('Hello,') ? 'Thanks for the details.' : 'Thanks for reaching out.';
  const blocks = result.sourceGroups.map(group => {
    const { topic } = group;
    const ordered = workflowArticles(group);
    const steps = ordered.flatMap(article => article.steps.map(step => ({ step, id: article.id })));
    return [greetings[topic.id], '', ...steps.map(({ step, id }, index) => `${index + 1}. ${step} [${id}]`)].join('\n');
  });
  return ['Hello,', opener, ...blocks, 'Best,\nSeller Support'].join('\n\n');
}

export function citationIds(draft) {
  return [...new Set([...draft.matchAll(/\[([A-Z]\d{2})\]/g)].map(match => match[1]))];
}

export function copyableDraft(draft) {
  return draft.replace(/ *\[H\d{2}\]/g, '').trim();
}

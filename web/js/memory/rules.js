// Memory rules: building the board and the bot's memory. No interface code.
import { shuffle } from '../namespace/engine.js';

/** Pairs of a deck in one language: [{ deck, a, b, icon }]. */
export function pairsOf(deck, lang) {
  if (deck.twins) return deck.twins.map((icon) => ({ deck: deck.id, icon, a: icon, b: icon }));
  return deck.pairs.map(([a, b, he]) => ({ deck: deck.id, a, b: lang === 'he' && he ? he : b }));
}

/** Picks `count` pairs spread over the decks. No text appears on two pairs ("SSH" is a port and an acronym). */
export function pickPairs(decks, lang, count, rng = Math.random) {
  const piles = shuffle(decks, rng).map((d) => shuffle(pairsOf(d, lang), rng)), used = new Set(), out = [];
  while (out.length < count && piles.some((p) => p.length)) {
    for (const pile of piles) {
      const i = pile.findIndex((p) => !used.has(p.a) && !used.has(p.b));
      if (i < 0) { pile.length = 0; continue; }
      const [pair] = pile.splice(i, 1);
      used.add(pair.a).add(pair.b);
      out.push(pair);
      if (out.length === count) break;
    }
  }
  return out;
}

/** The shuffled cards: [{ pair, deck, icon, text }]. Two cards match when `pair` is equal. */
export const dealCards = (pairs, rng = Math.random) =>
  shuffle(pairs.flatMap((p, pair) => [{ pair, deck: p.deck, icon: p.icon, text: p.a }, { pair, deck: p.deck, icon: p.icon, text: p.b }]), rng);

/** How much of what it sees the bot remembers. */
export const MINDS = { intern: 0.25, senior: 0.6, rockstar: 0.95 };

/** The bot only knows cards that were turned over on the table. */
export function createMind(level, rng = Math.random) {
  const known = new Map();   // card index -> pair
  return {
    see(index, card) { if (rng() < MINDS[level]) known.set(index, card.pair); },
    /** closed: indexes still face down; first: the card it has just turned over, or null. */
    choose(closed, cards, first = null) {
      const pick = (list) => list[Math.floor(rng() * list.length)];
      if (first !== null) {
        const mate = closed.find((i) => i !== first && known.get(i) === cards[first].pair);
        if (mate !== undefined) return mate;
        const fresh = closed.filter((i) => i !== first && !known.has(i));
        return pick(fresh.length ? fresh : closed.filter((i) => i !== first));
      }
      const seen = new Map();
      for (const i of closed) {
        if (!known.has(i)) continue;
        if (seen.has(known.get(i))) return i;
        seen.set(known.get(i), i);
      }
      const fresh = closed.filter((i) => !known.has(i));
      return pick(fresh.length ? fresh : closed);
    },
  };
}

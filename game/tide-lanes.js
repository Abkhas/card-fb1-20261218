// THE DAWN TIDE — three tide lanes. Every suit sails one lane:
// Pier (Anchor/Bell), Harbour (Shell/Gull), Deep (Wave). The rival
// holds one lane each turn, printed on the table; a strike from
// the countering lane deals +2. Pier counters Deep, Deep counters
// Harbour, Harbour counters Pier — lane counterplay the player
// reads before committing, beside the chain arithmetic.
(function (root) {
  'use strict';

  const LANES = [
    { id: 'pier', name: 'PIER', suits: ['anchor', 'bell'], color: '#ffb340', counters: 'deep' },
    { id: 'harbour', name: 'HARBOUR', suits: ['shell', 'gull'], color: '#ff7a59', counters: 'pier' },
    { id: 'deep', name: 'DEEP', suits: ['wave'], color: '#2fd4c4', counters: 'harbour' },
  ];

  function laneOfSuit(suit) {
    return LANES.find(function (l) { return l.suits.indexOf(suit) >= 0; }) || LANES[2];
  }

  function rivalLane(rivalIndex, turn) {
    return LANES[(rivalIndex + turn) % 3];
  }

  function counterBonus(state, card) {
    if (card.kind !== 'strike') return 0;
    const mine = laneOfSuit(card.suit);
    return mine.counters === rivalLane(state.rivalIndex, state.turn).id ? 2 : 0;
  }

  const api = { LANES, laneOfSuit, rivalLane, counterBonus };
  root.SecondTideLanes = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);

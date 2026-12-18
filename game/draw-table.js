// THE DAWN TIDE — the table. Dawn harbour, Mara Venn centre-frame
// holding her NEXT/THEN cards face-up, three tide lanes under the
// chain, giant life counters, one headline decision. Max five
// text blocks; hierarchy over inventory.
(function (root) {
  'use strict';

  const Draw = root.SecondTideDraw;
  const Cards = root.SecondTideCards;
  const Combat = root.SecondTideCombat;
  const Intent = root.SecondTideIntent;
  const Lanes = root.SecondTideLanes;
  const W = 1024, H = 640;

  function backdrop(ctx) {
    const grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, '#2b4a7a'); grad.addColorStop(0.45, '#7a5a8a');
    grad.addColorStop(0.72, '#e88a5a'); grad.addColorStop(1, '#123a5e');
    ctx.fillStyle = grad; ctx.fillRect(0, 0, W, H);
    // Dawn sun + lighthouse beam, the signature object.
    ctx.beginPath(); ctx.arc(512, 300, 120, 0, 7);
    ctx.fillStyle = 'rgba(255,205,110,0.55)'; ctx.fill();
    ctx.beginPath(); ctx.arc(512, 300, 74, 0, 7);
    ctx.fillStyle = 'rgba(255,225,160,0.8)'; ctx.fill();
    ctx.fillStyle = 'rgba(255,240,190,0.20)';
    ctx.beginPath(); ctx.moveTo(74, 150); ctx.lineTo(950, 250); ctx.lineTo(950, 340); ctx.lineTo(74, 210); ctx.closePath(); ctx.fill();
    // Lighthouse left, wet stone pier right.
    ctx.fillStyle = '#f4ead8'; ctx.fillRect(52, 150, 34, 150);
    ctx.fillStyle = '#c7502e'; ctx.fillRect(52, 185, 34, 26); ctx.fillRect(52, 240, 34, 26);
    ctx.fillStyle = '#ffd94d'; ctx.beginPath(); ctx.arc(69, 142, 15, 0, 7); ctx.fill();
    ctx.fillStyle = '#20303a'; ctx.fillRect(44, 118, 50, 12);
    // Gulls.
    ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
    [[210, 110], [300, 84], [740, 96], [830, 130], [660, 70]].forEach(function (g) {
      ctx.beginPath(); ctx.arc(g[0] - 13, g[1], 13, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke();
      ctx.beginPath(); ctx.arc(g[0] + 13, g[1], 13, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke();
    });
    // Water lines.
    ctx.strokeStyle = 'rgba(160,230,255,0.28)'; ctx.lineWidth = 3;
    for (let i = 0; i < 7; i++) {
      ctx.beginPath();
      for (let x = 0; x <= W; x += 32) ctx.lineTo(x, 470 + i * 24 + Math.sin(x / 60 + i) * 5);
      ctx.stroke();
    }
    ctx.strokeStyle = '#ffd94d'; ctx.lineWidth = 4;
    Draw.rr(ctx, 10, 10, W - 20, H - 20, 22); ctx.stroke();
  }

  function panel(ctx, x, y, w, h, fill) {
    Draw.rr(ctx, x + 3, y + 5, w, h, 16); ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fill();
    Draw.rr(ctx, x, y, w, h, 16); ctx.fillStyle = fill || 'rgba(10,24,48,0.88)'; ctx.fill();
    ctx.strokeStyle = 'rgba(255,217,77,0.8)'; ctx.lineWidth = 2; ctx.stroke();
  }

  function portrait(ctx, cx, cy, r, hue) {
    ctx.save();
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.fillStyle = hue; ctx.fill(); ctx.clip();
    ctx.fillStyle = '#f2c79b'; ctx.beginPath(); ctx.arc(cx, cy + r * 0.12, r * 0.62, 0, 7); ctx.fill();
    ctx.fillStyle = '#274b63';
    ctx.beginPath(); ctx.ellipse(cx, cy - r * 0.42, r * 0.95, r * 0.34, 0, Math.PI, 0); ctx.fill();
    ctx.fillRect(cx - r * 0.98, cy - r * 0.46, r * 1.96, r * 0.16);
    ctx.fillStyle = '#ffd94d'; ctx.fillRect(cx - r * 0.98, cy - r * 0.34, r * 1.96, r * 0.09);
    ctx.fillStyle = '#20303a';
    ctx.beginPath(); ctx.arc(cx - r * 0.24, cy + r * 0.05, r * 0.07, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.arc(cx + r * 0.24, cy + r * 0.05, r * 0.07, 0, 7); ctx.fill();
    ctx.strokeStyle = '#20303a'; ctx.lineWidth = Math.max(2, r * 0.06); ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(cx, cy + r * 0.28, r * 0.30, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
    ctx.fillStyle = '#c7502e';
    ctx.beginPath(); ctx.ellipse(cx, cy + r * 0.86, r * 0.72, r * 0.30, 0, 0, 7); ctx.fill();
    ctx.restore();
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7);
    ctx.lineWidth = 5; ctx.strokeStyle = '#ffd94d'; ctx.stroke();
  }

  function hpBar(ctx, x, y, w, hp, max, color) {
    Draw.rr(ctx, x, y, w, 16, 8); ctx.fillStyle = 'rgba(255,255,255,0.2)'; ctx.fill();
    const frac = Math.max(0, Math.min(1, hp / max));
    if (frac > 0) { Draw.rr(ctx, x, y, Math.max(16, w * frac), 16, 8); ctx.fillStyle = color; ctx.fill(); }
  }

  function intentCard(ctx, x, y, label, text, fill) {
    Draw.rr(ctx, x + 3, y + 5, 150, 104, 14); ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fill();
    Draw.rr(ctx, x, y, 150, 104, 14); ctx.fillStyle = fill; ctx.fill();
    ctx.strokeStyle = '#ffd94d'; ctx.lineWidth = 3; ctx.stroke();
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = '#ffe9a8'; ctx.font = 'bold 17px Georgia, serif';
    ctx.fillText(label, x + 75, y + 22);
    ctx.fillStyle = '#fff'; ctx.font = 'bold 25px Georgia, serif';
    const words = text.split(' ');
    ctx.fillText(words.slice(0, 2).join(' '), x + 75, y + 56);
    ctx.font = 'bold 20px Georgia, serif';
    ctx.fillText(words.slice(2).join(' '), x + 75, y + 84);
  }

  function drawTable(ctx, state, campaign, hover) {
    backdrop(ctx);
    const rival = state.rival;
    const pair = Intent.intentPair(state.rivalIndex, state.turn);
    const bait = pair.next.kind === 'bait';
    const rLane = Lanes.rivalLane(state.rivalIndex, state.turn);

    // Headline decision + number + loss, one line, top.
    panel(ctx, 72, 18, 880, 52, 'rgba(70,16,16,0.92)');
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = '#fff'; ctx.font = 'bold 24px Georgia, serif';
    ctx.fillText(bait
      ? 'FLIP FLOW→EBB — OR HER BAIT HALVES YOU, THEN HITS ' + pair.then.amount
      : 'CHAIN THE LANES — OR EAT ' + Intent.intentShort(pair.next), 512, 45);

    // Mara centre-frame, large, holding NEXT/THEN face-up.
    portrait(ctx, 512, 138, 58, rival.hue);
    ctx.fillStyle = '#fff'; ctx.font = 'bold 26px Georgia, serif';
    ctx.fillText(rival.name, 512, 212);
    intentCard(ctx, 268, 92, 'NEXT', Intent.intentShort(pair.next) + (bait ? ' WARD' : ''), bait ? '#8a2424' : '#24365e');
    intentCard(ctx, 606, 92, 'THEN', Intent.intentShort(pair.then), '#24365e');
    ctx.strokeStyle = '#ffd94d'; ctx.lineWidth = 4; ctx.setLineDash([9, 7]);
    ctx.beginPath(); ctx.moveTo(681, 196); ctx.quadraticCurveTo(640, 300, 560, 430); ctx.stroke();
    ctx.setLineDash([]);
    panel(ctx, 402, 224, 220, 30, 'rgba(10,24,48,0.92)'); ctx.fillStyle = '#ffe9a8'; ctx.font = 'bold 18px Georgia, serif'; ctx.fillText('counter: WARD / FLIP', 512, 240);

    // Giant counters left/right.
    ctx.textAlign = 'center';
    ctx.fillStyle = '#ff8a66'; ctx.font = 'bold 64px Georgia, serif';
    ctx.fillText(String(state.rivalHp), 150, 140);
    ctx.fillStyle = '#fff'; ctx.font = 'bold 18px Georgia, serif';
    ctx.fillText('HER LIFE', 150, 182);
    hpBar(ctx, 90, 196, 120, state.rivalHp, state.rivalMax, '#ff7a59');
    ctx.fillStyle = '#7df0ff'; ctx.font = 'bold 64px Georgia, serif';
    ctx.fillText(String(state.playerHp), 874, 140);
    ctx.fillStyle = '#fff'; ctx.font = 'bold 18px Georgia, serif';
    ctx.fillText('YOUR LIFE', 874, 182);
    hpBar(ctx, 814, 196, 120, state.playerHp, state.playerMax, '#00c2d1');

    // Three tide lanes with counter rules.
    Lanes.LANES.forEach(function (lane, i) {
      const x = 212 + i * 204;
      const held = lane.id === rLane.id;
      panel(ctx, x, 254, 192, 44, held ? 'rgba(138,36,36,0.92)' : 'rgba(10,24,48,0.85)');
      ctx.fillStyle = lane.color; ctx.font = 'bold 20px Georgia, serif';
      ctx.fillText(lane.name + (held ? ' · HERS' : ''), x + 96, 270);
      ctx.fillStyle = '#fff'; ctx.font = 'bold 15px Georgia, serif';
      ctx.fillText('counters ' + lane.counters.toUpperCase() + ' +2', x + 96, 290);
    });

    // Chain cards + printed arithmetic.
    if (state.played.length) {
      const shown = state.played.slice(-3);
      const totalW = shown.length * 118 - 10;
      shown.forEach(function (card, i) {
        Draw.drawCard(ctx, card, 512 - totalW / 2 + i * 118, 302, 108, 138,
          { tide: state.tide, chained: i > 0 });
      });
      const parts = shown.map(function (c) { return Cards.tideValue(c, state.tide); });
      const sum = parts.reduce(function (a, b) { return a + b; }, 0) + (shown.length - 1) * 3;
      Draw.rr(ctx, 512 - 190, 442, 380, 32, 16); ctx.fillStyle = '#ffd94d'; ctx.fill();
      ctx.fillStyle = '#3a2a04'; ctx.font = 'bold 20px Georgia, serif';
      ctx.fillText(parts.join(' + ') + ' + CHAIN +' + (shown.length - 1) * 3 + ' = ' + sum, 512, 459);
    }

    // Priced options + counts, compact left.
    ctx.textAlign = 'left'; ctx.fillStyle = '#fff'; ctx.font = 'bold 17px Georgia, serif';
    ctx.fillText('1 STRIKE · 2 WARD · 3 FLIP 1⚡', 36, 330);
    ctx.fillText('refuse = THEN hits ' + pair.then.amount, 36, 356);
    ctx.fillText('deck ' + state.drawPile.length + ' · discard ' + state.discard.length, 36, 396);
    ctx.fillText('SCORE ' + (campaign.score + state.score).toLocaleString('en-US'), 36, 422);
    ctx.fillText('RIVAL ' + (state.rivalIndex + 1) + '/12 · TURN ' + state.turn, 36, 448);

    // Hand big, one lifted.
    const hand = state.hand;
    const cardW = 112, cardH = 150, startX = 228;
    hand.forEach(function (card, i) {
      Draw.drawCard(ctx, card, startX + i * (cardW + 6), 478, cardW, cardH, {
        tide: state.tide, chained: Combat.chainsWith(state, card),
        dim: card.cost > state.energy, lift: hover === i ? 8 : 0,
      });
    });
    ctx.textAlign = 'left'; ctx.fillStyle = '#fff'; ctx.font = 'bold 19px Georgia, serif';
    ctx.fillText('ENERGY ' + state.energy + '/3  WARD ' + state.playerWard, 36, 540);
    ctx.fillText(state.tide.toUpperCase() + ' tide live', 36, 570);

    const buttons = [
      { id: 'flip', x: 826, y: 478, w: 172, h: 52, label: '⇅ FLIP · 1⚡', fill: '#5b3a9a' },
      { id: 'end', x: 826, y: 542, w: 172, h: 62, label: 'END TURN', fill: '#c7502e' },
    ];
    buttons.forEach(function (b) {
      Draw.rr(ctx, b.x + 3, b.y + 5, b.w, b.h, 16); ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fill();
      Draw.rr(ctx, b.x, b.y, b.w, b.h, 16); ctx.fillStyle = b.fill; ctx.fill();
      ctx.strokeStyle = '#ffd94d'; ctx.lineWidth = 2.5; ctx.stroke();
      ctx.fillStyle = '#fff'; ctx.font = 'bold 21px Georgia, serif'; ctx.textAlign = 'center';
      ctx.fillText(b.label, b.x + b.w / 2, b.y + b.h / 2 + 1);
    });
    return { handStartX: startX, cardW: cardW, cardH: cardH, handY: 478, buttons: buttons };
  }

  const api = { W, H, backdrop, panel, portrait, hpBar, drawTable };
  root.SecondTideTable = api;
})(typeof window !== 'undefined' ? window : globalThis);

// Soto Senja: The Last Bowl — hud.js
// One job: everything the player reads — title, clock, objective, depth
// line, inventory strip, dialogue box, jar panel, labels and the cursor.
// It also publishes this frame's clickable rects for input.js.
(function () {
  var S = window.Soto;

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function wrapText(ctx, text, maxW) {
    var words = text.split(' ');
    var lines = [];
    var line = '';
    for (var i = 0; i < words.length; i++) {
      var test = line ? line + ' ' + words[i] : words[i];
      if (ctx.measureText(test).width > maxW && line) {
        lines.push(line);
        line = words[i];
      } else {
        line = test;
      }
    }
    if (line) lines.push(line);
    return lines;
  }

  function panel(ctx, x, y, w, h) {
    ctx.fillStyle = 'rgba(24, 14, 18, 0.92)';
    roundRect(ctx, x, y, w, h, 10);
    ctx.fill();
    ctx.strokeStyle = '#c9973f';
    ctx.lineWidth = 2;
    roundRect(ctx, x, y, w, h, 10);
    ctx.stroke();
  }

  // Small painted icons for the inventory strip.
  function drawItemIcon(ctx, id, x, y) {
    ctx.save();
    ctx.translate(x, y);
    if (id === 'ladle') {
      ctx.strokeStyle = '#8a6a3f';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(0, -14);
      ctx.lineTo(0, 8);
      ctx.stroke();
      ctx.fillStyle = '#c9973f';
      ctx.beginPath();
      ctx.ellipse(0, 12, 11, 6, 0, 0, Math.PI * 2);
      ctx.fill();
    } else if (id === 'note') {
      ctx.fillStyle = '#f3e2c2';
      ctx.fillRect(-11, -14, 22, 28);
      ctx.strokeStyle = '#7a5a3a';
      ctx.lineWidth = 1.5;
      for (var i = -8; i <= 4; i += 6) {
        ctx.beginPath();
        ctx.moveTo(-7, i);
        ctx.lineTo(7, i);
        ctx.stroke();
      }
    } else if (id === 'fish') {
      ctx.fillStyle = '#c8ccd4';
      ctx.beginPath();
      ctx.ellipse(0, 0, 14, 6, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(13, 0);
      ctx.lineTo(21, -6);
      ctx.lineTo(21, 6);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#241428';
      ctx.beginPath();
      ctx.arc(-8, -1, 1.5, 0, Math.PI * 2);
      ctx.fill();
    } else if (id === 'key') {
      ctx.strokeStyle = '#d8b45a';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(-6, -6, 7, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(14, 14);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(9, 9);
      ctx.lineTo(14, 4);
      ctx.stroke();
    } else if (id === 'spice') {
      ctx.fillStyle = '#3d6b9e';
      ctx.fillRect(-9, -8, 18, 22);
      ctx.fillStyle = '#d8b45a';
      ctx.fillRect(-9, -12, 18, 5);
      ctx.fillStyle = '#9ec8f0';
      ctx.beginPath();
      ctx.arc(0, 3, 4, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawTitleBar(ctx) {
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.shadowColor = 'rgba(0, 0, 0, 0.7)';
    ctx.shadowBlur = 6;
    ctx.fillStyle = '#f3e2c2';
    ctx.font = 'bold 24px Georgia, serif';
    ctx.fillText('Soto Senja — The Last Bowl', 24, 34);
    ctx.shadowBlur = 0;
    ctx.fillStyle = '#ffd682';
    ctx.font = 'italic 15px Georgia, serif';
    ctx.fillText(S.objective, 24, 60);
    // Clock and steps, top right.
    ctx.textAlign = 'right';
    ctx.textAlign = 'right';
    ctx.fillStyle = '#f3e2c2';
    ctx.font = 'bold 18px Georgia, serif';
    ctx.fillText(S.clockText() + '  ·  ' + S.steps + ' steps', 1256, 34);
    ctx.textAlign = 'left';
    // Mute button.
    var mute = { x: 1212, y: 48, w: 44, h: 26 };
    panel(ctx, mute.x, mute.y, mute.w, mute.h);
    ctx.fillStyle = S.muted ? '#8a7a5a' : '#ffd682';
    ctx.font = 'bold 15px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(S.muted ? 'muted' : 'sound', mute.x + 22, mute.y + 14);
    ctx.textBaseline = 'alphabetic';
    ctx.textAlign = 'left';
    S.uiHit.mute = mute;
  }

  function drawInventory(ctx) {
    ctx.fillStyle = 'rgba(24, 14, 18, 0.85)';
    ctx.fillRect(0, 648, S.W, 72);
    ctx.fillStyle = '#c9973f';
    ctx.fillRect(0, 648, S.W, 2);
    ctx.fillStyle = '#f3e2c2';
    ctx.font = 'bold 13px Georgia, serif';
    ctx.fillText('INVENTORY', 24, 668);
    // The depth line lives on the empty right end of the strip, where
    // nothing walks and no lantern hangs over it.
    ctx.fillStyle = '#c9973f';
    ctx.textAlign = 'right';
    ctx.fillText('3 CLUES  ·  2 ITEMS  ·  1 BOWL', 1256, 672);
    ctx.textAlign = 'left';
    var slots = [];
    for (var i = 0; i < S.inventory.length; i++) {
      var id = S.inventory[i];
      var x = 130 + i * 260;
      var y = 656;
      panel(ctx, x, y, 240, 56);
      drawItemIcon(ctx, id, x + 28, y + 28);
      ctx.fillStyle = '#f3e2c2';
      ctx.font = 'bold 15px Georgia, serif';
      ctx.fillText(S.ITEMS[id].name, x + 52, y + 24);
      ctx.fillStyle = '#c9b896';
      ctx.font = '12px Georgia, serif';
      ctx.fillText(S.ITEMS[id].blurb, x + 52, y + 44);
      slots.push({ id: id, x: x, y: y, w: 240, h: 56 });
    }
    S.uiHit.slots = slots;
  }

  function drawDialogue(ctx) {
    var d = S.dialogue;
    if (!d) return;
    // Bottom-anchored above the inventory strip, narrow enough that the
    // pot, Sari and the chest stay visible beside it, and Rani — who
    // stands to the right of it — stays visible too.
    var x = 200;
    var w = 640;
    ctx.font = '16px Georgia, serif';
    var lines = wrapText(ctx, d.text, w - 48);
    var choiceH = 34;
    var h = 78 + lines.length * 22 + d.choices.length * (choiceH + 8);
    var y = 640 - h;
    if (y < 150) y = 150;
    panel(ctx, x, y, w, h);
    ctx.fillStyle = '#ffd682';
    ctx.font = 'bold 15px Georgia, serif';
    ctx.fillText(d.speaker, x + 24, y + 28);
    ctx.fillStyle = '#f3e2c2';
    ctx.font = '16px Georgia, serif';
    for (var i = 0; i < lines.length; i++) {
      ctx.fillText(lines[i], x + 24, y + 56 + i * 22);
    }
    var choices = [];
    var cy = y + 56 + lines.length * 22 + 10;
    for (var j = 0; j < d.choices.length; j++) {
      var c = d.choices[j];
      ctx.fillStyle = 'rgba(201, 151, 63, 0.2)';
      roundRect(ctx, x + 24, cy, w - 48, choiceH, 6);
      ctx.fill();
      ctx.strokeStyle = '#c9973f';
      ctx.lineWidth = 1;
      roundRect(ctx, x + 24, cy, w - 48, choiceH, 6);
      ctx.stroke();
      ctx.fillStyle = '#ffe9b0';
      ctx.font = '15px Georgia, serif';
      ctx.fillText((j + 1) + '. ' + c.label, x + 36, cy + 22);
      choices.push({ x: x + 24, y: cy, w: w - 48, h: choiceH, run: c.run });
      cy += choiceH + 8;
    }
    S.uiHit.choices = choices;
  }

  function drawJars(ctx) {
    if (!S.jarsOpen || S.dialogue) return;
    panel(ctx, 360, 170, 560, 280);
    ctx.fillStyle = '#ffd682';
    ctx.font = 'bold 17px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('Three jars sleep in the chest.', 640, 202);
    ctx.fillStyle = '#f3e2c2';
    ctx.font = 'italic 15px Georgia, serif';
    ctx.fillText('“...the spice that smells of rain...”', 640, 228);
    ctx.textAlign = 'left';
    var jars = [
      { color: 'blue', name: 'RAIN', fill: '#3d6b9e', glow: '#9ec8f0', x: 405 },
      { color: 'red', name: 'EMBER', fill: '#9e3d3d', glow: '#f0a08a', x: 575 },
      { color: 'green', name: 'GARDEN', fill: '#3d7a4a', glow: '#a8d8a0', x: 745 },
    ];
    var out = [];
    for (var i = 0; i < jars.length; i++) {
      var j = jars[i];
      var jx = j.x;
      var jy = 270;
      ctx.fillStyle = j.fill;
      roundRect(ctx, jx, jy, 90, 120, 12);
      ctx.fill();
      ctx.fillStyle = '#d8b45a';
      ctx.fillRect(jx - 4, jy - 12, 98, 16);
      ctx.fillStyle = j.glow;
      ctx.beginPath();
      ctx.arc(jx + 45, jy + 60, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#f3e2c2';
      ctx.font = 'bold 16px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText(j.name, jx + 45, jy + 150);
      ctx.textAlign = 'left';
      out.push({ color: j.color, x: jx - 4, y: jy - 12, w: 98, h: 132 });
    }
    S.uiHit.jars = out;
  }

  function drawLabels(ctx) {
    var hover = S.mouse.hover;
    for (var i = 0; i < S.HOTSPOTS.length; i++) {
      var h = S.HOTSPOTS[i];
      if (!S.showAllLabels && hover !== h.id) continue;
      ctx.font = 'bold 14px Georgia, serif';
      var tw = ctx.measureText(h.name).width + 24;
      var cx = h.x + h.w / 2 - tw / 2;
      var cy = h.y - 30;
      if (cy < 90) cy = h.y + h.h + 8;
      ctx.fillStyle = 'rgba(24, 14, 18, 0.9)';
      roundRect(ctx, cx, cy, tw, 24, 6);
      ctx.fill();
      ctx.strokeStyle = '#c9973f';
      ctx.lineWidth = 1;
      roundRect(ctx, cx, cy, tw, 24, 6);
      ctx.stroke();
      ctx.fillStyle = '#ffd682';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(h.name, cx + tw / 2, cy + 13);
      ctx.textBaseline = 'alphabetic';
      ctx.textAlign = 'left';
    }
  }

  function drawCursor(ctx) {
    var m = S.mouse;
    var verb = 'walk';
    if (S.uiHit.mute && m.x >= S.uiHit.mute.x && m.x <= S.uiHit.mute.x + S.uiHit.mute.w && m.y >= S.uiHit.mute.y && m.y <= S.uiHit.mute.y + S.uiHit.mute.h) verb = 'walk';
    if (S.dialogue) verb = 'talk';
    else if (S.jarsOpen && S.uiHit.jars) verb = 'use';
    else if (m.hover) {
      for (var i = 0; i < S.HOTSPOTS.length; i++) {
        if (S.HOTSPOTS[i].id === m.hover) verb = S.HOTSPOTS[i].verb;
      }
    }
    var x = m.x;
    var y = m.y;
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = '#ffd682';
    ctx.strokeStyle = '#2b1a12';
    ctx.lineWidth = 2;
    if (verb === 'look') {
      ctx.beginPath();
      ctx.ellipse(0, 0, 12, 7, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#2b1a12';
      ctx.beginPath();
      ctx.arc(0, 0, 3.5, 0, Math.PI * 2);
      ctx.fill();
    } else if (verb === 'talk') {
      roundRect(ctx, -12, -12, 24, 16, 6);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-6, 4);
      ctx.lineTo(-9, 12);
      ctx.lineTo(0, 4);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#2b1a12';
      ctx.beginPath();
      ctx.arc(-5, -4, 1.6, 0, Math.PI * 2);
      ctx.arc(0, -4, 1.6, 0, Math.PI * 2);
      ctx.arc(5, -4, 1.6, 0, Math.PI * 2);
      ctx.fill();
    } else if (verb === 'use') {
      ctx.beginPath();
      ctx.arc(0, -2, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillRect(-2, 4, 4, 12);
      ctx.fillRect(2, 4, 4, 9);
      ctx.fillRect(6, 4, 4, 7);
    } else {
      ctx.beginPath();
      ctx.moveTo(0, -12);
      ctx.lineTo(9, 6);
      ctx.lineTo(3, 6);
      ctx.lineTo(6, 14);
      ctx.lineTo(1, 14);
      ctx.lineTo(-2, 6);
      ctx.lineTo(-8, 6);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();
  }

  S.drawHud = function (ctx) {
    S.uiHit = { choices: [], jars: [], slots: [], mute: null };
    drawTitleBar(ctx);
    drawLabels(ctx);
    drawJars(ctx);
    drawDialogue(ctx);
    drawInventory(ctx);
    drawCursor(ctx);
  };
})();

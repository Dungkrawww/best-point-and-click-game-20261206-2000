// Soto Senja: The Last Bowl — scene.js
// One job: paint the night market — sky, lanterns, stall, pot, chest.
// Everything is procedural canvas: gradients, shapes, glow. No images.
(function () {
  var S = window.Soto;

  // A pure hash of an index: the same particle, the same place, every run.
  function frac(i, salt) {
    var h = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453;
    return h - Math.floor(h);
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function drawSky(ctx) {
    var g = ctx.createLinearGradient(0, 0, 0, 330);
    g.addColorStop(0, '#2b1e4e');
    g.addColorStop(0.45, '#7a3b5e');
    g.addColorStop(0.75, '#c65f3c');
    g.addColorStop(1, '#e08a4a');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, S.W, 330);

    // Low sun, half sunk behind the rooftops.
    var sun = ctx.createRadialGradient(1010, 195, 8, 1010, 195, 120);
    sun.addColorStop(0, 'rgba(255, 214, 130, 0.95)');
    sun.addColorStop(0.35, 'rgba(255, 166, 88, 0.55)');
    sun.addColorStop(1, 'rgba(255, 166, 88, 0)');
    ctx.fillStyle = sun;
    ctx.fillRect(880, 65, 260, 260);
    ctx.fillStyle = '#ffd682';
    ctx.beginPath();
    ctx.arc(1010, 195, 34, 0, Math.PI * 2);
    ctx.fill();

    // A few early stars, faint against the dusk.
    ctx.fillStyle = 'rgba(255, 244, 214, 0.8)';
    var stars = [[90, 40], [210, 90], [430, 30], [620, 70], [820, 36], [1160, 80], [60, 140], [350, 120]];
    for (var i = 0; i < stars.length; i++) {
      ctx.fillRect(stars[i][0], stars[i][1], 2, 2);
    }
  }

  function drawRooftops(ctx) {
    ctx.fillStyle = '#241428';
    ctx.beginPath();
    ctx.moveTo(0, 330);
    ctx.lineTo(0, 292);
    ctx.lineTo(120, 292);
    ctx.lineTo(170, 258);
    ctx.lineTo(230, 292);
    ctx.lineTo(360, 292);
    ctx.lineTo(420, 262);
    ctx.lineTo(500, 292);
    ctx.lineTo(640, 292);
    ctx.lineTo(700, 266);
    ctx.lineTo(790, 292);
    ctx.lineTo(930, 292);
    ctx.lineTo(990, 260);
    ctx.lineTo(1080, 292);
    ctx.lineTo(1200, 292);
    ctx.lineTo(1280, 292);
    ctx.lineTo(1280, 330);
    ctx.closePath();
    ctx.fill();
    // Lit windows in the far houses.
    ctx.fillStyle = 'rgba(255, 190, 110, 0.85)';
    var wins = [[150, 300], [390, 300], [660, 300], [960, 300], [1140, 300]];
    for (var i = 0; i < wins.length; i++) ctx.fillRect(wins[i][0], wins[i][1], 10, 12);
  }

  function drawLanterns(ctx, bright) {
    // The string starts past the title block, so the wire never crosses
    // the title, the objective or any text.
    var spots = [420, 600, 780, 960, 1130];
    ctx.strokeStyle = 'rgba(40, 20, 26, 0.9)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(380, 30);
    ctx.quadraticCurveTo(800, 100, 1220, 30);
    ctx.stroke();
    for (var i = 0; i < spots.length; i++) {
      var x = spots[i];
      var y = 48 + Math.sin(((x - 380) / 840) * Math.PI) * 32;
      var flick = 0.85 + 0.15 * Math.sin(S.simTime * 2 + i * 1.7);
      var glowR = (bright ? 95 : 55) * flick;
      var g = ctx.createRadialGradient(x, y, 4, x, y, glowR);
      g.addColorStop(0, 'rgba(255, 190, 100, ' + (bright ? 0.85 : 0.55) + ')');
      g.addColorStop(1, 'rgba(255, 150, 60, 0)');
      ctx.fillStyle = g;
      ctx.fillRect(x - glowR, y - glowR, glowR * 2, glowR * 2);
      // Paper lantern: round, ribbed, warm red.
      ctx.fillStyle = '#d94f3d';
      ctx.beginPath();
      ctx.ellipse(x, y + 8, 20, 24, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#f2a541';
      ctx.fillRect(x - 20, y + 2, 40, 3);
      ctx.fillRect(x - 20, y + 14, 40, 3);
      ctx.fillStyle = '#7a2a1e';
      ctx.fillRect(x - 6, y - 18, 12, 5);
      ctx.fillRect(x - 6, y + 30, 12, 5);
    }
  }

  function drawFloor(ctx) {
    var g = ctx.createLinearGradient(0, 560, 0, 720);
    g.addColorStop(0, '#4a2c22');
    g.addColorStop(1, '#241410');
    ctx.fillStyle = g;
    ctx.fillRect(0, 560, S.W, 160);
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.25)';
    ctx.lineWidth = 2;
    for (var y = 590; y < 720; y += 32) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(S.W, y);
      ctx.stroke();
    }
    // Warm pool of light under the stall.
    var pool = ctx.createRadialGradient(640, 620, 40, 640, 620, 620);
    pool.addColorStop(0, 'rgba(255, 170, 90, 0.14)');
    pool.addColorStop(1, 'rgba(255, 170, 90, 0)');
    ctx.fillStyle = pool;
    ctx.fillRect(0, 560, S.W, 160);
  }

  function drawStall(ctx) {
    // Awning: warm red and cream stripes, the stall's roof.
    for (var i = 0; i < 12; i++) {
      ctx.fillStyle = i % 2 === 0 ? '#b23a2e' : '#f3e2c2';
      ctx.fillRect(60 + i * 100, 118, 100, 46);
    }
    ctx.fillStyle = 'rgba(0, 0, 0, 0.18)';
    ctx.fillRect(60, 156, 1200, 8);
    // Hanging sign.
    ctx.fillStyle = '#2b1a12';
    roundRect(ctx, 520, 168, 240, 44, 8);
    ctx.fill();
    ctx.strokeStyle = '#f2a541';
    ctx.lineWidth = 2;
    roundRect(ctx, 520, 168, 240, 44, 8);
    ctx.stroke();
    ctx.fillStyle = '#ffd682';
    ctx.font = 'bold 24px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('SOTO  SENJA', 640, 191);
    // Posts.
    ctx.fillStyle = '#5a3a24';
    ctx.fillRect(84, 164, 14, 310);
    ctx.fillRect(1182, 164, 14, 310);
    // Counter: the long wooden bar the whole scene leans on.
    var wood = ctx.createLinearGradient(0, 470, 0, 640);
    wood.addColorStop(0, '#8a5a34');
    wood.addColorStop(1, '#5e3a20');
    ctx.fillStyle = wood;
    ctx.fillRect(90, 470, 1100, 170);
    ctx.fillStyle = '#a9743f';
    ctx.fillRect(90, 470, 1100, 14);
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.3)';
    ctx.lineWidth = 2;
    for (var x = 190; x < 1190; x += 100) {
      ctx.beginPath();
      ctx.moveTo(x, 484);
      ctx.lineTo(x, 640);
      ctx.stroke();
    }
    // Bowls and a ladle resting on the counter.
    ctx.fillStyle = '#e8d9b0';
    ctx.beginPath();
    ctx.ellipse(560, 478, 26, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(880, 478, 26, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#3f6b4f';
    ctx.fillRect(1080, 452, 60, 18);
  }

  function drawPot(ctx) {
    var cx = 330;
    var top = 372;
    // The pot is the focal point: a halo of warm light behind it.
    var halo = ctx.createRadialGradient(cx, top, 10, cx, top, 150);
    halo.addColorStop(0, 'rgba(255, 170, 80, 0.5)');
    halo.addColorStop(1, 'rgba(255, 170, 80, 0)');
    ctx.fillStyle = halo;
    ctx.fillRect(cx - 150, top - 150, 300, 300);
    // Stove.
    ctx.fillStyle = '#33241e';
    roundRect(ctx, cx - 78, 452, 156, 26, 6);
    ctx.fill();
    // Fire glow under the pot.
    var fire = ctx.createRadialGradient(cx, 452, 4, cx, 452, 60);
    fire.addColorStop(0, 'rgba(255, 140, 50, 0.9)');
    fire.addColorStop(1, 'rgba(255, 140, 50, 0)');
    ctx.fillStyle = fire;
    ctx.fillRect(cx - 60, 392, 120, 120);
    // Pot body: big, dark, brass-banded.
    ctx.fillStyle = '#2e2a30';
    ctx.beginPath();
    ctx.moveTo(cx - 84, top);
    ctx.quadraticCurveTo(cx - 92, 420, cx - 70, 452);
    ctx.lineTo(cx + 70, 452);
    ctx.quadraticCurveTo(cx + 92, 420, cx + 84, top);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#c9973f';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(cx - 84, top);
    ctx.lineTo(cx + 84, top);
    ctx.stroke();
    // Broth: glowing amber, or flat and empty before the spice.
    if (S.flags.gotSpice || S.flags.served) {
      var broth = ctx.createRadialGradient(cx, top, 4, cx, top, 78);
      broth.addColorStop(0, '#ffd98a');
      broth.addColorStop(1, '#e08a3c');
      ctx.fillStyle = broth;
    } else {
      ctx.fillStyle = '#4a3430';
    }
    ctx.beginPath();
    ctx.ellipse(cx, top, 80, 14, 0, 0, Math.PI * 2);
    ctx.fill();
    // Lid resting on the counter beside the pot, not floating in the air.
    ctx.fillStyle = '#3a333c';
    ctx.beginPath();
    ctx.ellipse(cx + 128, 462, 32, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#c9973f';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(cx + 128, 462, 32, 8, 0, 0, Math.PI * 2);
    ctx.stroke();
  }

  function drawChest(ctx) {
    var x = 920;
    var y = 566;
    var open = S.flags.chestOpen;
    // Chest body.
    ctx.fillStyle = '#6b4423';
    roundRect(ctx, x, y, 130, 74, 8);
    ctx.fill();
    ctx.fillStyle = '#54331a';
    ctx.fillRect(x, y + 30, 130, 8);
    // Metal bands.
    ctx.fillStyle = '#8a7a5a';
    ctx.fillRect(x + 14, y, 10, 74);
    ctx.fillRect(x + 106, y, 10, 74);
    if (open) {
      // Lid swung open, jars glowing inside.
      ctx.fillStyle = '#7d4f28';
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + 20, y - 46);
      ctx.lineTo(x + 130, y - 46);
      ctx.lineTo(x + 130, y);
      ctx.closePath();
      ctx.fill();
      var glow = ctx.createRadialGradient(x + 65, y + 10, 4, x + 65, y + 10, 70);
      glow.addColorStop(0, 'rgba(150, 200, 255, 0.7)');
      glow.addColorStop(1, 'rgba(150, 200, 255, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(x - 5, y - 60, 140, 140);
      ctx.fillStyle = '#3d6b9e';
      ctx.fillRect(x + 22, y + 8, 24, 26);
      ctx.fillStyle = '#9e3d3d';
      ctx.fillRect(x + 53, y + 8, 24, 26);
      ctx.fillStyle = '#3d7a4a';
      ctx.fillRect(x + 84, y + 8, 24, 26);
    } else {
      // Lid shut, padlock on.
      ctx.fillStyle = '#7d4f28';
      roundRect(ctx, x - 4, y - 16, 138, 22, 8);
      ctx.fill();
      ctx.fillStyle = '#d8b45a';
      ctx.beginPath();
      ctx.arc(x + 65, y + 8, 13, Math.PI, 0);
      ctx.stroke();
      ctx.lineWidth = 4;
      roundRect(ctx, x + 53, y + 6, 24, 22, 4);
      ctx.fill();
      ctx.fillStyle = '#7a5a1e';
      ctx.beginPath();
      ctx.arc(x + 65, y + 17, 3, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function drawCratesAndFish(ctx) {
    // Crate the Cat sits on, far left.
    ctx.fillStyle = '#6b4a2a';
    ctx.fillRect(96, 500, 110, 60);
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.35)';
    ctx.lineWidth = 2;
    ctx.strokeRect(96, 500, 110, 60);
    ctx.beginPath();
    ctx.moveTo(96, 500);
    ctx.lineTo(206, 560);
    ctx.moveTo(206, 500);
    ctx.lineTo(96, 560);
    ctx.stroke();
    // Fish board at Bapak Dar's edge, far right.
    ctx.fillStyle = '#7a5a38';
    ctx.fillRect(1120, 452, 130, 18);
    ctx.fillStyle = '#c8ccd4';
    for (var i = 0; i < 3; i++) {
      var fx = 1140 + i * 34;
      ctx.beginPath();
      ctx.ellipse(fx, 460, 14, 6, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(fx + 13, 460);
      ctx.lineTo(fx + 22, 454);
      ctx.lineTo(fx + 22, 466);
      ctx.closePath();
      ctx.fill();
    }
  }

  function drawSteam(ctx) {
    var cx = 330;
    var top = 368;
    var strong = (S.flags.gotSpice || S.flags.served) ? 1.7 : 1;
    var count = S.flags.served ? 18 : 13;
    for (var i = 0; i < count; i++) {
      var speed = 0.22 + frac(i, 2) * 0.3;
      var rise = ((S.simTime * speed + frac(i, 3)) % 1);
      var px = cx + (frac(i, 1) - 0.5) * 76 + Math.sin(S.simTime * 1.4 + i) * 8 * rise;
      var py = top - rise * 150;
      var r = (5 + rise * 24) * strong * 0.8;
      var a = (1 - rise) * 0.32 * strong;
      if (a <= 0.01) continue;
      var g = ctx.createRadialGradient(px, py, 1, px, py, r);
      g.addColorStop(0, 'rgba(255, 240, 220, ' + a + ')');
      g.addColorStop(1, 'rgba(255, 240, 220, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(px, py, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // The whole scene, back to front. Characters and HUD draw on top.
  S.drawScene = function (ctx) {
    drawSky(ctx);
    drawRooftops(ctx);
    drawFloor(ctx);
    drawStall(ctx);
    drawPot(ctx);
    drawChest(ctx);
    drawCratesAndFish(ctx);
    drawLanterns(ctx, S.flags.served);
    drawSteam(ctx);
  };

  // Hotspot hit areas, in scene order. Used by input.js and the HUD.
  S.HOTSPOTS = [
    { id: 'pot', name: 'The Great Pot', verb: 'use', x: 226, y: 300, w: 208, h: 170, standX: 330 },
    { id: 'sari', name: 'Grandma Sari', verb: 'talk', x: 640, y: 280, w: 130, h: 190, standX: 880 },
    { id: 'chest', name: 'The Spice Chest', verb: 'use', x: 906, y: 520, w: 158, h: 130, standX: 985 },
    { id: 'cat', name: 'The Cat', verb: 'talk', x: 96, y: 420, w: 120, h: 90, standX: 210 },
    { id: 'dar', name: 'Bapak Dar', verb: 'talk', x: 1100, y: 300, w: 130, h: 170, standX: 1100 },
    { id: 'customer', name: 'The Waiting Customer', verb: 'look', x: 60, y: 520, w: 110, h: 120, standX: 170 },
  ];
})();

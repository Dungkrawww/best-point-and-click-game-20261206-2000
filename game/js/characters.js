// Soto Senja: The Last Bowl — characters.js
// One job: draw the people and the cat, and walk Rani to a hotspot.
// Silhouettes first: apron, bun, hat, tail — each character reads at a glance.
(function () {
  var S = window.Soto;

  function circle(ctx, x, y, r) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  function limb(ctx, x1, y1, x2, y2, w, color) {
    ctx.strokeStyle = color;
    ctx.lineWidth = w;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  }

  // Rani, the player: headscarf, apron, bag. She walks the floor line.
  function drawRani(ctx, x, y, face, bob) {
    var by = y + bob;
    // Shadow.
    ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
    ctx.beginPath();
    ctx.ellipse(x, y + 2, 26, 6, 0, 0, Math.PI * 2);
    ctx.fill();
    // Legs, mid-stride when walking.
    var stride = S.rani.walking ? 10 : 0;
    var swing = Math.sin(S.simTime * 10) * stride;
    limb(ctx, x - 4, by - 52, x - 8 + swing, by, 7, '#3a2a3a');
    limb(ctx, x + 4, by - 52, x + 8 - swing, by, 7, '#3a2a3a');
    // Apron dress.
    ctx.fillStyle = '#c65f3c';
    ctx.beginPath();
    ctx.moveTo(x - 16, by - 96);
    ctx.lineTo(x + 16, by - 96);
    ctx.lineTo(x + 22, by - 48);
    ctx.lineTo(x - 22, by - 48);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#f3e2c2';
    ctx.beginPath();
    ctx.moveTo(x - 12, by - 94);
    ctx.lineTo(x + 12, by - 94);
    ctx.lineTo(x + 15, by - 58);
    ctx.lineTo(x - 15, by - 58);
    ctx.closePath();
    ctx.fill();
    // Arms, one holding the ladle.
    limb(ctx, x - 12, by - 88, x - 24, by - 64, 6, '#e8a87c');
    limb(ctx, x + 12, by - 88, x + 24, by - 70, 6, '#e8a87c');
    ctx.strokeStyle = '#8a6a3f';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x + 24, by - 70);
    ctx.lineTo(x + 30, by - 52);
    ctx.stroke();
    // Headscarf: deep teal, tied at the back.
    ctx.fillStyle = '#2f6b6b';
    circle(ctx, x, by - 108, 15);
    ctx.beginPath();
    ctx.moveTo(x - 14, by - 104);
    ctx.lineTo(x - 26, by - 88);
    ctx.lineTo(x - 8, by - 96);
    ctx.closePath();
    ctx.fill();
    // Face, turned toward `face`.
    ctx.fillStyle = '#f0c49a';
    circle(ctx, x + face * 4, by - 106, 10);
    ctx.fillStyle = '#241428';
    circle(ctx, x + face * 6 - 3, by - 108, 1.6);
    circle(ctx, x + face * 6 + 4, by - 108, 1.6);
    // Bag on her shoulder.
    ctx.fillStyle = '#7a4a2e';
    ctx.fillRect(x - face * 22 - 8, by - 78, 16, 18);
  }

  // Grandma Sari, behind the counter: bun, glasses, shawl, kind eyes.
  function drawSari(ctx) {
    var x = 705;
    var y = 470; // counter top hides her below the waist
    // Shawl over shoulders.
    ctx.fillStyle = '#7a3b5e';
    ctx.beginPath();
    ctx.moveTo(x - 34, y);
    ctx.lineTo(x - 26, y - 78);
    ctx.quadraticCurveTo(x, y - 96, x + 26, y - 78);
    ctx.lineTo(x + 34, y);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#e8d9b0';
    ctx.beginPath();
    ctx.moveTo(x - 20, y);
    ctx.lineTo(x - 14, y - 70);
    ctx.lineTo(x + 14, y - 70);
    ctx.lineTo(x + 20, y);
    ctx.closePath();
    ctx.fill();
    // Arms resting ON the counter, not floating above it.
    limb(ctx, x - 18, y - 62, x - 34, y - 8, 7, '#e8a87c');
    limb(ctx, x + 18, y - 62, x + 34, y - 8, 7, '#e8a87c');
    // Head, grey bun.
    ctx.fillStyle = '#e8c49a';
    circle(ctx, x, y - 92, 17);
    ctx.fillStyle = '#cfc4b8';
    circle(ctx, x, y - 108, 9);
    ctx.fillStyle = '#241428';
    circle(ctx, x - 6, y - 94, 1.8);
    circle(ctx, x + 6, y - 94, 1.8);
    // Round glasses.
    ctx.strokeStyle = '#2b1a12';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(x - 6, y - 94, 5, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(x + 6, y - 94, 5, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x - 1, y - 94);
    ctx.lineTo(x + 1, y - 94);
    ctx.stroke();
  }

  // Bapak Dar, the fish seller: wide hat, fish apron, at the right edge.
  function drawDar(ctx) {
    var x = 1150;
    var y = 470;
    ctx.fillStyle = '#3f6b4f';
    ctx.beginPath();
    ctx.moveTo(x - 26, y);
    ctx.lineTo(x - 20, y - 70);
    ctx.lineTo(x + 20, y - 70);
    ctx.lineTo(x + 26, y);
    ctx.closePath();
    ctx.fill();
    limb(ctx, x - 16, y - 58, x - 30, y - 20, 7, '#c89a6b');
    limb(ctx, x + 16, y - 58, x + 30, y - 20, 7, '#c89a6b');
    ctx.fillStyle = '#c89a6b';
    circle(ctx, x, y - 84, 14);
    // Wide straw hat.
    ctx.fillStyle = '#d8b45a';
    ctx.beginPath();
    ctx.ellipse(x, y - 92, 30, 7, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(x, y - 94, 13, Math.PI, 0);
    ctx.fill();
    ctx.fillStyle = '#241428';
    circle(ctx, x - 5, y - 84, 1.6);
    circle(ctx, x + 5, y - 84, 1.6);
  }

  // The Cat: orange tabby, big tail, sitting on the crate.
  function drawCat(ctx) {
    var x = 150;
    var y = 500; // crate top
    var tail = Math.sin(S.simTime * 1.6) * 6;
    // Tail, curled up.
    ctx.strokeStyle = '#e08a3c';
    ctx.lineWidth = 9;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x + 22, y - 6);
    ctx.quadraticCurveTo(x + 44, y - 14 + tail, x + 40, y - 40 + tail);
    ctx.stroke();
    // Body.
    ctx.fillStyle = '#e08a3c';
    ctx.beginPath();
    ctx.ellipse(x, y - 14, 26, 18, 0, 0, Math.PI * 2);
    ctx.fill();
    // Stripes.
    ctx.strokeStyle = '#a85f22';
    ctx.lineWidth = 3;
    for (var i = -1; i <= 1; i++) {
      ctx.beginPath();
      ctx.moveTo(x + i * 12 - 6, y - 28);
      ctx.lineTo(x + i * 12 - 6, y - 8);
      ctx.stroke();
    }
    // Head with ears.
    ctx.fillStyle = '#e08a3c';
    circle(ctx, x - 18, y - 30, 13);
    ctx.beginPath();
    ctx.moveTo(x - 28, y - 38);
    ctx.lineTo(x - 32, y - 50);
    ctx.lineTo(x - 20, y - 42);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(x - 8, y - 40);
    ctx.lineTo(x - 4, y - 52);
    ctx.lineTo(x + 2, y - 40);
    ctx.closePath();
    ctx.fill();
    // Closed, content eyes — or open when the fish arrives.
    ctx.fillStyle = '#241428';
    if (S.flags.gotFish && !S.flags.gaveFish) {
      circle(ctx, x - 22, y - 30, 2);
      circle(ctx, x - 14, y - 30, 2);
    } else {
      ctx.beginPath();
      ctx.moveTo(x - 25, y - 30);
      ctx.lineTo(x - 19, y - 30);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x - 17, y - 30);
      ctx.lineTo(x - 11, y - 30);
      ctx.stroke();
    }
  }

  // The waiting customer: a silhouette with a hat, bowl in hand.
  function drawCustomer(ctx) {
    var x = 118;
    var y = S.FLOOR_Y;
    ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
    ctx.beginPath();
    ctx.ellipse(x, y + 2, 24, 6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#4a3a5e';
    ctx.beginPath();
    ctx.moveTo(x - 16, y);
    ctx.lineTo(x - 12, y - 92);
    ctx.lineTo(x + 12, y - 92);
    ctx.lineTo(x + 16, y);
    ctx.closePath();
    ctx.fill();
    limb(ctx, x - 10, y - 80, x - 22, y - 56, 6, '#4a3a5e');
    limb(ctx, x + 10, y - 80, x + 22, y - 58, 6, '#4a3a5e');
    ctx.fillStyle = '#e8d9b0';
    ctx.beginPath();
    ctx.ellipse(x + 24, y - 56, 12, 5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#c89a6b';
    circle(ctx, x, y - 104, 12);
    ctx.fillStyle = '#2b1a12';
    ctx.beginPath();
    ctx.ellipse(x, y - 112, 22, 5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(x, y - 114, 10, Math.PI, 0);
    ctx.fill();
    // At the ending he lifts the bowl to taste it.
    if (S.flags.served) {
      ctx.fillStyle = '#f3e2c2';
      ctx.beginPath();
      ctx.ellipse(x + 24, y - 84, 12, 5, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Rani walks toward her target, then the pending action fires.
  // Returns true on the frame she arrives.
  S.walkRani = function (dt) {
    var r = S.rani;
    if (!r.walking) return false;
    var speed = 260;
    var dx = r.targetX - r.x;
    var step = speed * dt;
    if (Math.abs(dx) <= step) {
      r.x = r.targetX;
      r.walking = false;
      return true;
    }
    r.x += Math.sign(dx) * step;
    r.face = Math.sign(dx);
    return false;
  };

  S.drawCharacters = function (ctx) {
    drawCustomer(ctx);
    drawCat(ctx);
    drawDar(ctx);
    drawSari(ctx);
    var bob = S.rani.walking ? Math.abs(Math.sin(S.simTime * 10)) * -3 : 0;
    drawRani(ctx, S.rani.x, S.rani.y, S.rani.face, bob);
  };
})();

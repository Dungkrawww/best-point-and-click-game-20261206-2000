// Soto Senja: The Last Bowl — main.js
// One job: bootstrap the game and run the loop, live or as a screenshot.
// ?shot=1..4&seed=1 renders a fixed state at a frozen time, so the four
// screenshots are deterministic renders of the game's own code.
(function () {
  var S = window.Soto;

  var canvas = document.getElementById('game');
  var ctx = canvas.getContext('2d');
  var statusEl = document.getElementById('status');
  var lastStatus = '';

  function noSoundInShots() {
    // Screenshots render headless: silence every effect at the source.
    var quiet = function () {};
    S.sfx.click = quiet;
    S.sfx.step = quiet;
    S.sfx.talk = quiet;
    S.sfx.success = quiet;
    S.sfx.wrong = quiet;
    S.sfx.steam = quiet;
    S.sfx.key = quiet;
  }

  // The four screenshot states. Each is a real game state, reached through
  // the same functions a player would call — never a special render path.
  function applyShot(n) {
    S.shot = n;
    noSoundInShots();
    if (n === 1) {
      // Cover: the full scene, every hotspot labelled, one dialogue line,
      // two items in the strip, the cursor on the Great Pot.
      S.showAllLabels = true;
      S.talkToSari();
      S.mouse = { x: 330, y: 380, hover: 'pot' };
    } else if (n === 2) {
      // Dialogue: Rani by Sari, the choice list open.
      S.flags.potChecked = true;
      S.flags.metSari = true;
      S.steps = 3;
      S.minutes = 23 * 60 + 50;
      S.rani.x = 880;
      S.rani.targetX = 880;
      S.rani.face = -1;
      S.talkToSari();
      // Fixed point on the first dialogue choice ("Who has fish?"):
      // the box is deterministic, so the point is too — never derived
      // from a first frame's metrics.
      S.mouse = { x: 520, y: 561, hover: null };
    } else if (n === 3) {
      // Spice: the chest open, three jars, the riddle on show.
      S.flags.metSari = true;
      S.flags.potChecked = true;
      S.flags.gotFish = true;
      S.flags.gaveFish = true;
      S.flags.gotKey = true;
      S.flags.chestOpen = true;
      S.jarsOpen = true;
      S.inventory = ['ladle', 'key'];
      S.objective = 'Pick the jar that smells of rain.';
      S.steps = 7;
      S.minutes = 23 * 60 + 54;
      S.rani.x = 940;
      S.rani.targetX = 940;
      S.rani.face = 1;
      S.mouse = { x: 450, y: 330, hover: null };
    } else if (n === 4) {
      // Ending: lanterns bright, steam high, the bowl served.
      S.flags.metSari = true;
      S.flags.potChecked = true;
      S.flags.gotFish = true;
      S.flags.gaveFish = true;
      S.flags.gotKey = true;
      S.flags.chestOpen = true;
      S.flags.gotSpice = true;
      S.steps = 11;
      S.minutes = 23 * 60 + 58;
      S.rani.x = 880;
      S.rani.targetX = 880;
      S.rani.face = -1;
      S.inventory = ['ladle', 'spice'];
      S.useSpiceOnPot();
      // Fixed point on the "Play again" choice, same reasoning as shot 2.
      S.mouse = { x: 520, y: 603, hover: null };
    }
  }

  function draw() {
    ctx.clearRect(0, 0, S.W, S.H);
    S.drawScene(ctx);
    S.drawCharacters(ctx);
    S.drawHud(ctx);
  }

  function announce() {
    var text = S.objective + ' ' + S.clockText() + ', ' + S.steps + ' steps.';
    if (text !== lastStatus) {
      lastStatus = text;
      statusEl.textContent = text;
    }
  }

  var last = 0;

  function frame(now) {
    var dt = Math.min(0.05, (now - last) / 1000 || 0);
    last = now;
    if (S.shot) {
      // Frozen time: the same frame on every render, at any capture time.
      S.simTime = 2.5;
    } else {
      S.simTime += dt;
    }
    if (S.walkRani(dt)) {
      if (S.pending) {
        var id = S.pending;
        S.pending = null;
        S.actOn(id);
      }
    }
    draw();
    announce();
    requestAnimationFrame(frame);
  }

  function boot() {
    var q = new URLSearchParams(window.location.search);
    var shot = parseInt(q.get('shot') || '0', 10);
    var seed = parseInt(q.get('seed') || '1', 10);
    S.rng = S.makeRng(seed);
    S.bindInput(canvas);
    if (shot >= 1 && shot <= 4) applyShot(shot);
    requestAnimationFrame(frame);
  }

  boot();
})();

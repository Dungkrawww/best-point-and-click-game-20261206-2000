// Soto Senja: The Last Bowl — state.js
// One job: the game's state, flags, clock, inventory and the seeded RNG.
// Every other file reads and writes this object; none of them owns it.
(function () {
  var S = (window.Soto = window.Soto || {});

  S.W = 1280;
  S.H = 720;
  S.FLOOR_Y = 620; // the line Rani walks on

  // Seeded RNG (mulberry32). Screenshots pass ?seed=1, so every steam
  // wisp and lantern flicker lands in the same place every render.
  S.makeRng = function (seed) {
    var a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  };

  // The two things the inventory strip can hold at once. The ladle never
  // leaves; the second slot is the newest story item.
  S.ITEMS = {
    ladle: { name: 'Wooden Ladle', blurb: 'Stirring since forever.' },
    note: { name: 'Torn Recipe Note', blurb: '“...the spice that smells of rain...”' },
    fish: { name: 'Dried Fish', blurb: 'Bapak Dar says the debt is paid.' },
    key: { name: 'Wooden Key', blurb: 'The Cat dropped it. It smells of fish.' },
    spice: { name: 'Secret Spice', blurb: 'Blue as rain. This is the one.' },
  };

  S.newGame = function () {
    // The mouse stays where the player left it: "Play again" must not
    // teleport the cursor to the middle of the screen.
    var keepMouse = S.mouse;
    S.flags = {
      metSari: false, // talked to Grandma Sari at least once
      potChecked: false, // looked in the Great Pot
      gotFish: false, // Bapak Dar handed over the dried fish
      gaveFish: false, // the Cat traded the fish for the key
      gotKey: false,
      chestOpen: false, // the spice chest stands open
      wrongJar: 0, // how many wrong jars were picked
      gotSpice: false, // the blue Rain jar was chosen
      served: false, // the last bowl reached the customer
    };
    S.inventory = ['ladle', 'note'];
    S.steps = 0;
    S.minutes = 23 * 60 + 47; // the night starts at 11:47 PM
    S.objective = 'Find the secret spice before midnight.';
    S.dialogue = null; // { speaker, text, choices: [{label, run}] }
    S.jarsOpen = false; // the three-jar choice panel
    S.ending = null; // { steps, time } once the bowl is served
    S.rani = { x: 1120, y: S.FLOOR_Y, targetX: 1120, walking: false, face: -1 };
    S.pending = null; // hotspot id Rani is walking to
    S.mouse = keepMouse || { x: 640, y: 360, hover: null };
    S.showAllLabels = false; // cover shot forces every hotspot label on
    S.muted = false;
    S.simTime = 0; // seconds of animation; frozen in ?shot= mode
    S.shot = 0; // 0 = live play, 1..4 = deterministic screenshot state
    S.rng = S.makeRng(1);
  };

  S.addItem = function (id) {
    var inv = S.inventory;
    if (inv.indexOf(id) !== -1) return;
    inv.push(id);
    while (inv.length > 2) {
      // The ladle stays. The oldest other item leaves the strip.
      var drop = inv[0] === 'ladle' ? 1 : 0;
      inv.splice(drop, 1);
    }
  };

  S.hasItem = function (id) {
    return S.inventory.indexOf(id) !== -1;
  };

  S.clockText = function () {
    var h = Math.floor(S.minutes / 60) % 24;
    var m = S.minutes % 60;
    var ampm = h >= 12 ? 'PM' : 'AM';
    var h12 = h % 12;
    if (h12 === 0) h12 = 12;
    return h12 + ':' + (m < 10 ? '0' + m : m) + ' ' + ampm;
  };

  S.bump = function () {
    S.steps += 1;
    S.minutes += 1;
  };

  S.newGame();
})();

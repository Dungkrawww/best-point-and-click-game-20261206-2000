// Soto Senja: The Last Bowl — puzzles.js
// One job: the story puzzle chain — what each hotspot DOES once Rani arrives.
// Puzzles come from the story, never from combining everything with everything.
(function () {
  var S = window.Soto;

  // The Great Pot: the problem, and later the solution.
  S.checkPot = function () {
    var f = S.flags;
    if (f.served) {
      S.dialogue = { speaker: 'The Great Pot', text: 'The broth bubbles, rich and amber. The last bowl went out steaming.', choices: [{ label: 'Step back', run: S.closeDialogue }] };
      return;
    }
    if (f.gotSpice) {
      S.useSpiceOnPot();
      return;
    }
    f.potChecked = true;
    S.objective = 'Ask Grandma Sari about the secret spice.';
    S.dialogue = { speaker: 'The Great Pot', text: 'Empty. The secret spice is gone — the broth tastes of nothing but hot water.', choices: [{ label: '“I need to ask Nek Sari.”', run: S.closeDialogue }] };
    S.sfx.talk();
  };

  // The chest: locked until the key, then the three jars.
  S.openChest = function () {
    var f = S.flags;
    if (f.chestOpen) {
      S.jarsOpen = true;
      S.dialogue = { speaker: 'The Spice Chest', text: 'Three jars sleep inside: blue Rain, red Ember, green Garden. The note knows which one.', choices: [{ label: 'Read the recipe note', run: function () { S.showNote(); } }, { label: 'Choose a jar', run: function () { S.closeDialogue(); S.jarsOpen = true; } }] };
      return;
    }
    if (!f.gotKey) {
      S.dialogue = { speaker: 'The Spice Chest', text: 'Locked. A small wooden key would open it — if anyone had seen one.', choices: [{ label: 'Step back', run: S.closeDialogue }] };
      S.sfx.talk();
      return;
    }
    f.chestOpen = true;
    S.jarsOpen = true;
    S.objective = 'Pick the jar that smells of rain.';
    S.sfx.key();
    S.dialogue = { speaker: 'The Spice Chest', text: 'Click. The lid swings open. Three jars: blue Rain, red Ember, green Garden.', choices: [{ label: 'Read the recipe note', run: function () { S.showNote(); } }, { label: 'Choose a jar', run: function () { S.closeDialogue(); S.jarsOpen = true; } }] };
  };

  // The jar choice: the riddle decides, not trial and error.
  // Blue is Rain; red is Ember; green is Garden. Wrong picks cost nothing.
  S.pickJar = function (color) {
    // A dialogue open above the jars eats clicks first; never let a
    // stray click pick a jar from behind it.
    if (S.dialogue) return;
    if (!S.flags.chestOpen) return;
    if (color === 'blue') {
      S.flags.gotSpice = true;
      S.jarsOpen = false;
      S.addItem('spice');
      S.objective = 'Put the Secret Spice in the Great Pot.';
      S.sfx.success();
      S.dialogue = { speaker: 'Grandma Sari', text: 'Blue as rain! That is the one, child. Into the pot — quickly!', choices: [{ label: 'Put the spice in the pot', run: function () { S.closeDialogue(); S.useSpiceOnPot(); } }, { label: '“One moment.”', run: S.closeDialogue }] };
      return;
    }
    S.flags.wrongJar += 1;
    S.sfx.wrong();
    var name = color === 'red' ? 'ember' : 'garden';
    S.dialogue = { speaker: 'Grandma Sari', text: 'That is ' + name + ', child. Read the note again — the last bowl needs the spice that smells of rain.', choices: [{ label: 'Read the recipe note', run: function () { S.showNote(); } }, { label: 'Try another jar', run: function () { S.closeDialogue(); S.jarsOpen = true; } }] };
  };

  // The payoff: spice in the pot, lanterns bright, bowl served.
  S.useSpiceOnPot = function () {
    if (!S.flags.gotSpice || S.flags.served) return;
    S.flags.served = true;
    S.jarsOpen = false;
    S.objective = 'The last bowl is served.';
    S.sfx.steam();
    S.sfx.success();
    var steps = S.steps;
    var time = S.clockText();
    S.ending = { steps: steps, time: time };
    S.dialogue = {
      speaker: 'Grandma Sari',
      text: 'The last bowl is served. Solved in ' + steps + ' steps, at ' + time + ' — and the whole market is smiling.',
      choices: [{ label: 'Play again', run: function () { S.newGame(); } }],
    };
  };

  // Route a hotspot id to its action, after Rani has walked there.
  S.actOn = function (id) {
    S.bump();
    if (id === 'pot') S.checkPot();
    else if (id === 'sari') S.talkToSari();
    else if (id === 'chest') S.openChest();
    else if (id === 'cat') S.talkToCat();
    else if (id === 'dar') S.talkToDar();
    else if (id === 'customer') S.talkToCustomer();
  };
})();

// Soto Senja: The Last Bowl — dialogue.js
// One job: the dialogue trees, and the NPCs' memory.
// Sari's lines change with every step of the story; Dar remembers the debt.
(function () {
  var S = window.Soto;

  function say(speaker, text, choices) {
    S.dialogue = { speaker: speaker, text: text, choices: choices || [] };
    S.sfx.talk();
  }

  function close() {
    S.dialogue = null;
  }

  S.closeDialogue = close;

  // Grandma Sari: four remembered states, one for each step of the chain.
  S.talkToSari = function () {
    var f = S.flags;
    if (f.served) {
      say('Grandma Sari', 'The last bowl is served, child. Tonight the whole market eats. You did that.', [
        { label: '“We did it together.”', run: close },
      ]);
      return;
    }
    if (f.gotSpice) {
      say('Grandma Sari', 'That is it — the Rain spice! Into the pot, child, quickly, before the broth forgets!', [
        { label: 'Put the spice in the pot', run: function () { close(); S.useSpiceOnPot(); } },
        { label: '“One moment.”', run: close },
      ]);
      return;
    }
    if (f.gotKey) {
      say('Grandma Sari', 'The key! Open the chest — but read the note first. The spice that smells of rain.', [
        { label: 'Open the spice chest', run: function () { close(); S.openChest(); } },
        { label: '“Read the note again.”', run: function () { S.showNote(); } },
      ]);
      return;
    }
    if (f.gaveFish) {
      say('Grandma Sari', 'The Cat took the fish? Then the key is yours. Go on — the chest is waiting.', [
        { label: '“On my way.”', run: close },
      ]);
      return;
    }
    if (f.gotFish) {
      say('Grandma Sari', 'You have the fish? The Cat will trade for it, I promise. Cats never forget a meal.', [
        { label: '“To the Cat, then.”', run: close },
      ]);
      return;
    }
    if (f.metSari) {
      say('Grandma Sari', 'The spice sits in the locked chest under my counter. The Cat ran off with the key — and the Cat only trades for fish.', [
        { label: '“Who has fish?”', run: function () { say('Grandma Sari', 'Bapak Dar, at the fish board. He owes me a favour from the flood year — tell him Sari sent you.', [{ label: '“Thank you, Nek.”', run: close }]); } },
        { label: '“I will find it.”', run: close },
      ]);
      return;
    }
    f.metSari = true;
    S.objective = 'Ask about the secret spice. The chest is locked.';
    say('Grandma Sari', 'Rani, child — the secret spice is gone, and the last customer waits. It sits in the locked chest, and the Cat ran off with the key.', [
      { label: '“Where is the key?”', run: function () { S.objective = 'Find Bapak Dar at the fish board.'; say('Grandma Sari', 'The Cat only trades for fish. Bapak Dar owes me a favour — tell him Sari sent you.', [{ label: '“I will find it.”', run: close }]); } },
      { label: '“I will find it.”', run: close },
    ]);
  };

  // Bapak Dar: the debt is paid once, and he remembers it.
  S.talkToDar = function () {
    var f = S.flags;
    if (f.gotFish || f.gaveFish || f.gotKey || f.gotSpice || f.served) {
      say('Bapak Dar', 'Debt is paid. Do not make me say it twice, girl.', [
        { label: '“Fair enough.”', run: close },
      ]);
      return;
    }
    f.gotFish = true;
    S.addItem('fish');
    S.objective = 'Trade the dried fish with the Cat for the key.';
    S.sfx.key();
    say('Bapak Dar', 'Sari sent you? Then the debt is paid. Take the dried fish — and tell Sari the flood year is settled.', [
      { label: 'Take the dried fish', run: close },
    ]);
  };

  // The Cat: a trade, not a trick.
  S.talkToCat = function () {
    var f = S.flags;
    if (f.gaveFish) {
      say('The Cat', 'Mrrrp. (The Cat is asleep on the warm crate, dreaming of fish.)', [
        { label: 'Leave it be', run: close },
      ]);
      return;
    }
    if (f.gotFish) {
      f.gaveFish = true;
      f.gotKey = true;
      S.addItem('key');
      S.objective = 'Unlock the spice chest with the wooden key.';
      S.sfx.key();
      say('The Cat', 'Mrrp! (The Cat trades the fish for a small wooden key, then drops it at your feet.)', [
        { label: 'Take the wooden key', run: close },
      ]);
      return;
    }
    say('The Cat', 'Mrrp. (The Cat eyes your empty hands, unimpressed. It wants fish.)', [
      { label: '“No fish yet.”', run: close },
    ]);
  };

  // The waiting customer: one line, and the ending.
  S.talkToCustomer = function () {
    if (S.flags.served) {
      say('The Customer', 'Mmm... the rain, the smoke, the whole evening in one bowl. Worth every minute of waiting.', [
        { label: '“Enjoy.”', run: close },
      ]);
      return;
    }
    say('The Customer', 'One bowl, please... I have waited all evening, and the pot smells empty.', [
      { label: '“Almost ready.”', run: close },
    ]);
  };

  // The torn recipe note, read aloud in the dialogue box.
  S.showNote = function () {
    say('Torn Recipe Note', '“Three jars sleep in the chest. Red burns like ember, green grows like garden — but the last bowl needs the spice that smells of rain.”', [
      { label: 'Fold the note away', run: close },
    ]);
  };
})();

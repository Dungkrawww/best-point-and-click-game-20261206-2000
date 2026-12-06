// Soto Senja: The Last Bowl — input.js
// One job: clicks and keys — what the pointer hovers, what a click does.
// Click a hotspot and Rani walks there first; the action fires on arrival.
(function () {
  var S = window.Soto;
  var canvas = null;

  function toGame(e) {
    var r = canvas.getBoundingClientRect();
    return {
      x: (e.clientX - r.left) * (S.W / r.width),
      y: (e.clientY - r.top) * (S.H / r.height),
    };
  }

  function inside(p, r) {
    return r && p.x >= r.x && p.x <= r.x + r.w && p.y >= r.y && p.y <= r.y + r.h;
  }

  function hotspotAt(p) {
    for (var i = 0; i < S.HOTSPOTS.length; i++) {
      var h = S.HOTSPOTS[i];
      if (p.x >= h.x && p.x <= h.x + h.w && p.y >= h.y && p.y <= h.y + h.h) return h;
    }
    return null;
  }

  function updateHover(p) {
    S.mouse.x = p.x;
    S.mouse.y = p.y;
    var h = hotspotAt(p);
    S.mouse.hover = h ? h.id : null;
  }

  function onPointerMove(e) {
    updateHover(toGame(e));
  }

  function onPointerDown(e) {
    var p = toGame(e);
    updateHover(p);
    S.sfx.click();
    var hit = S.uiHit || {};

    // Dialogue choices eat the click first.
    if (S.dialogue) {
      var choices = hit.choices || [];
      for (var i = 0; i < choices.length; i++) {
        if (inside(p, choices[i])) {
          choices[i].run();
          return;
        }
      }
      return;
    }

    // The three jars eat the click while they are open.
    if (S.jarsOpen) {
      var jars = hit.jars || [];
      for (var j = 0; j < jars.length; j++) {
        if (inside(p, jars[j])) {
          S.pickJar(jars[j].color);
          return;
        }
      }
    }

    // Mute toggle.
    if (inside(p, hit.mute)) {
      S.toggleMute();
      return;
    }

    // Inventory: the note reads aloud, other items describe themselves.
    var slots = hit.slots || [];
    for (var k = 0; k < slots.length; k++) {
      if (inside(p, slots[k])) {
        var id = slots[k].id;
        if (id === 'note') S.showNote();
        else {
          S.dialogue = {
            speaker: S.ITEMS[id].name,
            text: S.ITEMS[id].blurb,
            choices: [{ label: 'Put it away', run: S.closeDialogue }],
          };
        }
        return;
      }
    }

    // A hotspot: walk there, then act.
    var h = hotspotAt(p);
    if (h) {
      S.pending = h.id;
      S.rani.targetX = h.standX;
      S.rani.walking = true;
      // Already standing there: act at once, never leave the player waiting.
      if (Math.abs(S.rani.x - h.standX) < 12) {
        S.rani.walking = false;
        S.pending = null;
        S.actOn(h.id);
      }
    }
  }

  function onKey(e) {
    if (e.key === 'Escape') {
      if (S.dialogue) S.closeDialogue();
      else if (S.jarsOpen) S.jarsOpen = false;
    } else if (e.key === 'm' || e.key === 'M') {
      S.toggleMute();
    } else if (e.key >= '1' && e.key <= '9') {
      var n = parseInt(e.key, 10);
      // A dialogue open: 1-3 pick its choices. Otherwise 1-6 walk Rani
      // to the matching hotspot, the same as clicking it.
      if (S.dialogue) {
        var choices = (S.uiHit && S.uiHit.choices) || [];
        if (n <= choices.length) choices[n - 1].run();
      } else if (!S.jarsOpen && n <= S.HOTSPOTS.length) {
        var h = S.HOTSPOTS[n - 1];
        S.pending = h.id;
        S.rani.targetX = h.standX;
        S.rani.walking = true;
        if (Math.abs(S.rani.x - h.standX) < 12) {
          S.rani.walking = false;
          S.pending = null;
          S.actOn(h.id);
        }
      }
    }
  }

  S.bindInput = function (el) {
    canvas = el;
    el.addEventListener('pointermove', onPointerMove);
    el.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('keydown', onKey);
  };
})();

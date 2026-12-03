// =========================================================
// OPTIONAL — Settings
// One big torn-paper page with folded sections: Bestie, Pages, Hidden items,
// Pulse, Reminders, Lock, Your Journal and Account.
// Choices are saved with the account's encrypted settings ("prefs").
// Reminders and Lock are the same ones on the Bestie page, just a second way in.
// =========================================================
(function(){
  function $(id){ return document.getElementById(id); }
  function app(){ return window.OptionalApp; }
  function dash(){ return window.OptionalDash; }
  var Acc = window.OptionalAccount;

  // ---------- preferences ----------
  var DEFAULTS = { bestieOff: false, seeCue: true, seeJournal: false, pulseTap: false, offWorld: false, offRealtalk: false };
  var prefs = {};
  function fill(p){ prefs = {}; for (var k in DEFAULTS) prefs[k] = (p && typeof p[k] === 'boolean') ? p[k] : DEFAULTS[k]; }
  fill({});
  function savePrefs(){
    if (!app() || !app().updateSettings) return Promise.resolve();
    return app().updateSettings({ prefs: JSON.parse(JSON.stringify(prefs)) }).catch(function(){ toast('Uh-oh... that didn’t save. Give me a moment and try again.'); });
  }
  function applyPrefs(){
    if (dash() && dash().setBestie) dash().setBestie(!prefs.bestieOff);
    document.body.classList.toggle('off-world', !!prefs.offWorld);
    document.body.classList.toggle('off-realtalk', !!prefs.offRealtalk);
    // Standing on a page that was just turned off? Go to the Options page.
    if (prefs.offWorld && location.hash === '#world' && app()) app().go('options');
  }
  function offKey(page){ return page === 'world' ? 'offWorld' : 'offRealtalk'; }
  function friend(){ var w = document.querySelector('.who'); return (w && w.textContent) || 'Bestie'; }

  // ---------- toast (same look as the hide note) ----------
  var toastEl = $('st-toast'), toastTimer = null, undoFn = null;
  function toast(msg, undo){
    $('st-toast-msg').textContent = msg; undoFn = undo || null; $('st-toast-undo').hidden = !undo; toastEl.hidden = false;
    clearTimeout(toastTimer); toastTimer = setTimeout(function(){ toastEl.hidden = true; }, 6000);
  }
  $('st-toast-undo').addEventListener('click', function(){ toastEl.hidden = true; clearTimeout(toastTimer); if (undoFn) undoFn(); });
  toastEl.addEventListener('mouseenter', function(){ clearTimeout(toastTimer); });
  toastEl.addEventListener('mouseleave', function(){ toastTimer = setTimeout(function(){ toastEl.hidden = true; }, 6000); });

  // ---------- folded sections ----------
  var folds = document.querySelectorAll('#settings .foldbtn');
  Array.prototype.forEach.call(folds, function(b){
    b.addEventListener('click', function(){ setFold(b, b.getAttribute('aria-expanded') !== 'true'); });
  });
  function setFold(b, open){ b.setAttribute('aria-expanded', open ? 'true' : 'false'); $(b.getAttribute('aria-controls')).hidden = !open; }
  function closeAllFolds(){ Array.prototype.forEach.call(folds, function(b){ setFold(b, false); }); }

  // ---------- pop-ups ----------
  var opener = null, onCancel = null;
  function openPop(id, from, cancel){
    opener = from || document.activeElement; onCancel = cancel || null;
    $(id).hidden = false; document.body.style.overflow = 'hidden';
    var h = $(id).querySelector('h2'); if (h) h.focus();
  }
  function closePop(id, cancelled){
    $(id).hidden = true; document.body.style.overflow = '';
    if (cancelled && onCancel) onCancel(); onCancel = null;
    if (opener && opener.focus && opener.offsetParent) opener.focus();
  }
  Array.prototype.forEach.call(document.querySelectorAll('.st-scrim'), function(sc){
    sc.addEventListener('click', function(e){ if (e.target === sc || e.target.classList.contains('sheet-wrap')) closePop(sc.id, true); });
    Array.prototype.forEach.call(sc.querySelectorAll('[data-close]'), function(b){ b.addEventListener('click', function(){ closePop(sc.id, true); }); });
  });
  document.addEventListener('keydown', function(e){
    if (e.key !== 'Escape') return;
    var open = document.querySelector('.st-scrim:not([hidden])');
    if (open){ e.stopPropagation(); closePop(open.id, true); }
  }, true);
  function msg(id, t){ $(id).textContent = t || ''; }

  // =========================================================
  // BESTIE
  // =========================================================
  function drawBestie(){
    var looks = dash() ? dash().friendLooks() : {}, ch = dash() ? dash().chosen() : {};
    $('st-friend-kind').textContent = (looks[ch.friend] || {}).name || '';
    $('st-bestie').checked = !prefs.bestieOff;
    $('st-seecue').checked = prefs.seeCue; $('st-seejournal').checked = prefs.seeJournal;
    var on = !prefs.bestieOff;
    ['st-seecue','st-seejournal'].forEach(function(id){ $(id).disabled = !on; });
    $('st-row-seecue').classList.toggle('off', !on); $('st-row-seejournal').classList.toggle('off', !on);
    $('st-bestie-offnote').hidden = on;
  }
  $('st-bestie').addEventListener('change', function(){
    var sw = this;
    if (!sw.checked){
      sw.checked = true;
      askOff(sw, 'Turn off ' + friend() + '?', friend() + '’s chat goes away. Your Journal, Cue Alarm and Pulse stay. You can turn ' + friend() + ' back on here anytime.', function(){
        prefs.bestieOff = true; applyPrefs(); drawBestie(); savePrefs();
        toast(friend() + ' is off. You can turn it back on here.');
      });
    } else { prefs.bestieOff = false; applyPrefs(); drawBestie(); savePrefs(); toast(friend() + ' is back.'); }
  });
  $('st-seecue').addEventListener('change', function(){
    prefs.seeCue = this.checked; savePrefs();
    toast(this.checked ? friend() + ' can see your Cue Alarm now.' : friend() + ' won’t see your Cue Alarm.');
  });
  $('st-seejournal').addEventListener('change', function(){
    prefs.seeJournal = this.checked; savePrefs();
    toast(this.checked ? friend() + ' can see your Journal now.' : 'Your Journal is just for you again.');
  });

  // Change Bestie's name or animal
  var pickF = null, pickMe = null;
  function fillGrid(grid, set, current, onPick){
    grid.innerHTML = '';
    Object.keys(set).forEach(function(k){
      var b = document.createElement('button'); b.type = 'button'; b.className = 'avopt';
      b.setAttribute('aria-label', set[k].name + (set[k].spirit ? ', ' + set[k].spirit : ''));
      b.setAttribute('aria-pressed', k === current ? 'true' : 'false'); b.innerHTML = set[k].svg;
      b.addEventListener('click', function(){
        Array.prototype.forEach.call(grid.querySelectorAll('.avopt'), function(o){ o.setAttribute('aria-pressed', o === b ? 'true' : 'false'); });
        onPick(k);
      });
      grid.appendChild(b);
    });
  }
  function friendLabel(k){ var f = (dash().friendLooks() || {})[k]; $('st-friend-pickname').textContent = f ? f.name + (f.spirit ? ' · ' + f.spirit : '') : ''; }
  $('st-friend-change').addEventListener('click', function(){
    pickF = dash().chosen().friend; $('st-friend-name').value = friend(); msg('st-friend-msg');
    fillGrid($('st-friend-grid'), dash().friendLooks(), pickF, function(k){ pickF = k; friendLabel(k); }); friendLabel(pickF);
    openPop('st-friend', this);
  });
  $('st-friend-save').addEventListener('click', function(){
    var name = $('st-friend-name').value.trim().slice(0, 20) || friend(), btn = this; btn.disabled = true;
    dash().setLooks(null, pickF);
    app().updateSettings({ friend: name, friendLook: pickF }).then(function(){ closePop('st-friend'); drawBestie(); toast('Saved.'); },
      function(){ msg('st-friend-msg', 'Uh-oh... that didn’t save. Give me a moment and try again.'); }).then(function(){ btn.disabled = false; });
  });

  // Turning something off asks first (same torn pop-up as the hide feature)
  var offDo = null;
  function askOff(sw, title, sub, doIt){
    offDo = doIt; $('st-off-title').textContent = title; $('st-off-sub').textContent = sub;
    openPop('st-off', sw, function(){ offDo = null; });
  }
  $('st-off-yes').addEventListener('click', function(){ var d = offDo; offDo = null; closePop('st-off'); if (d) d(); });

  // =========================================================
  // PAGES: turning one off removes it from the app. Getting it back takes an extra step ("Reinstall").
  // (Hiding with the eyelids is different: the page still works and comes back from Hidden items.)
  // =========================================================
  function drawPages(){
    Array.prototype.forEach.call(document.querySelectorAll('#settings .pagerow'), function(row){
      var off = !!prefs[offKey(row.getAttribute('data-page'))];
      row.querySelector('.switchrow').hidden = off; row.querySelector('.offrow').hidden = !off;
      row.querySelector('input').checked = !off;
    });
  }
  Array.prototype.forEach.call(document.querySelectorAll('#settings .pagerow input'), function(sw){
    sw.addEventListener('change', function(){
      var key = sw.getAttribute('data-page'), name = sw.getAttribute('data-name');
      sw.checked = true;
      askOff(sw, 'Turn off ' + name + '?', 'It’ll be removed from the app. To get it back, you’ll have to reinstall it here in Settings, so be sure.', function(){
        prefs[offKey(key)] = true; applyPrefs(); drawPages(); drawHidden(); savePrefs();
        toast(name + ' is turned off.');
        var add = document.querySelector('#settings .addback[data-page="' + key + '"]'); if (add) add.focus();
      });
    });
  });
  var adding = null, addTimer = null;
  Array.prototype.forEach.call(document.querySelectorAll('#settings .addback'), function(b){
    b.addEventListener('click', function(){
      adding = { key: b.getAttribute('data-page'), name: b.getAttribute('data-name') };
      $('st-add-title').textContent = 'Reinstall ' + adding.name + '?';
      $('st-add-prog').hidden = true; $('st-add-fill').style.width = '0';
      $('st-add-yes').hidden = false; $('st-add-no').hidden = false; $('st-add-sub').hidden = false;
      openPop('st-add', b, function(){ adding = null; clearTimeout(addTimer); });
    });
  });
  $('st-add-yes').addEventListener('click', function(){
    if (!adding) return; var a = adding;
    $('st-add-yes').hidden = true; $('st-add-no').hidden = true; $('st-add-sub').hidden = true;
    $('st-add-label').textContent = 'Installing ' + a.name + '…'; $('st-add-prog').hidden = false;
    requestAnimationFrame(function(){ requestAnimationFrame(function(){ $('st-add-fill').style.width = '100%'; }); });
    clearTimeout(addTimer);
    addTimer = setTimeout(function(){
      prefs[offKey(a.key)] = false; adding = null; applyPrefs(); savePrefs();
      $('st-add').hidden = true; document.body.style.overflow = ''; drawPages(); drawHidden();
      toast(a.name + ' is reinstalled.');
      var sw = $('st-' + a.key); if (sw) sw.focus();
    }, window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches ? 700 : 3100);
  });

  // =========================================================
  // HIDDEN ITEMS (from Mind Body Connect, Good to Know and Out in the World)
  // =========================================================
  // Pages hidden with the eyelids on the Options page and in the menu
  var hubPages = {
    hiddenItems: function(){
      var out = [];
      if (!window.OptionalHide) return out;
      if (!prefs.offWorld && OptionalHide.isHidden('world')) out.push({ key: 'world', label: 'Out in the World' });
      if (!prefs.offRealtalk && OptionalHide.isHidden('realtalk')) out.push({ key: 'realtalk', label: 'Real Talk' });
      return out;
    },
    unhide: function(keys){ keys.forEach(function(k){ OptionalHide.set(k, false); }); },
    hideAgain: function(keys){ keys.forEach(function(k){ OptionalHide.set(k, true); }); }
  };
  function sources(){
    return [
      { page: 'Options page', mod: hubPages },
      { page: 'Mind Body Connect', mod: window.OptionalMind },
      { page: 'Good to Know', mod: window.OptionalKnow },
      { page: 'Out in the World', mod: prefs.offWorld ? null : window.OptionalWorld }
    ].filter(function(s){ return s.mod && s.mod.hiddenItems; });
  }

  function drawHidden(){
    var box = $('st-hidgroups'); box.innerHTML = ''; var total = 0;
    sources().forEach(function(src){
      var items = src.mod.hiddenItems(); if (!items.length) return; total += items.length;
      var g = document.createElement('div'); g.className = 'hidgroup';
      var h = document.createElement('h3'); h.textContent = src.page; g.appendChild(h);
      var ul = document.createElement('ul'); ul.className = 'fhidlist';
      items.forEach(function(it){
        var li = document.createElement('li');
        var sp = document.createElement('span'); sp.textContent = it.label; li.appendChild(sp);
        var b = document.createElement('button'); b.type = 'button'; b.className = 'linkbtn'; b.textContent = 'Bring back';
        b.setAttribute('aria-label', 'Bring back ' + it.label);
        b.addEventListener('click', function(){
          src.mod.unhide([it.key]); drawHidden();
          toast(it.label + ' is back on ' + src.page + '.', function(){ src.mod.hideAgain([it.key]); drawHidden(); });
          var next = box.querySelector('.linkbtn') || $('st-hidempty'); if (next.focus){ if (!next.matches('button')) next.setAttribute('tabindex', '-1'); next.focus(); }
        });
        li.appendChild(b); ul.appendChild(li);
      });
      g.appendChild(ul); box.appendChild(g);
    });
    $('st-hidempty').hidden = total > 0; $('st-hidall').hidden = total < 2;
  }
  $('st-hidall').addEventListener('click', function(){
    var was = sources().map(function(s){ return { mod: s.mod, keys: s.mod.hiddenItems().map(function(i){ return i.key; }) }; });
    was.forEach(function(w){ w.mod.unhide(w.keys); }); drawHidden();
    toast('Everything is back where it was.', function(){ was.forEach(function(w){ w.mod.hideAgain(w.keys); }); drawHidden(); });
  });

  // =========================================================
  // PULSE
  // =========================================================
  function drawPulse(){
    $('st-pulsetap').checked = prefs.pulseTap;
    $('st-pulsetap-note').textContent = prefs.pulseTap ? 'One tap on the heartbeat opens Pulse.' : 'Right now you hold the heartbeat for a few seconds to open it.';
  }
  $('st-pulsetap').addEventListener('change', function(){ prefs.pulseTap = this.checked; drawPulse(); savePrefs(); toast('Saved.'); });

  // =========================================================
  // LOCK (the same PIN and auto-lock as the Bestie page)
  // =========================================================
  function drawLock(){
    var L = window.OptionalLock; if (!L) return;
    var has = L.hasPin && L.hasPin();
    $('st-pin-change').hidden = !has; $('st-nopin').hidden = has;
    var bioOK = L.bioAvailable && L.bioAvailable();
    $('st-bio').checked = !!(L.bioOn && L.bioOn()); $('st-bio').disabled = !bioOK || !has;
    $('st-bio-row').classList.toggle('off', !bioOK || !has); $('st-bio-note').hidden = bioOK;
    var a = L.after ? L.after() : 'closed';
    Array.prototype.forEach.call(document.querySelectorAll('input[name="st-lockafter"]'), function(r){ r.checked = r.value === a; r.disabled = !has; });
  }
  // Change PIN with the current PIN, or with the account password if they forgot it.
  var pinByPw = false, pinFromLock = false;
  function pinMode(byPw){
    pinByPw = byPw; $('st-pin-oldwrap').hidden = byPw; $('st-pin-pwwrap').hidden = !byPw; $('st-pin-forgotnote').hidden = !byPw;
    $('st-pin-swap').textContent = byPw ? 'Use my current PIN instead' : 'Forgot your PIN? Use your password';
    $('st-pin-title').textContent = byPw ? 'Pick a new PIN' : 'Change your PIN';
  }
  function openPin(from, byPw, fromLock){
    ['st-pin-old','st-pin-pw','st-pin-new','st-pin-new2'].forEach(function(id){ $(id).value = ''; }); msg('st-pin-msg');
    pinFromLock = !!fromLock; pinMode(!!byPw); $('st-pin-swap').hidden = !!fromLock;
    openPop('st-pin', from);
  }
  $('st-pin-swap').addEventListener('click', function(){ pinMode(!pinByPw); msg('st-pin-msg'); $(pinByPw ? 'st-pin-pw' : 'st-pin-old').focus(); });
  $('st-pin-change').addEventListener('click', function(){ openPin(this, false, false); });
  $('st-pin-save').addEventListener('click', function(){
    var o = $('st-pin-old').value.trim(), pw = $('st-pin-pw').value, n = $('st-pin-new').value.trim(), n2 = $('st-pin-new2').value.trim(), btn = this;
    if (pinByPw && !pw){ msg('st-pin-msg', 'Type your password first.'); $('st-pin-pw').focus(); return; }
    if (!pinByPw && !/^\d{4,6}$/.test(o)){ msg('st-pin-msg', 'Type your current PIN first.'); $('st-pin-old').focus(); return; }
    if (!/^\d{4,6}$/.test(n)){ msg('st-pin-msg', 'Your new PIN needs 4 to 6 numbers.'); $('st-pin-new').focus(); return; }
    if (n !== n2){ msg('st-pin-msg', 'Those two don’t match. Try again.'); $('st-pin-new2').focus(); return; }
    btn.disabled = true;
    var doIt = pinByPw
      ? Acc.checkPassword(pw).then(function(ok){ if (!ok) throw new Error('wrong-password'); return OptionalLock.setNewPin(n); })
      : OptionalLock.changePin(o, n);
    doIt.then(function(){
        closePop('st-pin'); toast('Your new PIN is set.');
        if (pinFromLock && OptionalLock.unlockNow) OptionalLock.unlockNow();
      },
      function(e){ var m = e && e.message; msg('st-pin-msg', m === 'wrong-pin' ? 'That isn’t your current PIN. Try again.' : m === 'wrong-password' ? 'That isn’t your password. Try again.' : 'Uh-oh... that didn’t save. Give me a moment and try again.'); })
      .then(function(){ btn.disabled = false; });
  });
  $('st-bio').addEventListener('change', function(){
    var sw = this, on = sw.checked; sw.disabled = true;
    OptionalLock.setBio(on).then(function(){ toast(on ? 'Face ID or fingerprint is on. Your PIN still works too.' : 'Face ID or fingerprint is off.'); },
      function(){ sw.checked = !on; toast('That didn’t work. Your PIN still does. Try again in a moment.'); })
      .then(function(){ sw.disabled = false; drawLock(); });
  });
  Array.prototype.forEach.call(document.querySelectorAll('input[name="st-lockafter"]'), function(r){
    r.addEventListener('change', function(){ if (this.checked){ OptionalLock.setAfter(this.value); toast('Saved. ' + this.parentNode.textContent.trim() + '.'); } });
  });

  // =========================================================
  // YOUR JOURNAL: download a copy
  // =========================================================
  $('st-journal-dl').addEventListener('click', function(){
    var btn = this; btn.disabled = true;
    Acc.listEntries('journal').then(function(list){
      if (!list.length){ toast('Your Journal is empty right now.'); return; }
      var lines = ['My Optional Journal', 'Saved ' + new Date().toLocaleString(), ''];
      list.slice().reverse().forEach(function(en){
        var d = new Date(en.at);
        lines.push(d.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' }) + ', ' + d.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' }));
        lines.push((en.value && en.value.text) || ''); lines.push('');
      });
      var blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
      var url = URL.createObjectURL(blob), a = document.createElement('a'), t = new Date();
      a.href = url; a.download = 'optional-journal-' + t.getFullYear() + '-' + ('0' + (t.getMonth() + 1)).slice(-2) + '-' + ('0' + t.getDate()).slice(-2) + '.txt';
      document.body.appendChild(a); a.click(); a.remove(); setTimeout(function(){ URL.revokeObjectURL(url); }, 4000);
      toast('Your Journal is saved to your phone.');
    }, function(){ toast('Uh-oh... I’m at a loss for words. Give me a moment and try again.'); }).then(function(){ btn.disabled = false; });
  });

  // =========================================================
  // ACCOUNT
  // =========================================================
  function drawAccount(){
    var me = dash() ? dash().myLooks() : {}, ch = dash() ? dash().chosen() : {};
    $('st-me-pic').innerHTML = (me[ch.me] || {}).svg || '';
  }
  $('st-me-change').addEventListener('click', function(){
    pickMe = dash().chosen().me; $('st-me-name').value = (app().nick && app().nick()) || ''; msg('st-me-msg');
    fillGrid($('st-me-grid'), dash().myLooks(), pickMe, function(k){ pickMe = k; });
    openPop('st-me', this);
  });
  $('st-me-save').addEventListener('click', function(){
    var name = $('st-me-name').value.trim().slice(0, 20), btn = this; btn.disabled = true;
    var go = name ? app().updateSettings({ nick: name }) : Promise.resolve();
    go.then(function(){ dash().setLooks(pickMe, null); return app().saveAvatar(pickMe); })
      .then(function(){ closePop('st-me'); drawAccount(); toast('Saved.'); }, function(){ msg('st-me-msg', 'Uh-oh... that didn’t save. Give me a moment and try again.'); })
      .then(function(){ btn.disabled = false; });
  });

  var useKey = false;
  function pwMode(k){
    useKey = k; $('st-pw-oldwrap').hidden = k; $('st-pw-keywrap').hidden = !k;
    $('st-pw-swap').textContent = k ? 'Use my current password instead' : 'Forgot it? Use your recovery key';
  }
  $('st-pw-swap').addEventListener('click', function(){ pwMode(!useKey); msg('st-pw-msg'); $(useKey ? 'st-pw-key' : 'st-pw-old').focus(); });
  $('st-pw-change').addEventListener('click', function(){
    ['st-pw-old','st-pw-key','st-pw-new','st-pw-new2'].forEach(function(id){ $(id).value = ''; }); msg('st-pw-msg'); pwMode(false);
    openPop('st-pw', this);
  });
  $('st-pw-save').addEventListener('click', function(){
    var o = useKey ? $('st-pw-key').value.trim() : $('st-pw-old').value, a = $('st-pw-new').value, b = $('st-pw-new2').value, btn = this;
    if (!o){ msg('st-pw-msg', useKey ? 'Type your recovery key first.' : 'Type your current password first.'); $(useKey ? 'st-pw-key' : 'st-pw-old').focus(); return; }
    if (a.length < 10){ msg('st-pw-msg', 'Your new password needs at least 10 characters.'); $('st-pw-new').focus(); return; }
    if (a !== b){ msg('st-pw-msg', 'Those two don’t match. Try again.'); $('st-pw-new2').focus(); return; }
    btn.disabled = true; btn.textContent = 'Checking…';
    Acc.isLeakedPassword(a).then(function(leaked){
      if (leaked){ msg('st-pw-msg', 'That password has shown up in a data breach somewhere. Pick a different one.'); return; }
      return (useKey ? Acc.changePasswordWithKey(o, a) : Acc.changePassword(o, a)).then(function(){
        ['st-pw-old','st-pw-key','st-pw-new','st-pw-new2'].forEach(function(id){ $(id).value = ''; });
        closePop('st-pw'); toast('Your new password is set.');
      });
    }).catch(function(e){
      var m = e && e.message;
      msg('st-pw-msg', m === 'wrong-password' ? 'That isn’t your current password. Try again.' : m === 'wrong-key' ? 'That recovery key didn’t work. Check it and try again.' : m || 'Uh-oh... that didn’t save. Give me a moment and try again.');
    }).then(function(){ btn.disabled = false; btn.textContent = 'Save password'; });
  });

  $('st-logout').addEventListener('click', function(){ openPop('st-out', this); });
  $('st-out-yes').addEventListener('click', function(){ closePop('st-out'); app().logOut(); });

  $('st-delete').addEventListener('click', function(){ $('st-del-pw').value = ''; msg('st-del-msg'); openPop('st-del', this); });
  $('st-del-yes').addEventListener('click', function(){
    var pw = $('st-del-pw').value, btn = this;
    if (!pw){ msg('st-del-msg', 'Type your password first.'); $('st-del-pw').focus(); return; }
    btn.disabled = true; btn.textContent = 'Deleting…';
    Acc.checkPassword(pw).then(function(ok){
      if (!ok){ msg('st-del-msg', 'That isn’t your password. Try again.'); $('st-del-pw').focus(); return; }
      return Acc.deleteAccount().then(function(){
        $('st-del').hidden = true; document.body.style.overflow = '';
        app().wipeLocal();
      });
    }).catch(function(e){
      msg('st-del-msg', e && e.message === 'not-set-up' ? 'Deleting accounts isn’t switched on yet. Try again soon.' : 'Uh-oh... I’m at a loss for words. Nothing was deleted. Give me a moment and try again.');
    }).then(function(){ btn.disabled = false; btn.textContent = 'Delete my account'; });
  });

  // ---------- drawing the whole page ----------
  function drawAll(){ drawBestie(); drawPages(); drawHidden(); drawPulse(); drawLock(); drawAccount(); }
  window.addEventListener('hashchange', function(){ toastEl.hidden = true; if (location.hash === '#settings') drawAll(); });

  window.OptionalSettings = {
    prefs: function(){ return prefs; },
    start: function(p){ fill(p || {}); applyPrefs(); drawAll(); },
    reset: function(){ fill({}); closeAllFolds(); },
    // Open Settings, with one section already unfolded (e.g. from "Go to Settings" on the hide pop-up)
    // Open Settings (always folded, like it is from the menu)
    open: function(){ closeAllFolds(); app().go('settings'); drawAll(); },
    // "Forgot your PIN?" on the lock screen: prove it's you with your password, then pick a new PIN.
    forgotPin: function(from){ openPin(from, true, true); },
    isOff: function(id){ return id === 'world' ? !!prefs.offWorld : false; }
  };
  if (location.hash === '#settings') drawAll();
})();

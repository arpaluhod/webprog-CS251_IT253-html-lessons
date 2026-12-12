(function(){
  var bootLines = [
    "> INITIALIZING INTERFACE...",
    "> LOADING COMMANDER FILE...",
    "> DECRYPTING PROFILE DATA...",
    "> SYNC COMPLETE // WELCOME"
  ];

  var bootEl = document.getElementById('boot');
  var cutsceneEl = document.getElementById('cutscene');
  var flashEl = document.getElementById('flash');
  var skipBtn = document.getElementById('skip');
  var enterBtn = document.getElementById('enter-btn');

  var skipped = false;
  var timers = [];

  function schedule(fn, delay){
    var t = setTimeout(fn, delay);
    timers.push(t);
    return t;
  }
  function clearAllTimers(){
    timers.forEach(clearTimeout);
    timers = [];
  }

  function typeLine(el, text, speed, onDone){
    var i = 0;
    el.classList.add('shown');
    var cursor = document.createElement('span');
    cursor.className = 'cursor';
    function step(){
      if (skipped) return;
      el.textContent = text.slice(0, i);
      el.appendChild(cursor);
      i++;
      if (i <= text.length){
        schedule(step, speed);
      } else {
        cursor.remove();
        if (onDone) onDone();
      }
    }
    step();
  }

  function runBoot(){
    var delay = 300;
    bootLines.forEach(function(line, idx){
      schedule(function(){
        if (skipped) return;
        var p = document.createElement('div');
        p.className = 'line';
        bootEl.appendChild(p);
        typeLine(p, line, 26, function(){
          if (idx === bootLines.length - 1){
            schedule(runCutscene, 650);
          }
        });
      }, delay);
      delay += line.length * 26 + 350;
    });
  }

  function revealCutsceneParts(){
    var kicker = cutsceneEl.querySelector('.kicker');
    var title = cutsceneEl.querySelector('.title-main');
    var sub = cutsceneEl.querySelector('.subtitle');
    kicker.classList.add('reveal');
    title.classList.add('reveal');
    sub.classList.add('reveal');
    enterBtn.classList.add('reveal');
  }

  function runCutscene(){
    if (skipped) return;
    flashEl.classList.add('fire');
    bootEl.style.display = 'none';
    cutsceneEl.classList.add('active');

    var kicker = cutsceneEl.querySelector('.kicker');
    var title = cutsceneEl.querySelector('.title-main');
    var sub = cutsceneEl.querySelector('.subtitle');

    schedule(function(){ kicker.classList.add('reveal'); }, 200);
    schedule(function(){ title.classList.add('reveal'); }, 500);
    schedule(function(){ sub.classList.add('reveal'); }, 950);
    schedule(function(){ enterBtn.classList.add('reveal'); skipped = true; }, 1300);
  }

  function skipIntro(){
    if (skipped) return;
    skipped = true;
    clearAllTimers();
    bootEl.style.display = 'none';
    flashEl.classList.remove('fire');
    cutsceneEl.classList.add('active');
    revealCutsceneParts();
  }

  skipBtn.addEventListener('click', skipIntro);
  bootEl.addEventListener('click', skipIntro);
  document.addEventListener('keydown', function(e){
    if (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape') skipIntro();
  });

  runBoot();
})();

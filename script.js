(function(){
  var overlay = document.getElementById('introOverlay');
  if(!overlay){ document.body.classList.remove('is-loading'); return; }
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var delay = reduced ? 0 : 6950;
  setTimeout(function(){
    overlay.remove();
    document.body.classList.remove('is-loading');
  }, delay);
})();

(function(){
  var typedEl = document.getElementById('leadTyped');
  var cursorEl = document.getElementById('leadCursor');
  if(!typedEl) return;

  var fullText = 'eu projeto e publico páginas rápidas e sob medida pra pequenos negócios venderem online — sem agência, sem enrolação, sem mensalidade.';
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if(reduced){
    typedEl.textContent = fullText;
    return;
  }

  function typeLead(){
    var i = 0;
    (function step(){
      if(i >= fullText.length) return;
      typedEl.textContent += fullText.charAt(i);
      i++;
      setTimeout(step, 12 + Math.random()*22);
    })();
  }

  var overlay = document.getElementById('introOverlay');
  var startDelay = overlay ? 6950 + 1000 : 300;
  setTimeout(typeLead, startDelay);
})();

(function(){
  var targets = document.querySelectorAll('.reveal, .reveal-group');
  if(!('IntersectionObserver' in window) || !targets.length){
    targets.forEach(function(el){ el.classList.add('in-view'); });
    return;
  }
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
      if(entry.isIntersecting){
        entry.target.classList.add('in-view');
        io.unobserve(entry.target);
      }
    });
  }, {threshold:0.15, rootMargin:'0px 0px -60px 0px'});
  targets.forEach(function(el){ io.observe(el); });
})();

(function(){
  var win = document.querySelector('.ide-window');
  if(!win) return;

  var codeEl = document.getElementById('ideCode');
  var lineNumsEl = document.getElementById('ideLineNums');
  var commitTextEl = document.getElementById('ideCommitText');
  var commitBtn = document.getElementById('ideCommitBtn');
  var toastEl = document.getElementById('ideToast');
  var badgeEl = document.getElementById('ideBadge');
  var gitFileEl = document.getElementById('ideGitFile');
  var gitEmptyEl = document.getElementById('ideGitEmpty');
  var termEl = document.getElementById('ideTerminal');
  var termPanelEl = win.querySelector('.ide-panel[data-panel="terminal"]');
  var editorPanelEl = win.querySelector('.ide-panel[data-panel="editor"]');
  var tabs = win.querySelectorAll('.ide-tab');
  var sideBtns = win.querySelectorAll('.ide-side-btn[data-view]');
  var panels = win.querySelectorAll('.ide-panel');
  var commitMsg = 'feat: publica landing page da santi.lab';
  var deployCmd = 'npm run deploy';

  var codeTokens = [
    {t:'<section', c:'tag'}, {t:' ', c:'txt'}, {t:'class', c:'attr'}, {t:'=', c:'p'}, {t:'"hero"', c:'str'}, {t:'>', c:'tag'},
    {t:'\n  ', c:'txt'},
    {t:'<div', c:'tag'}, {t:' ', c:'txt'}, {t:'class', c:'attr'}, {t:'=', c:'p'}, {t:'"kicker"', c:'str'}, {t:'>', c:'tag'},
    {t:'\n    ', c:'txt'},
    {t:'<span', c:'tag'}, {t:' ', c:'txt'}, {t:'class', c:'attr'}, {t:'=', c:'p'}, {t:'"pulse"', c:'str'}, {t:'>', c:'tag'}, {t:'</span>', c:'tag'},
    {t:'\n    ', c:'txt'},
    {t:'aceitando novos projetos', c:'txt'},
    {t:'\n  ', c:'txt'},
    {t:'</div>', c:'tag'},
    {t:'\n  ', c:'txt'},
    {t:'<h1>', c:'tag'},
    {t:'\n    ', c:'txt'},
    {t:'sua landing page', c:'txt'},
    {t:'\n    ', c:'txt'},
    {t:'<span', c:'tag'}, {t:' ', c:'txt'}, {t:'class', c:'attr'}, {t:'=', c:'p'}, {t:'"accent"', c:'str'}, {t:'>', c:'tag'}, {t:'no ar', c:'txt'}, {t:'</span>', c:'tag'},
    {t:'\n  ', c:'txt'},
    {t:'</h1>', c:'tag'},
    {t:'\n  ', c:'txt'},
    {t:'<p', c:'tag'}, {t:' ', c:'txt'}, {t:'class', c:'attr'}, {t:'=', c:'p'}, {t:'"lead"', c:'str'}, {t:'>', c:'tag'},
    {t:'\n    ', c:'txt'},
    {t:'rápida, sob medida, sem', c:'txt'},
    {t:'\n    ', c:'txt'},
    {t:'agência e sem mensalidade.', c:'txt'},
    {t:'\n  ', c:'txt'},
    {t:'</p>', c:'tag'},
    {t:'\n  ', c:'txt'},
    {t:'<a', c:'tag'}, {t:' ', c:'txt'}, {t:'class', c:'attr'}, {t:'=', c:'p'}, {t:'"btn-primary"', c:'str'}, {t:' ', c:'txt'}, {t:'href', c:'attr'}, {t:'=', c:'p'}, {t:'"#contato"', c:'str'}, {t:'>', c:'tag'},
    {t:'\n    ', c:'txt'},
    {t:'pedir minha página', c:'txt'},
    {t:'\n  ', c:'txt'},
    {t:'</a>', c:'tag'},
    {t:'\n', c:'txt'},
    {t:'</section>', c:'tag'}
  ];

  var deployLines = [
    {t:'', ms:80},
    {t:'> santilab@1.0.0 deploy', c:'is-muted', ms:120},
    {t:'> vite build && vite deploy', c:'is-muted', ms:220},
    {t:'', ms:160},
    {t:'  building for production...', c:'is-info', ms:420},
    {t:'  ✓ 42 modules transformed', c:'is-ok', ms:180},
    {t:'  dist/index.html                 2.14 kB', ms:90},
    {t:'  dist/assets/index-a8f3c1.css     9.87 kB', ms:90},
    {t:'  dist/assets/index-b2e4d2.js     54.32 kB', ms:90},
    {t:'', ms:140},
    {t:'  ✓ build complete in 1.8s', c:'is-ok', ms:260},
    {t:'', ms:160},
    {t:'  deploying to santilab.com...', c:'is-info', ms:420},
    {t:'  ✓ deploy complete', c:'is-ok', ms:200}
  ];

  function switchView(view){
    tabs.forEach(function(tab){ tab.classList.toggle('is-active', tab.dataset.tab===view); });
    sideBtns.forEach(function(btn){ btn.classList.toggle('is-active', btn.dataset.view===view); });
    panels.forEach(function(p){ p.classList.toggle('is-active', p.dataset.panel===view); });
  }

  var timers = [];
  function after(ms, fn){ timers.push(setTimeout(fn, ms)); }
  function clearTimers(){ timers.forEach(clearTimeout); timers = []; }

  function updateLineNums(){
    var lines = codeEl.textContent.split('\n').length;
    var out = [];
    for(var n = 1; n <= lines; n++){ out.push(n); }
    lineNumsEl.textContent = out.join('\n');
  }

  function typeCode(cb){
    codeEl.innerHTML = '';
    lineNumsEl.textContent = '1';
    var i = 0, j = 0, span = null;
    function step(){
      if(i >= codeTokens.length){ cb(); return; }
      var token = codeTokens[i];
      if(j === 0){
        span = document.createElement('span');
        span.className = 'tok-' + token.c;
        codeEl.appendChild(span);
      }
      span.textContent += token.t[j];
      j++;
      if(j >= token.t.length){ i++; j = 0; }
      updateLineNums();
      editorPanelEl.scrollTop = editorPanelEl.scrollHeight;
      after(10 + Math.random()*16, step);
    }
    step();
  }

  function typeCommit(msg, cb){
    commitTextEl.textContent = '';
    var i = 0;
    function step(){
      if(i >= msg.length){ cb(); return; }
      commitTextEl.textContent += msg.charAt(i);
      i++;
      after(26 + Math.random()*28, step);
    }
    step();
  }

  function resetGit(){
    gitFileEl.style.display = '';
    gitEmptyEl.style.display = 'none';
    badgeEl.textContent = '1';
    badgeEl.style.display = '';
    commitBtn.classList.remove('is-done', 'is-pressed');
    commitTextEl.textContent = '';
    toastEl.classList.remove('is-visible');
  }

  function typeTerminalCmd(cb){
    termEl.innerHTML = '';
    var promptLine = document.createElement('div');
    promptLine.className = 'ide-term-line';
    var prompt = document.createElement('span');
    prompt.className = 'ide-term-prompt';
    prompt.textContent = '➜ santilab';
    var cmdSpan = document.createElement('span');
    cmdSpan.className = 'ide-term-cmd';
    var cursor = document.createElement('span');
    cursor.className = 'ide-cursor';
    promptLine.appendChild(prompt);
    promptLine.appendChild(document.createTextNode(' '));
    promptLine.appendChild(cmdSpan);
    promptLine.appendChild(cursor);
    termEl.appendChild(promptLine);

    var i = 0;
    function step(){
      if(i >= deployCmd.length){ cursor.remove(); cb(); return; }
      cmdSpan.textContent += deployCmd.charAt(i);
      i++;
      after(30 + Math.random()*35, step);
    }
    step();
  }

  function streamDeployOutput(cb){
    var i = 0;
    function step(){
      if(i >= deployLines.length){ after(300, cb); return; }
      var line = deployLines[i];
      var div = document.createElement('div');
      div.className = 'ide-term-line' + (line.c ? ' ' + line.c : '');
      div.textContent = line.t || ' ';
      termEl.appendChild(div);
      termPanelEl.scrollTop = termPanelEl.scrollHeight;
      i++;
      after(line.ms, step);
    }
    step();
  }

  function runCycle(){
    resetGit();
    termEl.innerHTML = '';
    switchView('editor');
    after(500, function(){
      typeCode(function(){
        after(900, function(){
          switchView('git');
          after(600, function(){
            typeCommit(commitMsg, function(){
              after(500, function(){
                commitBtn.classList.add('is-pressed');
                after(180, function(){
                  commitBtn.classList.remove('is-pressed');
                  commitBtn.classList.add('is-done');
                  gitFileEl.style.display = 'none';
                  gitEmptyEl.style.display = '';
                  badgeEl.style.display = 'none';
                  after(500, function(){
                    switchView('terminal');
                    after(400, function(){
                      typeTerminalCmd(function(){
                        after(250, function(){
                          streamDeployOutput(function(){
                            toastEl.classList.add('is-visible');
                            after(3000, function(){
                              toastEl.classList.remove('is-visible');
                              after(1200, runCycle);
                            });
                          });
                        });
                      });
                    });
                  });
                });
              });
            });
          });
        });
      });
    });
  }

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduced){
    codeEl.textContent = codeTokens.map(function(t){ return t.t; }).join('');
    updateLineNums();
    switchView('terminal');
    gitFileEl.style.display = 'none';
    gitEmptyEl.style.display = '';
    badgeEl.style.display = 'none';
    termEl.innerHTML = '';
    var promptLine = document.createElement('div');
    promptLine.className = 'ide-term-line';
    promptLine.innerHTML = '<span class="ide-term-prompt">➜ santilab</span> <span class="ide-term-cmd">' + deployCmd + '</span>';
    termEl.appendChild(promptLine);
    deployLines.forEach(function(line){
      var div = document.createElement('div');
      div.className = 'ide-term-line' + (line.c ? ' ' + line.c : '');
      div.textContent = line.t || ' ';
      termEl.appendChild(div);
    });
    toastEl.classList.add('is-visible');
    return;
  }

  var running = false;
  if('IntersectionObserver' in window){
    var io2 = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if(entry.isIntersecting && !running){
          running = true;
          runCycle();
        } else if(!entry.isIntersecting && running){
          running = false;
          clearTimers();
        }
      });
    }, {threshold:0.3});
    io2.observe(win);
  } else {
    running = true;
    runCycle();
  }
})();

(function(){
  var toggle = document.getElementById('navToggle');
  var links = document.getElementById('navLinks');
  if(!toggle || !links) return;

  function closeMenu(){
    toggle.classList.remove('is-open');
    links.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
  }

  toggle.addEventListener('click', function(){
    var isOpen = links.classList.toggle('is-open');
    toggle.classList.toggle('is-open', isOpen);
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  links.addEventListener('click', function(e){
    if(e.target.tagName === 'A') closeMenu();
  });

  window.addEventListener('resize', function(){
    if(window.innerWidth > 800) closeMenu();
  });
})();

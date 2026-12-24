/* Draft improvements. Each entry patches the live page inside the review iframe only.
   id, group, page ('index' | 'docs'), title, why, target (selector to scroll to),
   hint (how to try it), apply(doc, win), noPreview */

(function () {
  var REPO = 'https://github.com/SeicheAcoustics/Seiche';
  var RELEASE_DOWNLOAD = REPO + '/releases/download/v1.0.2/Seiche-v1.0.2-';

  function all(doc, selector) { return Array.prototype.slice.call(doc.querySelectorAll(selector)); }
  function css(doc, rules) {
    var style = doc.createElement('style');
    style.textContent = rules;
    doc.head.appendChild(style);
  }
  function el(doc, tag, attributes, html) {
    var node = doc.createElement(tag);
    Object.keys(attributes || {}).forEach(function (name) { node.setAttribute(name, attributes[name]); });
    if (html) node.innerHTML = html;
    return node;
  }
  function detectOperatingSystem(win) {
    var ua = win.navigator.userAgent;
    if (/Android|iPhone|iPad/i.test(ua)) return null;
    if (/Mac/i.test(ua)) return 'macOS';
    if (/Win/i.test(ua)) return 'Windows';
    if (/Linux/i.test(ua)) return 'Linux';
    return null;
  }
  function downloadColumn(doc, operatingSystem) {
    return all(doc, '.download-col').filter(function (column) {
      return column.querySelector('h3').textContent === operatingSystem;
    })[0];
  }

  /* The chamber keeps its state private, so mirror its drag logic and drive it with synthetic pointer events. */
  function chamberController(doc, win) {
    if (win.chamberDraftController) return win.chamberDraftController;
    var stage = doc.getElementById('chamber-stage');
    var room = [[0.14, 0.30], [0.56, 0.12], [0.88, 0.28], [0.78, 0.78], [0.30, 0.86], [0.10, 0.58]];
    var positions = { source: { x: 0.30, y: 0.52 }, listener: { x: 0.65, y: 0.48 } };
    var dragging = null;

    function isInsideRoom(point) {
      var inside = false;
      for (var i = 0, j = room.length - 1; i < room.length; j = i++) {
        if ((room[i][1] > point.y) !== (room[j][1] > point.y) &&
            point.x < (room[j][0] - room[i][0]) * (point.y - room[i][1]) / (room[j][1] - room[i][1]) + room[i][0]) inside = !inside;
      }
      return inside;
    }
    function toStagePoint(event) {
      var rect = stage.getBoundingClientRect();
      return { x: (event.clientX - rect.left) / rect.width, y: (event.clientY - rect.top) / rect.height };
    }
    function pixelDistance(first, second) {
      return Math.hypot((first.x - second.x) * stage.clientWidth, (first.y - second.y) * stage.clientHeight);
    }
    stage.addEventListener('pointerdown', function (event) {
      var point = toStagePoint(event);
      var toSource = pixelDistance(point, positions.source);
      var toListener = pixelDistance(point, positions.listener);
      if (toSource < 28 && toSource <= toListener) dragging = 'source';
      else if (toListener < 28) dragging = 'listener';
      else if (isInsideRoom(point)) { positions.source = point; dragging = 'source'; }
    });
    win.addEventListener('pointermove', function (event) {
      var point = toStagePoint(event);
      if (dragging && isInsideRoom(point)) positions[dragging] = point;
    });
    win.addEventListener('pointerup', function () { dragging = null; });

    function fire(target, type, point) {
      var rect = stage.getBoundingClientRect();
      target.dispatchEvent(new win.PointerEvent(type, {
        bubbles: true, cancelable: true,
        clientX: rect.left + point.x * rect.width,
        clientY: rect.top + point.y * rect.height
      }));
    }
    function drag(from, to) {
      fire(stage, 'pointerdown', from);
      fire(win, 'pointermove', to);
      fire(win, 'pointerup', to);
    }
    win.chamberDraftController = {
      moveSourceBy: function (dx, dy) {
        drag(positions.source, { x: positions.source.x + dx, y: positions.source.y + dy });
      },
      reset: function () {
        drag(positions.listener, { x: 0.65, y: 0.48 });
        drag(positions.source, { x: 0.30, y: 0.52 });
      }
    };
    return win.chamberDraftController;
  }

  window.IMPROVEMENTS = [
    /* ---------------- Fixes ---------------- */
    {
      id: 'F1', group: 'Fixes', page: 'index', title: 'CLI "Copy" copies the whole command',
      why: 'The button drops --method ray --n-rays 10000, which are visible in the snippet.',
      target: '#panel-cli', hint: 'Click Copy, then paste somewhere.',
      apply: function (doc) {
        doc.getElementById('tab-cli').click();
        doc.querySelector('.copy-btn').setAttribute('data-copy', './build/SeicheCLI --project my_room.room --output renders/my_room --method ray --n-rays 10000');
      }
    },
    {
      id: 'F2', group: 'Fixes', page: 'index', title: '"Active Rays" shows the real ray count',
      why: 'The readout says 36, but the canvas draws 18 rays (the number is bounces × 12).',
      target: '.chamber-telemetry', hint: 'Switch material presets; it stays at 18.',
      apply: function (doc, win) {
        var readout = doc.getElementById('stat-rays');
        function correct() { if (readout.textContent !== '18') readout.textContent = '18'; }
        new win.MutationObserver(correct).observe(readout, { childList: true });
        correct();
      }
    },
    {
      id: 'F3', group: 'Fixes', page: 'index', title: 'Correct screenshot dimensions',
      why: 'The markup says 1440×900 but the image is 2398×1650, so the page jumps as it loads.',
      target: '.app-frame', hint: 'Only visible on a slow connection.',
      apply: function (doc) {
        var image = doc.querySelector('.app-frame img');
        image.width = 2398;
        image.height = 1650;
      }
    },
    {
      id: 'F4', group: 'Fixes', page: 'docs', title: 'Contents highlights "Getting Help" at page bottom',
      why: 'The last section is too short to ever reach the highlight zone.',
      target: '#help', hint: 'Scroll to the very bottom. Desktop width.',
      apply: function (doc, win) {
        function highlightLast() {
          if (win.innerHeight + win.scrollY < doc.documentElement.scrollHeight - 4) return;
          all(doc, '.docs-toc a').forEach(function (link) {
            link.classList.toggle('is-active', link.getAttribute('href') === '#help');
          });
        }
        win.addEventListener('scroll', function () { win.setTimeout(highlightLast, 60); });
      }
    },
    {
      id: 'F5', group: 'Fixes', page: 'docs', title: 'Mobile contents closes after a tap',
      why: 'It stays expanded and pushes the section you jumped to.',
      target: '.docs-toc-mobile', hint: 'Use Phone width, open "On this page", tap a link.',
      apply: function (doc) {
        var drawer = doc.querySelector('.docs-toc-mobile');
        all(doc, '.docs-toc-mobile a').forEach(function (link) {
          link.addEventListener('click', function () { drawer.open = false; });
        });
      }
    },
    {
      id: 'F6', group: 'Fixes', page: 'index', title: 'Keep a Download link in the phone menu',
      why: 'Below 720px the header Download button is hidden and the menu has no replacement.',
      target: '.site-header', hint: 'Use Phone width and open the menu.',
      apply: function (doc) {
        var link = el(doc, 'a', { href: REPO + '/releases/latest', target: '_blank', class: 'draft-menu-download' }, 'Download latest release');
        doc.getElementById('site-nav').appendChild(link);
        css(doc, '.draft-menu-download{display:none}@media(max-width:720px){.draft-menu-download{display:block}}');
      }
    },
    {
      id: 'F7', group: 'Fixes', page: 'index', title: 'Honest download label on phones and tablets',
      why: '"Download Seiche" on a phone leads to desktop-only archives.',
      target: '#hero-download-btn', hint: 'Preview forces the phone label.',
      apply: function (doc) { doc.getElementById('hero-download-label').textContent = 'Desktop downloads'; }
    },
    {
      id: 'F8', group: 'Fixes', page: 'index', title: 'Add a favicon',
      why: 'Neither page has one, so tabs and bookmarks show a blank icon.',
      hint: 'Look at this review tab\'s icon.',
      apply: function () {
        var icon = document.querySelector('link[rel="icon"]') || document.head.appendChild(el(document, 'link', { rel: 'icon' }));
        icon.href = '../assets/logo-filled.svg';
      }
    },
    {
      id: 'F9', group: 'Fixes', page: 'index', title: '"Contribute .mat Data" goes to the materials folder',
      why: 'It currently lands on the repository root.',
      target: '#community .action-row', hint: 'Click the button.',
      apply: function (doc) { doc.querySelectorAll('#community .action-row a')[1].href = REPO + '/tree/main/materials'; }
    },

    /* ---------------- Navigation ---------------- */
    {
      id: 'N1', group: 'Navigation', page: 'docs', title: 'Same header menu on both pages',
      why: 'Docs says "Workflow" and has no Engines or Open Source; home says "Workspace". Also drops Discord from the docs header, matching home.',
      target: '.site-header',
      apply: function (doc) {
        doc.getElementById('site-nav').innerHTML =
          '<a href="index.html#workflow">Workspace</a><a href="index.html#engines">Engines</a><a href="index.html#download">Download</a>' +
          '<a href="index.html#community">Open Source</a><a href="docs.html" aria-current="page">Docs</a>' +
          '<a href="' + REPO + '" target="_blank">GitHub</a>';
      }
    },
    {
      id: 'N2', group: 'Navigation', page: 'index', title: 'Underline the current section while scrolling',
      why: 'Shows where you are on the long home page.',
      target: '#engines', hint: 'Scroll and watch the header.',
      apply: function (doc, win) {
        function update() {
          var current = null;
          all(doc, 'main section[id]').forEach(function (section) {
            if (section.getBoundingClientRect().top < win.innerHeight * 0.4) current = section.id;
          });
          all(doc, '#site-nav a').forEach(function (link) {
            if (link.getAttribute('href') === '#' + current) link.setAttribute('aria-current', 'page');
            else link.removeAttribute('aria-current');
          });
        }
        win.addEventListener('scroll', update, { passive: true });
        update();
      }
    },
    {
      id: 'N3', group: 'Navigation', page: 'index', title: 'Phone menu: Esc / outside tap closes, icon becomes ×',
      why: 'Currently only the toggle or a link closes it.',
      target: '.site-header', hint: 'Phone width. Open the menu, then tap outside.',
      apply: function (doc, win) {
        var toggle = doc.getElementById('nav-toggle');
        var nav = doc.getElementById('site-nav');
        var path = toggle.querySelector('path');
        function close() { if (nav.classList.contains('is-open')) toggle.click(); }
        new win.MutationObserver(function () {
          path.setAttribute('d', nav.classList.contains('is-open') ? 'M6 6l12 12M18 6 6 18' : 'M4 7h16M4 12h16M4 17h16');
        }).observe(nav, { attributes: true });
        doc.addEventListener('keydown', function (event) { if (event.key === 'Escape') close(); });
        doc.addEventListener('click', function (event) {
          if (!nav.contains(event.target) && !toggle.contains(event.target)) close();
        });
      }
    },
    {
      id: 'N4', group: 'Navigation', page: 'docs', title: 'Back-to-top button',
      why: 'The guide is long, especially on phones.',
      target: '#cli', hint: 'Bottom-right corner.',
      apply: function (doc, win) {
        var button = el(doc, 'button', { type: 'button', class: 'btn btn-secondary btn-compact draft-top' }, '↑ Top');
        button.addEventListener('click', function () { win.scrollTo({ top: 0, behavior: 'smooth' }); });
        doc.body.appendChild(button);
        css(doc, '.draft-top{position:fixed;right:20px;bottom:20px;z-index:90;box-shadow:var(--shadow-frame)}');
      }
    },
    {
      id: 'N5', group: 'Navigation', page: 'docs', title: 'Reading-progress bar on the guide',
      why: 'The home page has one; the long page does not.',
      target: '#rendering', hint: 'Thin blue line at the very top while scrolling.',
      apply: function (doc, win) {
        var bar = doc.body.appendChild(el(doc, 'div', { class: 'scroll-progress' }));
        function update() {
          bar.style.transform = 'scaleX(' + win.scrollY / (doc.documentElement.scrollHeight - win.innerHeight) + ')';
        }
        win.addEventListener('scroll', update, { passive: true });
        update();
      }
    },
    {
      id: 'N6', group: 'Navigation', page: 'index', title: 'Mark external links in the header',
      why: 'GitHub opens a new tab; an arrow says so.',
      target: '.site-header',
      apply: function (doc) { css(doc, '.site-nav a[target="_blank"]::after{content:" ↗";color:var(--ink-muted);font-size:.8em}'); }
    },
    {
      id: 'N7', group: 'Navigation', page: 'index', title: '"Skip to content" link for keyboard users',
      why: 'Keyboard and screen-reader users tab through the whole header first.',
      hint: 'Shown focused in preview; normally appears on first Tab.',
      apply: function (doc) {
        doc.querySelector('main').id = 'main-content';
        var link = el(doc, 'a', { href: '#main-content', class: 'btn btn-primary draft-skip' }, 'Skip to content');
        doc.body.insertBefore(link, doc.body.firstChild);
        css(doc, '.draft-skip{position:fixed;left:12px;top:-80px;z-index:300}.draft-skip:focus{top:12px}');
        link.focus({ preventScroll: true });
      }
    },

    /* ---------------- Hero ---------------- */
    {
      id: 'H1', group: 'Hero', page: 'index', title: 'Drop the hero "GitHub ↗" link',
      why: 'GitHub is already in the header; with Discord added, the row is crowded.',
      target: '.hero-actions',
      apply: function (doc) { doc.querySelector('.hero-actions .btn-text-link').remove(); }
    },
    {
      id: 'H2', group: 'Hero', page: 'index', title: 'Make "MIT" link to the license',
      why: 'People checking licensing can verify in one click.',
      target: '.hero-facts',
      apply: function (doc) {
        var fact = doc.querySelector('.hero-facts span');
        fact.innerHTML = fact.innerHTML.replace('MIT', '<a href="' + REPO + '/blob/main/LICENSE" target="_blank">MIT</a>');
      }
    },
    {
      id: 'H3', group: 'Hero', page: 'index', title: 'Say what you can download today',
      why: 'Visitors see "1.1.0 coming soon" but not that 1.0.2 is available now.',
      target: '.hero-facts',
      apply: function (doc) { doc.querySelector('.hero-facts span').innerHTML = '<i class="fact-dot"></i>v1.0.2 available · v1.1.0 coming soon · MIT'; }
    },
    {
      id: 'H4', group: 'Hero', page: 'index', title: 'Reset button for the room preview',
      why: 'After dragging around there is no way back to the starting layout.',
      target: '.chamber-workbench', hint: 'Drag source or listener, then press Reset.',
      apply: function (doc, win) {
        var controller = chamberController(doc, win);
        var button = el(doc, 'button', { type: 'button', class: 'draft-reset' }, '↺ Reset');
        css(doc, '.draft-reset{font:600 .78rem var(--font-body);padding:5px 10px;border:1px dashed var(--border-strong);border-radius:999px;background:#fff;cursor:pointer}');
        button.addEventListener('click', function () { controller.reset(); });
        doc.querySelector('.chamber-presets').appendChild(button);
      }
    },
    {
      id: 'H5', group: 'Hero', page: 'index', title: 'Arrow keys move the sound source',
      why: 'The preview is mouse/touch only today.',
      target: '.chamber-workbench', hint: 'Click the Timber button, then use arrow keys.',
      apply: function (doc, win) {
        var controller = chamberController(doc, win);
        var moves = { ArrowLeft: [-0.03, 0], ArrowRight: [0.03, 0], ArrowUp: [0, -0.03], ArrowDown: [0, 0.03] };
        doc.querySelector('.chamber-workbench').addEventListener('keydown', function (event) {
          if (!moves[event.key]) return;
          event.preventDefault();
          controller.moveSourceBy(moves[event.key][0], moves[event.key][1]);
        });
        doc.getElementById('chamber-stage').setAttribute('tabindex', '0');
      }
    },
    {
      id: 'H6', group: 'Hero', page: 'index', title: 'Explain each material preset on hover',
      why: 'Gives the buttons a little acoustic meaning.',
      target: '.chamber-presets', hint: 'Hover a preset.',
      apply: function (doc) {
        var descriptions = {
          timber: 'Timber: moderate absorption (α 0.24), warm decay',
          concrete: 'Concrete: very reflective (α 0.06), long decay',
          foam: 'Foam: highly absorptive (α 0.72), nearly dry',
          glass: 'Glass: reflective (α 0.12), bright long decay'
        };
        all(doc, '.preset-btn').forEach(function (button) { button.title = descriptions[button.dataset.preset]; });
      }
    },
    {
      id: 'H7', group: 'Hero', page: 'index', title: 'Larger tap targets on phones',
      why: 'Preset chips are about 30px tall; 44px is the usual touch minimum.',
      target: '.chamber-presets', hint: 'Phone width.',
      apply: function (doc) { css(doc, '@media(max-width:720px){.preset-btn{min-height:44px;padding-inline:16px}.engine-tab{min-height:44px}}'); }
    },

    /* ---------------- Download ---------------- */
    {
      id: 'D1', group: 'Download', page: 'index', title: 'Highlight the visitor\'s operating system',
      why: 'Points to the right card at a glance.',
      target: '#download',
      apply: function (doc, win) {
        var column = downloadColumn(doc, detectOperatingSystem(win) || 'macOS');
        column.classList.add('draft-yours');
        column.querySelector('.os-heading').appendChild(el(doc, 'span', { class: 'spec-badge' }, 'Your system'));
        css(doc, '.draft-yours{background:var(--wave-tint)}');
      }
    },
    {
      id: 'D2', group: 'Download', page: 'index', title: 'Buttons name their platform',
      why: 'Three identical "Latest release" buttons are ambiguous, especially to screen readers.',
      target: '#download',
      apply: function (doc) {
        all(doc, '.download-col').forEach(function (column) {
          column.querySelector('.btn span').textContent = 'Download for ' + column.querySelector('h3').textContent;
        });
      }
    },
    {
      id: 'D3', group: 'Download', page: 'index', title: 'Buttons download the file directly',
      why: 'Skips the GitHub release page. Trade-off: the v1.0.2 links need updating each release.',
      target: '#download', hint: 'Clicking really downloads v1.0.2.',
      apply: function (doc) {
        downloadColumn(doc, 'Windows').querySelector('.btn').href = RELEASE_DOWNLOAD + 'windows.zip';
        downloadColumn(doc, 'macOS').querySelector('.btn').href = RELEASE_DOWNLOAD + 'macos.zip';
        downloadColumn(doc, 'Linux').querySelector('.btn').href = RELEASE_DOWNLOAD + 'linux.tar.gz';
      }
    },
    {
      id: 'D4', group: 'Download', page: 'index', title: 'Show the current version and date',
      why: 'Tells visitors what they will get.',
      target: '#download',
      apply: function (doc) {
        doc.querySelector('#download .section-header p').insertAdjacentHTML('beforeend',
          ' Current release: <a href="' + REPO + '/releases/tag/v1.0.2" target="_blank">v1.0.2</a>, October 12, 2026.');
      }
    },
    {
      id: 'D5', group: 'Download', page: 'index', title: 'Link the Qt 6 requirement',
      why: 'Linux users need to get Qt from somewhere.',
      target: '#download',
      apply: function (doc) {
        var paragraph = downloadColumn(doc, 'Linux').querySelector('p');
        paragraph.innerHTML = paragraph.innerHTML.replace('Qt 6', '<a href="https://doc.qt.io/qt-6/get-and-install-qt.html" target="_blank">Qt 6</a>');
      }
    },

    /* ---------------- Wording ---------------- */
    {
      id: 'W1', group: 'Wording', page: 'index', title: '"Ship it on your machine." → "Download Seiche."',
      why: '"Ship it" means releasing software, not installing it.',
      target: '#download',
      apply: function (doc) { doc.querySelector('#download h2').textContent = 'Download Seiche.'; }
    },
    {
      id: 'W2', group: 'Wording', page: 'index', title: '"GitHub Issues" → "Report an issue"',
      why: 'Says what the button does.',
      target: '#community .action-row',
      apply: function (doc) { doc.querySelector('#community .action-row a').textContent = 'Report an issue'; }
    },

    /* ---------------- Docs ---------------- */
    {
      id: 'G1', group: 'Docs', page: 'docs', title: 'Copy button on the command block',
      why: 'Copies the command without the "$".',
      target: '#cli', hint: 'Click Copy.',
      apply: function (doc, win) {
        all(doc, '.docs-code-block').forEach(function (block) {
          var command = block.textContent.trim().replace(/^\$ /, '');
          var button = el(doc, 'button', { type: 'button', class: 'copy-btn draft-copy' }, 'Copy');
          button.addEventListener('click', function () {
            win.navigator.clipboard.writeText(command).then(function () { button.textContent = 'Copied'; });
          });
          block.appendChild(button);
        });
        css(doc, '.draft-copy{position:absolute;top:10px;right:10px;background:var(--bg-ink-elevated)}.docs-code-block{padding-right:90px}');
      }
    },
    {
      id: 'G2', group: 'Docs', page: 'docs', title: '"#" link beside each heading',
      why: 'Lets people share a link to an exact section, e.g. in Discord.',
      target: '#rendering', hint: 'Hover a heading.',
      apply: function (doc) {
        all(doc, '.docs-article h2, .docs-article h3').forEach(function (heading) {
          if (!heading.id && heading.tagName === 'H3') heading.id = heading.textContent.toLowerCase().replace(/[^a-z0-9]+/g, '-');
          var id = heading.id || heading.parentNode.id;
          heading.appendChild(el(doc, 'a', { href: '#' + id, class: 'draft-anchor', 'aria-label': 'Link to this section' }, '#'));
        });
        css(doc, '.draft-anchor{margin-left:8px;opacity:0;text-decoration:none}h2:hover>.draft-anchor,h3:hover>.draft-anchor,.draft-anchor:focus{opacity:1}');
      }
    },
    {
      id: 'G3', group: 'Docs', page: 'docs', title: 'Show ⌘ instead of Ctrl to Mac visitors',
      why: 'Saves Mac users the mental translation the intro asks for.',
      target: '#shortcuts', hint: 'Preview forces the Mac version.',
      apply: function (doc) {
        all(doc, '.docs-article section kbd').forEach(function (key) { if (key.textContent === 'Ctrl') key.textContent = '⌘ Cmd'; });
      }
    },
    {
      id: 'G4', group: 'Docs', page: 'docs', title: 'Sub-headings in the contents rail',
      why: 'Jump straight to Comparing results, Simulation settings, etc.',
      target: '#panels', hint: 'Desktop width; see the left rail.',
      apply: function (doc) {
        all(doc, '.docs-toc > ol > li').forEach(function (item) {
          var section = doc.querySelector(item.querySelector('a').getAttribute('href'));
          var headings = all(section, 'h3');
          if (!headings.length) return;
          var list = el(doc, 'ol', { class: 'draft-subcontents' });
          headings.forEach(function (heading) {
            var text = heading.childNodes[0].textContent;
            if (!heading.id) heading.id = text.toLowerCase().replace(/[^a-z0-9]+/g, '-');
            list.appendChild(el(doc, 'li', {}, '<a href="#' + heading.id + '">' + text + '</a>'));
          });
          item.appendChild(list);
        });
        css(doc, '.docs-toc .draft-subcontents{border:0;margin-left:12px}.docs-toc .draft-subcontents a{font-size:.82rem;padding-block:3px}.docs-article h3{scroll-margin-top:100px}');
      }
    },
    {
      id: 'G5', group: 'Docs', page: 'docs', title: 'CLI option names never wrap',
      why: 'Flags broken across lines are hard to read and copy.',
      target: '#cli .table-wrap', hint: 'Most visible at Tablet or Phone width.',
      apply: function (doc) { css(doc, '#cli .docs-table td:first-child code{white-space:nowrap}'); }
    },
    {
      id: 'G6', group: 'Docs', page: 'docs', title: 'Tint the destructive "C" shortcut row',
      why: 'It clears every point with no undo; make it stand out in the table.',
      target: '#shortcuts',
      apply: function (doc) { css(doc, '#shortcuts tr:last-child td{background:var(--source-tint)}'); }
    },
    {
      id: 'G7', group: 'Docs', page: 'docs', title: 'Mention the Linux Qt 6 requirement in Getting Started',
      why: 'Stated on the home page but missing from the guide.',
      target: '#getting-started',
      apply: function (doc) {
        doc.querySelector('#getting-started p').insertAdjacentHTML('afterend',
          '<p>On Linux you also need Qt 6 with the Multimedia module installed.</p>');
      }
    },
    {
      id: 'G8', group: 'Docs', page: 'docs', title: 'Print-friendly guide',
      why: 'Printing now includes header, sidebar and dark footer.',
      target: '.docs-article h1', hint: 'Preview shows the printed look on screen.',
      apply: function (doc) {
        css(doc, '.site-header,.site-footer,.docs-toc,.docs-toc-mobile{display:none!important}.docs-grid{display:block}.docs-paper{border:0;box-shadow:none}html,body{background:#fff}');
      }
    },
    {
      id: 'G9', group: 'Docs', page: 'docs', title: '"Edit this page on GitHub" link',
      why: 'Invites small documentation fixes.',
      target: '#help',
      apply: function (doc) {
        doc.querySelector('#help').insertAdjacentHTML('beforeend',
          '<p><a href="https://github.com/SeicheAcoustics/seicheacoustics.github.io/edit/main/docs.html" target="_blank">Edit this page on GitHub →</a></p>');
      }
    },

    /* ---------------- Polish ---------------- */
    {
      id: 'P1', group: 'Polish', page: 'index', title: 'Avoid single-word last lines',
      why: 'text-wrap: pretty on paragraphs (supported browsers only).',
      target: '#workflow', hint: 'Subtle. Compare at Tablet width.',
      apply: function (doc) { css(doc, 'p,li{text-wrap:pretty}'); }
    },
    {
      id: 'P2', group: 'Polish', page: 'docs', title: 'One footer for both pages',
      why: 'The two footers differ in wording, link names and layout.',
      target: '.site-footer',
      apply: function (doc) {
        doc.querySelector('.footer-brand p').textContent = 'Open-source room acoustics simulation from 3D meshes.';
        all(doc, '.footer-contacts > div').forEach(function (contact) {
          contact.innerHTML = contact.innerHTML.replace(/<\/strong><br>/, '</strong> · ');
        });
        var labels = ['User Guide & CLI Docs', 'Latest Release', 'GitHub', 'Discord'];
        all(doc, '.footer-links a').forEach(function (link, index) {
          link.textContent = labels[index];
          if (index === 0) link.href = 'docs.html';
        });
        doc.querySelector('.footer-bottom span').textContent = '© 2026 Seiche Acoustics · MIT License';
      }
    },
    {
      id: 'P3', group: 'Polish', page: 'index', title: 'Click the screenshot to enlarge it',
      why: 'App panel text is unreadable at page size, especially on small screens.',
      target: '.app-frame', hint: 'Click the screenshot; click or Esc to close.',
      apply: function (doc) {
        var image = doc.querySelector('.app-frame img');
        var dialog = doc.body.appendChild(el(doc, 'dialog', { class: 'draft-lightbox' }, '<img src="assets/screenshot.png" alt="Seiche desktop workspace, enlarged">'));
        dialog.addEventListener('click', function () { dialog.close(); });
        image.style.cursor = 'zoom-in';
        image.addEventListener('click', function () { dialog.showModal(); });
        css(doc, '.draft-lightbox{margin:auto;padding:0;border:0;max-width:96vw;max-height:94vh;cursor:zoom-out}.draft-lightbox img{max-width:96vw;max-height:94vh}.draft-lightbox::backdrop{background:rgba(17,24,33,.85)}');
      }
    },
    {
      id: 'P4', group: 'Polish', page: 'index', title: 'Readable community diagram on phones',
      why: 'The SVG shrinks until its labels are about 6px.',
      target: '.diagram-plate', hint: 'Phone width. The diagram scrolls sideways.',
      apply: function (doc) { css(doc, '@media(max-width:720px){.diagram-plate{overflow-x:auto}.diagram-plate svg{min-width:540px}.split-narrative>*{min-width:0}}'); }
    },
    {
      id: 'P5', group: 'Polish', page: 'index', title: 'Arrow keys switch engine tabs',
      why: 'Standard keyboard behaviour for tabs.',
      target: '#engines', hint: 'Click a tab, then press ← →.',
      apply: function (doc) {
        var tabs = all(doc, '.engine-tab');
        tabs.forEach(function (tab, index) {
          tab.addEventListener('keydown', function (event) {
            var step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
            if (!step) return;
            var next = tabs[(index + step + tabs.length) % tabs.length];
            next.focus();
            next.click();
          });
        });
      }
    },
    {
      id: 'P6', group: 'Polish', page: 'index', title: 'Buttons respond when pressed',
      why: 'A small push-down confirms the click.',
      target: '.hero-actions', hint: 'Press and hold a button.',
      apply: function (doc) { css(doc, '.btn:active{transform:translateY(1px) scale(.98);box-shadow:none}'); }
    },
    {
      id: 'P7', group: 'Polish', page: 'index', title: 'Better link previews and browser tint',
      why: 'Adds canonical URL, twitter:card, og:image:alt and theme-color tags.',
      noPreview: true
    }
  ];
})();

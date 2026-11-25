(function () {
  'use strict';

  var ICON_ATTRS = 'viewBox="0 0 24 24" aria-hidden="true"';
  // Lucide icons (https://lucide.dev), drawn with the stroke settings of the stylesheet.
  var ICONS = {
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
    lightbulb: '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6M10 22h4"/>',
    circleAlert: '<circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/>',
    triangleAlert: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3M12 9v4M12 17h.01"/>',
    copy: '<rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
  };

  function icon(name) {
    return '<svg ' + ICON_ATTRS + '>' + ICONS[name] + '</svg>';
  }

  var live;
  function announce(message) {
    if (!live) {
      live = document.createElement('div');
      live.className = 'sr-only';
      live.setAttribute('role', 'status');
      document.body.appendChild(live);
    }
    live.textContent = '';
    window.setTimeout(function () {
      live.textContent = message;
    }, 50);
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      var field = document.createElement('textarea');
      field.value = text;
      field.setAttribute('readonly', '');
      field.style.position = 'fixed';
      field.style.opacity = '0';
      document.body.appendChild(field);
      field.select();
      var done = false;
      try {
        done = document.execCommand('copy');
      } catch (e) {
        done = false;
      }
      document.body.removeChild(field);
      return done ? resolve() : reject(new Error('copy failed'));
    });
  }

  function pageLink(hash) {
    return window.location.href.split('#')[0] + (hash || '');
  }

  // Callouts: each admonition becomes <div class="call note|tip|imp|warn">.
  var CALLOUT_TYPES = {
    note: { cls: 'note', icon: 'info', label: 'Note' },
    tip: { cls: 'tip', icon: 'lightbulb', label: 'Tip' },
    important: { cls: 'imp', icon: 'circleAlert', label: 'Important' },
    warning: { cls: 'warn', icon: 'triangleAlert', label: 'Warning' },
    caution: { cls: 'warn', icon: 'triangleAlert', label: 'Caution' },
  };

  function buildCallouts() {
    Array.prototype.slice.call(document.querySelectorAll('.doc .admonitionblock')).forEach(function (block) {
      var key = Object.keys(CALLOUT_TYPES).filter(function (name) {
        return block.classList.contains(name);
      })[0];
      var content = block.querySelector('td.content');
      if (!key || !content) return;
      var type = CALLOUT_TYPES[key];
      var iconEl = block.querySelector('td.icon i');
      var label = (iconEl && iconEl.getAttribute('title')) || type.label;

      var call = document.createElement('div');
      call.className = 'call ' + type.cls;
      call.setAttribute('role', 'note');
      call.innerHTML = icon(type.icon);
      var body = document.createElement('div');
      var strong = document.createElement('strong');
      strong.textContent = label;
      body.appendChild(strong);
      while (content.firstChild) body.appendChild(content.firstChild);
      call.appendChild(body);
      block.parentNode.replaceChild(call, block);
    });
  }

  // Code blocks: a top bar with the filename, the language and a Copy button.
  var LANGUAGES = {
    js: 'JavaScript',
    json: 'JSON',
    sh: 'Shell',
    console: 'Console',
    less: 'Less',
    xml: 'XML',
    html: 'HTML',
    css: 'CSS',
    text: 'Text',
    properties: 'Properties',
  };

  var PROMPT_LINE = /^\$ (\S[^\\\n]*(\\\n(?!\$ )[^\\\n]*)*)(?=\n|$)/gm;
  var CONTINUATION = /( ) *\\\n *|\\\n( ?) */g;

  function codeText(pre) {
    var code = pre.querySelector('code') || pre;
    var text = code.innerText.replace(/ +$/gm, '');
    if (code.dataset.lang === 'console' && text.indexOf('$ ') === 0) {
      var commands = [];
      var match;
      PROMPT_LINE.lastIndex = 0;
      while ((match = PROMPT_LINE.exec(text))) commands.push(match[1].replace(CONTINUATION, '$1$2'));
      text = commands.join(' && ');
    }
    return text;
  }

  function buildCodeBars() {
    Array.prototype.slice.call(document.querySelectorAll('.doc .listingblock, .doc .literalblock')).forEach(function (block) {
      var pre = block.querySelector('pre');
      if (!pre || block.querySelector(':scope > .bar')) return;

      var toolbox = block.querySelector('.source-toolbox');
      if (toolbox) toolbox.parentNode.removeChild(toolbox);

      var bar = document.createElement('div');
      bar.className = 'bar';

      var title = block.querySelector(':scope > .title');
      if (title) {
        var name = document.createElement('span');
        name.className = 'fname';
        name.textContent = title.textContent;
        bar.appendChild(name);
        block.removeChild(title);
      }

      var code = pre.querySelector('code');
      var lang = code && code.dataset.lang;
      if (lang) {
        var langEl = document.createElement('span');
        langEl.className = 'lang';
        langEl.textContent = LANGUAGES[lang] || lang;
        bar.appendChild(langEl);
      }

      var button = document.createElement('button');
      button.type = 'button';
      button.className = 'copy';
      button.setAttribute('aria-label', 'Copy code');
      button.innerHTML = icon('copy') + '<span>Copy</span>';
      var timer;
      button.addEventListener('click', function () {
        copyText(codeText(pre)).then(
          function () {
            button.innerHTML = icon('check') + '<span>Copied</span>';
            announce('Code copied');
            window.clearTimeout(timer);
            timer = window.setTimeout(function () {
              button.innerHTML = icon('copy') + '<span>Copy</span>';
            }, 1600);
          },
          function () {
            announce('Copy failed');
          }
        );
      });
      bar.appendChild(button);
      block.insertBefore(bar, block.firstChild);
    });
  }

  // Headings: the link icon copies the link to the section.
  function buildHeadingLinks() {
    Array.prototype.slice.call(document.querySelectorAll('.doc h2 > .anchor, .doc h3 > .anchor, .doc h4 > .anchor, .doc h5 > .anchor, .doc h6 > .anchor')).forEach(function (anchor) {
      anchor.setAttribute('aria-label', 'Copy link to this section');
      anchor.setAttribute('title', 'Copy link to this section');
      var timer;
      anchor.addEventListener('click', function (event) {
        event.preventDefault();
        var hash = anchor.getAttribute('href');
        try {
          window.history.replaceState(null, '', hash);
        } catch (e) {
          // The link is still copied when the address cannot change.
        }
        copyText(pageLink(hash)).then(function () {
          anchor.classList.add('is-copied');
          announce('Link copied');
          window.clearTimeout(timer);
          timer = window.setTimeout(function () {
            anchor.classList.remove('is-copied');
          }, 1600);
        });
      });
    });
  }

  // Right navigation: add a Copy link action below the list.
  function buildTocActions() {
    var menu = document.querySelector('.toc.sidebar .toc-menu');
    if (!menu) return;
    var actions = document.createElement('div');
    actions.className = 'toc-actions';
    var button = document.createElement('button');
    button.type = 'button';
    button.innerHTML = icon('link') + '<span>Copy link</span>';
    var timer;
    button.addEventListener('click', function () {
      copyText(pageLink(window.location.hash)).then(function () {
        button.innerHTML = icon('check') + '<span>Copied</span>';
        announce('Link copied');
        window.clearTimeout(timer);
        timer = window.setTimeout(function () {
          button.innerHTML = icon('link') + '<span>Copy link</span>';
        }, 1600);
      });
    });
    actions.appendChild(button);
    menu.appendChild(actions);
  }

  // Left navigation: chevrons open and close sections, and the open state is exposed as aria-expanded.
  function buildNav() {
    var nav = document.querySelector('.nav-menu');
    if (!nav) return;

    function sync() {
      Array.prototype.slice.call(nav.querySelectorAll('.nav-item')).forEach(function (item) {
        var row = item.querySelector(':scope > .nav-row');
        var control = row && (row.matches('button') ? row : row.querySelector('button.nav-chev'));
        if (control) control.setAttribute('aria-expanded', item.classList.contains('is-active') ? 'true' : 'false');
      });
    }

    nav.addEventListener('click', function (event) {
      var control = event.target.closest('button.nav-chev, button.nav-group');
      if (!control || !nav.contains(control)) return;
      var item = control.closest('.nav-item');
      item.classList.toggle('is-active');
      sync();
    });

    sync();
    new MutationObserver(sync).observe(nav, { attributes: true, attributeFilter: ['class'], subtree: true });

    var current = nav.querySelector('.nav-item.is-current-page > .nav-row');
    var panel = document.querySelector('.nav-panel-menu');
    if (current && panel) {
      var rowTop = current.offsetTop;
      var inView = rowTop >= panel.scrollTop && rowTop + current.offsetHeight <= panel.scrollTop + panel.clientHeight;
      if (!inView) panel.scrollTop = Math.max(0, rowTop - (panel.clientHeight - current.offsetHeight) / 2);
    }
  }

  // Header: the menu button of the drawer, the Ctrl K shortcut and the Escape key.
  function buildHeader() {
    var toggle = document.querySelector('.nav-toggle');
    if (toggle) {
      var update = function () {
        var open = toggle.classList.contains('is-active');
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
      };
      update();
      new MutationObserver(update).observe(toggle, { attributes: true, attributeFilter: ['class'] });
    }

    document.addEventListener('keydown', function (event) {
      if ((event.ctrlKey || event.metaKey) && !event.altKey && event.key.toLowerCase() === 'k') {
        var input = document.getElementById('search-input');
        if (input) {
          event.preventDefault();
          input.focus();
          input.select();
        }
      } else if (event.key === 'Escape' && toggle && toggle.classList.contains('is-active')) {
        toggle.click();
        toggle.focus();
      }
    });
  }

  // Tables scroll sideways inside a wrapper, so a wide table never pushes the page wider.
  function wrapTables() {
    Array.prototype.slice.call(document.querySelectorAll('.doc table.tableblock')).forEach(function (table) {
      if (table.parentNode.classList.contains('table-scroll')) return;
      var wrapper = document.createElement('div');
      wrapper.className = 'table-scroll';
      table.parentNode.insertBefore(wrapper, table);
      wrapper.appendChild(table);
    });
  }

  // Inline code does not wrap. A long one that would not fit its line is allowed to wrap.
  function fitInlineCode() {
    var codes = Array.prototype.slice.call(document.querySelectorAll('.doc :not(pre) > code')).filter(function (code) {
      return !code.closest('table');
    });
    codes.forEach(function (code) {
      code.classList.remove('wrap');
    });
    var wide = codes.filter(function (code) {
      var block = code.closest('p, li, dd, dt, .paragraph, div');
      return block && code.getBoundingClientRect().width > block.clientWidth;
    });
    wide.forEach(function (code) {
      code.classList.add('wrap');
    });
  }

  // Version menu: expose the open state, and close it with Escape.
  function buildVersionMenu() {
    var holder = document.querySelector('.page-versions');
    var toggle = holder && holder.querySelector('.version-menu-toggle');
    if (!toggle) return;
    var update = function () {
      toggle.setAttribute('aria-expanded', holder.classList.contains('is-active') ? 'true' : 'false');
    };
    new MutationObserver(update).observe(holder, { attributes: true, attributeFilter: ['class'] });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && holder.classList.contains('is-active')) {
        holder.classList.remove('is-active');
        toggle.focus();
      }
    });
  }

  // Narrow screens: a short placeholder fits the search box. The aria-label keeps the full name.
  function buildSearchPlaceholder() {
    var input = document.getElementById('search-input');
    if (!input || !window.matchMedia) return;
    var full = input.getAttribute('placeholder');
    var narrow = window.matchMedia('(max-width: 480px)');
    var update = function () {
      input.setAttribute('placeholder', narrow.matches ? 'Search' : full);
    };
    update();
    narrow.addEventListener('change', update);
  }

  // Breadcrumb: show the current page on narrow screens, where the list scrolls.
  function scrollBreadcrumb() {
    var list = document.querySelector('.breadcrumbs ul');
    if (list) list.scrollLeft = list.scrollWidth;
  }

  function init() {
    buildCallouts();
    buildCodeBars();
    buildHeadingLinks();
    buildTocActions();
    buildNav();
    buildHeader();
    buildVersionMenu();
    buildSearchPlaceholder();
    wrapTables();
    fitInlineCode();
    scrollBreadcrumb();

    var resizeTimer;
    window.addEventListener('resize', function () {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(function () {
        fitInlineCode();
        scrollBreadcrumb();
      }, 150);
    });
    // The web fonts change the widths, so measure again when they are ready.
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () {
        fitInlineCode();
        scrollBreadcrumb();
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

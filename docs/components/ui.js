(function () {
  var React = window.React;
  var htm = window.htm;
  var NCA = (window.NCA = window.NCA || {});
  var Icons = NCA.Icons;

  var html = htm.bind(React.createElement);
  var useEffect = React.useEffect;
  var useRef = React.useRef;
  var useState = React.useState;

  function cn() {
    var out = [];
    for (var i = 0; i < arguments.length; i++) {
      if (arguments[i]) out.push(arguments[i]);
    }
    return out.join(' ');
  }

  function Button(props) {
    var variant = props.variant || 'default';
    var size = props.size || 'md';
    var type = props.type || 'button';
    var className = cn('btn', 'btn-' + variant, 'btn-' + size, props.className);
    var rest = Object.assign({}, props);
    delete rest.variant;
    delete rest.size;
    delete rest.className;
    delete rest.type;
    delete rest.children;

    return html`
      <button type=${type} className=${className} ...${rest}>
        ${props.children}
      </button>
    `;
  }

  function Card(props) {
    var rest = Object.assign({}, props);
    delete rest.className;
    delete rest.children;
    return html`<div className=${cn('card', props.className)} ...${rest}>${props.children}</div>`;
  }

  function CardHeader(props) {
    var rest = Object.assign({}, props);
    delete rest.className;
    delete rest.children;
    return html`<div className=${cn('card-header', props.className)} ...${rest}>${props.children}</div>`;
  }

  function CardTitle(props) {
    var rest = Object.assign({}, props);
    delete rest.className;
    delete rest.children;
    return html`<h3 className=${cn('card-title', props.className)} ...${rest}>${props.children}</h3>`;
  }

  function CardDescription(props) {
    var rest = Object.assign({}, props);
    delete rest.className;
    delete rest.children;
    return html`<p className=${cn('card-description', props.className)} ...${rest}>${props.children}</p>`;
  }

  function CardContent(props) {
    var rest = Object.assign({}, props);
    delete rest.className;
    delete rest.children;
    return html`<div className=${cn('card-content', props.className)} ...${rest}>${props.children}</div>`;
  }

  function Badge(props) {
    var variant = props.variant || 'default';
    var rest = Object.assign({}, props);
    delete rest.variant;
    delete rest.className;
    delete rest.children;
    return html`
      <span className=${cn('badge', 'badge-' + variant, props.className)} ...${rest}>
        ${props.children}
      </span>
    `;
  }

  function Input(props) {
    var type = props.type || 'text';
    var rest = Object.assign({}, props);
    delete rest.type;
    delete rest.className;
    return html`<input type=${type} className=${cn('input', props.className)} ...${rest} />`;
  }

  function TabsList(props) {
    return html`<div role="tablist" className=${cn('tabs-list', props.className)}>${props.children}</div>`;
  }

  function TabsTrigger(props) {
    var rest = Object.assign({}, props);
    delete rest.active;
    delete rest.className;
    delete rest.children;
    return html`
      <button
        role="tab"
        type="button"
        aria-selected=${props.active ? 'true' : 'false'}
        className=${cn('tabs-trigger', props.active && 'active', props.className)}
        ...${rest}
      >
        ${props.children}
      </button>
    `;
  }

  function MatrixCellBadge(props) {
    var tone = props.tone || 'neutral';
    var label = props.label;
    if (tone === 'yes') {
      return html`
        <span className="cell-pill cell-yes">
          <${Icons.Check} className="icon-xs" />
          <span>${label}</span>
        </span>
      `;
    }
    if (tone === 'no') {
      return html`
        <span className="cell-pill cell-no">
          <${Icons.X} className="icon-xs" />
          <span>${label}</span>
        </span>
      `;
    }
    if (tone === 'na') {
      return html`
        <span className="cell-na">
          <${Icons.Minus} className="icon-xs" />
          <span>${label}</span>
        </span>
      `;
    }
    if (tone === 'warning') {
      return html`<span className="cell-pill cell-warning">${label}</span>`;
    }
    return html`<span className="cell-pill cell-info">${label}</span>`;
  }

  function LanguageSelector(props) {
    var languages = props.languages;
    var value = props.value;
    var onChange = props.onChange;
    var ariaLabel = props.ariaLabel;

    var openState = useState(false);
    var open = openState[0];
    var setOpen = openState[1];
    var ref = useRef(null);

    var current = languages[0];
    for (var i = 0; i < languages.length; i++) {
      if (languages[i].code === value) {
        current = languages[i];
        break;
      }
    }

    useEffect(
      function () {
        if (!open) return;
        function handleOutside(e) {
          if (ref.current && !ref.current.contains(e.target)) {
            setOpen(false);
          }
        }
        function handleKey(e) {
          if (e.key === 'Escape') setOpen(false);
        }
        document.addEventListener('mousedown', handleOutside);
        document.addEventListener('keydown', handleKey);
        return function () {
          document.removeEventListener('mousedown', handleOutside);
          document.removeEventListener('keydown', handleKey);
        };
      },
      [open]
    );

    return html`
      <div ref=${ref} className="lang-wrap">
        <button
          type="button"
          aria-label=${ariaLabel}
          aria-haspopup="listbox"
          aria-expanded=${open ? 'true' : 'false'}
          onClick=${function () { setOpen(function (o) { return !o; }); }}
          className="lang-trigger"
        >
          <${Icons.Globe} className="tone-muted" />
          <span className="lang-label-full">${current.label}</span>
          <span className="lang-label-short">${current.short}</span>
          <${Icons.ChevronDown} className=${cn('icon-sm tone-muted lang-chevron', open && 'open')} />
        </button>

        ${open &&
        html`
          <div role="listbox" aria-label=${ariaLabel} className="lang-menu">
            ${languages.map(function (lang) {
              var selected = lang.code === value;
              return html`
                <button
                  key=${lang.code}
                  type="button"
                  role="option"
                  aria-selected=${selected ? 'true' : 'false'}
                  onClick=${function () {
                    setOpen(false);
                    if (lang.code !== value) onChange(lang.code);
                  }}
                  className=${cn('lang-option', selected && 'selected')}
                >
                  <span>${lang.label}</span>
                  <span className="lang-option-meta">
                    <span className="lang-code">${lang.code}</span>
                    ${selected && html`<${Icons.Check} className="icon-sm tone-primary" />`}
                  </span>
                </button>
              `;
            })}
          </div>
        `}
      </div>
    `;
  }

  function ClickTooltip(props) {
    var ReactDOM = window.ReactDOM;
    var label = props.label;
    var title = props.title;
    var subtitle = props.subtitle;
    var items = props.items || [];
    var noteTitle = props.noteTitle;
    var noteBody = props.noteBody;
    var footerActionLabel = props.footerActionLabel;
    var onFooterAction = props.onFooterAction;

    var pinnedState = useState(false);
    var pinned = pinnedState[0];
    var setPinned = pinnedState[1];

    var hoveredState = useState(false);
    var hovered = hoveredState[0];
    var setHovered = hoveredState[1];

    var open = pinned || hovered;

    var posState = useState({ top: 0, left: 0, ready: false });
    var pos = posState[0];
    var setPos = posState[1];

    var triggerRef = useRef(null);
    var popoverRef = useRef(null);
    var closeTimerRef = useRef(null);

    function clearCloseTimer() {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
        closeTimerRef.current = null;
      }
    }

    function scheduleHoverClose() {
      clearCloseTimer();
      closeTimerRef.current = window.setTimeout(function () {
        closeTimerRef.current = null;
        setHovered(false);
      }, 160);
    }

    function closeAll() {
      clearCloseTimer();
      setPinned(false);
      setHovered(false);
    }

    function handlePointerEnter(e) {
      if (e && e.pointerType === 'touch') return;
      clearCloseTimer();
      setHovered(true);
    }

    function handlePointerLeave(e) {
      if (e && e.pointerType === 'touch') return;
      scheduleHoverClose();
    }

    useEffect(function () {
      return clearCloseTimer;
    }, []);

    useEffect(
      function () {
        if (!open) {
          setPos({ top: 0, left: 0, ready: false });
          return;
        }

        function updatePosition() {
          var trigger = triggerRef.current;
          var pop = popoverRef.current;
          if (!trigger || !pop) return;

          var rect = trigger.getBoundingClientRect();
          var margin = 12;
          var gap = 8;
          var vw = window.innerWidth || document.documentElement.clientWidth || 1024;
          var vh = window.innerHeight || document.documentElement.clientHeight || 768;

          var popWidth = pop.offsetWidth || 320;
          var popHeight = pop.offsetHeight || 220;

          var left = rect.left;
          if (left + popWidth > vw - margin) {
            left = vw - margin - popWidth;
          }
          if (left < margin) left = margin;

          var spaceBelow = vh - rect.bottom - margin;
          var spaceAbove = rect.top - margin;
          var top;
          if (spaceBelow >= popHeight + gap || spaceBelow >= spaceAbove) {
            top = rect.bottom + gap;
            if (top + popHeight > vh - margin) {
              top = vh - margin - popHeight;
            }
          } else {
            top = rect.top - popHeight - gap;
          }
          if (top < margin) top = margin;

          setPos({ top: Math.round(top), left: Math.round(left), ready: true });
        }

        function handleOutside(e) {
          var target = e.target;
          if (triggerRef.current && triggerRef.current.contains(target)) return;
          if (popoverRef.current && popoverRef.current.contains(target)) return;
          closeAll();
        }

        function handleKey(e) {
          if (e.key === 'Escape') {
            closeAll();
            if (triggerRef.current && triggerRef.current.focus) {
              triggerRef.current.focus();
            }
          }
        }

        updatePosition();
        document.addEventListener('mousedown', handleOutside);
        document.addEventListener('keydown', handleKey);
        window.addEventListener('resize', updatePosition);
        window.addEventListener('scroll', updatePosition, true);

        return function () {
          document.removeEventListener('mousedown', handleOutside);
          document.removeEventListener('keydown', handleKey);
          window.removeEventListener('resize', updatePosition);
          window.removeEventListener('scroll', updatePosition, true);
        };
      },
      [open]
    );

    var popoverNode = null;
    if (open) {
      var popoverStyle = {
        top: pos.top + 'px',
        left: pos.left + 'px',
        visibility: pos.ready ? 'visible' : 'hidden',
      };
      var content = html`
        <div
          ref=${popoverRef}
          role="dialog"
          aria-label=${title}
          className="tip-popover"
          style=${popoverStyle}
          onClick=${function (e) { e.stopPropagation(); }}
          onPointerEnter=${handlePointerEnter}
          onPointerLeave=${handlePointerLeave}
        >
          <div className="tip-header">
            <span className="tip-title">${title}</span>
            <button
              type="button"
              className="tip-close"
              aria-label="Close"
              onClick=${closeAll}
            >
              <${Icons.X} className="icon-sm" />
            </button>
          </div>

          ${subtitle && html`<p className="tip-subtitle">${subtitle}</p>`}

          ${items.length > 0 &&
          html`
            <ul className="tip-list">
              ${items.map(function (item, idx) {
                return html`
                  <li key=${idx} className="tip-list-item">
                    <span className="tip-bullet" aria-hidden="true"></span>
                    <span>${item}</span>
                  </li>
                `;
              })}
            </ul>
          `}

          ${noteBody &&
          html`
            <div className="tip-note">
              ${noteTitle && html`<div className="tip-note-title">${noteTitle}</div>`}
              <p className="tip-note-body">${noteBody}</p>
            </div>
          `}

          ${footerActionLabel &&
          onFooterAction &&
          html`
            <div className="tip-footer">
              <button
                type="button"
                className="tip-footer-btn"
                onClick=${function () {
                  closeAll();
                  onFooterAction();
                }}
              >
                <span>${footerActionLabel}</span>
                <${Icons.ArrowRight} className="icon-xs" />
              </button>
            </div>
          `}
        </div>
      `;

      if (ReactDOM && ReactDOM.createPortal && typeof document !== 'undefined' && document.body) {
        popoverNode = ReactDOM.createPortal(content, document.body);
      } else {
        popoverNode = content;
      }
    }

    return html`
      <span className="inline-tip-wrap">
        <button
          ref=${triggerRef}
          type="button"
          className="inline-tip-trigger"
          aria-haspopup="dialog"
          aria-expanded=${open ? 'true' : 'false'}
          onPointerEnter=${handlePointerEnter}
          onPointerLeave=${handlePointerLeave}
          onClick=${function (e) {
            e.stopPropagation();
            clearCloseTimer();
            if (pinned) {
              setPinned(false);
              setHovered(false);
            } else {
              setPinned(true);
            }
          }}
        >
          <span>${label}</span>
          <${Icons.Info} className="icon-xs inline-tip-icon" />
        </button>
        ${popoverNode}
      </span>
    `;
  }

  NCA.UI = {
    html: html,
    cn: cn,
    Button: Button,
    Card: Card,
    CardHeader: CardHeader,
    CardTitle: CardTitle,
    CardDescription: CardDescription,
    CardContent: CardContent,
    Badge: Badge,
    Input: Input,
    TabsList: TabsList,
    TabsTrigger: TabsTrigger,
    MatrixCellBadge: MatrixCellBadge,
    LanguageSelector: LanguageSelector,
    ClickTooltip: ClickTooltip,
  };
})();

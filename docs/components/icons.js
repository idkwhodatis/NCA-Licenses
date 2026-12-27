(function () {
  var React = window.React;
  var NCA = (window.NCA = window.NCA || {});
  var h = React.createElement;

  function makeIcon(children) {
    return function Icon(props) {
      var p = props || {};
      var className = p.className ? 'icon ' + p.className : 'icon';
      var attrs = {
        xmlns: 'http://www.w3.org/2000/svg',
        width: p.size || 24,
        height: p.size || 24,
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: p.strokeWidth || 2,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        className: className,
        'aria-hidden': 'true',
      };
      return h.apply(null, ['svg', attrs].concat(children));
    };
  }

  NCA.Icons = {
    AlertCircle: makeIcon([
      h('circle', { key: 'c', cx: '12', cy: '12', r: '10' }),
      h('line', { key: 'l1', x1: '12', y1: '8', x2: '12', y2: '12' }),
      h('line', { key: 'l2', x1: '12', y1: '16', x2: '12.01', y2: '16' }),
    ]),
    ArrowRight: makeIcon([
      h('path', { key: 'p1', d: 'M5 12h14' }),
      h('path', { key: 'p2', d: 'm12 5 7 7-7 7' }),
    ]),
    Ban: makeIcon([
      h('circle', { key: 'c', cx: '12', cy: '12', r: '10' }),
      h('path', { key: 'p', d: 'm4.9 4.9 14.2 14.2' }),
    ]),
    BookOpen: makeIcon([
      h('path', { key: 'p1', d: 'M12 7v14' }),
      h('path', { key: 'p2', d: 'M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z' }),
    ]),
    Bot: makeIcon([
      h('path', { key: 'p1', d: 'M12 8V4H8' }),
      h('rect', { key: 'r', width: '16', height: '12', x: '4', y: '8', rx: '2' }),
      h('path', { key: 'p2', d: 'M2 14h2' }),
      h('path', { key: 'p3', d: 'M20 14h2' }),
      h('path', { key: 'p4', d: 'M15 13v2' }),
      h('path', { key: 'p5', d: 'M9 13v2' }),
    ]),
    Check: makeIcon([
      h('path', { key: 'p', d: 'M20 6 9 17l-5-5' }),
    ]),
    ChevronDown: makeIcon([
      h('path', { key: 'p', d: 'm6 9 6 6 6-6' }),
    ]),
    ChevronRight: makeIcon([
      h('path', { key: 'p', d: 'm9 18 6-6-6-6' }),
    ]),
    Compass: makeIcon([
      h('path', { key: 'p', d: 'm16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z' }),
      h('circle', { key: 'c', cx: '12', cy: '12', r: '10' }),
    ]),
    Copy: makeIcon([
      h('rect', { key: 'r', width: '14', height: '14', x: '8', y: '8', rx: '2', ry: '2' }),
      h('path', { key: 'p', d: 'M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2' }),
    ]),
    Download: makeIcon([
      h('path', { key: 'p1', d: 'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4' }),
      h('polyline', { key: 'pl', points: '7 10 12 15 17 10' }),
      h('line', { key: 'l', x1: '12', x2: '12', y1: '15', y2: '3' }),
    ]),
    ExternalLink: makeIcon([
      h('path', { key: 'p1', d: 'M15 3h6v6' }),
      h('path', { key: 'p2', d: 'M10 14 21 3' }),
      h('path', { key: 'p3', d: 'M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6' }),
    ]),
    FileCode2: makeIcon([
      h('path', { key: 'p1', d: 'M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4' }),
      h('path', { key: 'p2', d: 'M14 2v4a2 2 0 0 0 2 2h4' }),
      h('path', { key: 'p3', d: 'm5 12-3 3 3 3' }),
      h('path', { key: 'p4', d: 'm9 18 3-3-3-3' }),
    ]),
    FileText: makeIcon([
      h('path', { key: 'p1', d: 'M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z' }),
      h('path', { key: 'p2', d: 'M14 2v4a2 2 0 0 0 2 2h4' }),
      h('path', { key: 'p3', d: 'M10 9H8' }),
      h('path', { key: 'p4', d: 'M16 13H8' }),
      h('path', { key: 'p5', d: 'M16 17H8' }),
    ]),
    Github: makeIcon([
      h('path', { key: 'p1', d: 'M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4' }),
      h('path', { key: 'p2', d: 'M9 18c-4.51 2-5-2-7-2' }),
    ]),
    Globe: makeIcon([
      h('circle', { key: 'c', cx: '12', cy: '12', r: '10' }),
      h('path', { key: 'p1', d: 'M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20' }),
      h('path', { key: 'p2', d: 'M2 12h20' }),
    ]),
    Info: makeIcon([
      h('circle', { key: 'c', cx: '12', cy: '12', r: '10' }),
      h('path', { key: 'p1', d: 'M12 16v-4' }),
      h('path', { key: 'p2', d: 'M12 8h.01' }),
    ]),
    Loader2: makeIcon([
      h('path', { key: 'p', d: 'M21 12a9 9 0 1 1-6.219-8.56' }),
    ]),
    Minus: makeIcon([
      h('path', { key: 'p', d: 'M5 12h14' }),
    ]),
    Moon: makeIcon([
      h('path', { key: 'p', d: 'M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z' }),
    ]),
    RefreshCw: makeIcon([
      h('path', { key: 'p1', d: 'M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8' }),
      h('path', { key: 'p2', d: 'M21 3v5h-5' }),
      h('path', { key: 'p3', d: 'M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16' }),
      h('path', { key: 'p4', d: 'M8 16H3v5' }),
    ]),
    Scale: makeIcon([
      h('path', { key: 'p1', d: 'm16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z' }),
      h('path', { key: 'p2', d: 'm2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z' }),
      h('path', { key: 'p3', d: 'M7 21h10' }),
      h('path', { key: 'p4', d: 'M12 3v18' }),
      h('path', { key: 'p5', d: 'M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2' }),
    ]),
    ShieldAlert: makeIcon([
      h('path', { key: 'p1', d: 'M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z' }),
      h('path', { key: 'p2', d: 'M12 8v4' }),
      h('path', { key: 'p3', d: 'M12 16h.01' }),
    ]),
    ShieldCheck: makeIcon([
      h('path', { key: 'p1', d: 'M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z' }),
      h('path', { key: 'p2', d: 'm9 12 2 2 4-4' }),
    ]),
    Sun: makeIcon([
      h('circle', { key: 'c', cx: '12', cy: '12', r: '4' }),
      h('path', { key: 'p1', d: 'M12 2v2' }),
      h('path', { key: 'p2', d: 'M12 20v2' }),
      h('path', { key: 'p3', d: 'm4.93 4.93 1.41 1.41' }),
      h('path', { key: 'p4', d: 'm17.66 17.66 1.41 1.41' }),
      h('path', { key: 'p5', d: 'M2 12h2' }),
      h('path', { key: 'p6', d: 'M20 12h2' }),
      h('path', { key: 'p7', d: 'm6.34 17.66-1.41 1.41' }),
      h('path', { key: 'p8', d: 'm19.07 4.93-1.41 1.41' }),
    ]),
    X: makeIcon([
      h('path', { key: 'p1', d: 'M18 6 6 18' }),
      h('path', { key: 'p2', d: 'm6 6 12 12' }),
    ]),
  };
})();

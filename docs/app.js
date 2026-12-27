(function () {
  var React = window.React;
  var ReactDOM = window.ReactDOM;
  var NCA = window.NCA;

  var useCallback = React.useCallback;
  var useEffect = React.useEffect;
  var useMemo = React.useMemo;
  var useState = React.useState;
  var Fragment = React.Fragment;

  var data = NCA.data;
  var LICENSES = data.LICENSES;
  var LICENSE_MAP = data.LICENSE_MAP;
  var applyCopyright = data.applyCopyright;
  var fetchLicenseText = data.fetchLicenseText;
  var getGithubRawUrl = data.getGithubRawUrl;
  var getGithubRepoUrl = data.getGithubRepoUrl;

  var i18n = NCA.i18n;
  var LANGUAGES = i18n.LANGUAGES;
  var detectInitialLanguage = i18n.detectInitialLanguage;
  var loadLocale = i18n.loadLocale;
  var en = i18n.en;

  var Icons = NCA.Icons;
  var UI = NCA.UI;
  var html = UI.html;
  var cn = UI.cn;
  var Button = UI.Button;
  var Card = UI.Card;
  var CardHeader = UI.CardHeader;
  var CardTitle = UI.CardTitle;
  var CardDescription = UI.CardDescription;
  var CardContent = UI.CardContent;
  var Badge = UI.Badge;
  var Input = UI.Input;
  var TabsList = UI.TabsList;
  var TabsTrigger = UI.TabsTrigger;
  var MatrixCellBadge = UI.MatrixCellBadge;
  var LanguageSelector = UI.LanguageSelector;
  var ClickTooltip = UI.ClickTooltip;

  function splitExceptionItems(text) {
    if (!text) return [];
    var parts;
    if (/[;；؛]/.test(text)) {
      parts = text.split(/[;；؛]\s*/);
    } else if (/、/.test(text)) {
      parts = text.split(/、\s*/);
    } else {
      parts = text.split(/,\s*/);
    }
    return parts
      .map(function (item) {
        return item.replace(/[.。।]+$/, '').trim();
      })
      .filter(Boolean);
  }

  function renderWithInlineTooltip(fullText, targetTerm, tooltipEl) {
    if (!fullText || !targetTerm) return fullText;
    var idx = fullText.indexOf(targetTerm);
    if (idx < 0) return fullText;
    var before = fullText.slice(0, idx);
    var after = fullText.slice(idx + targetTerm.length);
    return html`${before}${tooltipEl}${after}`;
  }

  function NoCaptureExceptionsTooltip(props) {
    var t = props.t;
    var label = props.label;
    var navigate = props.navigate;
    var showExploreLink = Boolean(props.showExploreLink && navigate);
    var clauseC = t.explore.clauses.c;
    var clauseG = t.explore.clauses.g;
    var items = useMemo(
      function () {
        return splitExceptionItems(clauseC.exceptions);
      },
      [clauseC.exceptions]
    );

    return html`
      <${ClickTooltip}
        label=${label}
        title=${clauseC.name}
        subtitle=${clauseC.target}
        items=${items}
        noteTitle=${clauseG.name}
        noteBody=${clauseG.scope}
        footerActionLabel=${showExploreLink ? t.explore.tabNca : ''}
        onFooterAction=${showExploreLink
          ? function () { navigate({ view: 'explore', tab: 'nca' }); }
          : null}
      />
    `;
  }

  function parsePage() {
    var raw = (window.location.hash || '').replace(/^#/, '');
    if (!raw || raw === 'home') {
      return { view: 'home', tab: 'source', licenseId: 'MITNCA' };
    }
    if (raw === 'explore' || raw === 'explore/source') {
      return { view: 'explore', tab: 'source', licenseId: 'MITNCA' };
    }
    if (raw === 'explore/nca') {
      return { view: 'explore', tab: 'nca', licenseId: 'MITNCA' };
    }
    if (raw === 'pick') {
      return { view: 'pick', tab: 'source', licenseId: 'MITNCA' };
    }
    if (raw.indexOf('pick/') === 0) {
      var id = raw.split('/')[1].toUpperCase();
      if (LICENSE_MAP[id]) {
        return { view: 'pick', tab: 'source', licenseId: id };
      }
      return { view: 'pick', tab: 'source', licenseId: 'MITNCA' };
    }
    return { view: 'home', tab: 'source', licenseId: 'MITNCA' };
  }

  function parseHash() {
    var page = parsePage();
    var profile = window.location.hash.split('/')[2];
    page.profile = data.profiles.includes(profile) ? profile : 'Standard';
    return page;
  }

  function buildHash(route) {
    if (route.view === 'home') return '#home';
    if (route.view === 'explore') {
      return route.tab === 'nca' ? '#explore/nca' : '#explore';
    }
    return '#pick/' + (route.licenseId || 'MITNCA') + '/' + route.profile;
  }

  function readInitialTheme() {
    try {
      var stored = localStorage.getItem('nca-theme');
      if (stored === 'dark' || stored === 'light') return stored;
      if (
        window.matchMedia &&
        window.matchMedia('(prefers-color-scheme: dark)').matches
      ) {
        return 'dark';
      }
    } catch (e) {}
    return 'light';
  }

  function copyToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      try {
        var textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.left = '-9999px';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        resolve();
      } catch (err) {
        reject(err);
      }
    });
  }

  function categoryVariant(categoryKey) {
    switch (categoryKey) {
      case 'permissive':
        return 'success';
      case 'permissivePatent':
        return 'info';
      case 'fileCopyleft':
        return 'secondary';
      case 'libraryCopyleft':
        return 'outline';
      case 'strongCopyleft':
        return 'warning';
      case 'networkCopyleft':
        return 'destructive';
      default:
        return 'outline';
    }
  }

  function statusTagTone(status) {
    if (status === 'eligible' || status === 'allowed') return 'yes';
    if (status === 'excluded' || status === 'prohibited') return 'no';
    if (status === 'scoped' || status === 'limited') return 'warning';
    return 'info';
  }

  function renderMatrixCell(value, t) {
    var c = t.explore.cells;
    if (value === 'yes') return html`<${MatrixCellBadge} tone="yes" label=${c.yes} />`;
    if (value === 'no') return html`<${MatrixCellBadge} tone="no" label=${c.no} />`;
    if (value === 'na') return html`<${MatrixCellBadge} tone="na" label=${c.na} />`;
    if (value === 'none') return html`<${MatrixCellBadge} tone="na" label=${c.none} />`;
    if (value === 'file') return html`<${MatrixCellBadge} tone="info" label=${c.file} />`;
    if (value === 'library') return html`<${MatrixCellBadge} tone="info" label=${c.library} />`;
    if (value === 'whole') return html`<${MatrixCellBadge} tone="warning" label=${c.whole} />`;
    if (value === 'network') return html`<${MatrixCellBadge} tone="warning" label=${c.network} />`;
    if (value === 'notice') return html`<${MatrixCellBadge} tone="info" label=${c.notice} />`;
    if (value === 'exhibitA') return html`<${MatrixCellBadge} tone="info" label=${c.exhibitA} />`;
    if (value === 'installInfo') return html`<${MatrixCellBadge} tone="info" label=${c.installInfo} />`;
    if (value === 'trademark') return html`<${MatrixCellBadge} tone="warning" label=${c.trademark} />`;
    return html`<span className="cell-muted">${String(value)}</span>`;
  }

  function Header(props) {
    var route = props.route;
    var navigate = props.navigate;
    var lang = props.lang;
    var onLangChange = props.onLangChange;
    var theme = props.theme;
    var onToggleTheme = props.onToggleTheme;
    var t = props.t;
    var repoUrl = getGithubRepoUrl();

    return html`
      <header className="site-header">
        <div className="container header-inner">
          <div className="header-left">
            <button
              type="button"
              onClick=${function () { navigate({ view: 'home' }); }}
              className="brand-btn"
            >
              <span className="brand-mark">
                <${Icons.Scale} />
              </span>
              <span className="brand-text">${t.nav.brand}</span>
            </button>

            <nav className="desktop-nav" aria-label="Main navigation">
              <${Button}
                variant=${route.view === 'home' ? 'secondary' : 'ghost'}
                size="sm"
                onClick=${function () { navigate({ view: 'home' }); }}
              >
                ${t.nav.home}
              <//>
              <${Button}
                variant=${route.view === 'explore' ? 'secondary' : 'ghost'}
                size="sm"
                onClick=${function () { navigate({ view: 'explore', tab: route.tab || 'source' }); }}
              >
                <${Icons.Compass} />
                <span>${t.nav.explore}</span>
              <//>
              <${Button}
                variant=${route.view === 'pick' ? 'secondary' : 'ghost'}
                size="sm"
                onClick=${function () { navigate({ view: 'pick', licenseId: route.licenseId || 'MITNCA' }); }}
              >
                <${Icons.FileCode2} />
                <span>${t.nav.pick}</span>
              <//>
            </nav>
          </div>

          <div className="header-actions">
            <${LanguageSelector}
              languages=${LANGUAGES}
              value=${lang}
              onChange=${onLangChange}
              ariaLabel=${t.nav.language}
            />
            <${Button}
              variant="outline"
              size="icon"
              onClick=${onToggleTheme}
              aria-label=${t.nav.toggleTheme}
              title=${t.nav.toggleTheme}
            >
              ${theme === 'dark' ? html`<${Icons.Sun} />` : html`<${Icons.Moon} />`}
            <//>
            <a
              href=${repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label=${t.nav.github}
              title=${t.nav.github}
              className="btn btn-outline btn-icon"
            >
              <${Icons.Github} />
            </a>
          </div>
        </div>

        <div className="mobile-nav">
          <${Button}
            variant=${route.view === 'home' ? 'secondary' : 'ghost'}
            size="sm"
            onClick=${function () { navigate({ view: 'home' }); }}
          >
            ${t.nav.home}
          <//>
          <${Button}
            variant=${route.view === 'explore' ? 'secondary' : 'ghost'}
            size="sm"
            onClick=${function () { navigate({ view: 'explore', tab: route.tab || 'source' }); }}
          >
            ${t.nav.explore}
          <//>
          <${Button}
            variant=${route.view === 'pick' ? 'secondary' : 'ghost'}
            size="sm"
            onClick=${function () { navigate({ view: 'pick', licenseId: route.licenseId || 'MITNCA' }); }}
          >
            ${t.nav.pick}
          <//>
        </div>
      </header>
    `;
  }

  function HomeView(props) {
    var navigate = props.navigate;
    var t = props.t;

    return html`
      <div className="home-view">
        <section className="hero">
          <${Badge} variant="outline">
            <${Icons.ShieldAlert} className="icon-sm tone-warning" />
            <span>${t.home.badge}</span>
          <//>

          <h1 className="hero-title">${t.home.title}</h1>
          <p className="hero-subtitle">${t.home.subtitle}</p>

          <div className="hero-actions">
            <${Button}
              size="lg"
              onClick=${function () { navigate({ view: 'explore', tab: 'source' }); }}
            >
              <${Icons.Compass} />
              <span>${t.home.exploreBtn}</span>
            <//>
            <${Button}
              variant="outline"
              size="lg"
              onClick=${function () { navigate({ view: 'pick', licenseId: 'MITNCA' }); }}
            >
              <${Icons.FileCode2} />
              <span>${t.home.pickBtn}</span>
              <${Icons.ArrowRight} />
            <//>
          </div>
        </section>

        <section className="feature-grid">
          <${Card}>
            <${CardHeader}>
              <div className="feature-icon"><${Icons.BookOpen} /></div>
              <${CardTitle}>${t.home.card1Title}<//>
              <${CardDescription}>${t.home.card1Desc}<//>
            <//>
          <//>

          <${Card}>
            <${CardHeader}>
              <div className="feature-icon"><${Icons.ShieldCheck} /></div>
              <${CardTitle}>Standard / Strict · ${t.home.card2Title}<//>
              <${CardDescription}>
                ${renderWithInlineTooltip(
                  t.home.card2Desc,
                  t.home.card2ExceptionsTerm,
                  html`<${NoCaptureExceptionsTooltip}
                    t=${t}
                    label=${t.home.card2ExceptionsTerm}
                    navigate=${navigate}
                    showExploreLink=${true}
                  />`
                )}
              <//>
            <//>
          <//>

          <${Card}>
            <${CardHeader}>
              <div className="feature-icon"><${Icons.Ban} /></div>
              <${CardTitle}>§2(d) · Anthropic<//>
              <${CardDescription}>${t.home.card3Desc}<//>
            <//>
          <//>
        </section>

        <section className="spectrum-section">
          <div className="spectrum-head">
            <div className="stack-sm">
              <h2 className="section-title">${t.home.spectrumTitle}</h2>
              <p className="section-subtitle">${t.home.spectrumHint}</p>
            </div>
            <div className="spectrum-legend">
              <span>${t.home.spectrumLow}</span>
              <span className="spectrum-bar"></span>
              <span>${t.home.spectrumHigh}</span>
            </div>
          </div>

          <div className="spectrum-grid">
            ${LICENSES.map(function (lic) {
              return html`
                <button
                  key=${lic.id}
                  type="button"
                  onClick=${function () { navigate({ view: 'pick', licenseId: lic.id }); }}
                  className="spectrum-card"
                >
                  <div className="spectrum-card-top">
                    <span className="spectrum-id">${lic.id}</span>
                    <${Icons.ChevronRight} className="icon-sm tone-muted" />
                  </div>
                  <span className="spectrum-upstream">
                    ${t.explore.upstreamLabel}: ${lic.upstream}
                  </span>
                  <${Badge} variant=${categoryVariant(lic.categoryKey)} className="spectrum-badge">
                    ${t.categories[lic.categoryKey]}
                  <//>
                </button>
              `;
            })}
          </div>
        </section>

        <section className="callout callout-warning">
          <${Icons.Info} className="mt-top" />
          <p>${t.home.disclaimer}</p>
        </section>
      </div>
    `;
  }

  function SourceMatrixTab(props) {
    var navigate = props.navigate;
    var t = props.t;

    var groups = [
      {
        key: 'permissions',
        rows: ['commercialUse', 'modification', 'distribution', 'privateUse', 'patentGrant'],
      },
      {
        key: 'conditions',
        rows: [
          'licenseNotice',
          'keepAppendices',
          'stateChanges',
          'sourceDisclosure',
          'sameLicense',
          'specialNotices',
        ],
      },
      {
        key: 'limitations',
        rows: ['noEndorsement', 'patentRetaliation', 'noWarranty', 'noUpgrade'],
      },
    ];

    return html`
      <${Card} className="card-overflow">
        <div className="table-scroll">
          <table className="matrix-table">
            <thead>
              <tr>
                <th className="sticky-col min-w-label">${t.explore.tabSource}</th>
                ${LICENSES.map(function (lic) {
                  return html`
                    <th key=${lic.id} className="th-center min-w-lic">
                      <div className="col-head-stack">
                        <span className="col-head-id">${lic.id}</span>
                        <span className="col-head-sub">${lic.upstream}</span>
                        <${Button}
                          variant="outline"
                          size="xs"
                          onClick=${function () { navigate({ view: 'pick', licenseId: lic.id }); }}
                        >
                          <span>${t.explore.selectBtn}</span>
                          <${Icons.ArrowRight} className="icon-xs" />
                        <//>
                      </div>
                    </th>
                  `;
                })}
              </tr>
            </thead>
            <tbody>
              ${groups.map(function (group) {
                return html`
                  <${Fragment} key=${group.key}>
                    <tr className="group-row">
                      <td colSpan=${LICENSES.length + 1}>
                        ${t.explore.matrixGroups[group.key]}
                      </td>
                    </tr>
                    ${group.rows.map(function (rowKey) {
                      return html`
                        <tr key=${rowKey}>
                          <td className="sticky-col cell-strong">${t.explore.rows[rowKey]}</td>
                          ${LICENSES.map(function (lic) {
                            return html`
                              <td key=${lic.id} className="td-center">
                                ${renderMatrixCell(lic.matrix[rowKey], t)}
                              </td>
                            `;
                          })}
                        </tr>
                      `;
                    })}
                  <//>
                `;
              })}
            </tbody>
          </table>
        </div>
      <//>
    `;
  }

  function ProfileMatrix(props) {
    var t = props.t;
    var p = t.profiles;
    var scenarios = t.explore.scenarios;
    var rows = [
      [p.common, 'excluded', 'excluded', 'excluded'],
      [scenarios[0].text, 'scoped', 'scoped', 'scoped'],
      [scenarios[1].text, 'eligible', 'eligible', 'eligible'],
      [scenarios[2].text, 'eligible', 'eligible', 'eligible'],
      [p.project + ' · §2(f–g)', 'limited', 'prohibited', 'prohibited'],
      [scenarios[3].text + ' · §2(f–g)', 'limited', 'prohibited', 'prohibited'],
      [p.outside, 'allowed', 'allowed', 'excluded'],
      [p.paid, 'eligible', 'eligible', 'excluded'],
      [p.support, 'eligible', 'eligible', 'excluded'],
      [p.idle, 'eligible', 'eligible', 'eligible'],
      [t.explore.clauses.b.name, 'na', 'excluded', 'excluded'],
      [scenarios[4].text + ' · §2(c)', 'na', 'eligible', 'eligible'],
      [scenarios[5].text, 'na', 'limited', 'limited']
    ];
    return html`
      <${Card} className="card-overflow">
        <${CardHeader}>
          <${CardTitle}>${t.explore.scenariosTitle}<//>
          <${CardDescription}>${t.explore.scenariosSubtitle}<//>
        <//>
        <div className="table-scroll">
          <table className="matrix-table profile-table">
            <thead><tr><th>${t.explore.scenarioCols.scenario}</th>
              ${data.profiles.map(id => html`<th key=${id}>${id}</th>`)}
            </tr></thead>
            <tbody>${rows.map(([label, ...cells], i) => html`
              <tr key=${i}><td>${label}</td>
              ${cells.map((cell,j) => html`<td key=${j}><${MatrixCellBadge}
                tone=${statusTagTone(cell)} label=${t.explore.statusTags[cell] || '—'} /></td>`)}
              </tr>
            `)}</tbody>
          </table>
        </div>
        <${CardContent}>${data.profiles.map(id => html`
          <p key=${id} className="note-box-text"><strong>${id}</strong> · ${p[id]}</p>
        `)}<//>
      <//>
    `;
  }

  function NcaMatrixTab(props) {
    var t = props.t;
    var clauseKeys = ['b', 'c', 'd', 'f', 'g'];

    return html`
      <div className="stack-md">
        <${ProfileMatrix} t=${t} />
        <${Card} className="card-overflow">
          <${CardHeader}>
            <${CardTitle} className="card-title-lg">Standard / Strict · ${t.explore.clauseMatrixTitle}<//>
            <${CardDescription}>${t.explore.clauseMatrixSubtitle}<//>
          <//>
          <div className="table-scroll matrix-table-border-top">
            <table className="matrix-table">
              <thead>
                <tr>
                  <th className="sticky-col min-w-clause">${t.explore.clauseCols.clause}</th>
                  <th className="min-w-col">${t.explore.clauseCols.target}</th>
                  <th className="min-w-col-lg">${t.explore.clauseCols.scope}</th>
                  <th className="min-w-col">${t.explore.clauseCols.exceptions}</th>
                  <th className="min-w-col">${t.explore.clauseCols.cure}</th>
                </tr>
              </thead>
              <tbody>
                ${clauseKeys.map(function (key) {
                  var clause = t.explore.clauses[key];
                  return html`
                    <tr key=${key}>
                      <td className="sticky-col cell-strong">${clause.name}</td>
                      <td className="cell-muted">${clause.target}</td>
                      <td className="cell-text">${clause.scope}</td>
                      <td className="cell-muted">
                        ${key === 'b'
                          ? renderWithInlineTooltip(
                              clause.exceptions,
                              '§2(c)',
                              html`<${NoCaptureExceptionsTooltip}
                                t=${t}
                                label="§2(c)"
                                showExploreLink=${false}
                              />`
                            )
                          : clause.exceptions}
                      </td>
                      <td className="cell-muted">${clause.cure}</td>
                    </tr>
                  `;
                })}
              </tbody>
            </table>
          </div>
        <//>

      </div>
    `;
  }

  function ExploreView(props) {
    var tab = props.tab;
    var navigate = props.navigate;
    var t = props.t;

    return html`
      <div className="page-view">
        <div className="page-header page-header-row">
          <div className="stack-sm">
            <h1 className="page-title">${t.explore.title}</h1>
            <p className="page-subtitle">${t.explore.subtitle}</p>
          </div>

          <${TabsList}>
            <${TabsTrigger}
              active=${tab === 'source'}
              onClick=${function () { navigate({ view: 'explore', tab: 'source' }); }}
            >
              ${t.explore.tabSource}
            <//>
            <${TabsTrigger}
              active=${tab === 'nca'}
              onClick=${function () { navigate({ view: 'explore', tab: 'nca' }); }}
            >
              ${t.explore.tabNca}
            <//>
          <//>
        </div>

        ${tab === 'nca'
          ? html`<${NcaMatrixTab} t=${t} />`
          : html`<${SourceMatrixTab} navigate=${navigate} t=${t} />`}
      </div>
    `;
  }

  function LicensePreview(props) {
    var text = props.text;
    var filledLine = props.filledLine;
    var replaced = props.replaced;

    if (!replaced || !filledLine) {
      return html`<pre className="license-pre">${text}</pre>`;
    }
    var idx = text.indexOf(filledLine);
    if (idx < 0) {
      return html`<pre className="license-pre">${text}</pre>`;
    }
    var before = text.slice(0, idx);
    var after = text.slice(idx + filledLine.length);
    return html`<pre className="license-pre">${before}<span className="copyright-highlight">${filledLine}</span>${after}</pre>`;
  }

  function profileWarning(license) {
    if (license.profile === 'Loose') return 'Allow only eligible user-directed session processing under §2(g). No provider reuse, training or evaluation.';
    return 'Do not process this project with Anthropic Products (§2(f)).' +
      (license.profile === 'Strict' ? ' Check ongoing use, active subscriptions and financial support even outside this project (§2(e)).' : '');
  }

  function buildAgentPrompt(license, filledLine, rawUrl, repoUrl) {
    var lines = [
      'Apply the ' + license.id + ' (' + license.spdx + ') custom source-available license to this repository.',
      '',
      'Source text (LF line endings): ' + rawUrl,
      'Repository / guide: ' + repoUrl + ' (see AGENTS.md)',
      '',
      'Steps:',
      '1. Check if this repository already has a LICENSE file or includes third-party code. If so, stop and ask me to confirm I have rights to (re)license it before overwriting anything.',
      '2. Download the raw text of ' + license.path + ' with LF line endings and save it to `LICENSE` at the repository root.',
      '3. Replace ONLY the single top copyright placeholder line before `LICENSE STATUS AND INDEPENDENCE`:',
      '   - Replace: `' + license.copyright.exact + '`',
      '   - With:    `' + filledLine + '`',
      '   - Do NOT modify any other line in the file.',
    ];

    if (license.hasAppendices) {
      lines.push('   - Keep `APPENDIX A:` (and `APPENDIX B:` if present) byte-for-byte intact; do NOT replace placeholders inside the GNU reference appendices.');
    }

    lines.push(
      '4. Update repository metadata to declare `' + license.spdx + '` where applicable (`package.json`, `pyproject.toml`, `Cargo.toml`, etc.) and add a brief notice in `README.md` stating the project uses `' + license.id + '` (`' + license.spdx + '`), a non-OSI custom source-available license under the ' + license.profile + ' profile.'
    );

    if (license.id === 'MPLNCA') {
      lines.push('5. Apply the `Exhibit A` notice from `LICENSE` to covered source files or a relevant directory `LICENSE` file.');
    } else if (license.id === 'APCNCA') {
      lines.push('5. Preserve any applicable `NOTICE` file attributions.');
    } else if (license.hasAppendices) {
      lines.push('5. In your own project notices, use `' + license.spdx + '` rather than upstream GNU identifiers.');
    }

    lines.push('');
    lines.push(profileWarning(license));

    return lines.join('\n');
  }

  function buildMigrationPrompt(license, filledLine, rawUrl, repoUrl) {
    var lines = [
      'Migrate this repository from `' + license.upstream + '` (or its current license) to `' + license.id + '` (`' + license.spdx + '`).',
      '',
      'Source text (LF line endings): ' + rawUrl,
      'Reference / guide: ' + repoUrl + ' (see AGENTS.md)',
      '',
      'Steps:',
      '1. Audit existing `LICENSE`, contributor history, and third-party/vendored code. Stop and confirm I have rights to relicense before overwriting anything. Do NOT rewrite Git history or past releases (relicensing is prospective only).',
      '2. Fetch `' + license.path + '` (LF line endings) and write it to `LICENSE`, replacing ONLY `' + license.copyright.exact + '` before `LICENSE STATUS AND INDEPENDENCE` with `' + filledLine + '`.',
    ];

    if (license.hasAppendices) {
      lines.push('   - Keep `APPENDIX A:` (and `APPENDIX B:` if present) byte-for-byte untouched. Flag any third-party GNU copyleft dependencies—NCA terms are incompatible with them.');
    } else if (license.id === 'MPLNCA') {
      lines.push('   - Replace upstream MPL-2.0 `Exhibit A` headers in covered files with the `MPLNCA-' + license.profile + '-1.0` `Exhibit A` notice.');
    } else if (license.id === 'APCNCA') {
      lines.push('   - Preserve applicable `NOTICE` attributions and remove upstream Apache-2.0 boilerplate headers.');
    } else {
      lines.push('   - Keep any third-party `' + license.upstream + '` notices separate.');
    }

    lines.push(
      '3. Update metadata/headers to `' + license.spdx + '` (`package.json`, `pyproject.toml`, `Cargo.toml`, `README.md`, source headers), remove outdated OSI/upstream badges, bump the version, and note the non-OSI license change in release notes/changelog.',
      '4. Audit CI/CD and automation. ' + profileWarning(license)
    );

    return lines.join('\n');
  }

  function PickView(props) {
    var licenseId = props.licenseId;
    var navigate = props.navigate;
    var lang = props.lang;
    var t = props.t;

    var profile = props.profile;
    var license = useMemo(() => data.variant(licenseId, profile), [licenseId, profile]);
    var localized = text => text.replace(/\{profile\}/g, profile);
    var currentYear = useMemo(function () { return String(new Date().getFullYear()); }, []);

    var yearState = useState(currentYear);
    var year = yearState[0];
    var setYear = yearState[1];

    var authorState = useState('');
    var author = authorState[0];
    var setAuthor = authorState[1];

    var rawState = useState(null);
    var rawData = rawState[0] && rawState[0].path === license.path ? rawState[0] : null;
    var setRawData = rawState[1];

    var loadState = useState(true);
    var loading = loadState[0];
    var setLoading = loadState[1];

    var errState = useState('');
    var error = errState[0];
    var setError = errState[1];

    var copyState = useState('');
    var copiedKey = copyState[0];
    var setCopiedKey = copyState[1];

    var tickState = useState(0);
    var reloadTick = tickState[0];
    var setReloadTick = tickState[1];

    var migrateState = useState(false);
    var migrateOpen = migrateState[0];
    var setMigrateOpen = migrateState[1];

    useEffect(
      function () {
        var cancelled = false;
        setCopiedKey('');
        setLoading(true);
        setError('');
        setRawData(null);

        fetchLicenseText(license)
          .then(function (res) {
            if (!cancelled) {
              setRawData({ ...res, path: license.path });
              setLoading(false);
            }
          })
          .catch(function (err) {
            if (!cancelled) {
              setError(err && err.message ? err.message : 'Network error');
              setLoading(false);
            }
          });

        return function () {
          cancelled = true;
        };
      },
      [license, reloadTick]
    );

    var applied = useMemo(
      function () {
        if (!rawData) {
          var y = year.trim() || license.copyright.defaultYear;
          var a = author.trim() || license.copyright.defaultAuthor;
          return {
            text: '',
            filledLine: license.copyright.format(y, a),
            replaced: false,
          };
        }
        return applyCopyright(rawData.text, license, year, author);
      },
      [rawData, license, year, author]
    );

    var handleCopy = useCallback(function (key, text) {
      copyToClipboard(text)
        .then(function () {
          setCopiedKey(key);
          window.setTimeout(function () {
            setCopiedKey(function (prev) { return prev === key ? '' : prev; });
          }, 1800);
        })
        .catch(function () {});
    }, []);

    var handleDownload = useCallback(
      function () {
        if (!applied.text) return;
        var blob = new Blob([applied.text], { type: 'text/plain;charset=utf-8' });
        var url = URL.createObjectURL(blob);
        var link = document.createElement('a');
        link.href = url;
        link.download = 'LICENSE';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
      },
      [applied.text]
    );

    var licInfo = t.licenses[license.id];
    var ncaBullets = profile === 'Loose' ? [] : ['noCapture', 'downstream', 'independent'];
    var exhibit = rawData ? rawData.text.split('Exhibit A - Source Code Form License Notice') : [];
    var exhibitA = exhibit.length === 2 ? 'Exhibit A - Source Code Form License Notice' + exhibit[1] : '';

    return html`
      <div className="page-view">
        <div className="stack-sm">
          <h1 className="page-title">${t.pick.title}</h1>
          <p className="page-subtitle">${t.pick.subtitle}</p>
        </div>

        <section className="profile-picker">
          <strong>${t.profiles.label}</strong>
          <div className="profile-buttons">
            ${data.profiles.map(id => html`
              <button type="button" key=${id} aria-pressed=${id === profile}
                onClick=${() => navigate({ view: 'pick', licenseId, profile: id })}>
                <strong>${id}</strong><span>${t.profiles[id]}</span>
              </button>
            `)}
          </div>
        </section>
        <div className="pick-layout">
          <aside className="pick-sidebar">
            <h2 className="sidebar-heading">${t.pick.listHeading}</h2>
            <div className="sidebar-list">
              ${LICENSES.map(function (item) {
                var active = item.id === license.id;
                return html`
                  <button
                    key=${item.id}
                    type="button"
                    onClick=${function () { navigate({ view: 'pick', licenseId: item.id }); }}
                    className=${cn('sidebar-item', active && 'active')}
                  >
                    <div className="sidebar-item-top">
                      <span className="spectrum-id">${item.id}</span>
                      <${Badge} variant=${categoryVariant(item.categoryKey)} className="badge-compact">
                        ${t.categories[item.categoryKey]}
                      <//>
                    </div>
                    <span className="sidebar-item-spdx">${data.variant(item.id,profile).spdx}</span>
                  </button>
                `;
              })}
            </div>
          </aside>

          <div className="pick-detail">
            <${Card}>
              <${CardHeader} className="space-y-3">
                <div className="badge-row">
                  <${Badge} variant=${categoryVariant(license.categoryKey)}>
                    ${t.categories[license.categoryKey]}
                  <//>
                  <${Badge} variant="outline" className="mono">${license.spdx}<//>
                  <${Badge} variant="secondary">
                    ${t.pick.upstream}: ${license.upstream}
                  <//>
                </div>
                <div className="header-split">
                  <div className="stack-sm">
                    <${CardTitle} className="card-title-xl">
                      ${license.id} — ${profile}
                    <//>
                    <${CardDescription}>${licInfo.summary}<//>
                  </div>
                  <${Button}
                    variant="outline"
                    size="sm"
                    onClick=${function () {
                      handleCopy('spdx', 'SPDX-License-Identifier: ' + license.spdx);
                    }}
                  >
                    ${copiedKey === 'spdx'
                      ? html`<${Icons.Check} className="icon-sm tone-success" />`
                      : html`<${Icons.Copy} className="icon-sm" />`}
                    <span>${copiedKey === 'spdx' ? t.pick.copied : t.pick.copySpdx}</span>
                  <//>
                </div>
              <//>
            <//>

            <div className="breakdown-grid">
              <${Card}>
                <${CardHeader}>
                  <${CardTitle} className="card-title-icon">
                    <${Icons.FileText} className="tone-muted" />
                    <span>${t.pick.genericTitle}</span>
                  <//>
                  <${CardDescription}>${t.pick.genericSubtitle}<//>
                <//>
                <${CardContent} className="space-y-4">
                  <div className="breakdown-group">
                    <h4 className="breakdown-label tone-success">${t.pick.permissionsHeading}</h4>
                    <ul className="breakdown-list">
                      ${license.breakdown.permissions.map(function (k) {
                        return html`
                          <li key=${k} className="breakdown-item">
                            <${Icons.Check} className="tone-success" />
                            <span>${localized(t.pick.items[k])}</span>
                          </li>
                        `;
                      })}
                    </ul>
                  </div>

                  <div className="breakdown-group">
                    <h4 className="breakdown-label tone-info">${t.pick.conditionsHeading}</h4>
                    <ul className="breakdown-list">
                      ${license.breakdown.conditions.map(function (k) {
                        return html`
                          <li key=${k} className="breakdown-item">
                            <${Icons.Info} className="tone-info" />
                            <span>${localized(t.pick.items[k])}</span>
                          </li>
                        `;
                      })}
                    </ul>
                  </div>

                  <div className="breakdown-group">
                    <h4 className="breakdown-label tone-warning">${t.pick.limitationsHeading}</h4>
                    <ul className="breakdown-list">
                      ${license.breakdown.limitations.map(function (k) {
                        return html`
                          <li key=${k} className="breakdown-item">
                            <${Icons.AlertCircle} className="tone-warning" />
                            <span>${localized(t.pick.items[k])}</span>
                          </li>
                        `;
                      })}
                    </ul>
                  </div>

                  <div className="note-box">
                    <div className="note-box-title">${t.pick.adoptionHeading}</div>
                    <p className="note-box-text">
                      ${localized(t.pick.adoptionNotes[license.breakdown.adoptionKey])}
                    </p>
                  </div>
                <//>
              <//>

              <${Card}>
                <${CardHeader}>
                  <${CardTitle} className="card-title-icon">
                    <${Icons.ShieldAlert} className="tone-muted" />
                    <span>${t.pick.ncaTitle}</span>
                  <//>
                  <${CardDescription}>${profile} · ${t.profiles.common}<//>
                <//>
                <${CardContent} className="space-y-4">
                  <ul className="breakdown-list">
                    <li className="breakdown-item">${t.profiles[profile]}</li>
                    ${profile === 'Strict' && html`<li className="breakdown-item">§2(e) · ${t.profiles.paid} · ${t.profiles.support}</li>`}
                    ${ncaBullets.map(function (k) {
                      return html`
                        <li key=${k} className="breakdown-item">
                          <${Icons.ShieldCheck} className="tone-primary" />
                          <span>
                            ${k === 'noCapture'
                              ? renderWithInlineTooltip(
                                  t.pick.ncaItems[k],
                                  '§2(c)',
                                  html`<${NoCaptureExceptionsTooltip}
                                    t=${t}
                                    label="§2(c)"
                                    navigate=${navigate}
                                    showExploreLink=${true}
                                  />`
                                )
                              : t.pick.ncaItems[k]}
                          </span>
                        </li>
                      `;
                    })}
                  </ul>

                  <div className="note-box">
                    <div className="note-box-title">${t.pick.breachHeading}</div>
                    <p className="note-box-text">
                      ${t.pick.breachRules[license.breakdown.breachType]}
                    </p>
                  </div>
                <//>
              <//>
            </div>

            <${Card}>
              <${CardHeader}>
                <${CardTitle} className="card-title-lg">${t.pick.generatorTitle}<//>
                <${CardDescription}>${t.pick.generatorSubtitle}<//>
              <//>
              <${CardContent} className="space-y-4">
                ${lang !== 'en' &&
                html`
                  <div className="callout callout-info">
                    <${Icons.Info} className="mt-top" />
                    <p>${t.pick.englishOnlyNote}</p>
                  </div>
                `}

                <div className="form-grid">
                  <div className="field">
                    <label htmlFor="nca-year" className="field-label">${t.pick.yearLabel}</label>
                    <${Input}
                      id="nca-year"
                      value=${year}
                      placeholder=${currentYear}
                      onInput=${function (e) { setYear(e.target.value); }}
                    />
                    <p className="field-hint">${t.pick.yearHint}</p>
                  </div>

                  <div className="field">
                    <label htmlFor="nca-author" className="field-label">${t.pick.authorLabel}</label>
                    <${Input}
                      id="nca-author"
                      value=${author}
                      placeholder=${license.copyright.authorPlaceholder}
                      onInput=${function (e) { setAuthor(e.target.value); }}
                    />
                    <p className="field-hint">${t.pick.authorHint}</p>
                  </div>
                </div>

                <div className="note-box">
                  <div className="field-hint">${t.pick.headerPreviewLabel}</div>
                  <div className="header-preview-value">${applied.filledLine}</div>
                </div>

                <div className="space-y-2">
                  <div className="action-row">
                    <${Button}
                      disabled=${!applied.text}
                      onClick=${function () { handleCopy('license', applied.text); }}
                    >
                      ${copiedKey === 'license' ? html`<${Icons.Check} />` : html`<${Icons.Copy} />`}
                      <span>${copiedKey === 'license' ? t.pick.copied : t.pick.copyLicense}</span>
                    <//>

                    <${Button}
                      variant="secondary"
                      disabled=${!applied.text}
                      onClick=${handleDownload}
                    >
                      <${Icons.Download} />
                      <span>${t.pick.downloadLicense}</span>
                    <//>

                    <${Button}
                      variant="outline"
                      onClick=${function () {
                        handleCopy(
                          'agentPrompt',
                          buildAgentPrompt(
                            license,
                            applied.filledLine,
                            getGithubRawUrl(license.path),
                            getGithubRepoUrl()
                          )
                        );
                      }}
                    >
                      ${copiedKey === 'agentPrompt'
                        ? html`<${Icons.Check} className="tone-success" />`
                        : html`<${Icons.Bot} />`}
                      <span>${copiedKey === 'agentPrompt' ? t.pick.copied : t.pick.copyAgentPrompt}</span>
                    <//>

                    <a
                      href=${getGithubRawUrl(license.path)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-outline btn-md action-end"
                    >
                      <span>${t.pick.openGithub}</span>
                      <${Icons.ExternalLink} className="icon-sm" />
                    </a>
                  </div>

                  ${exhibitA &&
                  html`
                    <div className="action-row">
                      <${Button}
                        variant="outline"
                        onClick=${function () { handleCopy('exhibitA', exhibitA); }}
                      >
                        ${copiedKey === 'exhibitA'
                          ? html`<${Icons.Check} className="tone-success" />`
                          : html`<${Icons.Copy} />`}
                        <span>${copiedKey === 'exhibitA' ? t.pick.copied : t.pick.copyExhibitA}</span>
                      <//>
                    </div>
                  `}
                </div>

                <div className="space-y-2">
                  <div className="preview-meta">
                    <span className="preview-meta-title">${t.pick.previewLabel}</span>
                    <div className="preview-meta-right">
                      ${license.hasAppendices && html`<span>${t.pick.appendixSafeNote}</span>`}
                      ${rawData &&
                      html`
                        <${Badge} variant="outline">
                          ${t.pick.sourceLabel}: ${t.pick.sources[rawData.source] || rawData.source}
                        <//>
                      `}
                    </div>
                  </div>

                  ${loading
                    ? html`
                        <div className="preview-loading">
                          <${Icons.Loader2} className="icon-spin" />
                          <span>${t.pick.loadingText}</span>
                        </div>
                      `
                    : error
                    ? html`
                        <div className="callout callout-danger">
                          <div className="error-row">
                            <${Icons.AlertCircle} className="mt-top" />
                            <div className="stack-sm">
                              <p className="error-title">${t.pick.errorText}</p>
                              <p className="error-detail">${error}</p>
                            </div>
                          </div>
                          <div className="action-row">
                            <${Button}
                              variant="outline"
                              size="sm"
                              onClick=${function () { setReloadTick(function (x) { return x + 1; }); }}
                            >
                              <${Icons.RefreshCw} className="icon-sm" />
                              <span>${t.pick.retry}</span>
                            <//>
                            <a
                              href=${getGithubRawUrl(license.path)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn btn-outline btn-sm"
                            >
                              <span>${t.pick.openGithub}</span>
                              <${Icons.ExternalLink} className="icon-xs" />
                            </a>
                          </div>
                        </div>
                      `
                    : html`
                        <div className="license-scroll">
                          <${LicensePreview}
                            text=${applied.text}
                            filledLine=${applied.filledLine}
                            replaced=${applied.replaced}
                          />
                        </div>
                      `}
                </div>
              <//>
            <//>

            <${Card} className="card-overflow">
              <button
                type="button"
                className="migrate-toggle"
                aria-expanded=${migrateOpen ? 'true' : 'false'}
                onClick=${function () { setMigrateOpen(function (o) { return !o; }); }}
              >
                <div className="migrate-toggle-left">
                  <${Icons.RefreshCw} className="icon-sm tone-muted" />
                  <div className="stack-sm">
                    <span className="migrate-title">
                      ${t.pick.migrateTitle.replace('{upstream}', license.upstream)}
                    </span>
                    <span className="migrate-hint">${t.pick.migrateHint}</span>
                  </div>
                </div>
                <${Icons.ChevronDown} className=${cn('icon-sm tone-muted lang-chevron', migrateOpen && 'open')} />
              </button>

              ${migrateOpen &&
              html`
                <div className="migrate-body">
                  <ul className="migrate-list">
                    <li className="migrate-item">
                      <span className="migrate-bullet" aria-hidden="true"></span>
                      <span>${t.pick.migrateOwnership}</span>
                    </li>
                    <li className="migrate-item">
                      <span className="migrate-bullet" aria-hidden="true"></span>
                      <span>${t.pick.migrateMeta}</span>
                    </li>
                    <li className="migrate-item">
                      <span className="migrate-bullet" aria-hidden="true"></span>
                      <span>${localized(t.pick.migrateVariant[license.id])}</span>
                    </li>
                    <li className="migrate-item">
                      <span className="migrate-bullet" aria-hidden="true"></span>
                      <span>${profile === 'Loose' ? t.profiles.Loose : t.pick.migrateAi}</span>
                    </li>
                  </ul>

                  <div className="action-row">
                    <${Button}
                      variant="outline"
                      size="sm"
                      onClick=${function () {
                        handleCopy(
                          'migratePrompt',
                          buildMigrationPrompt(
                            license,
                            applied.filledLine,
                            getGithubRawUrl(license.path),
                            getGithubRepoUrl()
                          )
                        );
                      }}
                    >
                      ${copiedKey === 'migratePrompt'
                        ? html`<${Icons.Check} className="icon-sm tone-success" />`
                        : html`<${Icons.Bot} className="icon-sm" />`}
                      <span>${copiedKey === 'migratePrompt' ? t.pick.copied : t.pick.copyMigratePrompt}</span>
                    <//>
                  </div>
                </div>
              `}
            <//>
          </div>
        </div>
      </div>
    `;
  }

  function App() {
    var routeState = useState(parseHash);
    var route = routeState[0];
    var setRoute = routeState[1];

    var themeState = useState(readInitialTheme);
    var theme = themeState[0];
    var setTheme = themeState[1];

    var langState = useState(detectInitialLanguage);
    var lang = langState[0];
    var setLang = langState[1];

    var dictState = useState(en);
    var t = dictState[0];
    var setT = dictState[1];

    useEffect(
      function () {
        var root = document.documentElement;
        if (theme === 'dark') {
          root.classList.add('dark');
        } else {
          root.classList.remove('dark');
        }
        try {
          localStorage.setItem('nca-theme', theme);
        } catch (e) {}
      },
      [theme]
    );

    useEffect(
      function () {
        var cancelled = false;
        document.documentElement.setAttribute('lang', lang);
        document.documentElement.setAttribute('dir', 'ltr');
        try {
          localStorage.setItem('nca-lang', lang);
        } catch (e) {}

        loadLocale(lang).then(function (dict) {
          if (!cancelled) setT(dict);
        });

        return function () {
          cancelled = true;
        };
      },
      [lang]
    );

    useEffect(function () {
      function onHashChange() {
        setRoute(parseHash());
      }
      window.addEventListener('hashchange', onHashChange);
      return function () {
        window.removeEventListener('hashchange', onHashChange);
      };
    }, []);

    var navigate = useCallback(function (next) {
      setRoute(function (prev) {
        var merged = {
          profile: next.profile || prev.profile || 'Standard',
          view: next.view || prev.view,
          tab: next.tab || prev.tab || 'source',
          licenseId: next.licenseId || prev.licenseId || 'MITNCA',
        };
        var targetHash = buildHash(merged);
        if (window.location.hash !== targetHash) {
          window.location.hash = targetHash;
        }
        if (merged.view !== prev.view) {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        return merged;
      });
    }, []);

    var toggleTheme = useCallback(function () {
      setTheme(function (prev) { return prev === 'dark' ? 'light' : 'dark'; });
    }, []);

    return html`
      <div className="app-shell">
        <${Header}
          route=${route}
          navigate=${navigate}
          lang=${lang}
          onLangChange=${setLang}
          theme=${theme}
          onToggleTheme=${toggleTheme}
          t=${t}
        />

        <main className="container main-content">
          ${route.view === 'home'
            ? html`<${HomeView} navigate=${navigate} t=${t} />`
            : route.view === 'explore'
            ? html`<${ExploreView} tab=${route.tab} navigate=${navigate} t=${t} />`
            : html`<${PickView} profile=${route.profile} licenseId=${route.licenseId} navigate=${navigate} lang=${lang} t=${t} />`}
        </main>

        <footer className="site-footer">
          <div className="container footer-inner">
            <span>${t.footer.line}</span>
            <a
              href=${getGithubRepoUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
            >
              <span>idkwhodatis/NCA-Licenses</span>
              <${Icons.ExternalLink} className="icon-xs" />
            </a>
          </div>
        </footer>
      </div>
    `;
  }

  ReactDOM.createRoot(document.getElementById('root')).render(html`<${App} />`);
})();

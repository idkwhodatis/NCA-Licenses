(function () {
  var NCA = (window.NCA = window.NCA || {});

  var DEFAULT_OWNER = 'idkwhodatis';
  var DEFAULT_REPO = 'NCA-Licenses';
  var DEFAULT_BRANCH = 'master';

  var STATUS_MARKER = 'LICENSE STATUS AND INDEPENDENCE';

  var MPL_EXHIBIT_A = [
    'Exhibit A - Source Code Form License Notice',
    '-------------------------------------------',
    '',
    '  This Source Code Form is governed by the File Copyleft + No Capture',
    '  and No Anthropic License (MPLNCA-1.0). See the accompanying LICENSE',
    '  file for the complete terms.',
    '',
    'This notice may be placed in the source file or in a LICENSE file in a',
    'relevant directory where a recipient would be likely to find it.',
  ].join('\n');

  var LICENSES = [
    {
      id: 'MITNCA',
      spdx: 'LicenseRef-MITNCA-1.0',
      upstream: 'MIT',
      categoryKey: 'permissive',
      spectrumLevel: 1,
      hasAppendices: false,
      copyright: {
        exact: 'Copyright (c) <year> <copyright holders>',
        defaultYear: '<year>',
        defaultAuthor: '<copyright holders>',
        authorPlaceholder: 'Your Name or Organization',
        format: function (year, author) {
          return 'Copyright (c) ' + year + ' ' + author;
        },
      },
      matrix: {
        commercialUse: 'yes',
        modification: 'yes',
        distribution: 'yes',
        privateUse: 'yes',
        patentGrant: 'no',
        licenseNotice: 'yes',
        keepAppendices: 'na',
        stateChanges: 'no',
        sourceDisclosure: 'none',
        sameLicense: 'no',
        specialNotices: 'none',
        noEndorsement: 'no',
        patentRetaliation: 'no',
        noWarranty: 'yes',
        noUpgrade: 'na',
      },
      breakdown: {
        permissions: ['commercialUse', 'modification', 'distribution', 'privateUse'],
        conditions: ['licenseNotice', 'ncaRestrictions'],
        limitations: ['noWarranty', 'noLiability'],
        adoptionKey: 'MITNCA',
        breachType: 'thirtyDay',
      },
    },
    {
      id: 'BSDNCA',
      spdx: 'LicenseRef-BSDNCA-1.0',
      upstream: 'BSD-3-Clause',
      categoryKey: 'permissive',
      spectrumLevel: 2,
      hasAppendices: false,
      copyright: {
        exact: 'Copyright (c) <year> <owner>.',
        defaultYear: '<year>',
        defaultAuthor: '<owner>',
        authorPlaceholder: 'Your Name or Organization',
        format: function (year, author) {
          return 'Copyright (c) ' + year + ' ' + String(author).replace(/\.+$/, '') + '.';
        },
      },
      matrix: {
        commercialUse: 'yes',
        modification: 'yes',
        distribution: 'yes',
        privateUse: 'yes',
        patentGrant: 'no',
        licenseNotice: 'yes',
        keepAppendices: 'na',
        stateChanges: 'no',
        sourceDisclosure: 'none',
        sameLicense: 'no',
        specialNotices: 'none',
        noEndorsement: 'yes',
        patentRetaliation: 'no',
        noWarranty: 'yes',
        noUpgrade: 'na',
      },
      breakdown: {
        permissions: ['commercialUse', 'modification', 'distribution', 'privateUse'],
        conditions: ['licenseNotice', 'binaryNotice', 'noEndorsement', 'ncaRestrictions'],
        limitations: ['noWarranty', 'noLiability'],
        adoptionKey: 'BSDNCA',
        breachType: 'thirtyDay',
      },
    },
    {
      id: 'APCNCA',
      spdx: 'LicenseRef-APCNCA-1.0',
      upstream: 'Apache-2.0',
      categoryKey: 'permissivePatent',
      spectrumLevel: 3,
      hasAppendices: false,
      copyright: {
        exact: 'Copyright [yyyy] [name of copyright owner]',
        defaultYear: '[yyyy]',
        defaultAuthor: '[name of copyright owner]',
        authorPlaceholder: 'Your Name or Organization',
        format: function (year, author) {
          return 'Copyright ' + year + ' ' + author;
        },
      },
      matrix: {
        commercialUse: 'yes',
        modification: 'yes',
        distribution: 'yes',
        privateUse: 'yes',
        patentGrant: 'yes',
        licenseNotice: 'yes',
        keepAppendices: 'na',
        stateChanges: 'yes',
        sourceDisclosure: 'none',
        sameLicense: 'no',
        specialNotices: 'notice',
        noEndorsement: 'trademark',
        patentRetaliation: 'yes',
        noWarranty: 'yes',
        noUpgrade: 'na',
      },
      breakdown: {
        permissions: ['commercialUse', 'modification', 'distribution', 'privateUse', 'patentGrant'],
        conditions: ['licenseNotice', 'stateChanges', 'noticeFile', 'ncaRestrictions'],
        limitations: ['noTrademark', 'patentRetaliation', 'noWarranty', 'noLiability'],
        adoptionKey: 'APCNCA',
        breachType: 'thirtyDayPatent',
      },
    },
    {
      id: 'MPLNCA',
      spdx: 'LicenseRef-MPLNCA-1.0',
      upstream: 'MPL-2.0',
      categoryKey: 'fileCopyleft',
      spectrumLevel: 4,
      hasAppendices: false,
      exhibitA: MPL_EXHIBIT_A,
      copyright: {
        exact: 'Copyright (c) <year> <copyright holder>',
        defaultYear: '<year>',
        defaultAuthor: '<copyright holder>',
        authorPlaceholder: 'Your Name or Organization',
        format: function (year, author) {
          return 'Copyright (c) ' + year + ' ' + author;
        },
      },
      matrix: {
        commercialUse: 'yes',
        modification: 'yes',
        distribution: 'yes',
        privateUse: 'yes',
        patentGrant: 'yes',
        licenseNotice: 'yes',
        keepAppendices: 'na',
        stateChanges: 'yes',
        sourceDisclosure: 'file',
        sameLicense: 'file',
        specialNotices: 'exhibitA',
        noEndorsement: 'trademark',
        patentRetaliation: 'yes',
        noWarranty: 'yes',
        noUpgrade: 'yes',
      },
      breakdown: {
        permissions: ['commercialUse', 'modification', 'distribution', 'privateUse', 'patentGrant'],
        conditions: ['licenseNotice', 'fileSource', 'sameLicenseFile', 'exhibitANotice', 'ncaRestrictions'],
        limitations: ['noTrademark', 'patentRetaliation', 'noSecondary', 'noWarranty', 'noLiability'],
        adoptionKey: 'MPLNCA',
        breachType: 'mplPart2',
      },
    },
    {
      id: 'LGPLNCA',
      spdx: 'LicenseRef-LGPLNCA-1.0',
      upstream: 'LGPL-3.0',
      categoryKey: 'libraryCopyleft',
      spectrumLevel: 5,
      hasAppendices: true,
      copyright: {
        exact: 'Copyright (C) <year>  <name of author>',
        defaultYear: '<year>',
        defaultAuthor: '<name of author>',
        authorPlaceholder: 'Your Name or Organization',
        format: function (year, author) {
          return 'Copyright (C) ' + year + '  ' + author;
        },
      },
      matrix: {
        commercialUse: 'yes',
        modification: 'yes',
        distribution: 'yes',
        privateUse: 'yes',
        patentGrant: 'yes',
        licenseNotice: 'yes',
        keepAppendices: 'yes',
        stateChanges: 'yes',
        sourceDisclosure: 'library',
        sameLicense: 'library',
        specialNotices: 'installInfo',
        noEndorsement: 'no',
        patentRetaliation: 'yes',
        noWarranty: 'yes',
        noUpgrade: 'yes',
      },
      breakdown: {
        permissions: ['commercialUse', 'modification', 'distribution', 'privateUse', 'patentGrant'],
        conditions: ['licenseNotice', 'keepAppendices', 'stateChanges', 'librarySource', 'sameLicenseLib', 'ncaRestrictions'],
        limitations: ['noUpgrade', 'noWarranty', 'noLiability'],
        adoptionKey: 'LGPLNCA',
        breachType: 'gnuSection8',
      },
    },
    {
      id: 'GPLNCA',
      spdx: 'LicenseRef-GPLNCA-1.0',
      upstream: 'GPL-3.0',
      categoryKey: 'strongCopyleft',
      spectrumLevel: 6,
      hasAppendices: true,
      copyright: {
        exact: 'Copyright (C) <year>  <name of author>',
        defaultYear: '<year>',
        defaultAuthor: '<name of author>',
        authorPlaceholder: 'Your Name or Organization',
        format: function (year, author) {
          return 'Copyright (C) ' + year + '  ' + author;
        },
      },
      matrix: {
        commercialUse: 'yes',
        modification: 'yes',
        distribution: 'yes',
        privateUse: 'yes',
        patentGrant: 'yes',
        licenseNotice: 'yes',
        keepAppendices: 'yes',
        stateChanges: 'yes',
        sourceDisclosure: 'whole',
        sameLicense: 'whole',
        specialNotices: 'installInfo',
        noEndorsement: 'no',
        patentRetaliation: 'yes',
        noWarranty: 'yes',
        noUpgrade: 'yes',
      },
      breakdown: {
        permissions: ['commercialUse', 'modification', 'distribution', 'privateUse', 'patentGrant'],
        conditions: ['licenseNotice', 'keepAppendices', 'stateChanges', 'wholeSource', 'sameLicenseWhole', 'ncaRestrictions'],
        limitations: ['noUpgrade', 'noWarranty', 'noLiability'],
        adoptionKey: 'GPLNCA',
        breachType: 'gnuSection8',
      },
    },
    {
      id: 'AGPLNCA',
      spdx: 'LicenseRef-AGPLNCA-1.0',
      upstream: 'AGPL-3.0',
      categoryKey: 'networkCopyleft',
      spectrumLevel: 7,
      hasAppendices: true,
      copyright: {
        exact: 'Copyright (C) <year>  <name of author>',
        defaultYear: '<year>',
        defaultAuthor: '<name of author>',
        authorPlaceholder: 'Your Name or Organization',
        format: function (year, author) {
          return 'Copyright (C) ' + year + '  ' + author;
        },
      },
      matrix: {
        commercialUse: 'yes',
        modification: 'yes',
        distribution: 'yes',
        privateUse: 'yes',
        patentGrant: 'yes',
        licenseNotice: 'yes',
        keepAppendices: 'yes',
        stateChanges: 'yes',
        sourceDisclosure: 'network',
        sameLicense: 'whole',
        specialNotices: 'installInfo',
        noEndorsement: 'no',
        patentRetaliation: 'yes',
        noWarranty: 'yes',
        noUpgrade: 'yes',
      },
      breakdown: {
        permissions: ['commercialUse', 'modification', 'distribution', 'privateUse', 'patentGrant'],
        conditions: ['licenseNotice', 'keepAppendices', 'stateChanges', 'networkSource', 'sameLicenseWhole', 'ncaRestrictions'],
        limitations: ['noUpgrade', 'noWarranty', 'noLiability'],
        adoptionKey: 'AGPLNCA',
        breachType: 'gnuSection8',
      },
    },
  ];

  var LICENSE_MAP = {};
  LICENSES.forEach(function (l) {
    LICENSE_MAP[l.id] = l;
  });

  function getRepoCoords() {
    if (typeof window !== 'undefined' && window.location) {
      var host = window.location.hostname || '';
      if (host.endsWith('.github.io')) {
        var owner = host.slice(0, -'.github.io'.length);
        var parts = (window.location.pathname || '').split('/').filter(Boolean);
        var repo = parts.length > 0 ? parts[0] : DEFAULT_REPO;
        if (owner && repo) {
          return { owner: owner, repo: repo, branch: DEFAULT_BRANCH };
        }
      }
    }
    return { owner: DEFAULT_OWNER, repo: DEFAULT_REPO, branch: DEFAULT_BRANCH };
  }

  function getGithubRawUrl(id) {
    var coords = getRepoCoords();
    return 'https://raw.githubusercontent.com/' + coords.owner + '/' + coords.repo + '/' + coords.branch + '/' + id;
  }

  function getGithubRepoUrl() {
    var coords = getRepoCoords();
    return 'https://github.com/' + coords.owner + '/' + coords.repo;
  }

  function applyCopyright(rawText, license, yearInput, authorInput) {
    var normalized = String(rawText || '').replace(/\r\n/g, '\n');
    var year = String(yearInput || '').trim() || license.copyright.defaultYear;
    var author = String(authorInput || '').trim() || license.copyright.defaultAuthor;
    var filledLine = license.copyright.format(year, author);

    var boundary = normalized.indexOf(STATUS_MARKER);
    var searchArea = boundary >= 0 ? normalized.slice(0, boundary) : normalized;
    var exact = license.copyright.exact;
    var idx = searchArea.indexOf(exact);

    if (idx < 0) {
      return { text: normalized, filledLine: filledLine, replaced: false };
    }

    var updated =
      normalized.slice(0, idx) + filledLine + normalized.slice(idx + exact.length);

    return { text: updated, filledLine: filledLine, replaced: true };
  }

  var licenseCache = new Map();

  function fetchLicenseText(id) {
    if (licenseCache.has(id)) {
      return Promise.resolve(licenseCache.get(id));
    }

    var coords = getRepoCoords();
    var marker = 'SPDX-License-Identifier: LicenseRef-' + id + '-1.0';

    var candidates = [
      { source: 'local', url: '../' + id },
      {
        source: 'github',
        url: 'https://raw.githubusercontent.com/' + coords.owner + '/' + coords.repo + '/' + coords.branch + '/' + id,
      },
      {
        source: 'jsdelivr',
        url: 'https://cdn.jsdelivr.net/gh/' + coords.owner + '/' + coords.repo + '@' + coords.branch + '/' + id,
      },
    ];

    var activeCandidates =
      typeof window !== 'undefined' && window.location && window.location.protocol === 'file:'
        ? candidates.filter(function (c) { return c.source !== 'local'; })
        : candidates;

    var errors = [];
    var idx = 0;

    function tryNext() {
      if (idx >= activeCandidates.length) {
        return Promise.reject(new Error('Failed to fetch ' + id + ' (' + errors.join('; ') + ')'));
      }
      var candidate = activeCandidates[idx++];
      return fetch(candidate.url, { cache: 'no-cache' })
        .then(function (res) {
          if (!res.ok) {
            errors.push(candidate.source + ': HTTP ' + res.status);
            return tryNext();
          }
          return res.text().then(function (raw) {
            var text = raw.replace(/\r\n/g, '\n');
            if (text.indexOf(marker) === -1) {
              errors.push(candidate.source + ': missing SPDX marker');
              return tryNext();
            }
            var result = { text: text, source: candidate.source, url: candidate.url };
            licenseCache.set(id, result);
            return result;
          });
        })
        .catch(function (err) {
          errors.push(candidate.source + ': ' + (err && err.message ? err.message : 'network error'));
          return tryNext();
        });
    }

    return tryNext();
  }

  NCA.data = {
    DEFAULT_OWNER: DEFAULT_OWNER,
    DEFAULT_REPO: DEFAULT_REPO,
    DEFAULT_BRANCH: DEFAULT_BRANCH,
    STATUS_MARKER: STATUS_MARKER,
    MPL_EXHIBIT_A: MPL_EXHIBIT_A,
    LICENSES: LICENSES,
    LICENSE_MAP: LICENSE_MAP,
    getRepoCoords: getRepoCoords,
    getGithubRawUrl: getGithubRawUrl,
    getGithubRepoUrl: getGithubRepoUrl,
    applyCopyright: applyCopyright,
    fetchLicenseText: fetchLicenseText,
  };
})();

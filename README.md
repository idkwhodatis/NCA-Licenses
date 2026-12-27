# NCA Licenses

Choose **one** standalone file for a project you have authority to license.
All seven are custom, source-available licenses with the same No Capture
and No Anthropic restrictions. They are not OSI-approved or interchangeable
with their upstream licenses. Identifiers are local SPDX LicenseRefs.

Use the [web explorer & generator](https://idkwhodatis.github.io/NCA-Licenses/)
to compare coverage matrices and generate a ready-to-use `LICENSE` file.

## Choose a license

| File | Identifier | What eligible recipients must consider |
| --- | --- | --- |
| [MITNCA](MITNCA) | `LicenseRef-MITNCA-1.0` | Keep the license and copyright notice. No source disclosure requirement. |
| [BSDNCA](BSDNCA) | `LicenseRef-BSDNCA-1.0` | Preserve notices in source and binary distributions. No endorsement without written permission. |
| [APCNCA](APCNCA) | `LicenseRef-APCNCA-1.0` | Express contributor patent grant, patent litigation termination, change notices and applicable NOTICE obligations. |
| [MPLNCA](MPLNCA) | `LicenseRef-MPLNCA-1.0` | Share covered files and modifications in source form when distributing. Independent files may use separate terms. |
| [LGPLNCA](LGPLNCA) | `LicenseRef-LGPLNCA-1.0` | Library copyleft. Combined works must meet notice, modification and relinking or shared-library requirements. |
| [GPLNCA](GPLNCA) | `LicenseRef-GPLNCA-1.0` | Strong copyleft for conveyed covered works, including corresponding source obligations for object code. |
| [AGPLNCA](AGPLNCA) | `LicenseRef-AGPLNCA-1.0` | Network copyleft. Offer corresponding source to eligible users interacting remotely with a modified version. |

Copy the chosen file to your project's LICENSE. Fill in only the project
copyright placeholders near the top. Keep all appendices intact. For
MPLNCA, apply the Exhibit A notice as directed. For GNU-based variants,
use the custom identifier above in your own notices. The sample notices
in the reference appendices describe the upstream licenses.

These files are alternatives for adoption. They do not jointly license
this repository. Do not relicense third-party work without sufficient
rights. Previously issued licenses remain unchanged in Git history.

## Migrating from an existing license

Relicensing applies **prospectively**—past releases and Git history remain
under their earlier license.

- **Verify rights first:** Only relicense code you own (or have contributor
  permission/CLA for). Keep third-party code under its original licenses.
- **Pick the matching variant:** `MIT` → `MITNCA`, `BSD-3-Clause` → `BSDNCA`,
  `Apache-2.0` → `APCNCA`, `MPL-2.0` → `MPLNCA`, `LGPL-3.0` → `LGPLNCA`,
  `GPL-3.0` → `GPLNCA`, `AGPL-3.0` → `AGPLNCA`. *(NCA terms are not
  compatible with third-party GNU copyleft dependencies.)*
- **Update the repo:** Bump the version and note the non-OSI change in
  release notes; replace `LICENSE` (top copyright line only); update SPDX
  IDs (`LicenseRef-<NAME>-1.0`) in manifests/headers; swap `MPLNCA`
  Exhibit A or preserve `APCNCA` `NOTICE`; remove old OSI/upstream badges.
- **Audit AI tooling (§2(f)):** Remove any Claude or Claude Code bots,
  review actions, or workflows from the repository.

## Shared restrictions

All seven files include the same [status and independence disclaimer](NCA%20Terms/Disclaimer.txt)
after the project copyright notice.

[Sections 2 and 3](NCA%20Terms/NCA.txt) apply to all seven files.

- No Capture covers asymmetric restrictions on lawful research and selective
  access to frontier capabilities, subject to specific exceptions and a
  30-day correction period.
- Anthropic and its controlled group are permanently excluded. Claude Code
  with another backend and Claude via another provider are both covered.
- Only the provider activities serving an Anthropic Product are excluded
  on that basis. Knowingly making actual use of Claude models, Claude Code,
  or any other services provided by Anthropic, PBC for one's own purposes
  is a separate ground, even on unrelated projects, until that use ends.

### Examples under sections 2(d) and 2(e)

Assume no independent exclusion applies. These examples illustrate possible
uses of multi-model platforms and do not classify any company as a whole.

| Scenario | Result |
| --- | --- |
| Cursor or OpenRouter offers Claude alongside other models | Only the Claude offering and its operation are excluded |
| Shared gateway processes a non-Anthropic model request | Eligible for that workload |
| Provider forwards Claude calls solely for customers | Claude routing is excluded. Customer use is not attributed to the whole provider |
| Customer has a paid plan but only uses other models | Eligible |
| Customer knowingly uses Claude through either platform, even elsewhere | Excluded while that use continues |
| Router selects Claude without the customer's knowledge | No user exclusion solely for that event. Processing the Work with Claude remains prohibited under 2(f) |
| Provider separately uses Claude internally for its own development | Assess its own use under 2(e) |

These provisions affect eligibility, including for network deployments.
Under section 2(f), repositories adopting these licenses must not be
processed with Anthropic Products (including Claude or Claude Code),
even for transient inference or caching. Review these terms with counsel
before adoption. No enforceability or compatibility with third-party
copyleft terms is assumed. See [AGENTS.md](AGENTS.md) for concise
instructions on maintaining this repository or applying a license to
another project.

## Regenerate

Use Python 3.8+ from the repository root. No network or third-party
packages are required.

```sh
python3 generate.py --list
python3 generate.py
python3 generate.py --check
```

- `--list` prints the managed root filenames. Only the middle command writes.
- Edit [NCA.txt](NCA%20Terms/NCA.txt) to update all seven licenses.
  Each file has a matching template in [NCA Terms](NCA%20Terms/).
  [GPL-family.txt](NCA%20Terms/GPL-family.txt) supplies common incorporation
  terms for GPLNCA and LGPLNCA.
- The generator checks SHA-256 pins and assembles every output before
  writing. `--check` fails if any output is missing or differs byte for byte.
- The [workflow](.github/workflows/licenses.yml) runs on branch pushes
  affecting `NCA Terms/`, `Sources/`, the generator or the workflow itself.
  It can also run manually on a branch. It reads the same list of outputs,
  commits only changed license files and pushes to the originating branch.
  The branch must allow writes by the Actions bot.

## Sources and adaptations

[Sources](Sources/) contains the upstream texts used for offline generation.
Verify replacements against the publisher, keep LF endings and update the
matching digest in [generate.py](generate.py) in the same push. Review the
resulting diff before publishing. Use new identifiers for future revisions.

| Snapshot | Upstream and treatment |
| --- | --- |
| [MIT](Sources/MIT.txt) | [MIT](https://opensource.org/license/mit) via [SPDX](https://github.com/spdx/license-list-data/blob/main/text/MIT.txt). Qualifies the grant and keeps the disclaimer. |
| [BSD-3-Clause](Sources/BSD-3-Clause.txt) | [Three-clause BSD](https://opensource.org/license/bsd-3-clause) via [SPDX](https://github.com/spdx/license-list-data/blob/main/text/BSD-3-Clause.txt). Keeps all three conditions and the disclaimer. |
| [Apache-2.0](Sources/Apache-2.0.txt) | [Apache License 2.0](https://www.apache.org/licenses/LICENSE-2.0) via [SPDX](https://github.com/spdx/license-list-data/blob/main/text/Apache-2.0.txt). APCNCA (Advanced Permissive & Contribution) uses adapted sections 1–9 with a new definition of License, aligned control wording, no stripped-appendix reference and no upstream boilerplate. See the [ASF naming guidance](https://www.apache.org/foundation/license-faq#mod-license). |
| [MPL-2.0](Sources/MPL-2.0.txt) | [Mozilla Public License 2.0](https://www.mozilla.org/en-US/MPL/2.0/) via [SPDX](https://github.com/spdx/license-list-data/blob/main/text/MPL-2.0.txt). Under section 10.3, the variant is renamed. It replaces the exhibits, separates termination rules, aligns control wording and removes steward, version, secondary-license and asymmetric sections 8–9 provisions. |
| [GPL-3.0](Sources/GPL-3.0.txt) | [GNU GPL v3](https://www.gnu.org/licenses/gpl-3.0.html) via [GCC COPYING3](https://github.com/gcc-mirror/gcc/blob/master/COPYING3). GPLNCA and LGPLNCA incorporate specified terms and include the unmodified reference in Appendix A. |
| [LGPL-3.0](Sources/LGPL-3.0.txt) | [GNU LGPL v3](https://www.gnu.org/licenses/lgpl-3.0.html) via [GCC COPYING3.LIB](https://github.com/gcc-mirror/gcc/blob/master/COPYING3.LIB). LGPLNCA adds library permissions and Appendix B, without the section 2(b) alternative or section 6 version choices. |
| [AGPL-3.0](Sources/AGPL-3.0.txt) | [GNU AGPL v3](https://www.gnu.org/licenses/agpl-3.0.html) carried forward verbatim from the AGPLNC-1.0 appendix. AGPLNCA retains the network source offer. |

The GNU reference appendices are included for reading the incorporated
terms. They do not independently grant rights under a GNU license.

## Credits

- Thanks to The Shop for [MITNC 1.0 and 1.1](https://github.com/the-shop/mitnc/tree/v1.1)
  and to [Aurora](https://github.com/abhigyan-chatterjee/aurora/blob/80a71fe5333d48178c73c67587cf8967cf31b5ef/LICENSE)
  for the named-exclusion example. NCA uses independently worded restrictions
  and adds current-user exclusion.

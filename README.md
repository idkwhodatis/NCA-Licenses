# NCA Licenses

Choose **one profile and one license family**. Each of the 21 standalone
files is version 1.0. These are custom source-available licenses with
local SPDX identifiers. They are not OSI-approved or interchangeable
with upstream licenses.

[Compare the profiles](https://idkwhodatis.github.io/NCA-Licenses/#explore/nca)
or [generate a LICENSE](https://idkwhodatis.github.io/NCA-Licenses/#pick/MITNCA/Standard).
The website starts with Standard. Only the selected text governs a project.

## Choose a profile

All three exclude Anthropic and its controlled group permanently, current
employees even in a personal capacity, and agents or contractors acting for
them. For an independent provider, the exclusion covers only the Claude
business and associated operations. Other grounds apply independently.

| Scenario, assuming no other exclusion | Loose | Standard | Strict |
| --- | --- | --- | --- |
| Provider builds or improves a Claude integration using the work | Excluded | Excluded | Excluded |
| User requests Claude processing of this project, directly or via Cursor or OpenRouter | Session only | Prohibited | Prohibited |
| Provider uses the work for its own Claude training or evaluation | Prohibited | Prohibited | Prohibited |
| Non-Claude workload on shared infrastructure | Eligible | Eligible | Eligible |
| User knowingly uses Claude only on unrelated work, even for free | Eligible | Eligible | Excluded |
| Active paid Claude subscription, including the paid period after cancellation | Eligible | Eligible | Excluded |
| API auto-recharge, enterprise commitment or ongoing Anthropic-specific funding | Eligible | Eligible | Excluded |
| Old unused prepaid credits with no current use, payment or auto-recharge | Eligible | Eligible | Eligible |
| General multi-model plan with no Claude use or dedicated purchase | Eligible | Eligible | Eligible |
| AI lab meeting the No Capture criteria after exceptions | Eligible on this ground | Excluded | Excluded |

**Loose** permits user-directed transmission, ephemeral inference, transient
caching and legally required logging under §2(g). Providers have no independent
reuse rights. **Standard** prohibits processing the project with Anthropic
Products, including Claude Code with another backend. Its No Capture rules
cover asymmetric research restrictions and selective frontier access,
subject to §2(c) exceptions and 30 days of verifiable correction.

**Strict** adds independent use and funding tests to Standard. Use ends
when invocations cease, active integrations are disabled and there is no
intent to resume. All subscriptions and ongoing support must also end.
An unused employer-provided seat alone does not make an employee a subscriber.
Unknowing routing alone does not exclude the user, but Standard and Strict
still prohibit Anthropic processing of the work. Review §§2–3 and applicable
law before adoption. No enforceability or compatibility is assumed.

## Choose a family

| Family | Loose | Standard | Strict | Obligations for eligible recipients |
| --- | --- | --- | --- | --- |
| MITNCA | [Loose](Loose/MITNCA) | [Standard](Standard/MITNCA) | [Strict](Strict/MITNCA) | Keep the license and copyright notice. No source disclosure requirement. |
| BSDNCA | [Loose](Loose/BSDNCA) | [Standard](Standard/BSDNCA) | [Strict](Strict/BSDNCA) | Preserve notices in source and binary distributions. No endorsement without written permission. |
| APCNCA | [Loose](Loose/APCNCA) | [Standard](Standard/APCNCA) | [Strict](Strict/APCNCA) | Express contributor patent grant, patent litigation termination, change notices and applicable NOTICE obligations. |
| MPLNCA | [Loose](Loose/MPLNCA) | [Standard](Standard/MPLNCA) | [Strict](Strict/MPLNCA) | Share covered files and modifications in source form when distributing. Independent files may use separate terms. |
| LGPLNCA | [Loose](Loose/LGPLNCA) | [Standard](Standard/LGPLNCA) | [Strict](Strict/LGPLNCA) | Library copyleft. Combined works must meet notice, modification and relinking or shared-library requirements. |
| GPLNCA | [Loose](Loose/GPLNCA) | [Standard](Standard/GPLNCA) | [Strict](Strict/GPLNCA) | Strong copyleft for conveyed covered works, including corresponding source obligations for object code. |
| AGPLNCA | [Loose](Loose/AGPLNCA) | [Standard](Standard/AGPLNCA) | [Strict](Strict/AGPLNCA) | Network copyleft. Offer corresponding source to eligible users interacting remotely with a modified version. |

Each path is `<Profile>/<Family>` and each identifier is
`LicenseRef-<Family>-<Profile>-1.0`, for example `LicenseRef-MITNCA-Standard-1.0`.
Use the exact identifier from the chosen file. Switching profiles changes the
license even when the version number stays the same. The previous unprofiled
files are [archived in Git](https://github.com/idkwhodatis/NCA-Licenses/tree/ecb8b994efa27be2667181a7bf29eb2a4221389f).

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
  IDs (`LicenseRef-<Family>-<Profile>-1.0`) in manifests/headers; swap `MPLNCA`
  Exhibit A or preserve `APCNCA` `NOTICE`; remove old OSI/upstream badges.
- **Audit AI tooling.** Under Loose, verify that processing meets §2(g).
  Under Standard or Strict, disable Claude workflows for the project.
  Under Strict, also check ongoing use and payments outside the project.
  See [AGENTS.md](AGENTS.md) for guidance.

## Regenerate

Use Python 3.8+ from the repository root. No network or third-party
packages are required.

```sh
python3 generate.py --list
python3 generate.py
python3 generate.py --check
```

- `--list` prints the 21 managed paths. Only the middle command writes.
- Edit [NCA.txt](NCA%20Terms/NCA.txt) for common language.
  [Profile clauses](NCA%20Terms/Profiles/) determine which exclusions,
  exceptions and recovery rules apply. All variants include the
  [shared disclaimer](NCA%20Terms/Disclaimer.txt).
  Each file has a matching template in [NCA Terms](NCA%20Terms/).
  [GPL-family.txt](NCA%20Terms/GPL-family.txt) supplies common incorporation
  terms for GPLNCA and LGPLNCA.
- The generator checks SHA-256 pins and assembles every output before
  writing. `--check` fails if any output is missing or differs byte for byte.
- The [workflow](.github/workflows/licenses.yml) runs on branch pushes
  affecting templates, sources, the generator, website scripts, locale files,
  profile tests or the workflow itself. It runs `node tests/profiles.cjs` to
  cross-check the website, README links and all 21 generated files.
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

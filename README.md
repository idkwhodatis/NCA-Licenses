# NCA Licenses

Choose **one** standalone license for a project you have authority to license.
Both are custom source-available licenses. Neither is OSI-approved, standard
MIT, or GNU AGPL. The identifiers are local SPDX LicenseRefs.

| File | Identifier | Obligations for eligible recipients |
| --- | --- | --- |
| [MITNCA](MITNCA) | `LicenseRef-MITNCA-1.0` | MIT-style grant with notice retention and NCA restrictions |
| [AGPLNCA](AGPLNCA) | `LicenseRef-AGPLNCA-1.0` | Network copyleft including a source offer for modified versions used over a network, plus NCA restrictions |

Copy the chosen file to your project's LICENSE and replace the first
copyright line with your own notice. Leave the FSF appendix intact.
Do not apply these terms to third-party works without sufficient rights.
Previously issued licenses remain unchanged and are available in Git history.
The two files are alternatives for adoption, not a dual license for this repository.

## Shared restrictions

[Sections 2 and 3](NCA%20Terms/NCA.txt) apply to both files.

- No Capture covers asymmetric restrictions on lawful research and selective
  access to frontier capabilities, subject to specific exceptions and a
  30-day correction period.
- Anthropic and its controlled group are permanently excluded. Claude Code
  with another backend and Claude via another provider are both covered.
- Only the provider activities serving an Anthropic Product are excluded
  on that basis. Knowingly using the product for one's own purposes is a
  separate ground, even on unrelated projects, until that use ends.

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
Review them with counsel before adoption. No enforceability or compatibility
with third-party copyleft terms is assumed.

## Regenerate

Run with Python 3.8+ and no dependencies or network access.

```sh
python3 generate.py
python3 generate.py --check
```

Edit [NCA.txt](NCA%20Terms/NCA.txt) for both outputs. License-specific
terms and insertion points live in [MITNCA.txt](NCA%20Terms/MITNCA.txt)
and [AGPLNCA.txt](NCA%20Terms/AGPLNCA.txt). Generation overwrites only MITNCA and AGPLNCA.
The check command never writes and exits nonzero for missing or stale files.

On branch pushes touching `NCA Terms/`, `Sources/`, the generator or
[the workflow](.github/workflows/licenses.yml), GitHub Actions regenerates
both licenses and commits only changed outputs to the same branch. Manual
runs are also available. The branch must allow the Actions bot to push.
Source replacements must include updated SHA-256 pins in generate.py in
the same push. A mismatch fails the build before either output is written.

## Sources and credit

- [MIT](https://opensource.org/license/mit) via the [SPDX MIT text](https://github.com/spdx/license-list-data/blob/main/text/MIT.txt)
  in Sources/MIT.txt. The generator qualifies the grant and preserves the disclaimer.
- [GNU AGPL v3](https://www.gnu.org/licenses/agpl-3.0.txt) in Sources/AGPL-3.0.txt,
  carried forward verbatim from the AGPLNC-1.0 appendix. The custom grant
  incorporates specified terms with modifications. The appendix supplies
  reference text and does not independently license the project.
- Thanks to The Shop for [MITNC 1.0 and 1.1](https://github.com/the-shop/mitnc/tree/v1.1)
  and to [Aurora](https://github.com/abhigyan-chatterjee/aurora/blob/80a71fe5333d48178c73c67587cf8967cf31b5ef/LICENSE)
  for the named-exclusion example. NCA uses independently worded restrictions
  and adds current-user exclusion.

Source snapshots use LF endings. Verify any replacement against its publisher,
review the generated changes, and update the SHA-256 pins in generate.py.
Freeze published versions before changing terms and assign new identifiers.

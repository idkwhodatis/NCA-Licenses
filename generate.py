"""Build standalone licenses from pinned, offline source texts."""
import argparse
import hashlib
from pathlib import Path
from string import Template

ROOT = Path(__file__).resolve().parent
TERMS = ROOT / "NCA Terms"
DIGESTS = {
    "AGPL-3.0": "0d96a4ff68ad6d4b6f1f30f713b18d5184912ba8dd389f86aa7710db079abcb0",
    "Apache-2.0": "074e6e32c86a4c0ef8b3ed25b721ca23aca83df277cd88106ef7177c354615ff",
    "BSD-3-Clause": "5a93d5831e1297ab10fe643e1a631e83be392896da14ee2951285a79012df69d",
    "GPL-3.0": "8ceb4b9ee5adedde47b31e975c1d90c73ad27b6b165a1dcd80c7c545eb65b903",
    "LGPL-3.0": "a853c2ffec17057872340eee242ae4d96cbf2b520ae27d903e1b2fef1a5f9d1c",
    "MIT": "b05785f9f18e6716bab63424b11454513b9943a222595b70411009202fc592b5",
    "MPL-2.0": "66a3107d5ad6a058aab753eaac2047ccb2ed0e39465dd0fe5844da3e300d5172",
}


def source(name):
    data = (ROOT / "Sources" / (name + ".txt")).read_bytes()
    if hashlib.sha256(data).hexdigest() != DIGESTS[name]:
        raise SystemExit(f"Unexpected {name} source. Verify against upstream before updating.")
    return data.decode("utf-8")


def template(name):
    return Template((TERMS / (name + ".txt")).read_text(encoding="utf-8").rstrip("\n"))


def replace_section(text, start, end, replacement):
    """Leave the end marker in place, failing if a source boundary changes."""
    left = text.index(start)
    right = text.index(end, left + len(start))
    return text[:left] + replacement + text[right:]


def replace_exact(text, old, new):
    """Replace an exact single occurrence, failing if upstream text changed."""
    if text.count(old) != 1:
        raise SystemExit(f"Expected exactly one occurrence of: {old[:60]!r}")
    return text.replace(old, new, 1)


def file_terms(mpl):
    # Preserve internal section numbering, but remove alternate licensing,
    # future-version permissions, the upstream steward, asymmetric venue /
    # interpretation boilerplate and original exhibits.
    body = mpl[mpl.index("1. Definitions"):mpl.index("10. Versions of the License")]
    for start, end in [("1.5.", "1.6."), ("1.12.", "1.13."), ("2.4.", "2.5.")]:
        body = replace_section(body, "\n" + start, "\n" + end, f"\n{start} [Reserved]\n")
    body = replace_exact(
        body,
        'For\n'
        '    purposes of this definition, "control" means (a) the power, direct\n'
        '    or indirect, to cause the direction or management of such entity,\n'
        '    whether by contract or otherwise, or (b) ownership of more than\n'
        '    fifty percent (50%) of the outstanding shares or beneficial\n'
        '    ownership of such entity.',
        'For\n'
        '    purposes of this definition, "control" means majority voting power\n'
        '    or power to direct management or policy, matching Part I section 2(a).',
    )
    body = replace_section(body, " If the Larger Work is a combination", "\n3.4. Notices", "\n")
    body = body.replace("if You fail to comply with any of its terms.",
                        "if You fail to comply with Part II.")
    body = body[:body.index("\n8. Litigation")] + "\n8. [Reserved]\n\n9. [Reserved]"
    return body.rstrip()


def patent_terms(apache, identifier):
    # The original name, application instructions and boilerplate do not
    # apply to a custom grant. Part II must refer to the whole license,
    # omit the stripped Appendix reference and match Part I control rules.
    body = apache[apache.index("1. Definitions."):apache.index("END OF TERMS AND CONDITIONS")]
    body = replace_section(body, '"License" shall mean', '\n\n"Licensor"',
                           f'"License" shall mean Parts I and II of {identifier}.')
    body = replace_exact(
        body,
        'For the purposes of this definition, "control" means (i) the power, '
        'direct or indirect, to cause the direction or management of such entity, '
        'whether by contract or otherwise, or (ii) ownership of fifty percent (50%) '
        'or more of the outstanding shares, or (iii) beneficial ownership of such entity.',
        'For the purposes of this definition, "control" means majority voting power '
        'or power to direct management or policy, matching Part I section 2(a).',
    )
    body = replace_exact(body, " (an example is provided in the Appendix below).", ".")
    return body.rstrip()


PROFILES = ("Loose", "Standard", "Strict")


def profile_terms(profile):
    def clause(name):
        return (TERMS / "Profiles" / (name + ".txt")).read_text(encoding="utf-8").strip()

    loose = profile == "Loose"
    rules = clause(profile)
    if loose:
        inference = clause("UserProcessing")
    else:
        inference = clause("Inference")
    return template("NCA").substitute(
        heading="NO ANTHROPIC" if loose else "NO CAPTURE AND NO ANTHROPIC",
        capture="(b) and (c) Reserved. No conduct-based exclusion applies." if loose
                else clause("NoCapture"),
        rules=rules,
        project="" if loose else clause("Project"),
        inference=inference,
        exit="" if loose else clause("Recovery"),
    )


def build_profile(profile):
    status = (TERMS / "Disclaimer.txt").read_text(encoding="utf-8").strip()
    nca = profile_terms(profile)
    mit = source("MIT")
    permission, disclaimer = mit[mit.index("Permission is hereby"):].split("\n\nTHE SOFTWARE")
    permission = permission.replace("any person obtaining", "any eligible recipient obtaining")
    bsd = source("BSD-3-Clause")
    conditions, warranty = bsd[bsd.index("Redistribution and use"):].split("\n\nTHIS SOFTWARE")
    gpl = source("GPL-3.0")
    family = template("GPL-family")
    restriction = "No Anthropic" if profile == "Loose" else "No Capture and No Anthropic"

    def render(name, **values):
        identifier = f"{name}-{profile}-1.0"
        if name in ("GPLNCA", "LGPLNCA"):
            values["copyleft"] = family.substitute(identifier=identifier)
        if name == "APCNCA":
            values["patent_terms"] = patent_terms(source("Apache-2.0"), identifier)
        values.update(nca=nca, status=status)
        text = template(name).substitute(identifier=identifier, restriction=restriction, **values)
        if not all(text.count(x) == 1 for x in values.values()):
            raise SystemExit(f"{name} must include each required component exactly once")
        if f"SPDX-License-Identifier: LicenseRef-{identifier}\n" not in text:
            raise SystemExit(f"Unexpected license identifier in {name}")
        return text.rstrip("\n") + "\n"

    return {
        "MITNCA": render("MITNCA", permission=permission, disclaimer="THE SOFTWARE" + disclaimer),
        "BSDNCA": render("BSDNCA", conditions=conditions, disclaimer="THIS SOFTWARE" + warranty),
        "APCNCA": render("APCNCA"),
        "MPLNCA": render("MPLNCA", file_terms=file_terms(source("MPL-2.0"))),
        "LGPLNCA": render("LGPLNCA", gpl=gpl, lgpl=source("LGPL-3.0")),
        "GPLNCA": render("GPLNCA", gpl=gpl),
        "AGPLNCA": render("AGPLNCA", agpl=source("AGPL-3.0")),
    }


def build():
    return {f"{profile}/{name}": content for profile in PROFILES
            for name, content in build_profile(profile).items()}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument("--list", action="store_true", help="print managed paths without writing")
    mode.add_argument("--check", action="store_true", help="fail on missing or stale outputs")
    args = parser.parse_args()
    outputs = build()
    if args.list:
        print(*outputs, sep="\n")
        return
    stale = []
    for name, content in outputs.items():
        path = ROOT / name
        data = content.encode("utf-8")
        if args.check:
            if not path.is_file() or path.read_bytes() != data:
                stale.append(name)
        else:
            path.parent.mkdir(exist_ok=True)
            path.write_bytes(data)
    if stale:
        raise SystemExit("Regenerate with python3 generate.py: " + ", ".join(stale))


if __name__ == "__main__":
    main()

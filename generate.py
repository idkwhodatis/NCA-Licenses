"""Build both standalone licenses from pinned, offline source texts."""
import argparse
import hashlib
from pathlib import Path

ROOT = Path(__file__).resolve().parent
DIGESTS = {
    "MIT": "b05785f9f18e6716bab63424b11454513b9943a222595b70411009202fc592b5",
    "AGPL-3.0": "0d96a4ff68ad6d4b6f1f30f713b18d5184912ba8dd389f86aa7710db079abcb0",
}


def source(name):
    data = (ROOT / "sources" / (name + ".txt")).read_bytes()
    if hashlib.sha256(data).hexdigest() != DIGESTS[name]:
        raise SystemExit(f"Unexpected {name} source. Verify against upstream before updating.")
    return data.decode("utf-8")


def build():
    shared = ROOT / "shared"
    nca = (shared / "NCA.txt").read_text(encoding="utf-8").strip()
    if not nca.startswith("2. ") or "\n3. " not in nca:
        raise SystemExit("Expected NCA sections 2 and 3")
    grant = (shared / "agpl-grant.txt").read_text(encoding="utf-8").strip()
    mit = source("MIT")
    permission, disclaimer = mit[mit.index("Permission is hereby"):].split("\n\nTHE SOFTWARE")
    permission = permission.replace("any person obtaining", "any eligible recipient obtaining")
    return {
        "MITNCA": f"""MIT-style + No Capture and No Anthropic License (MITNCA-1.0)
SPDX-License-Identifier: LicenseRef-MITNCA-1.0

Copyright (c) 2026 idkwhodatis

1. LICENSE GRANT

Only recipients who are not Excluded Parties are eligible. The Software
includes the Work. All permissions below are subject to sections 2 and 3,
which form part of this permission notice.

{permission}

{nca}

4. WARRANTY AND LIABILITY

THE SOFTWARE{disclaimer}""",
        "AGPLNCA": f"""{grant}

{nca}

4. WARRANTY AND LIABILITY

Base Terms sections 15 through 17 apply.

END OF AGPLNCA-1.1 TERMS

APPENDIX A: UNMODIFIED GNU AGPL-3.0 REFERENCE TEXT

{source('AGPL-3.0')}""",
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="fail on missing or stale outputs")
    args = parser.parse_args()
    stale = []
    for name, content in build().items():
        path = ROOT / name
        data = content.encode("utf-8")
        if args.check:
            if not path.is_file() or path.read_bytes() != data:
                stale.append(name)
        else:
            path.write_bytes(data)
    if stale:
        raise SystemExit("Regenerate with python3 generate.py: " + ", ".join(stale))


if __name__ == "__main__":
    main()

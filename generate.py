"""Build both standalone licenses from pinned, offline source texts."""
import argparse
import hashlib
from pathlib import Path
from string import Template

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
    terms = ROOT / "NCA Terms"
    nca = (terms / "NCA.txt").read_text(encoding="utf-8").strip()
    if not nca.startswith("2. ") or "\n3. " not in nca:
        raise SystemExit("Expected NCA sections 2 and 3")
    mit = source("MIT")
    permission, disclaimer = mit[mit.index("Permission is hereby"):].split("\n\nTHE SOFTWARE")
    permission = permission.replace("any person obtaining", "any eligible recipient obtaining")

    def render(name, **values):
        template = (terms / (name + ".txt")).read_text(encoding="utf-8")
        if template.count("$nca") != 1:
            raise SystemExit(f"{name} must include shared terms exactly once")
        return Template(template.rstrip("\n")).substitute(nca=nca, **values)

    return {
        "MITNCA": render("MITNCA", permission=permission, disclaimer="THE SOFTWARE" + disclaimer),
        "AGPLNCA": render("AGPLNCA", agpl=source("AGPL-3.0")),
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

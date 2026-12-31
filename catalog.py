"""Build the static demo from this project's three original collections."""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent
pattern = re.compile(r'name:\s*"([^"]+)",\s*img:\s*"([^"]+)",\s*price:\s*"PKR (\d+)"')
products = []
for group in ("Sports", "Women", "Men"):
    source = ROOT / f"02.{group.lower()}.html"
    for name, src, price in pattern.findall(source.read_text(encoding="utf-8")):
        path = src.lstrip("/")
        assert (ROOT / path).is_file(), path
        category = path.split("/")[-2].replace("Loofers", "Loafers")
        display = name.replace("Loofers", "Loafers").replace("Jogging Pants", "Joggers")
        products.append(dict(group=group, name=display, src=path, price=int(price), category=category))
assert len(products) == 78
assert len({p["src"] for p in products}) == 78
dest = ROOT / "products.json"
if "--check" in sys.argv:
    assert json.loads(dest.read_text(encoding="utf-8")) == products
else:
    dest.write_text(json.dumps(products, indent=2) + "\n", encoding="utf-8")
print("Verified all 78 product images, prices and catalogue entries.")


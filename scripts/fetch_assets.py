from __future__ import annotations

from io import BytesIO
from pathlib import Path

import requests
from PIL import Image


BASE = "https://www.gintstar.com"
ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "assets" / "images" / "source"
WEB = ROOT / "assets" / "images" / "web"

ASSETS = {
    "logo-main.png": "/uploads/202323494/logo202303241403493126613.png",
    "logo-light.png": "/uploads/202323494/logo202309211415445022726.png",
    "hero-thailand.jpg": "/uploads/23494/banner/20251113015320efe75.jpg",
    "hero-since-1973.jpg": "/uploads/202323494/ImgScroll/ba67f024a4-26a4-4267-af79-6cd6d3f3aee8.jpg",
    "about.jpg": "/uploads/23494/about.jpg",
    "sustainable.jpg": "/uploads/23494/Sustainable.jpg",
    "news-thailand.jpg": "/uploads/23494/news/n20250421171806f27b7.jpg",
    "news-trove.jpg": "/uploads/23494/news/n20261030162643699c2.jpg",
    "news-lodge.jpg": "/uploads/23494/news/n2026103016254977d20.jpg",
    "news-tti.jpg": "/uploads/23494/news/n202610301614531673e.jpg",
    "cooler-11l.jpg": "/uploads/202323494/11-litre-picnic-insulated-food-cooer-boxea6b8870-33fc-4532-9e10-2e4c400b5b07.jpg",
    "cooler-10l.png": "/uploads/23494/10l-cooler-box7f41c.png",
    "cooler-30l.jpg": "/uploads/23494/30l-portable-fridge-freezer-car-refrigerator7a562.jpg",
    "cooler-50l.png": "/uploads/23494/50l-brand-new-ice-cooler-box-with-wheels-andb166d.png",
    "cooler-63qt.jpg": "/uploads/202023494/63-quart-large-rotomold-cooler-chest24183836706.jpg",
    "cooler-jug.jpg": "/uploads/202023494/2020-year-wine-cooler-jug-drink-ware35403171974.jpg",
    "tumbler-420ml.jpg": "/uploads/23494/420ml-office-tea-coffee-travel-mug8a290.jpg",
    "tumbler-1250ml.jpg": "/uploads/23494/1250ml-car-tumbler-cup-with-handle83bea.jpg",
    "bottle-titanium.jpg": "/uploads/202123494/titanium-ultralight-silver-outdoor-camping57162196596.jpg",
    "tumbler-316.jpg": "/uploads/23494/316-stainless-steel-travel-car-tumblerfe55a.jpg",
    "tumbler-fruit.jpg": "/uploads/23494/2-in-1-fruit-filtration-tumbler-cup-with130c0.jpg",
    "mug-ceramic.jpg": "/uploads/23494/22oz-coffee-cup-mug140cd.jpg",
    "carafe-french-press.jpg": "/uploads/23494/1l-stainless-steel-coffee-french-pressd5fc8.jpg",
    "carafe-coffee-pot.jpg": "/uploads/202023494/stainless-steel-coffee-pot09412489438.jpg",
    "carafe-vacuum.jpg": "/uploads/23494/304-stainless-steel-vacuum-flasks8c05e.jpg",
    "carafe-french-press-wide.jpg": "/uploads/23494/wholesale-34oz-dishwasher-cleaning-stainless7ed94.jpg",
    "carafe-glass.jpg": "/uploads/202023494/glass-vacuum-lacquered-metal-thermal-carafe52475361026.jpg",
    "carafe-modern.jpg": "/uploads/202023494/logo-customized-1500-ml-modern-coffee-pot56244385848.jpg",
    "food-lunchbox.jpg": "/uploads/23494/18-8-stainless-steel-travel-lunch-boxb9117.jpg",
    "food-glass-1500.jpg": "/uploads/23494/1500ml-borosilicate-glass-food-storageea282.jpg",
    "food-locking.jpg": "/uploads/23494/borosilicate-glass-food-storage-with-lockingbe63e.jpg",
    "food-set.jpg": "/uploads/23494/glass-food-storage-container-setsfecb5.jpg",
    "food-handle.jpg": "/uploads/23494/china-handle-food-jar-manufacturer73d29.jpg",
    "food-wide-mouth.jpg": "/uploads/202123494/wide-mouth-stainless-steel-insulated-food17422264924.jpg",
    "flask-thermal.jpg": "/uploads/202023494/thermal-coffee-carafe-double-wall-insulated51459992778.jpg",
    "flask-large.jpg": "/uploads/202023494/large-capacity-water-bottle-thermos-vacuum36146648648.jpg",
    "flask-design.jpg": "/uploads/202023494/2020-hot-model-special-design-vacuum-flask47325871466.jpg",
    "flask-handle.jpg": "/uploads/202023494/handgrip-double-wall-stainless-steel-vacuum17192399654.jpg",
    "flask-bullet.jpg": "/uploads/202023494/custom-double-wall-bullet-baby-vacuum-thermos08269742362.jpg",
    "flask-thermometer.jpg": "/uploads/202023494/big-capacity-stainless-steel-vacuum-flask46445823689.jpg",
}


def safe_name(name: str) -> str:
    stem = Path(name).stem
    suffix = Path(name).suffix.lower()
    if suffix not in {".jpg", ".jpeg", ".png", ".webp"}:
        suffix = ".jpg"
    return f"{stem}{suffix}"


def save_asset(name: str, content: bytes) -> None:
    SOURCE.mkdir(parents=True, exist_ok=True)
    WEB.mkdir(parents=True, exist_ok=True)

    source_path = SOURCE / safe_name(name)
    source_path.write_bytes(content)

    with Image.open(BytesIO(content)) as image:
        if image.mode not in {"RGB", "RGBA"}:
            image = image.convert("RGB")
        web_path = WEB / f"{Path(name).stem}.webp"
        image.save(web_path, "WEBP", quality=86, method=6)


def main() -> None:
    session = requests.Session()
    session.headers.update(
        {
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/140.0 Safari/537.36",
            "Referer": BASE + "/",
        }
    )
    for name, path in ASSETS.items():
        response = session.get(BASE + path, timeout=35)
        response.raise_for_status()
        save_asset(name, response.content)
        print(f"OK {name}")


if __name__ == "__main__":
    main()

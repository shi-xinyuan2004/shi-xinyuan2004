"""Export the selected ADIPEC photographs as lightweight, metadata-free web copies.

Usage: python3 scripts/import-exhibition-work.py /path/to/Photos
The camera originals remain untouched. Requires Pillow.
"""

from pathlib import Path
import sys

from PIL import Image, ImageOps


SELECTION = {
    "shenkai": [
        "DSC08029", "DSC08023", "DSC08057", "DSC08553",
        "DSC08589", "EC1A8180", "EC1A8203", "EC1A8270",
    ],
    "intlef": [
        "DSC08337", "DSC08285", "DSC08318", "DSC08407",
        "DSC08424", "EC1A8277", "DSC08271", "DSC08242",
    ],
}


def export(source: Path, destination: Path, max_width: int) -> None:
    with Image.open(source) as original:
        image = ImageOps.exif_transpose(original).convert("RGB")
        image.thumbnail((max_width, max_width), Image.Resampling.LANCZOS)
        destination.parent.mkdir(parents=True, exist_ok=True)
        image.save(destination, "JPEG", quality=85, optimize=True, progressive=True)


def main() -> None:
    if len(sys.argv) != 2:
        raise SystemExit(__doc__)
    source_dir = Path(sys.argv[1]).expanduser().resolve()
    output_dir = Path(__file__).resolve().parents[1] / "portfolio-assets" / "exhibitions"
    for company, originals in SELECTION.items():
        for number, stem in enumerate(originals, start=1):
            source = source_dir / f"{stem}.JPG"
            if not source.is_file():
                raise FileNotFoundError(source)
            for kind, width in (("thumb", 880), ("display", 2400)):
                destination = output_dir / kind / f"{company}-{number:02d}.jpg"
                export(source, destination, width)
                print(f"{source.name} -> {destination.relative_to(output_dir.parent.parent)}")


if __name__ == "__main__":
    main()

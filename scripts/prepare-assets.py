#!/usr/bin/env python3
"""Prepare the portfolio's raster assets from ../METADATA (sources stay untouched).

Run from the portfolio folder:  python3 scripts/prepare-assets.py
Needs: Pillow, numpy, scipy.

What it does
- Portrait: removes stray alpha specks, smooths the jagged cut-out edge, removes the
  light fringe left by the original background, crops to the area the hero uses.
  Facial pixels are not edited.
- Turing screenshot 3: blurs attendee names, e-mails and ticket codes (real people).
- Copies screenshots, project icons, certificates (full quality) and the CV PDFs.
"""
from pathlib import Path
import shutil

import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage as ndi

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT.parent / "METADATA"
CV = ROOT.parent / "CV"
PUB = ROOT / "public"


def portrait() -> None:
    im = Image.open(SRC / "personalImage.png").convert("RGBA")
    a = np.asarray(im).astype(np.float32)
    rgb, alpha = a[..., :3], a[..., 3]

    # 1. keep the main subject only (drops 4 tiny floating specks)
    lab, n = ndi.label(alpha > 0)
    sizes = ndi.sum(np.ones_like(alpha), lab, range(1, n + 1))
    keep = (lab == (int(np.argmax(sizes)) + 1))

    # 2. smooth the contour: blur the binary mask, re-threshold
    soft = ndi.gaussian_filter(keep.astype(np.float32), sigma=1.6)
    mask = soft > 0.5

    # 3. signed distance -> anti-aliased alpha, pulled 1px inwards (kills the halo)
    d_in = ndi.distance_transform_edt(mask)
    d_out = ndi.distance_transform_edt(~mask)
    sd = d_in - d_out
    new_alpha = np.clip((sd - 1.0) / 1.6 + 0.5, 0.0, 1.0)

    # image borders are a photo crop, not a cut-out edge: keep them solid
    h, w = mask.shape
    border = np.zeros_like(mask)
    border[:, :3] = border[:, -3:] = True
    border[-3:, :] = True
    new_alpha = np.where(border & keep, 1.0, new_alpha)

    # 4. de-fringe: colour of the outer 4px band comes from the nearest inner pixel
    interior = d_in > 4
    _, (iy, ix) = ndi.distance_transform_edt(~interior, return_indices=True)
    band = (~interior) & (new_alpha > 0)
    fixed = rgb.copy()
    fixed[band] = rgb[iy[band], ix[band]]

    out = np.dstack([fixed, new_alpha * 255.0]).clip(0, 255).astype(np.uint8)
    img = Image.fromarray(out, "RGBA")

    # 5. crop to the hero composition (see Portrait.tsx for the matching geometry)
    img = img.crop((0, 360, w, 1900))
    dest = PUB / "images" / "portrait"
    dest.mkdir(parents=True, exist_ok=True)
    img.save(dest / "yousef-sayed.png", optimize=True)
    img.save(dest / "yousef-sayed.webp", quality=90, method=6)
    print("portrait", img.size)


def turing_redacted() -> None:
    im = Image.open(SRC / "screenshots" / "Turing_3.jpeg").convert("RGB")
    boxes = [
        (165, 238, 360, 286), (165, 290, 450, 334), (222, 352, 630, 394),
        (165, 476, 375, 522), (165, 528, 595, 572), (222, 588, 630, 632),
    ]
    for box in boxes:
        region = im.crop(box)
        small = region.resize((max(1, region.width // 14), max(1, region.height // 14)))
        region = small.resize(region.size, Image.Resampling.BILINEAR).filter(ImageFilter.GaussianBlur(6))
        im.paste(region, box)
    im.save(PUB / "images" / "screenshots" / "Turing_3.jpeg", quality=92)


def copy_tree() -> None:
    for sub in ("screenshots", "projects", "certificates"):
        dest = PUB / "images" / sub
        dest.mkdir(parents=True, exist_ok=True)
        for f in sorted((SRC / sub).iterdir()):
            if f.name.startswith("."):
                continue
            shutil.copy2(f, dest / f.name)
    cv = PUB / "cv"
    cv.mkdir(parents=True, exist_ok=True)
    shutil.copy2(CV / "CV_EN.pdf", cv / "Yousef-Sayed-CV-EN.pdf")
    shutil.copy2(CV / "CV_AR.pdf", cv / "Yousef-Sayed-CV-AR.pdf")


if __name__ == "__main__":
    copy_tree()
    turing_redacted()
    portrait()
    print("done")

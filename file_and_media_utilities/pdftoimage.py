# Run this script with the path of the pdf to convert to image as a parameter
# and it will generate image in the folder where pdf is located

#!/usr/bin/env python3

import sys
import os
import argparse
import fitz  # PyMuPDF
from PIL import Image
from tqdm import tqdm

def resize_image(pixmap, max_width, max_height):
    img = Image.frombytes("RGB", [pixmap.width, pixmap.height], pixmap.samples)

    try:
        resample = Image.Resampling.LANCZOS
    except AttributeError:
        resample = Image.ANTIALIAS

    img.thumbnail((max_width, max_height), resample)
    return img

def convert_pdf(pdf_path, output_dir=None, dpi=150, max_width=None, max_height=None, original_size=False):
    if not os.path.exists(pdf_path):
        print(f"File not found: {pdf_path}")
        sys.exit(1)

    doc = fitz.open(pdf_path)
    pdf_name = os.path.splitext(os.path.basename(pdf_path))[0]
    output_dir = output_dir or os.path.join(os.path.dirname(pdf_path), pdf_name)
    os.makedirs(output_dir, exist_ok=True)

    zoom = dpi / 72  # PyMuPDF uses 72 DPI as base
    mat = fitz.Matrix(zoom, zoom)

    for page_num in tqdm(range(len(doc)), desc=f"Converting '{pdf_name}'", unit="page"):
        page = doc.load_page(page_num)
        pix = page.get_pixmap(matrix=mat)

        if original_size:
            img = Image.frombytes("RGB", [pix.width, pix.height], pix.samples)
        else:
            img = resize_image(pix, max_width or 3840, max_height or 2160)

        out_path = os.path.join(output_dir, f"{page_num+1:03}.jpg")
        img.save(out_path, 'JPEG', quality=85, optimize=True)

    print(f"\nConversion complete. Output in: {output_dir}")

def main():
    parser = argparse.ArgumentParser(description="Convert a PDF into images (one per page). Fast, flexible, non-destructive.")
    parser.add_argument("pdf_path", help="Path to input PDF")
    parser.add_argument("-o", "--output", help="Output directory (default: <pdf_name>/ in same folder)")
    parser.add_argument("--dpi", type=int, default=300, help="DPI for rendering (default: 300)")
    parser.add_argument("--max-width", type=int, default=3840, help="Max image width (ignored with --original-size)")
    parser.add_argument("--max-height", type=int, default=2160, help="Max image height (ignored with --original-size)")
    parser.add_argument("--original-size", action="store_true", help="Keep original rendered size without resizing")

    args = parser.parse_args()

    convert_pdf(
        pdf_path=args.pdf_path,
        output_dir=args.output,
        dpi=args.dpi,
        max_width=args.max_width,
        max_height=args.max_height,
        original_size=args.original_size
    )

if __name__ == "__main__":
    main()

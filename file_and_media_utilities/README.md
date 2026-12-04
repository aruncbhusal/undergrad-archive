# File and Media Utilities

A collection of small Python utilities developed during undergraduate work for file management, directory inspection, and media conversion.

Several of these scripts originated from an attempt to curate an image dataset for fine-tuning an image-generation model. That effort was eventually abandoned because manually tagging the dataset proved impractical, but some of the supporting tools remained useful independently.

## Utilities

|Script|Description|
|-|-|
|`attach\_folder\_name.py`|Batch-renames files using sequential numbering, optionally incorporating the current or parent folder name as a prefix. Supports custom starting numbers.|
|`dir\_tree\_view.py`|Prints a recursive directory tree with immediate subdirectory and file counts, alongside total recursive file counts.|
|`folder\_diff.py`|Compares the immediate entries of two directories and lists names present in only one of them.|
|`img2jpg.py`|Converts PNG, JPEG, and WebP images in the current directory to JPEG format.|
|`pdftoimage.py`|Converts PDF pages into individual JPEG images, with configurable rendering DPI, output directory, and image dimensions.|

## Dependencies

Depending on the utility being used:

* Python 3
* Pillow
* tqdm
* PyMuPDF (`fitz`)

Install the external dependencies with:

```bash
pip install Pillow tqdm PyMuPDF
```

The directory and file management scripts use only the Python standard library.

## Notes

* These scripts are independent utilities rather than components of a single application.
* Some were written for specific personal workflows and may require minor adjustments for other environments.
* `img2jpg.py` deletes the original image after successful conversion. Keep backups when working with files you cannot afford to lose.
* `attach\_folder\_name.py` performs actual filesystem renaming, so review the target directory before running it.
* `pdftoimage.py` creates a separate output directory by default, named after the input PDF.

This directory preserves practical utilities developed and used during undergraduate projects and experimentation.


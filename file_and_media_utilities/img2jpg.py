# All images in the current directory where the script is run will be converted to .jpg format

from PIL import Image
import os
from tqdm import tqdm

# Use the current directory (where the script is run)
folder = os.getcwd()

# Get list of files in the current folder only (no subfolders)
files = [f for f in os.listdir(folder) if os.path.isfile(os.path.join(folder, f))]

for file in tqdm(files, desc="Converting images"):
    ext = file.lower().split(".")[-1]
    if ext in ["png", "jpeg", "webp"]:
        path = os.path.join(folder, file)
        try:
            im = Image.open(path).convert("RGB")
            new_path = os.path.splitext(path)[0] + ".jpg"
            im.save(new_path, "JPEG", quality=95)
            print(f"\nFile {file} converted from {ext} to jpg!")
            os.remove(path)
        except Exception as e:
            print(f"Failed on {path}: {e}")

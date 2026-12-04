import os
import re
import sys

def to_snake_case(s):
    s = re.sub(r'[^\w\s-]', '', s)
    s = re.sub(r'[\s-]+', '_', s)
    return s.lower()

def to_flat_case(s):
    return re.sub(r'[\W_]+', '', s).lower()

def smart_sort_key(filename):
    name, _ = os.path.splitext(filename)
    return (0, int(name)) if name.isdigit() else (1, name.lower())

def print_help():
    help_text = """
Usage: python rename.py [options] [folder]

Options:
  -p              Include parent folder in prefix: parentfolder_folder__XXX.ext
  -n              No prefix, only numbers: XXX.ext
  --s NUM         Starting number (default: 1)
  --help          Show this help message

If no folder is provided, current directory is used.

Examples:
  python rename.py --s 5
  python rename.py -p --s 20 /path/to/folder
"""
    print(help_text)

def rename_files(folder_path, mode="default", start_num=1):
    abs_path = os.path.abspath(folder_path)

    if not os.path.isdir(abs_path):
        print(f"'{folder_path}' is not a valid directory.")
        return

    # Figure out name prefix
    prefix = ""
    if mode == "default":
        root_name = os.path.basename(abs_path) or "unnamed"
        prefix = to_snake_case(root_name)
    elif mode == "parent":
        root_name = os.path.basename(abs_path) or "unnamed"
        parent_path = os.path.dirname(abs_path)
        parent_name = os.path.basename(parent_path) or "unnamed"
        prefix = f"{to_flat_case(parent_name)}_{to_snake_case(root_name)}"
    elif mode == "number_only":
        prefix = ""  # just numbers, no prefix

    files = [f for f in os.listdir(abs_path) if os.path.isfile(os.path.join(abs_path, f))]
    files.sort(key=smart_sort_key)

    counter = start_num
    for filename in files:
        _, ext = os.path.splitext(filename)
        number = f"{counter:03}"
        new_name = f"{prefix + '__' if prefix else ''}{number}{ext}"
        old_path = os.path.join(abs_path, filename)
        new_path = os.path.join(abs_path, new_name)

        if os.path.exists(new_path):
            print(f"Skipping '{filename}' → '{new_name}' already exists.")
            counter += 1
            continue

        os.rename(old_path, new_path)
        print(f"Renamed: {filename} → {new_name}")
        counter += 1

if __name__ == "__main__":
    args = sys.argv[1:]
    mode = "default"
    folder = "."
    start_num = 1

    if "--help" in args:
        print_help()
        sys.exit(0)

    if "-p" in args:
        mode = "parent"
        args.remove("-p")
    elif "-n" in args:
        mode = "number_only"
        args.remove("-n")

    # starting number
    if "--s" in args:
        idx = args.index("--s")
        try:
            start_num = int(args[idx + 1])
        except (IndexError, ValueError):
            print("Error: '--s' must be followed by a valid integer.")
            sys.exit(1)
        args.pop(idx)      # remove --s
        args.pop(idx)      # remove NUM

    # remaining arg = folder (if present)
    if args:
        folder = args[0]

    rename_files(folder, mode=mode, start_num=start_num)

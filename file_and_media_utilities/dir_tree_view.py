# Creates a tree view of the current directory, listing all its directories, total number of files, subdirectories, and immediate child files

import os

def count_recursive_files(path):
    total_files = 0
    try:
        for root, dirs, files in os.walk(path):
            total_files += len(files)
    except PermissionError:
        pass
    return total_files

def format_info(sub_count, file_count, total_file_count):
    parts = []
    if sub_count > 0:
        parts.append(f"{sub_count} sub-folder{'s' if sub_count != 1 else ''}")
    if file_count > 0:
        parts.append(f"{file_count} file{'s' if file_count != 1 else ''}")
    if total_file_count > 0 and total_file_count != file_count:
        parts.append(f"{total_file_count} total file{'s' if total_file_count != 1 else ''}")
    return f"({', '.join(parts)})" if parts else ""

def print_dir_tree(path, prefix=""):
    try:
        entries = os.listdir(path)
        subdirs = [d for d in entries if os.path.isdir(os.path.join(path, d))]
        files = [f for f in entries if os.path.isfile(os.path.join(path, f))]
    except PermissionError:
        print(f"{prefix}└── [Permission Denied]")
        return

    for i, dir_name in enumerate(sorted(subdirs)):
        dir_path = os.path.join(path, dir_name)
        try:
            sub_entries = os.listdir(dir_path)
            sub_subdirs = [d for d in sub_entries if os.path.isdir(os.path.join(dir_path, d))]
            sub_files = [f for f in sub_entries if os.path.isfile(os.path.join(dir_path, f))]
        except PermissionError:
            print(f"{prefix}└── {dir_name} ── [Permission Denied]")
            continue

        total_files = count_recursive_files(dir_path)
        info = format_info(len(sub_subdirs), len(sub_files), total_files)

        connector = "└── " if i == len(subdirs) - 1 else "├── "
        print(f"{prefix}{connector}{dir_name} {info}")
        new_prefix = prefix + ("    " if i == len(subdirs) - 1 else "│   ")
        print_dir_tree(dir_path, new_prefix)

if __name__ == "__main__":
    import sys
    root = sys.argv[1] if len(sys.argv) > 1 else "."

    if not os.path.isdir(root):
        print(f"'{root}' is not a valid directory. You had one job.")
        sys.exit(1)

    try:
        entries = os.listdir(root)
        subdirs = [d for d in entries if os.path.isdir(os.path.join(root, d))]
        files = [f for f in entries if os.path.isfile(os.path.join(root, f))]
    except PermissionError:
        print(f"{root} ── [Permission Denied]")
        sys.exit(1)

    total_files = count_recursive_files(root)
    info = format_info(len(subdirs), len(files), total_files)

    print(f"{root} {info}")
    print_dir_tree(root)

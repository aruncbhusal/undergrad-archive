import os
import sys

def compare_folders(folder1, folder2):
    # Get filenames (not paths)
    files1 = set(os.listdir(folder1))
    files2 = set(os.listdir(folder2))

    only_in_folder1 = files1 - files2
    only_in_folder2 = files2 - files1

    print(f"Files only in {folder1}:")
    for f in sorted(only_in_folder1):
        print("  " + f)

    print(f"\nFiles only in {folder2}:")
    for f in sorted(only_in_folder2):
        print("  " + f)

if __name__ == "__main__":
    if len(sys.argv) != 3:
        print("Usage: python compare.py <folder1> <folder2>")
        sys.exit(1)

    folder1 = sys.argv[1]
    folder2 = sys.argv[2]

    compare_folders(folder1, folder2)

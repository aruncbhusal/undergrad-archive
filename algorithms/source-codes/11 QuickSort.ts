/* Quick Sort
* Sort in place algorithm: Memory efficient: no new arrays needed
* Divide and conquer algorithm: break the array upto single elements
* O(nlogn) to O(n^2) time complexity depending on array and pivot choice
* Pick a pivot, put everything smaller on one side, larger on the other
* Pick another pivot on each side and repeat the process until single left */

/* I wanted to do this myself but looks like I've completely lost track
of how to do it. So I'll just have to follow the course instead */


function partition(arr: number[], lo: number, hi: number): number {
    // Let's first set a pivot, since we sort by excluding the pivot,
    // we can take the last element as the pivot for ease
    const pivot = arr[hi];

    // We need two indices to compare so here we go with the first one
    let idx = lo - 1;

    // Now for the actual checking and swapping part
    for (let i = lo; i < hi; i++) {
        if (arr[i] <= pivot) {
            // This means it should lie on the lower side so swap with first index
            idx++;
            const tmp = arr[i];
            arr[i] = arr[idx]
            arr[idx] = tmp;
        }
        // This does the weak sort by swapping smaller items for the larger ones
    }

    // Finally we need to put the pivot where it belongs,
    // right after everything smaller than itself
    idx++;
    arr[hi] = arr[idx];
    arr[idx] = pivot;

    console.log("When pivot is ",pivot, "array: ",arr);

    // now return the index of the pivot so the sorting function has that to work with
    return idx;
}

function sort(arr: number[], lo: number, hi: number):void {
    // Let's set up the base case when lo reaches hi i.e. single member
    if (lo >= hi) {
        return;
    }

    // Now we need the pivot index for the recursion step so in pre recursion
    const pivotIdx = partition(arr, lo, hi);

    // Finally we now use this function recursively, passing the paritioned arrays
    sort(arr, lo, pivotIdx - 1); // This will do for the left (smaller) side
    sort(arr, pivotIdx + 1, hi); // This will do for the right (larger) side

}

export default function quick_sort(arr: number[]): void {
    // The lo and hi indices describe what to sort based on
    sort(arr, 0, arr.length - 1);
}
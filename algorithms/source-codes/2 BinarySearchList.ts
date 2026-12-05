/* Binary Search: O(logN)
If the array we have is already sorted, we don't need to scan through each element
We can just go to the middle and check there, and see if it's smaller or larger
If it is larger then we can look to right, else left (in ascending sorted array)
We continue dividing the array into half until we find the number or we don't
Since a 128 element array takes only one more step than a 64 element one, it is logN */

/* Pseudo Code for Binary Search:
search(list, v , lo, hi){
do {
    m = (lo + (hi - lo)/2) => This is the middle element between lo and hi
    if list[m] = v return true
    else if list[m] < v { => This means it (v for value) belongs to the right side
    lo = m + 1 => The middle one is already checked so we can check starting from next
    }
    else hi = m => We are assuming a low inclusive, high exclusive search [lo, hi)
} while (lo < hi) => Will break when low is equal to high because there were only two nums
} */

export default function bs_list(haystack: number[], needle: number): boolean {
    
    let lo = 0;
    let hi = haystack.length; // not -1 since we're excluding the hi index

    do {
        const m = Math.floor(lo + (hi - lo) / 2);
        // This is literally the same as (lo + hi)/2 so no need for confusion
        const v = haystack[m];

        if (v === needle) {
            return true;
        } else if (v > needle) {
            hi = m;
        } else {
            lo = m + 1;
            // In my (flawed) understanding, this is because we're using floor X
            // Even if we have only two elements, lo=0, hi would be 2 so lo =/= hi
        }

    } while (lo < hi);
    
    return false;
}
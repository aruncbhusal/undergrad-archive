/* Merge Sort: True O(nlogn) divide and conquer sorting algorithm
Though it offers very fast sorting, with overall performance surpassing quicksort
It is not a sort in place algorithm i.e. it requires more space for new arrays */

/* Steps:
Divide:  Into half each time until a single element in each array
Merge/Conquer: Smallest from the two arrays at first then go on until end*/

function merge(arr1: number[], arr2:number[]): number[] {
    const sortedArr = new Array(arr1.length + arr2.length);

    let a1i = 0;
    let a2i = 0;
    for (let i = 0; i < sortedArr.length; i++) {        
        if (arr1[a1i] <= arr2[a2i] || a2i === arr2.length) {
            // This thing took me a couple of days to fix
            // I wasn't considering the case where all elements have been traversed
            sortedArr[i] = arr1[a1i];
            a1i++;
        } else {
            sortedArr[i] = arr2[a2i];
            a2i++;
        }
    }

    console.log("Sorted Array", sortedArr);
    console.log(".........................")
    return sortedArr;
}


function sort(arr: number[], start: number, end: number): number[]{
    // Setting up base condition similar to quicksort
    if (start >= end) {
        return arr.slice(start, end+1);
    }

    // Now let's get the left array
    const arrL = sort(arr, start, Math.floor((end + start)/2));
    console.log("Left array: ", arrL);
    
    // Now the right
    const arrR = sort(arr, Math.floor((end + start)/2)+1, end);
    console.log("Right array: ", arrR);

    return merge(arrL, arrR);
}

export default function merge_sort(arr: number[]): void {
    sort(arr, 0, arr.length - 1);
}

merge_sort([12, 11, 13, 5, 6, 7]);
/* Bubble Sort: Simplest Sorting Algorithm
This is the easiest sorting algorithm to visualize and understand
Also it is very short in logic and can be implemented quickly
A list is sorted if Xn < Xn+1 where Xn is an element in nth position
If we compare and swap two consecutive numbers starting from the first
By the end of the first iteration, the largest number will reach the end pos
So now we can iterate upto the second last element and so on until only one
So number of iterations is N + (N-1) + (N-2) + ... + 1 = N(N+1)/2 
Gauss figured something similar out at a very small age */


export default function bubble_sort(arr: number[]): void {
    // let me implement this without looking at the solution first
    for (let i = 0; i < arr.length; i++) {
        for (let j = 0; j < arr.length - i - 1; j++) {
            // One thing I missed here was the -1 in check condition
            // It makes sure we don't go out of bounds of the array
            // Not a problem in TS but is an issue in langs like C
            if (arr[j] > arr[j + 1]) {
                // If we didn't have that -1, the latter one would be
                // arr[arr.length] which is not a valid index
                const temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }
        }
    }
    // And it passed the test yay
}
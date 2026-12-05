// A more general use of the divide and conquer algorithm can be seen in sorting algorithms
// where we can first divide, then conquer, then combine to get the desired sorted array
// Let us first look at naive algorithms (quadratic complexity) and see how it compares
// Here we will attempt bubblesort, not insertion or selection sort

const bubbleSort = (array) => { // This took 45 comparisons for an array of size 9
    for (let i = 0; i < array.length; i++) {
        let swapped = false;
        for (let j = 0; j < (array.length - i); j++){ // -i because it progressively sorts
            if (array[j] > array[j+1]) {
                // Swap the two
                let temp = array[j];
                array[j] = array[j+1];
                array[j+1] = temp;
                swapped = true;
            };
        };
        if (!swapped) {
            return array;
        }; // Break out of the loop if it doesn't swap throughout a loop it means already sorted
    };
    return array;
};
const bubbleSortedArray = bubbleSort([34, 45, 231, 1, 35, 53, 123, 12, 4]);
console.log("Bubble Sorted array: [",bubbleSortedArray.join(', '),']');


// Now for Divide and Conquer algorithms, we will implement Merge Sort, but not Quick Sort
const mergeSort = (array) => { // This took 20 comparisons for an array of size 9
    const merge = (L, R) => {
        sorted = [];
        while (L.length > 0 || R.length > 0){
            if (L[0] < R[0] || R.length === 0) {
                sorted.push(L.shift());
            } else {
                sorted.push(R.shift());
            };
        };
        return sorted;
    }
    
    //First let's set up a base condition for when the array has a single element
    if (array.length < 2) {
        return array;
    };
    // Then we divide the array into two halves and feed them to two recursive calls
    const middle = Math.ceil(array.length/2); // could also be floor
    const leftSorted = mergeSort(array.slice(0, middle));
    const rightSorted = mergeSort(array.slice(middle)); // upto end
    
    // Finally to conquer, we call a merge function (could do it here as well though)
    return merge(leftSorted, rightSorted);
};

const mergeSortedArray = mergeSort([34, 45, 231, 1, 35, 53, 123, 12, 4]);
console.log("\nMerge Sorted array: [",mergeSortedArray.join(', '), ']');

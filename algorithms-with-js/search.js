// To learn about Divide and Conquer Algorithms, we need to see how it is different from normal
// So first we will apply Linear search(Unsorted/sorted array) and then binary search(sorted)

// Linear Search implementation
const linearSearch = (array, key) => {
    // The key means the item inside the array we're searching for
    let count = 0;
    for (let i = 0; i < array.length; i++){
        count++;
        if (array[i] === key) {
            console.log(key,"found at index",i,"in the array [",array.join(', '),']');
            console.log("It took",count,"number of iterations on an array of size",array.length);
            return i; // Whether to return this or have a variable with intial value -1
            // will depend on whether we want to return the first occurence or the last
        }
    };
    console.log(key, 'was not found in the given array.');
    return -1; // Typically -1 means not found
}
console.log('Linear Search on a random Array:');
const foundAt = linearSearch([45, 32, 11, 67, 44, 90, 54], 44);


// Now a binary search algorithm
const binarySearch = (array, key) => {
    let guess;
    let lowerIndex = 0;
    let upperIndex = array.length - 1;
    
    let count = 0;
    while (lowerIndex <= upperIndex){
        guess = Math.floor((lowerIndex + upperIndex)/2);
        count++
        if (array[guess] === key){
            console.log(key,"found at index",guess,"in the array [",array.join(', '),']');
            console.log("It took",count,"number of iterations on an array of size",array.length);
            return guess;
        } else if (array[guess] < key) {
            lowerIndex = guess + 1;
        } else {
            upperIndex = guess - 1; // I was confused why it wasn't working with the -1 here
            // Then I realized my fail condition was set to lowerIndex !== upperIndex
            // The last remaining element may also be the search key, I forgot that
        };
    };
    console.log(key,"not found in the array.")
    return -1;
};
console.log('\nBinary Search on a sorted Array:');
const binaryFoundAt = binarySearch([13, 16, 23, 28, 29, 46, 64, 68, 73], 46);
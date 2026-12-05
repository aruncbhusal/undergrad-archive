// We will be using TypeScript for this, even though JS doesn't have native arrays
// Book: The Intro To Algorithms (rigorous to study and pretty girthy)

function sum_of_chars(n: string): number {
    let sum = 0;
    for (let i = 0; i < n.length; i++) {
        if (n.charCodeAt(i) == 1) {
            return i;
        }
        sum += n.charCodeAt(i);
    }
    return sum;
}
/* Big-O time complexity is used to differentiate algorithms based on time taken
The time taken is relative to the input size
Rule of thumb is to see the loops and see how many times it loops
The above function is O(n) time complecity because no of loops goes linearly
We could have two separate for loops and it would still be O(N)
We drop the constants, so if it takes 10N time it is still O(N)
We also take only the worst case in Big-O so if there is some if that may return early,
we will consider what if the return happens at the very end */
console.log('Sum: ', sum_of_chars("Someone"));

/* Some classifications of Big-O
O(N^2): Two nested for loops
O(N^3): Three nester for loops
O(nlogn): Quicksort algorithm
O(logn): Binary search algorithm
O(1): Constant time for any number of inupts 
O(sqrtN): Rare but possible */

/* Space complexity is mostly overlooked */

const a = [];
// This is NOT an array
/* Arrays are contigous chunks of memory that can hold multiple elements of same type
Elements of same type will occupy same space(width) and we can access them with the position
Position can be referred to as an offset. We can actually create an array in Node as: */

const b = new ArrayBuffer(8);
// This creates an array of length 5
console.log(b);
// This has a width of 8 bits so if we create a new view on this array as
const b8 = new Uint8Array(b);
b8[2] = 24;
console.log(b);
console.log(b8);
// This will get the 3rd posiiton in the array, position 0 is the first one, and set it to 24
// We can instead create a 16 bit view into the array
const b16 = new Uint16Array(b);
b16[2] = 0x5454;
console.log(b);
console.log(b16);
// Notice that here it is not the third, but actually the 5th and 6th element that get updated
// That is because now we're using a width of 16 to feed our data into the array

// Arrays are fixed size, we can't grow or shrink them as we want, which means any insert/delete
// is just basically overwriting a specific position to desired value or nothing(0 or null)

// JS and Java have same implementation of an "array" which comes with its own methods like
// length and such, but a vanilla array has no such stuff and must be implemented if needed
/* Recursion
This is actually supposed to be the 10th one among the source codes
But I didn't find the corresponding source code for this so
I'll just leave this here for the time being
If I find the problem, that problem will be solved there as number 10
 */

/* Recursion is just calling a function within itself until a specific condition
A recursive solution contains two steps:

1. Base Case : When the recursion will terminate (i.e. return or break) 

2. Recursive Part:
a. Pre-recursion: Whatever we do before calling the function
b. Recursion: Actually calling the function
c. Post-recursion: What we do after calling the function

Pre-recursive part for all cases (except base, usually), executes before recursion
It basically follows a queue like approach of execution
Meanwhile post recursive part executes after recursion, so it follows stack like */

// A simple example of recursion to find the sum of n natural numbers
function sumOf(n: number): number {
    console.log("Pre-recursion log: ", n);
    // Pre recursion may come before or after or inside base case block

    // Base Case
    if (n === 1) {
        // 1 will not appear in the logs because it won't reach that far
        // To maintain consistency, I'll just copy the lines here
        console.log("Reached base case");
        console.log("Post-recursion log: ", n);
        return 1;
    }
    
    let sum = n + sumOf(n - 1);
    console.log("Post-recursion log: ", n);

    return sum;
}

console.log(sumOf(5));

// Apparently the file is called MazeSolver.ts, so that will be in number 10
/* Linear Search Algorithm: O(N)
It is used to go through the entire array from start to finish and find the required element */

export default function linear_search(haystack: number[], needle: number): boolean {
    // The task is to return a boolean that is true if we found the number and false if not
    for (let i = 0; i < haystack.length; i++){
        if (haystack[i] === needle) {
            return true;
        }
    }
    return false;

    // To start with the course, I had to clone a Git repo, and used yarn to install and generate
    // Then looking at the required output, we will use npx jest "partial or full filename"
    // And it will check whether we passed all the configured tests.
}
// We must take out all the duplicate items from the array and sort the array
// The sorting is done by JS own sort method so we need to deal with removal of dupes only

const uniqSort = function(arr) {
    const cache = {}; // Bianca(instructor) called it breadcrumbs

    // Now here's my code:
    for (let i = 0; i < arr.length; i++) {
        if (cache[arr[i]]) {
            arr.splice(i,1);
            i--;
        } else {
            cache[arr[i]] = true;
        }
        
        // length = arr.length; // When I put it in the condition, it will remain static and skip elements
        // I identified my mistake was letting i change even when deleting an element
    }

    return arr.sort((a,b) => a - b );
};

const uniqSortCourse = function(arr) {
    const cache = {};
    // In this solution, she used a result array, which was my train of thought too
    // I went with splice for no reason in specific
    
    // const result = [arr[0]]; // The first element is obviously unique, just cost cutting here
    // But since this would mean the cache doesn't have an entry for the first one, a bug
    const result = [];

    for(let i = 0; i< arr.length; i++){
        if (!cache[arr[i]]) { // undefined is coerced into a boolean (false)
            cache[arr[i]] = true;
            result.push(arr[i]);
        }
    }; // A little bit more space complexity but I think this is faster, which is the whole point
    // of having an algorithm, so I failed, I guess.


    return result.sort((a,b) => a - b);
}

console.log(uniqSortCourse([4,2,2,3,2,2,2]));
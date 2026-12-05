/* Depth First Search preserves the shape of the tree, while a Breadth First Search
may not be able to distinguish two trees with similar content but a diff shape */


export default function compare(a: BinaryNode<number> | null, b: BinaryNode<number> | null): boolean {
    // We need to recurse because we need to use Depth First Search here
    // We can just use this function instead of having to create a new one just for recursion
    // Because we have all the things we need for the recursive function as well

    // Let's first look at the first base case
    if (a === null && b === null) {
        return true;
    }

    if (a === null || b === null) {
        // Since we've already looked at the condition for both being null
        // In this case only one of them is, so we can say they are not the same
        return false;
    }

    if (a.value !== b.value) {
        // In this case we don't need to recurse further because we know not equal
        return false;
    }

    // Finally, we only recurse when the values are equal, and that is the only possible condiiton
    // In which the code will actually reach this far down

    // Since we want both the left and right children to be equal, and they all return a boolean
    return compare(a.left, b.left) && compare(a.right, b.right);
}
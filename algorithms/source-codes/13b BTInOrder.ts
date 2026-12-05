/* In this one I will be doing the traversal without returning the path
But by just updating it each time, but it will result in the same thing regardless */

function traverse(currentNode: BinaryNode<number> | null, path: number[]): void {
    // This is the function we want to recurse in

    // Our base case is when we reach a node that doesn't exist i.e after last child
    if (!currentNode) {
        return;
    }

    // Recurse leftwards first
    traverse(currentNode.left, path);
    
    // Then Visit node
    path.push(currentNode.value);

    //And finally recurse rightwards
    traverse(currentNode.right, path);
}

export default function in_order_search(head: BinaryNode<number>): number[] {
    const path: number[] = [];
    traverse(head, path);
    // In JS/TS, arrays are not immutable when passed i.e. passed by reference
    // This is in contrast to languages like C where a pass by value is done instead
    return path;
}
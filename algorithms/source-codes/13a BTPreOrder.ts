/* This one was done in the course so I will just use it as a guide
And I will do the other ones myself. I don't evern think the course has them covered anyway
Also the others just have a line or two of difference from this one anyway
So this should be a piece of cake */

function traverse(currentNode: BinaryNode<number> | null, path: number[]): number[] {
    // This is the function we want to recurse in

    // Our base case is when we reach a node that doesn't exist i.e after last child
    if (!currentNode) {
        return path;
    }

    // Visit node first
    path.push(currentNode.value);

    // Now recurse leftwards
    traverse(currentNode.left, path);

    //And finally recurse rightwards
    traverse(currentNode.right, path);

    // Now the actual thing that we need
    return path;
}

export default function pre_order_search(head: BinaryNode<number>): number[] {
    return traverse(head, []);
}
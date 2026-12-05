function traverse(currentNode: BinaryNode<number> | null, path: number[]): void {
    // This is the function we want to recurse in

    // Our base case is when we reach a node that doesn't exist i.e after last child
    if (!currentNode) {
        return;
    }

    // Recurse leftwards first
    traverse(currentNode.left, path);
    
    // Now recurse rightwards
    traverse(currentNode.right, path);
    
    // Then finally Visit node
    path.push(currentNode.value);
}

export default function post_order_search(head: BinaryNode<number>): number[] {
    const path: number[] = [];
    traverse(head, path);
    return path;
}
/* Using a queue is ideal for implementing BFS, but we'll use JS ArrayList here
Since it too has the shift and unshift methods.
Usually a BFS traversal has a time complexity of O(N) but using an ArrayList
The complexity becomes O(N^2) because shift/unshift are O(N) operations there
At any level, we have approx half of its members already in the queue
eg. in the second level we have 2+1(from first level) and in the third we have 4*/

export default function bfs(head: BinaryNode<number>, needle: number): boolean {
    // Since we don't need to use recursion for this, we use an ArrayList
    const q: (BinaryNode<number> | null)[]= [head];

    while (q.length) {
        const currentNode = q.shift() as BinaryNode<number> | undefined | null;

        if (!currentNode) {
            return false;
        }
        // if we instead used only BinaryNode as the type for currentNode
        // We wouldn't have needed this check above
        
        if (currentNode.value === needle) {
            return true;
        }

        // if (currentNode.left) {
        //     q.push(currentNode.left);
        //     // In a queue we push to add, and shift to remove
        // }
        
        // if (currentNode.right) {
        //     q.push(currentNode.right);
        // }
        // By allowing the array to also be an array of nulls,
        // We can address the type checking that TS does
        
        q.push(currentNode.left);
        q.push(currentNode.right);
    }

    return false;
}
/* Only implementing Search on BST, not insert or delete 
This is very simple so I'll just do it myself without any course reference */

function search(cur: BinaryNode<number> | null, needle: number): boolean {
    // Wow this was exactly the same as what was shown in the course
    // Maybe I am becoming an algorithms hero idk

    // Let's first set up the base case
    if (!cur) {
        return false;
    }

    if (cur.value === needle) {
        return true;
    }

    if (cur.value < needle) {
        // This means needle is larger so we need to search right
        return search(cur.right, needle);
    }
    return search(cur.left, needle);
}

export default function dfs(head: BinaryNode<number>, needle: number): boolean {
    // Since we're given the head, let's create another function to handle search
    // Also the search will be DFS obviously so we'll need another function
    // So that we can recurse on it
    return search(head, needle);
}
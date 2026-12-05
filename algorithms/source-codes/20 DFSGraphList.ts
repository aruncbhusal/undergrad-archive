/* DFS on a graph is similar to a tree, but we don't have an inorder traversal in here
We need to use stack in a DFS, so we'll be using recursion where we push before recursion
Then we pop after recursion */

// This has a running time of O(V+E) where we visit each verted and each edge once
function traverse(
    graph: WeightedAdjacencyList,
    curr: number,
    needle: number,
    seen: boolean[],
    path: number[]): boolean {
    // This looks basically identical to the maze solver code from the past
        
    // If we've already seen the current one, we want to return 'NO'
    if (seen[curr]) {
        return false;
    }
    // And now we can see the current node
    seen[curr] = true;
    
    // Now the part for recursion
    // pre
    // If we just break it here, we won't have the last one in my result
    path.push(curr);
    if (curr === needle) {
        return true;
    }
    
    // recurse
    const list = graph[curr];
    for (let i = 0; i < list.length; i++) {
        if (traverse(graph, list[i].to, needle, seen, path)) {
            // This will get triggered when we do return true
            return true;
            // One true return will cause all subsequent if statements to become true
        };
    }

    // post
    path.pop(); // We're done with the current vertex at this point
    // We only run this if the above recursion step does not lead to the needle
    // which means this path does not lead to the needle
    
    // If we reached this far it means we didn't find it so let's return here
    return false;
}

export default function dfs(
    graph: WeightedAdjacencyList,
    source: number,
    needle: number): number[] | null {
    const seen = new Array(graph.length).fill(false);
    const path:number[] = [];
    if (traverse(graph, source, needle, seen, path)) {
        return path;
    }
    return null;
}
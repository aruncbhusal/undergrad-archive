/* Okay we found that a vertex exists on a graph using BFS/DFS
But the path we took to reach there may not be optimal. What if we want
the shortest path from one node to the next 
We use Dijkstra's Algorihm which is a greedy algorithm*/

/* Working of Dijkstra's Algorithm:
* Maintains a distance array that denotes distance from source
* All members except at source index of this array are infinity
* For source index it is 0 because distance from source to source is 0
* Find the smallest distance in distance array then mark it seen
* Then start working on that vertex, look at its edges
* For each edge from this vertex, except the ones we've already seen
* See if distance to this vertex + distance from this vertex to the other
* is less than the distance set in the distance array for the other vertex
* If it is smaller, update that distance to the smaller value and set its
* previous to equal the vertex from where we're looking since this is now
* the best path to reach to this new vertex
* 
* As we continue this until we run out of nodes we will finally have the
* shortest possible path from the source to any other point in the graph
* and as a result, shortest path from source to sink vertex */

function allNotSeen(seen: boolean[]) {
    for (let i = 0; i < seen.length; i++) {
        if (!seen[i]) {
            return true;
        }
    }
    return false;
    // If all items in seen array are true, then we'll return false here
}

export default function dijkstra_list(
    source: number,
    sink: number,
    arr: WeightedAdjacencyList): number[] {
    // Let's first set up the required arrays
    const prev = new Array(arr.length).fill(-1);
    const seen = new Array(arr.length).fill(false);
    // We can eliminate the use of seen if we use a data structure like a
    // minHeap/priority queue where can can pop out items based on distance
    const dist = new Array(arr.length).fill(Infinity);

    // Now starts the fun part. Let's work our way from the source node first
    dist[source] = 0;
    let low = source;

    while (allNotSeen(seen)) {
        // Idk if this is the best way to implement this, but I'll just rewrite
        // in case the course solution is different

        // First let's make sure this node is marked as seen
        seen[low] = true;
        
        // We need to select the node with the smallest distance now and move
        const currentVertex = arr[low];
        for (let i = 0; i < currentVertex.length; i++) {
            // We'll be going through the adjacency list for vertex at low
            const goingTo = currentVertex[i].to;
            if (seen[goingTo]) {
                continue;
            }

            // Now we compare with the last distance
            const newDist = dist[low] + currentVertex[i].weight;
            console.log(low, dist, goingTo);
            if (newDist < dist[goingTo]) {
                // We need to set this dist as the new dist
                dist[goingTo] = newDist;
                prev[goingTo] = low;
            }
        }

        // Finally we need to set a new lowest distance vertex for the next step
        low = Infinity;
        for (let i = 0; i < arr.length; i++) {
            if (seen[i]) {
                continue;
            }
            if (dist[i] < low) {
                low = i;
            }
        }
    }

    // Now we have to return the result
    if (prev[sink] === -1) {
        return [];
    }

    let curr = sink;
    const output = [];
    do {
        output.unshift(curr);
        curr = prev[curr];
    } while (curr !== -1);

    // By using a do while loop instead of a while loop, we made sure to
    // also include the source in our output array

    return output;
    // Okay so my mistake from the beginning was putting prev[curr] in
    // the while condition instead of just curr, but it works now
    // In the next file I'll follow the course solution now
}

/* Running Time for Dijkstra's Algorithm
* In this implementation, we have two functions that take O(V) time each
* to search the whole seen array of vertices to find the lowest unVisited
* since the second one is nested within the first one, the running time is O(V^2)
* But we also have a part below where we look at every edge from every vertex
* When looking at every edge from each vertex we look at 2E edges in total since
* each edge is only connected to two vertices
* So the final running time for this implementation is O(V^2 + E)
* 
* But if we use a minHeap instead and remove the minimum distance node each time
* we will have less and less nodes to see each time, which means our function only
* needs to run for logV amount of time. The inner function will require V time
* and then edge traversal takes E so total running time becomes O((V+E)logV)*/
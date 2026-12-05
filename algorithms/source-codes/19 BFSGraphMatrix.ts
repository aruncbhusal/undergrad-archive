/* We will implement BFS on a graph
This graph is represented in the Adjacency Matrix form
From this graph, we will need to return the list of all nodes(numbers)

A BFS does not need recursion and is done with a queue so we can do it
inside this function*/

export default function bfs(graph: WeightedAdjacencyMatrix,
    source: number,
    needle: number): number[] | null {
    // First we need a seen array to keep track of which ones we've seen
    const seen = new Array(graph.length).fill(false);
    // Whatever I'll just follow the course
    const prev = new Array(graph.length).fill(-1);
    // Because we need to keep track from where we reached a node, we keep a prev array

    seen[source] = true;
    const q: number[] = [source];

    do {
        const curr = q.shift() as number;

        // We don't need to loop anymore if we find the needle
        if (curr === needle) {
            break;
        }

        // If it isn't then we need to check its adjacency for edges to other vertices
        const adj = graph[curr];
        for (let i = 0; i < graph.length; i++) {
            // If we don't have a link then we don't need to move forward
            // Also if we have already seen then we don't need to move forward
            if (adj[i] === 0 || seen[i] === true) {
                continue;
            }

            // If we haven't yet seen this new vertex, we need to add it to our queue
            seen[i] = true;
            prev[i] = curr;
            q.push(i);
        }
        // We also need to set the current one as seen
        seen[curr] = true;
    } while (q.length);

    // Now we've got all the nodes until we reached our needle vertex
    // We need to go back from the needle using the prev array
    let curr = needle;
    // Also the array that we need to output
    const out = [];

    // If the prev value for the needle is -1, it means the needle wasn't found
    if (prev[curr] === -1) {
        return null;
    }

    while (prev[curr] !== -1) {
        // When we have no previous, we have -1 already set, so we can compare with it
        // And find the source node, or deduce that there is no link to the needle
        // In the case that the out array is returned as empty
        out.push(curr); // Or we can just use unshift here so we don't have to reverse
        curr = prev[curr];
    }

    // Since prev is -1 at source index, we need to add it manually to the reverse
    // of the above list because we want from source to needle but we have needle to source
    return [source].concat(out.reverse());


    // // Since there's as many rows as there are columns we can use the length
    // // And we also need a queue to hold every node we come across
    // const q = [source];
    // const path = [];
    // // Now we need to go from source until we find the needle
    // while (q[q.length - 1] !== needle || q.length === 0) {
    //     const curr = q.shift() as number;
    //     path.push(curr);
    //     for (let i = 0; i < graph.length; i++) {
    //         if (i === source) {
    //             // We don't want to deal with anything in this case
    //             continue;
    //         }
            

    //         if (graph[curr][i] > 0) {
                
    //         }
    //     }
    // }
}
// Dijkstra's Shortest Path Algorithm: course solution

function hasUnvisited(seen: boolean[], dists: number[]): boolean {
    return seen.some((s, i) => !s && dists[i] < Infinity);
    // This will return true if any of the elements in seen returns a true
    // for the given condition
}

function getLowestUnvisited(seen: boolean[], dists: number[]): number {
    let idx = -1; 
    let lowestDistance = Infinity;

    for (let i = 0; i < seen.length; i++) {

        if (seen[i]) {
            continue;
        }

        if (dists[i] < lowestDistance) {
            lowestDistance = dists[i]; // I don't see the point in this statement
            idx = i;
        }
    }
    return idx;
}

export default function dijkstra_list(
    source: number,
    sink: number,
    arr: WeightedAdjacencyList): number[] {

    const seen = new Array(arr.length).fill(false);
    const dists = new Array(arr.length).fill(Infinity);
    const prev = new Array(arr.length).fill(-1);
    dists[source] = 0;

    while (hasUnvisited(seen, dists)) {
        // Apparently we need a function to get the lowest thing in the adjacency list
        // In my implementation I did this last, since we already know the lowest
        // in the first iteration is just source. But whatever
        const curr = getLowestUnvisited(seen, dists);
        seen[curr] = true;

        const adj = arr[curr];
        for (let i = 0; i < adj.length; i++) {
            const edge = adj[i];
            if (seen[edge.to]) {
                continue;
            }

            const dist = dists[curr] + edge.weight;
            if (dist < dists[edge.to]) {
                dists[edge.to] = dist;
                prev[edge.to] = curr;
            }
        }
    } 

    const out: number[] = [];
    let curr = sink;

    while (prev[curr] !== -1) {
        out.push(curr);
        curr = prev[curr];
    }

    out.push(source);
    return out.reverse();
}
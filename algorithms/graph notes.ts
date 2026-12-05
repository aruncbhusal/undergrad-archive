/* A graph is a bunch od nodes with connection to each other
Some terminology:
* A vertex is a node/point on the graph
* An edge is the connection between these vertices
* A cyclic graph is where we can traverse from NodeA back to NodeA
* An acyclic graph is where we can't
* Directed graph is assymetric i.e. the edges have specified direction
* from one node to another, but undirected graphs can have edges to both
* Connected graph is where each node can be used to traverse any other */

/* There are two ways to represent a graph:
1. Adjacency list: 
We maintain a list of tuples/objects with a node, and a weight associated
We check in this list to see if we have a connection to some node from a node
If there is a connection, then we can traverse

2. Adjacency matrix:
We use a square matrix with all nodes on eac axis, and the [m][n]th item in the matrix
corresponds to the weight of the edge from node M to N
This is very space demanding as we need O(n^2) space for all nodes n*/

/* Traversing a graph:
Since a tree is also a graph, traversing it is similar
In a DFS, we use a stack to keep track of all the nodes we visit
We also keep a seen matrix that will help us avoid adding the same node to stack twice

In a BFS, we use a queue similar to that in a tree
We enqueue new nodes if we find an edge from that node to others, and pop it off
Then we can simply continue this until either there's no nodes to see
Or when the queue becomes empty, which is possible in a disjoint graph
Disjoint graph is where a node/group of nodes has no connection to another*/
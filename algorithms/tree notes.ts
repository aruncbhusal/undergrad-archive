/* Tree
* Start from a single point which has children and those children have other children
* Examples of tree: File Structure, The DOM, also important aspect of compilers
* Root is the start point of the tree which has children
* A tree can have 0 or more children, if only 2 children per parent, Binary Tree
* Number of children in a tree is called branching factor
* Height of the tree is the distance from root to the most child node
* A perfectly balanced tree has the same height for each of its children */

/* Tree components:
* A node in a tree has some value, and an array of references to its children
* We traverse a tree using recursion
*/

/* Tree Traversal (Binary Tree)
* There are mainly three ways of traversing a tree: 
1. Pre Order Traversal
* visitNode -> recurseLeft -> recurseRight
* The parent is visited first, then its children.
* 
2. Post Order Traversal
* recurseLeft -> recurseRight -> visitNode
* The left and right children are visited first, then the parent
* This means the root node will be visited last
* 
3. In Order Trvaversal
* recurseLeft -> visitNode -> recurseRight
* The left node first, then parent, then right node
* This becomes ambiguous in a general tree because
* we don't know when to visit the parent node, but easy in Binary Tree
* 
* The implementations are in the source codes for each. This is just notes. */

/* DFS(Depth First Search) and BFS(Breadth First Search) 
* In inorder traversal, we first go deepest into the left child, and then we go back up
* This kind of traversal is called Depth First Search/Traversal
* Breadth First is when we go visit all the nodes at one level then move down a level*/

/* We actually don't need recursion for it
* While making DFS traversals, we can just use a stack instead
* We visit each node, add to the stack, then add its children to the stack and visit them
* and when there's no more to be added, we pop it off
* We do this until all the nodes have been popped from the stack 
* 
* A BFS is basically the opposite of DFS so we use a queue instead of a stack
* We first queue the first node, then all its children, afer that is done we pop it off
* Then we do the same for all its children, until we reach the end of the tree */
/* Binary Search Tree(BST)
* Binary Tree is a tree in which each node can have a maximum of two children
* A BST is a Binary Tree that is ordered in a specific way
* In a BST, any node to the left branch of a node is smaller than it or equal
* And any node to the right branch of it is greater than it
* It sounds similar to a quick sort based how we sort around the pivot*/

/* BST is used for Quick Find, because it is easier to insert something to its place
compared to a normal array, but it is also faster to find the item using
Binary Search Algorithm in the tree, without having to keep track of lo and hi */

/* Search/Find in BST:
* We start from the root node and compare the value to it, return if equal
* If smaller, we go to the left, and if larger we go to the right
* We recurse until we find a null node in which case the search didn't find item 
* The time complexity of BST is dependent on the height of the tree
* For a fully balanced tree, the time is O(logn) but it could be O(n) in worst case
* There are many ways to balance a tree but the most popular are AVL and Red Black
* Fun Fact: Red Black Trees are called that because in the past, printers were able
* to print red and black colors very well, but struggled in other colors very much */

/* Insert in BST: 
* It is relatively simple in that it follows the same way as the find process
* We simply recurse until we find the null node where we have to insert the node
* But we need to check for it using the parent, because we need the parent reference
* in order to place the node reference correctly */

/* Deletion in BST:
* It is a much harder problem to tackle compared to just finding/inserting
* We can have multiple cases while trying to delete a node in a BST
* Case-I: Node with no child
* In this case we can simply remove it with no reprecussions
* 
* Case-II: Node with one child
* Similar to a linked list deletion,we can just point from the parent node
* To the lone child of the node to be deleted, and it would be solved
* 
* Case-III: Node with two children
* In this case, we cannot simply remove the node, becase one of its children
* would become an orphan and lose their reference.
* We would need to bring it back to either Case I or II.
* For that, we can get some other node to replace the node to be deleted
* This node must be on one of the branches of the node to be deleted
* There are two ways we can achieve this:
* 1. Replace with largest node from left side
* 2. Replace with smallest node from right side
* In both of these methods, the tree would still be perfectly valid
* We choose one or the other by keeping track of the node height
* And removing from the node that has more height, to balance the node*/

/* A BST has a strong ordering
Because of that, on traversing it in a In Order way, we can get a sorted list */
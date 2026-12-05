/* Heap/Priority Queue: A Fun Data Structure
* It is a tree with weak ordering, which means it has a loose condition
* The condition is that the parent must be smaller(for a minHeap) or
* larger(for a maxHeap) for it to be valid. The child can be anywhere
* But it just must be smaller/larger than its parent
* 
* A nice characteristic of a Heap is that we insert items from Left->Right
* Which means we can just traverse like a Breadth First Search
* But since we are using weak ordering, we might not get a sorted list
* 
* To access an element in a heap we can just peek at its position
* And since we insert it in that specific order, we don't need to use nodes
* Since node traversal requires recursion and we don't want to do that
* So instead we will be using an array, inserting to the end of the array
* 
* After each insertion, we need to make sure the heap is in a valid state
* So we insert to the end, compare with its parent, and bubble up in case
* our heap has an invalid state. eg. In a minHeap if we insert 2 with 20 parent
* Then we need to swap the parent with the child to maintain the minHeap 
* 
* For deletion, we can't just delete and set one child as its substitute
* Because of weak ordering, but we can put the last member of the heap in its place
* Then bubble it down to its children(smaller of its children in case of minHeap)
* Until the heap becomes valid again
* 
* The relationship between parent and child nodes in a heap is simple
* Index of parent = (index of child - 1)/2 round down to make sure left and right
* children both point to the same parent
* Similarly, Index of child = 2* index of parent + 1 for left and +2 for right
* This makes it fairly simple to implement it in an array form
* Since we already have a dynamic array in JS/TS, we can just use it instead of
* having to increase size of array each time we want to insert, or shrink on delete*/

/* I will not be looking at the implementation and will try to implement myself first
But if in case I fail, I will resort to the course, but so far I have only looked at
how it works and now how it is implemented */


export default class MinHeap {
    public length: number;
    private heap: number[];
    

    constructor() {
        this.length = 0;
        this.heap = [];
    }

    insert(value: number): void {
        // Just simply insert to the end first
        let curIdx = this.length;
        this.heap.push(value);

        // Now to bubble it up to its parent
        while (curIdx > 0) {
            // Idk if this is how it is implemented in the course but I find
            // it's hard to visualize loop ending when reaching the top
            let parentIdx = Math.floor((curIdx - 1) / 2);
            if (this.heap[curIdx] > this.heap[parentIdx]) {
                break;
            }

            
            const temp = this.heap[parentIdx];
            this.heap[parentIdx] = this.heap[curIdx];
            this.heap[curIdx] = temp;
            
            curIdx = parentIdx;
        }
        // Must increase the length
        this.length++;
}
    delete(): number {
        // In case of an empty heap, nothing to return right?
        if (!this.length) {
            return -1; // Nothing exists
        }

        // If something exists, we can delete it so let's reduce the length
        this.length--;

        // For this we will need to bring the last one to the front
        // Because we are trying to delete the first one in the heap
        // Also since this is a Priority Queue, first one takes priority obv
        // So let's save the first one and bring the other to the first

        // We could also swap and then return by popping but I'll save a LOC
        const deleted = this.heap[0];
        this.heap[0] = this.heap.pop() as number; // God why typescript whyyyy
        // Instead I could just assign it to length-1 then pop but meh

        
        // Now to bubble it down
        let curIdx = 0;
        while (curIdx < this.length) {
            // Same condition, I probably will rewrite this thing as minHeap b
            // After watching the course solution, but for now this is fine
            const leftChildIdx = 2 * curIdx + 1;
            const rightChildIdx = 2 * curIdx + 2;
            
            // If left index is unavailable, we can simply terminate the loop
            if (leftChildIdx >= this.length) {
                return deleted;
            }

            // Now we will only reach here if left exists, now we should compare
            // Left and right, to choose where we must go
            if (rightChildIdx < this.length && this.heap[rightChildIdx] < this.heap[leftChildIdx]) {
                // On trying to debug, the only problem was that I put > instead of <
                // when comparing left and right child, I must have guessed it easily
                // But I guess I'm just ultra stupid
                const temp = this.heap[rightChildIdx];
                this.heap[rightChildIdx] = this.heap[curIdx];
                this.heap[curIdx] = temp;
                curIdx = rightChildIdx;
            } else {
                // This means either right doesn't exist, or left must be smaller/equal
                // So we can now swap with left
                const temp = this.heap[leftChildIdx];
                this.heap[leftChildIdx] = this.heap[curIdx];
                this.heap[curIdx] = temp;
                curIdx = leftChildIdx;
            }

        }
        // Finally return the deleted value
        return deleted;
    }

    display(): void {
    let checkpoint = 0;
    for (let i = 0; i < this.heap.length; i++) {
        process.stdout.write(`${this.heap[i]} `);
        if (i === checkpoint) {
            console.log('\n');
            checkpoint = checkpoint*2 + 2;
        }
    }
        console.log('\n');
}
}
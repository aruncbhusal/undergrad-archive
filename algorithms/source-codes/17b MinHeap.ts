/* In this file I will implement it the way it was done in the course */

/* Running Time: log(N) for both operations because heap is almost always
perfectly balanced, the height difference is never more than 1 */


export default class MinHeap {
    public length: number;
    private data: number[];
    

    constructor() {
        this.length = 0;
        this.data = [];
    }

    insert(value: number): void {
        // After all the functions below, this becomes a two line function
        this.data[this.length] = value;
        // I didn't know we could do this instead of doing a push. Cool
        this.heapifyUp(this.length++);
        // We could break the incrementation of this.length into two lines but looks cool
}
    delete(): number {
        // This is a bit more tricky because we need to take care of conditions here
        // What if we're trying to delete from an empty heap?
        if (this.length === 0) {
            return -1;
        }

        // Now let's bring out the thing we want to remove, i.e. the first element
        const out = this.data[0];
        // Then now if we have more than 0, we need to make sure length is decremented
        this.length--;
        // Since we don't need to heapify down if we only have one member, let's address that
        if (this.length === 0) {
            this.data = [];
            return out;
        }

        // We also need to bring the last element to the front
        // (Notice we're not deleting the element, just decrementing until where we can access)
        this.data[0] = this.data[this.length];
        this.heapifyDown(0);

        return out;
    }

/* Off the bat, the first difference is that he modularized the code into methods
These methods will be used for different stuff to abstract the logic inside the
actual functions so let's do that now */
    
    private heapifyDown(idx: number): void {
        const lIdx = this.leftChild(idx);
        const rIdx = this.rightChild(idx);
        
        if (lIdx >= this.length) {
            // In the course implementation, a 'idx >= this.length' check is also
            // present inside this if in an OR format, but I think that is redundant
            // If idx >= this.length then obviously lIdx >= this.length
            return;
        }

        const lV = this.data[lIdx];
        const rV = this.data[rIdx];
        const v = this.data[idx];

        if (lV > rV && v > rV) {
            // If thr right value is smaller than both our value and left value
            // We need to heapify the right child upwards
            // Let's swap our current index with the right child first
            this.data[idx] = rV;
            this.data[rIdx] = v;
            this.heapifyDown(rIdx);
        } else if (lV < rV && v > lV) {
            // Similar thing here for the left one
            // I actually avoided doing this because it felt longer, but looks like
            // it was a plausible way as well.
            this.data[idx] = lV;
            this.data[lIdx] = v;
            this.heapifyDown(lIdx);
        }
    }
    
    private heapifyUp(idx: number): void {
        // In his method it is done recursively, which makes sense
        // But in my implementation, I did it iteratively instead

        // Anyway the base case is when it reaches the root of the heap
        if (idx === 0) {
            return;
        }

        // Else we need to look up its parent and compare with it
        const p = this.parent(idx);
        const parentV = this.data[p];

        if (parentV > this.data[idx]) {
            // This is when we have to swap them
            this.data[p] = this.data[idx];
            this.data[idx] = parentV;
            
            // And now we recurse with parent as current index
            this.heapifyUp(p);
        }
    }
    
    private parent(idx: number): number {
        return Math.floor((idx - 1) / 2);
    }

    private leftChild(idx: number): number {
        return idx * 2 + 1;
    }
    private rightChild(idx: number): number {
        return idx * 2 + 2;
    }



}
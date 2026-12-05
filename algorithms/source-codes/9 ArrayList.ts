/* Arrays vs Linked Lists 
* For an array, the memory is allocated at once and we use what we use
* The rest of the memory is wasted for that time
* While for a linked list, we only create new nodes if we have values
* So it is a lot more efficient in memory, and depending on what pointers
* we use, it also offers constant time stack/queue operations
* But traversing a linked list has a linear complexity, but we don't have
* that issue with array, we can find any index element in an array in O(1)*/

/* Ring Buffer was not included in the src folder so I didn't implement it
But here's how it works:
* Is a buffer with a fixed size
* has head and tail that act as start and end of the list
* once tail reaches end it goes back to start of buffer, same with head 
* if head and tail overlap during insert, means buffer full so larger create
* if overlap during remove, means list empty, don't let remove if already overlap*/

/* A JavaScript Array const a = [] is an ArrayList
We can test it empirically by checking how much time it takes for diff operations
In the course we could see that as we increased number of elements in the structure
The push/pop and get operations were O(1) but shift/unshift was O(n)
which is the expected behavior of an ArrayList.*/

export default class ArrayList<T> {
    public length: number;
    // The following code and constructor was brought from ChatGPT as I had no idea
    public data: T[];
    public capacity: number;

    constructor(capacity: number) {
        this.length = 0;
        this.capacity = capacity;
        // There was no argument in interface, had to add one myself acc to test suite
        this.data = new Array<T>(this.capacity);
    }

    prepend(item: T): void {
        // Why do we even have this when it's basically insertAt(item,0)
        this.insertAt(item, 0);
}
    insertAt(item: T, idx: number): void {
        // Very redundant but I'm not writing a new method just for this

        // I have been getting issues, maybe I should put test cases?
        // PS: This wasn't the source of the error
        if (idx > this.length || idx < 0) {
            // Index out of bounds, I could append if > but I'll return instead
            return;
        }

        if (this.length >= this.capacity) {
            this.capacity *= 2;
            const newArray = new Array<T>(this.capacity);
            for (let i = 0; i < this.length; i++) {
                newArray[i] = this.data[i];
            }
            this.data = newArray;
        }
        for (let i = this.length; i > idx; i--) {
            // Apparently I put i++ instead of i-- that took me 2 hours to find
            this.data[i] = this.data[i - 1];
        }
        this.length++;
        this.data[idx] = item;
}
    append(item: T): void {
        if (this.length >= this.capacity) {
        // Now if length=capacity we should extend the list, maybe double it?
        this.capacity *= 2;
        const newArray = new Array<T>(this.capacity);
        for (let i = 0; i < this.length; i++) {
            newArray[i] = this.data[i];
        }
        this.data = newArray;
        }
        // Recursion wasn't taught yet, an alternative could be to put this block
        // inside the if, and first grow before appending, but hey both work

        this.data[this.length] = item;
        this.length++;
        return;
}
    remove(item: T): T | undefined {
        // Just linear search here
        for (let i = 0; i < this.length; i++) {
            if (this.data[i] === item) {
                const removedItem = this.removeAt(i);
                // Why write redundant code when you can delegate
                return removedItem;
            }
        }
        // Not found, return nothing
        return undefined;
}
    get(idx: number): T | undefined {
        if (idx < this.length && idx >= 0) { // To return first element, idx=0 and length>0
            return this.data[idx];
        }
        // The index to access doesn't exist
        return undefined;
}
    removeAt(idx: number): T | undefined {
        if (idx < 0 || idx >= this.length) {
            //Can't remove, index out of bounds
            return undefined;
        }

        if (this.length < this.capacity / 3 && this.capacity >=6) {
            // I didn't have the && condition and so the code failed
            // After once I reached capacity = 0 it couldn't grow anymore
            this.capacity  = Math.floor(this.capacity/2);
            const newArray = new Array<T>(this.capacity);
            for (let i = 0; i < this.length; i++) {
                newArray[i] = this.data[i];
            }
            this.data = newArray;
        }
        // Why am I even doing this. How much memory efficiency do I even need

        const dataToReturn = this.data[idx];

        for (let i = idx; i < this.length-1; i++) {
            this.data[i] = this.data[i + 1];
        }
        this.length--;

        return dataToReturn;
}
}
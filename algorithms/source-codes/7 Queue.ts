/* Queue: A simple First In First Out Data Structure
We implement this using a node based structure like linked list
For this one I did look up the course implementation before I began
But hopefully by the end of all this that will be the only time
I will have looked that up

Operations in a queue are all constant time */

// In my LinkedList implementations I created a node class
// But I saw in the course that there was a better way to do it
type Node<T> = {
    value: T,
    next?: Node<T>,
    // Apparently ?: is something Typescript added that allows undefined
}

export default class Queue<T> {
    public length: number;
    
    private head?: Node<T>;
    private tail?: Node<T>;
    

    constructor() {
        this.head = this.tail = undefined;
        // Didn't know this was possible as well
        this.length = 0;
    }

    enqueue(item: T): void {
        const newNode = { value: item } as Node<T>;
        // I didn't know we could define a variable like this either
        // This is basically how to define a struct in C

        this.length++;

        if (!this.tail) {
            this.head = this.tail = newNode;
            return;
        }

        this.tail.next = newNode;
        this.tail = newNode;
}
    deque(): T | undefined {
        if (!this.head) {
            return undefined;
        }

        this.length--;

        const head = this.head;
        this.head = this.head.next;

        if (!this.head) {
            this.tail = undefined;
        }

        // If it were C we should have freed the head node here

        return head.value;
}
    peek(): T | undefined {
        return this.head?.value;
}
}
/* Stack: Last In First Out Data Structure
This only has a single point of entry/exit
Also a constant time structure, implemented with nodes */

// This time I'm doing this without the help of the course
type Node<T> = {
    value: T,
    prev?: Node<T>,
}

export default class Stack<T> {
    public length: number;
    private head?: Node<T>;
    
    constructor() {
        this.length = 0;
        this.head = undefined;
    }

    push(item: T): void {
        const newNode = { value: item } as Node<T>;

        this.length++;

        newNode.prev = this.head;
        this.head = newNode;

}
    pop(): T | undefined {
        if (!this.head) {
            return undefined;
        }

        this.length--;
        
        const head = this.head;
        this.head = this.head.prev;

        return head.value;
}
    peek(): T | undefined {
        return this.head?.value;
}
}
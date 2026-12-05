/* What's wrong with Arrays?
* Insertion can't be done (natively at least)
* Deletion can't be done
* The array can't grow */

/* Linked Lists: Node based 
* Each element in a linked list is called a node, which is a container
* It contains a vlaue, and a reference(link) to the next node, and prev node
* To get to a specific node, we go from first and next next until we find
* This makes it possible to insert/delete elements with auto resize 
* A linked list has a head and a tail (for doubly linked list) */


    class Node<T> {
    public value: T;
        public next: Node<T> | null;
        
        constructor(value: T) {
            this.value = value;
            this.next = null;
        }
    }

export default class SinglyLinkedList<T> {
    public length: number;
    public head: Node<T> | null;
    

    constructor() {
        this.length = 0;
        this.head = null;
    }

    // Apparently we cannot create a class inside another class in TS
    // At least the way I wanted to implement it

    prepend(item: T): void {
        const newNode = new Node(item);

        if (this.length === 0) {
            this.head = newNode;
        } else {
            newNode.next = this.head;
            this.head = newNode;
        }
        this.length++;
}
    insertAt(item: T, idx: number): void {
        const newNode = new Node(item);
        let currentNode = this.head;
        if (idx === 0) {
            this.prepend(item);
            return undefined;
        }
        if (idx >= this.length) {
            this.append(item);
            return undefined;
        }
        let pos = 0;
        while (currentNode && pos<idx-1) {
            currentNode = currentNode.next;
            pos++;
        }
        newNode.next = currentNode!.next;
        currentNode!.next = newNode;
        this.length++;
}
    append(item: T): void {
                const newNode = new Node(item);

        if (this.length === 0) {
            this.head = newNode;
        } else {
            let currentNode = this.head;
            while (currentNode && currentNode.next) {
                // Using both these conditions make sure TS knows that
                // we are not trying to access a null node
                // Alternatively, we can use null assertion operator(!)
                // Or chaining (?) to assert it is not null, or check resp.
                currentNode = currentNode.next;
            }
            currentNode!.next = newNode;
        }
        this.length++;
}
    remove(item: T): T | undefined {
        if (!this.head) {
            // Empty list, can't remove
            return undefined;
        }
        if (this.head.value === item) {
            const temp = this.head.value;
            this.head = this.head.next;
            this.length--;
            return temp;
        }
        let currentNode = this.head;
        while (currentNode && currentNode.next) {
            const nextNode = currentNode.next;
            if (nextNode.value === item) {
                currentNode.next = nextNode.next;
                this.length--;
                return nextNode.value;
            }
            currentNode = nextNode;
        }
        // Nothing to remove, not found in entire list
        return undefined;

}
    get(idx: number): T | undefined {
        if (idx < 0) {
            // Negative indices not allowed
            return undefined;
        }
        let pos = 0;
        let currentNode = this.head;
        while (currentNode && pos<idx) {
            currentNode = currentNode.next;
            pos++;
        }
        if (currentNode) {
            return currentNode.value;

        }
        // Terminated before reaching specified index
        return undefined;
}
    removeAt(idx: number): T | undefined {
        let pos = 0;
        let currentNode = this.head;
        while (currentNode && pos<idx-1) {
            currentNode = currentNode.next;
            pos++;
        }
        if (idx === 0 && this.head) {
            const nodeToDelete = this.head;
            this.head = this.head.next;
            this.length--;
            return nodeToDelete.value;
        }
        if (currentNode && currentNode.next) {
            const nodeToDelete = currentNode.next;
            currentNode.next = nodeToDelete.next;
            this.length--;
            return nodeToDelete.value;
        }
        // Terminated before reaching specified index
        return undefined;
}
}
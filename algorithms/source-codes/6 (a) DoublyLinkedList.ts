/* I don't think the course has implementation for any Linked List so
I'll have to jnust do it myself. I'll copy the singly linked list code
And then adjust it to match the doubly linked list specification */

class Node<T> {
public value: T;
    public next: Node<T> | null;
    public prev: Node<T> | null;
    
    constructor(value: T) {
        this.value = value;
        this.next = null;
        this.prev = null;
    }
}

export default class DoublyLinkedList<T> {
    public length: number;

    
    public head: Node<T> | null;
    public tail: Node<T> | null;
    

    constructor() {
        this.length = 0;
        this.head = null;
        this.tail = null;
    }

    prepend(item: T): void {
        const newNode = new Node(item);

        if (this.length === 0) {
            this.head = newNode;
            this.tail = newNode;
        } else {
            newNode.next = this.head;
            this.head!.prev = newNode;
            this.head = newNode;
        }
        this.length++;
}
    insertAt(item: T, idx: number): void {
        if (idx < 0) {
            // Negative indices not allowed
            return undefined;
        }
        if (idx === 0) {
            this.prepend(item);
            return undefined;
        }
        if (idx >= this.length) {
            this.append(item);
            return undefined;
        }
        const newNode = new Node(item);
        let pos;
        let currentNode;
        if (idx < Math.ceil(this.length / 2)) {
            currentNode = this.head;
            pos = 0;
            while (currentNode && pos<idx) {
                currentNode = currentNode.next;
                pos++;
            }
        } else {
            currentNode = this.tail;
            pos = this.length - 1;
            while (currentNode && pos > idx) {
                currentNode = currentNode.prev;
                pos--;
            }
        } 
        if (currentNode) {
            newNode.prev = currentNode.prev;
            currentNode.prev!.next = newNode;
            newNode.next = currentNode;
            currentNode.prev = newNode;
            this.length++;
        }

        // Failed to insert to given position
        return;
    }
    append(item: T): void {
        const newNode = new Node(item);

        if (this.length === 0) {
            this.head = newNode;
            this.tail = newNode;
        } else {
            newNode.prev = this.tail;
            this.tail!.next = newNode;
            this.tail = newNode;
        }
        this.length++;
}
    remove(item: T): T | undefined {
        if (!this.head) {
            // Empty list, can't remove
            return undefined;
        }

        let currentNode: Node<T> | null = this.head;
        while (currentNode) {
            if (currentNode.value === item) {
                if (currentNode.prev) {
                    currentNode.prev.next = currentNode.next;
                } else {
                    this.head = currentNode.next;
                }
                if (currentNode.next) {
                    currentNode.next.prev = currentNode.prev;
                } else {
                    this.tail = currentNode.prev;
                }
                this.length--;
                return currentNode.value;
            }
            currentNode = currentNode.next;
        }
        // Nothing to remove, not found in entire list
        return undefined;
}
    get(idx: number): T | undefined {
        if (idx < 0) {
            // Negative indices not allowed
            return undefined;
        }
        let pos;
        let currentNode;
        if (idx < Math.ceil(this.length / 2)) {
            currentNode = this.head;
            pos = 0;
            while (currentNode && pos<idx) {
                currentNode = currentNode.next;
                pos++;
            }
        } else {
            currentNode = this.tail;
            pos = this.length - 1;
            while (currentNode && pos > idx) {
                currentNode = currentNode.prev;
                pos--;
            }
        }
        if (currentNode) {
            return currentNode.value;
        }
        // Terminated before reaching specified index
        return undefined;
}
    removeAt(idx: number): T | undefined {
        if (idx < 0) {
            // Negative indices not allowed
            return undefined;
        }
        let pos;
        let currentNode;
        if (idx < Math.ceil(this.length / 2)) {
            currentNode = this.head;
            pos = 0;
            while (currentNode && pos<idx) {
                currentNode = currentNode.next;
                pos++;
            }
        } else {
            currentNode = this.tail;
            pos = this.length - 1;
            while (currentNode && pos > idx) {
                currentNode = currentNode.prev;
                pos--;
            }
        }
        if (currentNode) {
            if (currentNode.prev) {
                currentNode.prev.next = currentNode.next;
            } else {
                this.head = currentNode.next;
            }
            if (currentNode.next) {
                currentNode.next.prev = currentNode.prev;
            } else {
                this.tail = currentNode.prev;
            }
            this.length--;
            return currentNode.value;
        } 
        // Node not found, return without deletion
        return undefined;
}
}
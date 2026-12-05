// Totally and fully course solution, just did alongside

// Since this is a node based structure, we need to defined a doubly linked node
type Node<T> = {
    value: T,
    next?: Node<T>,
    prev?: Node<T>
}

function createNode<V>(value: V): Node<V> {
    return {value};
}

export default class LRU<K, V> {
    private length: number;
    private head?: Node<V>;
    private tail?: Node<V>;
    private lookup: Map<K, Node<V>>;
    // We also need to be able to find the key for a given node to evict
    private reverseLookup: Map<Node<V>, K>;

    constructor(private capacity: number = 10) {
        this.length = 0;
        this.head = this.tail = undefined;
        this.lookup = new Map<K, Node<V>>();
        this.reverseLookup = new Map<Node<V>, K>();
    }

    update(key: K, value: V): void {
        
        // If doesn't exist - Insert
        let node = this.lookup.get(key);

        if (!node) {
            node = createNode(value);
            this.length++;
            this.prepend(node);
            this.trimCache();

            this.lookup.set(key, node);
            this.reverseLookup.set(node, key);
        } else {
            // if it does exist, then we go an opearation similar to get
            this.detach(node);
            this.prepend(node);
            node.value = value;

        }
        // - check capacity and if over then evict the LRU node
        // - Add to the front of the list with the key and the value

        // Move from current to front position
        // Update the value
}
    get(key: K): V | undefined {
        
        // If exists
        //  - move the node to the front
        const node = this.lookup.get(key);

        if (!node) {
            return undefined;
        }

        this.detach(node);
        this.prepend(node);

        // return the value or undefined if not exist
        return node.value;
    }
    
    private detach(node: Node<V>) {
        if (node.prev) {
            node.prev.next = node.next;
        }
        if (node.next) {
            node.next.prev = node.prev;
        }
        
        // if this node is  the head then it means we need to point our head to next
        if (node === this.head) {
            this.head = this.head.next;
        }
        if (node === this.tail) {
            this.tail = this.tail.prev;
        }
        node.next = node.prev = undefined;

    }

    private prepend(node: Node<V>) {
        if (!this.head) {
            this.head = this.tail = node;
            return;
        }

        node.next = this.head;
        this.head.prev = node;
        this.head = node;
    }

    private trimCache(): void {
        if (this.length <= this.capacity) {
            return;
        }
        const tail = this.tail as Node<V>;
        this.detach(this.tail as Node<V>);

        const key = this.reverseLookup.get(tail) as K;
        this.lookup.delete(key);
        this.reverseLookup.delete(tail);
        this.length--;
    }
 }
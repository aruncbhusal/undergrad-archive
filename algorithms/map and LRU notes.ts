/* Map
It is a data structure that offers O(1) time complecity for retrieval
Also called a hash map, it contains buckets where data is stored in key-value pairs
Load factor is the ratio of total items to store and the total available storage
Key is something used to map/look up a value, collision is when two keys map
to the same bucket.
A hash function converts a stirng/number to a number which is then modulo divided
i.e. remainder from its division by the storage capacity to get the index of the bucket
where the key value pair is to be stored. This key can later be rehashed to find the value
Even an ideal uniform hash function has a 1/capacity chance of collision so we use
methods to mitigate that, like linear/exponential backoff or storing collided ones
in the same bucket in a linked list fashion */

// When the load factor becomes higher than 0.7 the entire hash map is copied into
// a larger one with more storage to accomodate more possible entries

/* LRU - Least Recently Used
A cache can be implemented as a node based structure (a doubly linked list)
in LRU, once we access a node, it it removed from its current position
and placed in the front. If we don't need a node anymore, we remove the LRU node
which is at the tail pointer of the list
But one thing here is that traversal in a linked list is linear time
We can make it constant time by using a Hash Map with key value pairs being
the key and a single node container */
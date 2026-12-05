/* Trie or digital tree, name came from Re'trie'val tree, aka prefix tree
An example of a trie is the autocomplete feature, with constant time lookup

When we're implementing a autocomplete/caching mechanism we use tries
The initial node contains 26 children(for each letter in the alphabet)
These 26 children are all nodes in themselves, which have children similarly
When deciding what to suggest, we go to the node containing the letter that
was just typed, and look at the fisrt word in a preferred order
The order may be alphabetical, or by usage frequency.

When the final letter in the word is entered, we can either:
- have a 27th child that contains a character eg * that means it is a word
- have a boolean associated with each node, that is true when we reach it

We can insert/remove words by just traversing down/up respectively & putting values*/

type cNode = {
    character: string;
    isWord: boolean;
    children: (cNode | null)[];
}

export default class Trie {
    private head: cNode;

    

    constructor() {
        this.head = {
            character: '',
            isWord : false,
            children: new Array<cNode | null>(26),
        }
    }
    
    // let's create a function to create a new node as well, same as the constructor
    private createNode(): cNode {
        return {
            character: '',
            isWord : false,
            children: new Array<cNode | null>(26),
        }
    }

    insert(item: string): void {
        item = item.toLowerCase();
        // Let's see if we can do this iteratively first
        let curr = this.head as cNode;

        for (let i = 0; i < item.length; i++) {
            // Let's first consider a case in which the character does not exist
            // Since we're working with alphabets, we can use ASCII codes for indexing
            const idx = this.indexOf(item[i]);
            if (!curr.children[idx]) {
                // This will check everything starting from the head node
                // If there exists no such child, we must first create a node, append it
                // and add a reference to this node
                const newNode = this.createNode();
                newNode.character = 'abcdefghijklmnopqrstuvwxyz'[idx];
                // Now let's add a reference from the current node
                curr.children[idx] = newNode;
            }

            // For the next iteration, we will be going from this as the current node
            curr = curr.children[idx] as cNode;
        }
        // After the whole string has been added, this last node will have the boolean true
        curr.isWord = true;
}
    delete(item: string): void {
        // This one we'll need to do recursively, well kind of

        // I want to use a bit of a trick here
        // I'll keep setting checkpoints whenever a word is found or it has other children
        // In both cases we will need to keep the nodes up until that point
        // Once we cross that point we can start deleting
        let checkpoint = this.head;
        let wordCheckpoint = 0; // This keeps track of index of letter where we checkpoint
        let curr: cNode | null = this.head;
        for (let i = 0; i < item.length; i++) {
            if (!curr) {
                // The word wasn't found, so can't be removed
                return;
            }

            const idx = this.indexOf(item[i]);
            // We need to set a checkpoint if either this is a word
            // or if it has some branch other than this word
            // we don't want to delete this node
            for (let j = 0; j < 26; j++) {
                if (j === idx) {
                    // Skip the branch that contains next word of the word to be deleted  
                    continue;
                }

                if (curr.children[j]) {
                    // We don't want to delete a node with branches for words other than current
                    // So we set a checkpoint here
                    checkpoint = curr;
                    wordCheckpoint = i-1; // Because the first node is an empty node 
                    break;
                }

                // Now finally if we reached the end of the loop without any other children
                // It means we are safe to move to next step of deletion
            }

            // We also don't want to delete if our word contains a substring that is also a word
            if (curr.isWord) {
                checkpoint = curr;
                wordCheckpoint = i-1;
            }


            // Now that checkpointing is done, we can move towards the next node
            curr = curr.children[idx];
        }

        // Now we're in the final node, and we will only delete if this doesn't have any children
        // We can safely set isWord to false for this node now that the word is to be deleted
        if (curr) {
            curr.isWord = false;
            let hasChildren = false;
            for (let i = 0; i < 26; i++) {
                if (curr.children[i] && i !== this.indexOf(item[wordCheckpoint])) {
                    hasChildren = true;
                }
            }
            
            // We can't delete if hasChildren is true
            if (!hasChildren) {
                //Start from checkpoint then orphan each moving forward
                this.removeChild(checkpoint, item, wordCheckpoint);
                // May as well have a separate function for the recursive deletion
            }
        }
    }
    
    private removeChild(node: cNode, word: string, idx: number): void {
        // Base case, we reach the penultimate node        
        const nextNode = node.children[this.indexOf(word[idx++ + 1])];
        if (!nextNode || idx >= word.length) {
            return;
        }
        //Recurse this now
        this.removeChild(nextNode, word, idx);
        // Now we remove the node starting from the second last
        node.children[this.indexOf(word[idx])] = null;
    }

    find(partial: string): string[] {
        // For this, we must traverse up until partial then return the first string
        // We will do this alphabetically as no other metric comes to mind
        partial = partial.toLowerCase()
        let curr = this.head as cNode;
        for (let i = 0; i < partial.length; i++) {
            // What if the word doesn't even exist until then
            const idx = partial.charCodeAt(i) - 'a'.charCodeAt(0);
            if (!curr.children[idx]) {
                // The word doesn't exist, so we'll just return the string itself
                return partial.split('');
                // Idk if this is what the expected result is though
            }

            // Now if the node actually exists, we'll need to set the current to that one
            curr = curr.children[idx] as cNode;
        }

        // Now for the suggestion part
        // We are expected to provide a list of strings that can be suggested
        // The simplest way to do this is via a inorder traversal for all possible nodes
        
        // First let's set up the characters until now
        let suggestions: string[] = [];
        this.giveAllWords(curr, partial, suggestions);
        // do {
        //     // We will break out once a word is found
        //     // I don't know any other way to look for a-z than to iterate the array
        //     let i: number;
        //     for (i = 0; i < 26 && !curr.children[i]; i++) {
        //         // No need to do anything here, just find where it is not null
        //     }
        //     curr = curr.children[i] as cNode;
        //     if (curr) {
        //         suggestion += curr.character;
        //     }
        // } while (curr && !curr.isWord);

        // After all this, hopefully we find the nearest suggestion
        return suggestions;
    }

    private giveAllWords(cur: cNode, partial: string, words: string[]) {
        // We add words to the suggestions once isTrue is verified
        if(cur.isWord) {
            words.push(partial);
        }

        // The base case is when none of the child nodes are present anymore and
        // it keeps bubbling to the top

        for (let i = 0; i < 26; i++) {
            if (cur.children[i]) {
                this.giveAllWords(cur.children[i] as cNode, partial + 'abcdefghijklmnopqrstuvwxyz'[i], words);
            }
        }
        // Wow this was really simple to implement tbh, compared to what I thought it would be
    }

    private indexOf(ch: string | undefined): number {
        if (!ch) { return 26 };
        return ch.charCodeAt(0) - 'a'.charCodeAt(0);
    }
    
}
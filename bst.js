class Node {
    constructor(data, left = null, right = null) {
        this.data = data;
        this.left = left;
        this.right = right;
    }
}


export default class Tree {
    constructor(array) {
        this.root = this.buildTree(array);
    }

    buildTree(array) {
        if (array.length === 0) return null;

        const sortedArray = [...new Set(array)].sort((a, b) => a - b);
        
        const start = 0;
        const mid = Math.floor(sortedArray.length / 2);

        const rootNode = new Node(sortedArray[mid]);
        rootNode.left = this.buildTree(sortedArray.slice(start, mid));
        rootNode.right = this.buildTree(sortedArray.slice(mid + 1));

        return rootNode;

    }

    insert(value) {
        this.root = this.insertHelper(this.root, value);
    }
    insertHelper(node, value) {
        if (node === null) return new Node(value);
        if (value < node.data) {
            node.left = this.insertHelper(node.left, value);
        } else {
            node.right = this.insertHelper(node.right, value);
        }
        return node;
    }

    deleteItem(value) {
        if (!this.find(value)) {
            return;
        }
        return this.deleteHelper(this.root, value);
    }
    deleteHelper(node, value) {
        if (node === null) {
            return node;
        }
        if (value < node.data) {
            node.left = this.deleteHelper(node.left, value);
        } else if (value > node.data) {
            node.right = this.deleteHelper(node.right, value);
        } else {
            if (node.left === null) return node.right;
            if (node.right === null) return node.left;

            let succ = this.getSuccessor(node);
            node.data = succ.data;
            node.right = this.deleteHelper(node.right, succ.data);
        }
        return node;
    }

    getSuccessor(curr) {
        curr = curr.right;
        while (curr !== null && curr.left !== null) {
            curr = curr.left;
        }
        return curr;
    }

    find(value) {
        return this.findHelper(this.root, value);
    }
    findHelper(node, value) {
        if (node === null) {
            console.log("value not found");
            return null;
        }
        if (value === node.data) return node;
        if (value < node.data) {
            return this.findHelper(node.left, value);
        } else {
            return this.findHelper(node.right, value);
        }
    }

    
    levelOrderForEach(callback) {
        if (callback === null) {
            throw new Error("Callback is required!");
        }

        if (this.root === null) return;
        let queue = [this.root];

        while (queue.length > 0) {
            let current = queue.shift();
            callback(current);

            if (current.left !== null) queue.push(current.left);
            if (current.right !== null) queue.push(current.right);
        }
    }

    inOrderForEach(callback) {
        if (callback === null) {
            throw new Error("Callback is required!");
        }
        const traverse = (node) => {
            if (node === null) return;
            traverse(node.left);
            callback(node);
            traverse(node.right);
        };
        traverse(this.root);


    }

    preOrderForEach(callback) {
        if (callback === null) {
            throw new Error("Callback is required!");
        }
        const traverse = (node) => {
            if (node === null) return;
            callback(node);
            traverse(node.left);
            traverse(node.right);
        };
        traverse(this.root);
    }

    postOrderForEach(callback) {
        if (callback === null) {
            throw new Error("Callback is required!");
        }
        const traverse = (node) => {
            if (node === null) return;
            traverse(node.left);
            traverse(node.right);
            callback(node);
        };
        traverse(this.root);
    }


    height(value) {
        const node = this.find(value);
        if (!node) return null;
        return this.heightHelper(node);
    }
    heightHelper(node) {
        if (node === null) {
            return -1
        }
        const leftHeight = this.heightHelper(node.left);
        const rightHeight = this.heightHelper(node.right);
        return Math.max(leftHeight, rightHeight) + 1;
    }

    depth(value) {
        if (!this.find(value)) {
            return null;
        }
        return this.depthHelper(this.root, value);
    }
    depthHelper(node, value) {
        if (value === node.data) {
            return 0;
        }
        if (value < node.data) {
            return this.depthHelper(node.left, value) + 1;
        } else {
            return this.depthHelper(node.right, value) + 1;
        }
    }

    isBalanced() {
        const check = (node) => {
            if (node === null) return { balanced: true, height: 0};
            const left = check(node.left);
            const right = check(node.right);
            
            const balanced = left.balanced && right.balanced && Math.abs(left.height - right.height) <= 1;
            
            return {
                balanced: balanced,
                height: 1 + Math.max(left.height, right.height)
            };
        };
        return check(this.root).balanced;
    }

    rebalance() {
        let array=[]
        this.levelOrderForEach(node => {
            array.push(node.data);
        });
        this.root = this.buildTree(array);
        return this.root;

    }
}
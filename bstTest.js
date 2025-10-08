import Tree from "./bst.js";

const tree = new Tree([1, 2, 3, 4, 5, 6, 7, 8, 9]);


const prettyPrint = (node, prefix = '', isLeft = true) => {
    if (node === null) {
      return;
    }
    if (node.right !== null) {
      prettyPrint(node.right, `${prefix}${isLeft ? '│   ' : '    '}`, false);
    }
    console.log(`${prefix}${isLeft ? '└── ' : '┌── '}${node.data}`);
    if (node.left !== null) {
      prettyPrint(node.left, `${prefix}${isLeft ? '    ' : '│   '}`, true);
    }
  }; 

prettyPrint(tree.root);

tree.insert(10);
tree.deleteItem(5);
tree.deleteItem(6);

console.log(tree.find(7));
console.log(tree.height(8));
console.log(tree.depth(7));
console.log(tree.find(25));

tree.levelOrderForEach(node => console.log(node.data));
tree.inOrderForEach(node => console.log(node.data));
tree.preOrderForEach(node => console.log(node.data));
tree.postOrderForEach(node => console.log(node.data));


tree.insert(10);
tree.insert(11);
tree.insert(12);

tree.rebalance();

console.log(tree.isBalanced());

prettyPrint(tree.root);
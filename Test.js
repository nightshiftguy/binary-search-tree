import tree from "./Tree.js";

console.log("Create tree:")
let testTree = tree([1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324]);
testTree.prettyPrint()

console.log("Insert 2:")
testTree.insert(2);
testTree.prettyPrint()

console.log("Remove 3:")
testTree.deleteItem(3);
testTree.prettyPrint()

console.log("find 1:")
testTree.prettyPrint(testTree.find(1))

console.log("level order (BFS):")
testTree.levelOrder((node)=>{console.log(node.data)});

console.log("DFS - in order:")
testTree.inOrder((node)=>{console.log(node.data)});

console.log("height of 7: " + testTree.height(7))
console.log("height of 67: " + testTree.height(67))
console.log("height of 6345: " + testTree.height(6345))

console.log("depth of 7: " + testTree.depth(7))
console.log("depth of 67: " + testTree.depth(67))
console.log("depth of 6345: " + testTree.depth(6345))

console.log("is balanced: " + testTree.isBalanced())
testTree.insert(10);
testTree.insert(11);
testTree.insert(12);
testTree.prettyPrint()
console.log("is balanced: " + testTree.isBalanced())
testTree.rebalance()
testTree.prettyPrint()
console.log("is balanced: " + testTree.isBalanced())
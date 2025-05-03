import tree from "./Tree.js";

let testTree = tree([1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324]);
testTree.prettyPrint()

testTree.insert(2);
testTree.prettyPrint()

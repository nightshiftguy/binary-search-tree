import tree from "./Tree.js";

function generateTestData(length){
    let testData = []
    for(let i=0; i<length; i++){
        testData.push(Math.floor(Math.random()*101))
    }
    return testData;
}
console.log("creating tree from array with 20 random elements...")
let testTree = tree(generateTestData(20));

console.log("Is tree balanced: "+testTree.isBalanced());
console.log("level order (BFS):")
let info = "";
testTree.levelOrder((node)=>{info = info + node.data + " "});
console.log(info); info = "";
console.log("DFS - preorder:")
testTree.preOrder((node)=>{info= info + node.data + " "});
console.log(info); info = "";
console.log("DFS - in order:")
testTree.inOrder((node)=>{info= info + node.data + " "});
console.log(info); info = "";
console.log("DFS - postorder:")
testTree.postOrder((node)=>{info= info + node.data + " "});
console.log(info); info = "";

console.log("add numbers above 100 to unbalance tree")
testTree.insert(101);
testTree.insert(102);
testTree.insert(103);
testTree.insert(104);

console.log("Is tree balanced: "+testTree.isBalanced());
console.log("rebalancing...")
testTree.rebalance();
console.log("Is tree balanced: "+testTree.isBalanced());

console.log("DFS - preorder:")
testTree.preOrder((node)=>{info= info + node.data + " "});
console.log(info); info = "";
console.log("DFS - in order:")
testTree.inOrder((node)=>{info= info + node.data + " "});
console.log(info); info = "";
console.log("DFS - postorder:")
testTree.postOrder((node)=>{info= info + node.data + " "});
console.log(info); info = "";
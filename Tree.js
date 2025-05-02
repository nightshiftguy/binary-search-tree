import node from "./Node";

export default function tree(){
    let root=node();

    function buildTree(array){}

    function prettyPrint(node, prefix = "", isLeft = true){
        if (node === null) {
          return;
        }
        if (node.right !== null) {
          prettyPrint(node.right, `${prefix}${isLeft ? "│   " : "    "}`, false);
        }
        console.log(`${prefix}${isLeft ? "└── " : "┌── "}${node.data}`);
        if (node.left !== null) {
          prettyPrint(node.left, `${prefix}${isLeft ? "    " : "│   "}`, true);
        }
    }

    function insert(value){}

    function deleteItem(value){}

    function find(value){}

    function levelOrder(callback){}

    function inOrder(callback){}

    function preOrder(callback){}

    function postOrder(callback){}

    function height(value){}

    function depth(value){}

    function isBalanced(){}

    function rebalance(){}
    
    return {
        root,
        buildTree,
        prettyPrint,
        insert,
        deleteItem,
        find,
        levelOrder,
        inOrder,
        preOrder,
        postOrder,
        height,
        depth,
        isBalanced,
        rebalance
    }
}
import node from "./Node.js";
import mergeSort from "./mergeSort.js"

export default function tree(initialData){
    initialData = mergeSort(initialData);
    initialData.filter((item, index)=>
        initialData.indexOf(item) !== index
    )
        
    function buildTree(values){
        let start = 0;
        let end = values.length-1;
        let middle = (start+end)/2;
        root = node(values[middle]);
        if(start>=middle){
            root.left=null;
        }
        else{
            root.left=buildTree(values.slice(start,middle-1));
        }

        if(middle>=end){
            root.right=null;
        }
        else{
            root.right=buildTree(values.slice(middle+1,end))
        }

        return root;
    }

    let root=buildTree(initialData);

    function prettyPrint(node=root, prefix = "", isLeft = true){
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
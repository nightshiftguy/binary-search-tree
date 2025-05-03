import node from "./Node.js";
import mergeSort from "./mergeSort.js"

export default function tree(initialData){
    initialData = mergeSort(initialData);
    initialData = initialData.filter((item, index)=>initialData.indexOf(item) === index)
        
    function buildTreeHelper(arr, start, end) {
        if (start > end) return null;
    
        let mid = Math.floor((start+end) / 2);
    
        let root = node(arr[mid]);
    
        root.left = buildTreeHelper(arr, start, mid - 1);
        root.right = buildTreeHelper(arr, mid + 1, end);
    
        return root;
    }

    function buildTree(arr) {
        return buildTreeHelper(arr, 0, arr.length - 1);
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

    function insertHelper(value, currentNode){
      if(currentNode === null){
        return node(value);
      }

      if(currentNode.data === value){
        return currentNode;
      }

      if (value < currentNode.data){
        currentNode.left = insertHelper(value, currentNode.left);
      }
        else if (value > currentNode.data){
          currentNode.right = insertHelper(value, currentNode.right);
        }

      return currentNode;
    }

    function insert(value){
      insertHelper(value, root);
    }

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
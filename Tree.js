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

  function getSuccessor(curr) {
    curr = curr.right;
    while (curr !== null && curr.left !== null) {
        curr = curr.left;
    }
    return curr;
  }
  
  function deleteItemHelper(currentNode, value) {
    if (currentNode === null)
        return currentNode;

    if (currentNode.data > value) {
        currentNode.left = deleteItemHelper(currentNode.left, value);
    } else if (currentNode.data < value) {
        currentNode.right = deleteItemHelper(currentNode.right, value);
    } else {
        if (currentNode.left === null) 
            return currentNode.right;

        if (currentNode.right === null) 
          return currentNode.left;

        let succ = getSuccessor(currentNode);
        currentNode.data = succ.data;
        currentNode.right = deleteItemHelper(currentNode.right, succ.data);
    }
    return currentNode;
  }

  function deleteItem(value){
    deleteItemHelper(root, value)
  }

  function findHelper(value, currentNode){
    if(currentNode === null){
      return;
    } 
    else if(currentNode.data === value){
      return currentNode;
    }
    else if(currentNode.data < value){
      return findHelper(value, currentNode.right)
    } 
    else if(currentNode.data > value){
      return findHelper(value, currentNode.left)
    }
  }

  function find(value){
    return findHelper(value, root);
  }

  function levelOrder(callback){
      let orderedNodes=[root];

      if (typeof callback !=="function"){
      throw new Error("No callback provided");
      }

      while(orderedNodes.length>0){
        let node = orderedNodes.shift()
        if (node===null){
          continue;
        }
        orderedNodes.push(node.left);
        orderedNodes.push(node.right);
        callback(node);
      }
      //levelOrderRecursive(callback, orderedNodes)
    }

// function levelOrderRecursive(callback, orderedNodes){
//   if(orderedNodes.length>0){
//     let node = orderedNodes.shift()
//     if (node===null){
//       levelOrderRecursive(callback, orderedNodes);
//       return;
//   }
//   orderedNodes.push(node.left);
//   orderedNodes.push(node.right);
//   callback(node);
//   levelOrderRecursive(callback, orderedNodes);
//   }
// }

function inOrderHelper(callback,node){
  if(node===null){
    return;
  }
  inOrderHelper(callback, node.left)
  callback(node)
  inOrderHelper(callback, node.right)
}

function inOrder(callback){
 inOrderHelper(callback,root)
}

function preOrderHelper(callback,node){
  if(node===null){
    return;
  }
  callback(node)
  inOrderHelper(callback, node.left)
  inOrderHelper(callback, node.right)
}

  function preOrder(callback){
    preOrderHelper(callback,root)
  }

  function postOrderHelper(callback,node){
  if(node===null){
    return;
  }
  inOrderHelper(callback, node.left)
  inOrderHelper(callback, node.right)
  callback(node)
}

  function postOrder(callback){
    postOrderHelper(callback,root)
  }

  function heightHelper(currentNode){
    if(currentNode===null){
      return null
    }

    let leftNodeHeight = heightHelper(currentNode.left)
    if(!leftNodeHeight){
      leftNodeHeight=0
    }
    let rightNodeHeight = heightHelper(currentNode.right)
    if(!rightNodeHeight){
      rightNodeHeight=0
    }

    return leftNodeHeight > rightNodeHeight ? leftNodeHeight+1 : rightNodeHeight+1;
  }

  function height(value){
    let startNode = find(value)
    return heightHelper(startNode)
  }

  function depth(value){
    return depthHelper(value, root, 0);
  }

  function depthHelper(value, currentNode, depth){
    if(currentNode === null){
      return;
    } 
    else if(currentNode.data === value){
      return depth;
    }
    else if(currentNode.data < value){
      return depthHelper(value, currentNode.right, ++depth)
    } 
    else if(currentNode.data > value){
      return depthHelper(value, currentNode.left, ++depth)
    }
  }

  function isBalanced(){
    return isBalancedHelper(root);
  }

  function isBalancedHelper(currentNode){
    if(currentNode===null){
      return true;
    }

    let heightLeft = heightHelper(currentNode.left);
    let heightRight = heightHelper(currentNode.right);
    let isBalanced

    if(Math.abs(heightLeft - heightRight) > 1){
      isBalanced=false
    }else{
      isBalanced=true
    }

    return isBalanced && isBalancedHelper(currentNode.left) && isBalancedHelper(currentNode.right)
  }

  function rebalance(){
    if(!isBalanced()){
      let treeData = []
      inOrder((currentNode)=>{treeData.push(currentNode.data)});
      root = buildTree(treeData);
    }
  }
  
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
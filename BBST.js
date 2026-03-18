function Node(){
  let left = null
  let value;
  let right = null;
  return {left,value,right};
}

function bst(...data){
  const cleanData = [...new Set(data)].sort((a, b) => a - b);
  function buildtree(data){
    if(data.length === 0) return null;
    const newNode = Node();
    let mid = Math.floor(data.length/2);
    newNode.value = data[mid];
    newNode.left = buildtree(data.slice(0,mid));
    newNode.right = buildtree(data.slice(mid+1,data.length));
    return newNode;
  }
  let root = buildtree(cleanData);
  const prettyPrint = (node=root, prefix = '', isLeft = true) => {
  if (node === null || node === undefined) {
    return;
  }

  prettyPrint(node.right, `${prefix}${isLeft ? '│   ' : '    '}`, false);
  console.log(`${prefix}${isLeft ? '└── ' : '┌── '}${node.value}`);
  prettyPrint(node.left, `${prefix}${isLeft ? '    ' : '│   '}`, true);
}
  function includes(value){
    if (Number.isNaN(value) || !Number.isInteger(value)) return false;
    let temp = root;
    while(temp !== null){
      if(temp.value === value){
        return true;
      }else if(value > temp.value){
        temp = temp.right;
      }else{
        temp = temp.left;
      }
    }
    return false;
  }
  function insert(value){
    if (Number.isNaN(value) || !Number.isInteger(value)) return;
    let temp = root;
    let prev = null;
    let direction = null;
    while(temp !== null){
      if(temp.value === value){
        return;
      }else if(value > temp.value){
        prev = temp;
        temp = temp.right;
        direction = "right"

      }else{
        prev = temp;
        temp = temp.left;
        direction = "left"
      }
    }
      prev[direction] = Node();
      prev[direction].value = value;
  }
  function deleteItem(value){
    if (Number.isNaN(value) || !Number.isInteger(value)) return;
    let temp = root;
    let prev = null;
    let direction = null;
    while(temp !== null){
      if(temp.value === value){
        prev[direction] = null;
        return;
      }else if(value > temp.value){
        prev = temp;
        temp = temp.right;
        direction = "right";

      }else{
        prev = temp;
        temp = temp.left;
        direction = "left"
      }
    }
  }
  function levelOrderForEach(callback){
    if (!callback) {
      throw new Error("Callback required");
    }
    if(root === null) return;
    const queue = [root];
    while(queue.length > 0){
      const node = queue.shift();

      callback(node.value);
      if(node.left){
        queue.push(node.left);
      }
      if(node.right){
        queue.push(node.right);
      }
    }
  }
  function inOrderForEach(callback){
    if (!callback) {
      throw new Error("Callback required");
    }
    if(root === null) return;
    let current = root;
    const stack = [];
    while(stack.length > 0 || current){
      while(current){
        stack.push(current);
        current = current.left;
      }
      current = stack.pop();
      callback(current.value);
      current = current.right;
    }
  }
  function preOrderForEach(callback){
    if (!callback) {
      throw new Error("Callback required");
    }
    if(root === null) return;
    const stack = [];
    let current = root;
    while(stack.length > 0 || current){
      while(current){
        callback(current.value);
        stack.push(current);
        current = current.left;
      }
      current = stack.pop();
      current = current.right;
    }
  }
  function postOrderForEach(callback){
    if (!callback) {
      throw new Error("Callback required");
    }
    if (root === null) return;
    const stack = [];
    let current = root;
    let lastVisited = null;
    while (stack.length > 0 || current) {
      while (current) {
        stack.push(current);
        current = current.left;
      }
      let peek = stack[stack.length - 1];
      if (peek.right === null || lastVisited === peek.right) {
        callback(peek.value);
        lastVisited = stack.pop();
      } else {
        current = peek.right;
      }
    }
  }
  function height(value) {
    if (Number.isNaN(value) || !Number.isInteger(value)) return;
    const targetNode = (function(val) {
      let temp = root;
      while (temp !== null) {
        if (temp.value === val) return temp;
        temp = val > temp.value ? temp.right : temp.left;
      }
      return null;
    })(value);
    if (!targetNode) return undefined;
    const getSubtreeHeight = (node) => {
      if (node === null) return -1;
      return Math.max(getSubtreeHeight(node.left), getSubtreeHeight(node.right)) + 1;
    };
    return getSubtreeHeight(targetNode);
  }
function depth(value) {
  if (root === null) return undefined;
  const array = [root];
  let level = 0;
  let index = 0;
  while (index < array.length) {
    let size = array.length - index;
    for (let i = 0; i < size; i++) {
      const node = array[index++];
      
      if (node.value === value) return level;
      if (node.left) array.push(node.left);
      if (node.right) array.push(node.right);
    }
    level++;
  }
  return undefined;
}
  function isBalanced() {

    function check(node) {
      if (node === null) return 0;

      const leftHeight = check(node.left);
      if (leftHeight === -1) return -1;

      const rightHeight = check(node.right);
      if (rightHeight === -1) return -1;

      if (Math.abs(leftHeight - rightHeight) > 1) {
        return -1; // not balanced
      }

      return Math.max(leftHeight, rightHeight) + 1;
    }

    return check(root) !== -1;
  }
  function rebalance(){
    if(root === null) return
    const levelOrderValues = [];
    levelOrderForEach((value)=>{
      levelOrderValues.push(value);
    });
    root = buildtree(levelOrderValues);
  }
  return {prettyPrint,includes,insert,deleteItem,levelOrderForEach,inOrderForEach,preOrderForEach,postOrderForEach,height,depth,isBalanced,rebalance};
}
export {bst}
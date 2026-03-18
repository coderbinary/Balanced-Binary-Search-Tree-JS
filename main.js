import {bst} from "./BBST.js";

const tree = bst(1,7,3,5,9,8,2,11,6,12);
tree.prettyPrint();
tree.isBalanced()? console.log('Tree is Balanced') : console.log('Tree is not Balanced');
function printAllOrder(){
  const levelOrderValues = [];
  const preOrderValues = [];
  const inOrderValues = [];
  const postOrderValues = [];
  tree.levelOrderForEach((value)=>{
    levelOrderValues.push(value);
  });
  tree.preOrderForEach((value)=>{
    preOrderValues.push(value);
  });
  tree.inOrderForEach((value)=>{
    inOrderValues.push(value);
  });
  tree.postOrderForEach((value)=>{
    postOrderValues.push(value);
  });
  console.log(`Level Order Traversal: ${levelOrderValues}`);
  console.log(`Pre Order Traversal: ${preOrderValues}`);
  console.log(`In Order Traversal: ${inOrderValues}`);
  console.log(`Post Order Traversal: ${postOrderValues}`);
}
printAllOrder();
tree.insert(100);
tree.insert(200);
tree.insert(300);
tree.isBalanced()? console.log('Tree is Balanced') : console.log('Tree is not Balanced');
console.log('Rebalancing the tree.....')
tree.rebalance();
tree.isBalanced()? console.log('Tree is Balanced') : console.log('Tree is not Balanced');
tree.prettyPrint();
printAllOrder();
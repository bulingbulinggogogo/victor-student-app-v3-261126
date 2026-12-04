/* Stable submitted presentation; fresh entries exclude their previous order. */
(function(global){
'use strict';
const letters=['A','B','C'];
function fresh(questions,previous={},random=Math.random){
 const result={};
 for(const q of questions){
  let order=[...letters];
  for(let i=order.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[order[i],order[j]]=[order[j],order[i]];}
  if(previous[q]?.join('')===order.join('')){const shift=1+Math.floor(random()*2);order=order.slice(shift).concat(order.slice(0,shift));}
  result[q]=order;
 }
 return result;
}
function present(options,order,selected,correct){
 const arranged=(order?.length===3?order:letters);
 const display=choice=>{const i=arranged.indexOf(choice);return i<0?'':letters[i];};
 return {options:arranged.map((choice,i)=>({...options.find(o=>o.choice===choice),canonicalChoice:choice,choice:letters[i]})),selected:display(selected),correct:display(correct)};
}
function recordedQuestions(attempt,fallback=[]){
 const questions=attempt?.questions?.length?attempt.questions:fallback;
 const ordered=attempt?.questionOrder?.length?attempt.questionOrder:questions;
 return [...new Set([...ordered.filter(q=>questions.includes(q)),...questions])];
}
function reviewOrders(attempt,questions){
 return Object.fromEntries(questions.map(q=>{const order=attempt?.optionOrders?.[q];return [q,order?.length===3&&[...order].sort().join('')==='ABC'?[...order]:[...letters]];}));
}
global.StudentOptionOrder={fresh,present,recordedQuestions,reviewOrders};
})(typeof window!=='undefined'?window:globalThis);

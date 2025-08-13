
//iterative
function fibs(num) {
  let arr = [];


  for (let i = 0; i < num; i++) {
    if (i < 2) {
      arr.push(i);
    }
    else {
      let next = arr[i - 2] + arr[i - 1];
      arr.push(next);
    }
    
  }

  return arr;
}

function fibsRec(length) {
  console.log("This was printed recursively");

  if (length == 0) {
    return [0];
  }
  else if (length == 1) {
    return [0, 1];
  }
  else {
    let fib = fibsRec(length - 1);
    fib.push(fib[fib.length - 1] + fib[fib.length - 2]);
  
    return fib;
  }

  
}

console.log(fibs(8));
console.log(fibsRec(1));
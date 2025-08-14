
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

//MERGESORT

function mergeSort(arr) {
  if (arr.length > 1) {
    let sorted = [];
    let mid = arr.length / 2;
    mid = mid.toFixed(0);

    let left = arr.slice(0, mid);
    let right = arr.slice(mid, arr.length);
    mergeSort(left);
    mergeSort(right);

    sorted = merge(left, right).slice(0);
    
    for (let i = 0; i < sorted.length; i++) {
      arr[i] = sorted[i];
    }
    
    return arr;
  }
}

function merge(left, right) {
  let l = 0;
  let r = 0;
  let k = 0;
  const m = left.length;
  const n = right.length;

  let merged = [];

  while (l < m && r < n) {
    if (left[l] < right[r]) {
      merged[k++] = left[l++];
    }
    else {
      merged[k++] = right[r++];
    }
  }

  for (let i = l; i < m; i++) {
    merged[k++] = left[i];
  }

  for (let j = r; j < n; j++) {
    merged[k++] = right[j];
  }

  console.log("merged: " + merged);
  return merged;
}


const arr = [3, 2, 1, 13, 8, 5, 0, 1];
// const arr = [9, 3, 7, 5, 6, 4, 8, 2];
console.log(mergeSort(arr));
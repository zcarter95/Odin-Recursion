function fib(n) {
  const arr = [0, 1];
  let count = 0;
  while (count < n - 2) {
    let next = arr.at(-1) + arr.at(-2);
    arr.push(next);
    count++;
  }

  return arr;
}

function fibRec(n) {
  if (n == 1) return [0];
  if (n == 2) return [0, 1];

  const prev = fibRec(n - 1);
  const next = prev.at(-1) + prev.at(-2);

  return [...prev, next];
}
console.log(fib(20));
console.log(fibRec(20));

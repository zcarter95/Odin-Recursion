function merge(array1, array2) {
  const merged = [];
  let i = 0;
  let j = 0;

  while (i < array1.length && j < array2.length) {
    if (array1[i] < array2[j]) {
      merged.push(array1[i]);
      i++;
    } else {
      merged.push(array2[j]);
      j++;
    }
    merged.push(...array1.slice(i), ...array2.slice(j));
  }

  return merged;
}
function mergeSort(array) {
  if (array.length == 1) return array;

  const middleIndex = Math.ceil(array.length / 2);
  const firstHalf = array.slice(0, middleIndex);
  const secondHalf = array.slice(middleIndex);

  const sortedArray = merge(mergeSort(firstHalf), mergeSort(secondHalf));
  return sortedArray;
}

console.log(mergeSort([2, 3, 1, 11, 23, 1, 18, 200, 5, 1, 9, -1]));

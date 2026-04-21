function findAverage(array) {
  // your code here
  // if (array.length > 0) {
  //   return array.reduce((acc, item) => acc + item) / array.length
  // }
  // return 0;

  return array.length === 0 ? 0 : array.reduce((acc, item) => acc + item) / array.length
}

console.log(findAverage([1, 2, 3, 4]))
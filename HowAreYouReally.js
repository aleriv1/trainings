function betterThanAverage(classPoints, yourPoints) {
  // Your code here
  // classPoints.push(yourPoints)
  // return yourPoints > classPoints.reduce((acc, i) => acc + i) / classPoints.length
  return yourPoints > [...classPoints, yourPoints].reduce((acc, i) => acc + i, 0) / classPoints.length
}

let array = [100, 40, 34, 57, 29, 72, 57, 88]
let point = 101

let res = betterThanAverage(array, point)

console.log(res)


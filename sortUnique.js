function Alena() {
  return "Love";
}

console.log(Alena());

const arr = [1, 1, 1, 2, 2, 2, 2, 4, 4, 5, 0]

function sortName(arrForSortUnique) {
  const itemCount = arrForSortUnique.reduce((acc, item) => {
    // acc[item] = (acc[item] + 1) || 1
    acc[item] = Number(acc[item] || 0) + 1
    return acc
  }, {})
  // const arrSotUnique = Object.keys(itemCount).sort((a, b) => itemCount.a - itemCount.b)
  const arrSotUnique = Object.keys(itemCount).sort((a, b) => {
    return itemCount[b] - itemCount[a]
  })
  console.log(itemCount)
  console.log(arrSotUnique)
}


sortName(arr)

// const obj = {}

// obj.a = 1

// console.log(obj)

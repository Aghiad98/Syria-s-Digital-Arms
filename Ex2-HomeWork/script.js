const container = document.querySelector('.container');

const num=  prompt("please enter your number")

let total =0
  function calculateNum(num){
    for(let i=1 ; i<=num ; i++){
        total +=i

  }
  return total
}
const result = calculateNum(num)
const h1 = document.createElement('h1')
h1.textContent = `The total of numbers from 1 to ${num} is ${result}`
container.appendChild(h1)

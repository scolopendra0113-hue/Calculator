function addNum() {
    num1.textContent += one.textContent
}

function delNum() {
    num1.textContent = num1.textContent.slice(0, -1)
}

const num1 = document.querySelector('.num1')
const operator = document.querySelector('.operator')
const num2 = document.querySelector('.num2')

const one = document.getElementById('one')
one.addEventListener('click', addNum)

const two = document.getElementById('two')
const three = document.getElementById('three')
const four = document.getElementById('four')
const five = document.getElementById('five')
const six = document.getElementById('six')
const seven = document.getElementById('seven')
const eigth = document.getElementById('eigth')
const nine = document.getElementById('nine')
const zero = document.getElementById('zero')
const plus = document.getElementById('plus')
const minus = document.getElementById('minus')
const division = document.getElementById('division')
const equals = document.getElementById('equals')
const point = document.getElementById('point')
const star = document.getElementById('star')

const del = document.getElementById('del')
del.addEventListener('click', delNum)
/*функция добавления числа в поле ввода*/
function addNum(text) {
    if(text !== '*' &&
        text !== '-' &&
        text !== '+' &&
        text !== '/')
    num1.textContent += text
}

function addOperator(op) {
    operator.textContent = op
}

/*функция удаления из поля ввода*/
function delNum() {
    num1.textContent = num1.textContent.slice(0, -1)
}

/*элементы полей ввода*/
const num1 = document.querySelector('.num1')
const operator = document.querySelector('.operator')
const num2 = document.querySelector('.num2')

/*элементы кнопок*/
const del = document.getElementById('del')
const equals = document.getElementById('equals')
const btn = document.querySelectorAll('.btn')
const sign = document.querySelectorAll('.sign')

/*обработчики событий: ввод числа, ввод оператора, удаление числа*/
sign.forEach(item => item.addEventListener('click', (event) => {
    const operatorText = event.target.textContent
    addOperator(operatorText)
}))


btn.forEach(item => item.addEventListener('click', (event) => {
    if(item !== del && item !== equals) {
    const buttonText = event.target.textContent
    addNum(buttonText)
    }
}))

del.addEventListener('click', delNum)


/*const one = document.getElementById('one')
const two = document.getElementById('two')
const three = document.getElementById('three')
const four = document.getElementById('four')
const five = document.getElementById('five')
const six = document.getElementById('six')
const seven = document.getElementById('seven')
const eigth = document.getElementById('eigth')
const nine = document.getElementById('nine')
const zero = document.getElementById('zero')
const point = document.getElementById('point')
const plus = document.getElementById('plus')
const minus = document.getElementById('minus')
const division = document.getElementById('division')
const equals = document.getElementById('equals')
const star = document.getElementById('star')*/
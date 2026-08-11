//элементы полей ввода
const num1 = document.querySelector('.num1')
const operator = document.querySelector('.operator')
const num2 = document.querySelector('.num2')
const result = document.querySelector('.result')

/*элементы кнопок*/
const del = document.getElementById('del')
const equals = document.getElementById('equals')
const num = document.querySelectorAll('.num')
const sign = document.querySelectorAll('.sign')

//функция добавления числа в поле ввода
function addNum(text) {
    if (operator.textContent === "") {
    num1.textContent += text
    } else if (operator.textContent !== "") {
        num2.textContent += text
    }
}

function addOperator(op) {
    operator.textContent = op
}

//функция удаления из поля ввода*/
function delNum() {
    if(result.textContent !== "") {
        result.textContent = ""
    } else if (num2.textContent !== "") {
        num2.textContent = num2.textContent.slice(0, -1)
    } else if (operator.textContent !== "") {
        operator.textContent = ""
    } else {
        num1.textContent = num1.textContent.slice(0, -1)
    }
}

//функция получения результата
function getResult() {
    result.textContent = '='
    if (operator.textContent === "+") {
        result.textContent += (Number(num1.textContent) + Number(num2.textContent)).toString()
    } else if (operator.textContent === '*') {
        result.textContent += Number(num1.textContent) * Number(num2.textContent)
    }
}
//обработчики событий: ввод числа, ввод оператора, удаление числа
sign.forEach(item => item.addEventListener('click', (event) => {
    const operatorText = event.target.textContent
    addOperator(operatorText)
}))

num.forEach(item => item.addEventListener('click', (event) => {
    const buttonText = event.target.textContent
    addNum(buttonText)
}))

del.addEventListener('click', delNum)

equals.addEventListener('click', getResult)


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
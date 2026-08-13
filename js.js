//элементы полей ввода
const num1 = document.querySelector('.num1')
const operator = document.querySelector('.operator')
const num2 = document.querySelector('.num2')
const result = document.querySelector('.result')

/*элементы кнопок*/
const delSym = document.getElementById('delSym')
const remove = document.getElementById('remove')
const equals = document.getElementById('equals')
const num = document.querySelectorAll('.num')
const sign = document.querySelectorAll('.sign')
const point = document.querySelector('.point')

//функция добавления числа в поле ввода
function addNum(text) {
    if (operator.textContent === "") {
    num1.textContent += text
    } else if (operator.textContent !== "") {
        num2.textContent += text
    }
    result.textContent = ""
}

//функция для дроби
function addPoint() {
    const curentNum = operator.textContent === "" ? num1 : num2

    if (!curentNum.textContent.includes('.')) {
        curentNum.textContent += '.'
    }
}

//функция добавления оператора, логика вычисления длинный примеров
function addOperator(op) {
    if (num2.textContent !== "") {
        let currentNum1 = num1.textContent
        let currentOperator = operator.textContent
        let currentNum2 = num2.textContent

        switch(currentOperator){
            case '+':
                num1.textContent = Number(currentNum1) + Number(currentNum2)
                break
            case '-':
                num1.textContent = Number(currentNum1) - Number(currentNum2)
                break
            case '*':
                num1.textContent = Number(currentNum1) * Number(currentNum2)
                break
            case '/':
                num1.textContent = Number(currentNum1) / Number(currentNum2)
                break
        }
        num2.textContent = ""
    }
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

//функция удаления всего
function delAll() {
    num1.textContent = ''
    num2.textContent = ''
    operator.textContent = ''
    result.textContent = ''
}

//функция получения результата
function getResult() {
    switch(operator.textContent) {
        case "+":
            result.textContent += parseFloat((Number(num1.textContent) + Number(num2.textContent)).toFixed(2))
            break
        case "-":
            result.textContent += parseFloat((Number(num1.textContent) - Number(num2.textContent)).toFixed(2))
            break
        case "*":
            result.textContent += parseFloat((Number(num1.textContent) * Number(num2.textContent)).toFixed(2))
            break
        case "/":
            result.textContent += parseFloat((Number(num1.textContent) / Number(num2.textContent)).toFixed(2))
            break
    }
    
    num1.textContent = ''
    num2.textContent = ''
    operator.textContent = ''
    
    if (num1.textContent === '0' && operator.textContent === '/') {
        result.textContent = 'Одна вселенная всхлопнулась'
    }
}

//обработчики событий: ввод числа, ввод оператора, удаление числа, получение результата
sign.forEach(item => item.addEventListener('click', (event) => {
    const operatorText = event.target.textContent
    addOperator(operatorText)
}))

num.forEach(item => item.addEventListener('click', (event) => {
    const buttonText = event.target.textContent
    addNum(buttonText)
}))

point.addEventListener('click', addPoint)

delSym.addEventListener('click', delNum)

remove.addEventListener('click', delAll)

equals.addEventListener('click', getResult)

//поддержка клавиатуры

document.addEventListener('keydown', function(event) {
    if (event.key >= '0' && event.key <= '9' && operator.textContent !== ''){
        num2.textContent += event.key
    } else {
        num1.textContent += event.key
    }
})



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
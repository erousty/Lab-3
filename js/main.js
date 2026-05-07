// Курс BTC к рублю
const RATE = 5663810;
// Полученная сумма
const AMOUNT = document.getElementById("amount");
// Направление конвертации
const TRANSFER = document.getElementById("transfer");
// Тело таблицы с результатами
const TBODY = document.getElementById("result-body");
// Кнопка запуска конвертации
const CONVERT = document.getElementById("convert");
// Подпись валюты BTC
const CURRENCY_BTC = "BTC";
// Подпись валюты Rub
const CURRENCY_RUB = "Rub";
// Максимум знаков после точки для рублей (копейки)
const MAX_DECIMALS_RUB = 2;
// Максимум знаков после точки для BTC (сатоши)
const MAX_DECIMALS_BTC = 8;

// Счётчик выполненных конвертаций (номер строки в таблице)
let counter = 0;
// Список уже выполненных конвертаций для проверки на дубликаты
let history = [];

/**
 * Считает количество знаков после десятичной точки в строке-числе.
 * @param {string} value - строковое представление числа
 * @returns {number} количество знаков после точки (0 — если точки нет)
 * @throws {never} исключений не выбрасывает
 */
function countDecimals(value){
    const PARTS = String(value).split(".");
    return PARTS.length > 1 ? PARTS[1].length : 0;
}

/**
 * Возвращает максимально допустимое число знаков после точки для исходной валюты.
 * @param {string} direction - направление конвертации
 * @returns {number} максимум знаков после точки
 * @throws {never} исключений не выбрасывает
 */
function getMaxDecimals(direction){
    return direction === "rtb" ? MAX_DECIMALS_RUB : MAX_DECIMALS_BTC;
}

/**
 * Конвертирует сумму в выбранном направлении по курсу RATE.
 * @param {number} sum - сумма для конвертации
 * @param {string} direction - направление: "rtb" (из Rub в BTC)
 * или "btr" (из BTC в Rub)
 * @returns {result: number, from: string, to: string}: результат вычисления,
 * исходная и полученная валюты
 * @throws {never} исключений не выбрасывает
 */
function calculate(sum, direction){
    let result;
    let from;
    let to;

    if (direction === "rtb"){
        result = sum / RATE;
        from = CURRENCY_RUB; to = CURRENCY_BTC;
    }
    else {
        result = sum * RATE;
        from = CURRENCY_BTC; to = CURRENCY_RUB;
    }

    return {result: result, from: from, to: to};
}

/**
 * Добавляет новую строку с результатом конвертации в таблицу.
 * @param {number} counter - номер строки
 * @param {number} sum - исходная сумма
 * @param {string} from - исходная валюта
 * @param {string} to - конвертированная валюта
 * @param {number} result - результат конвертации
 * @returns {void} ничего не возвращает
 * @throws {never} исключений не выбрасывает
 */
function addLine(counter, sum, from, to, result){
    TBODY.innerHTML += `<tr>
    <td>${counter}</td>
    <td>${sum}</td>
    <td>${from}</td>
    <td>${to}</td>
    <td>${result}</td>
    </tr>`;
}

/**
 * Главный обработчик кнопки: проверяет ввод, вызывает расчёт 
 * и добавляет результат в таблицу.
 * Сообщения об ошибках показываются через alert.
 * @returns {void} ничего не возвращает
 * @throws {Error} "Введите число!" — если поле ввода пустое
 * @throws {Error} "Сумма должна быть больше нуля!"
 * — если введено неположительное число или ноль
 * @throws {Error} "Слишком много знаков после запятой..."
 * — если в Rub > 2 знаков, в BTC > 8 знаков после точки
 * @throws {Error} "Такая сумма уже была!" — если та же пара сумма+направление уже есть в таблице
 */
function programm(){
    try{
        if (AMOUNT.value==="") throw new Error("Введите число!");
        const SUM = Number(AMOUNT.value);
        if (SUM<=0) throw new Error("Сумма должна быть больше нуля!");

        const MAX_DEC = getMaxDecimals(TRANSFER.value);
        if (countDecimals(AMOUNT.value) > MAX_DEC)
            throw new Error(`Слишком много знаков после запятой (максимум ${MAX_DEC})!`);

        const KEY = `${SUM}-${TRANSFER.value}`;
        if (history.includes(KEY)) throw new Error("Такая сумма уже была!");

        counter++;
        const DATA = calculate(SUM, TRANSFER.value);
        addLine(counter, SUM, DATA.from, DATA.to, DATA.result);
        history.push(KEY);
    }
    catch (e) {
        alert(e.message);
    }
}

CONVERT.addEventListener("click", programm);
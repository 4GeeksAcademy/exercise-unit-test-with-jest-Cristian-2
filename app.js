
const sum = (a,b) => {
    return a + b
}

// One euro is:
let oneEuroIs = {
    "JPY": 156.5, // japan yen
    "USD": 1.07, // us dollar
    "GBP": 0.87, // british pound
}

const fromDollarToYen = dollars => (dollars / oneEuroIs.USD) * oneEuroIs.JPY;

const fromEuroToDollar = euros => euros * oneEuroIs.USD;

const fromYenToPound = yen => (yen / oneEuroIs.JPY) * oneEuroIs.GBP;

module.exports = { sum, fromDollarToYen, fromEuroToDollar, fromYenToPound };
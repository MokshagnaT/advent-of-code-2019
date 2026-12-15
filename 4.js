const hasPair = (num, array) => {
    let count = 0;
    for (let i = array.indexOf(num); i < array.length; i++) {
        if (num === array[i]) {
            count++;
        } else {
            break;
        }
    }
    return count === 2;
};

const hasAdjacentEqualDigits = (number) => {
    const digits = String(number).split("");
    let pairExists = [];
    for (let i = 0; i < 6; i++) {
        pairExists.push(hasPair(digits[i], digits));
    }
    pairExists = pairExists.some((pair) => pair === true);
    return pairExists;
};

const inAscendingOrder = (number) => {
    const digits = String(number).split("");
    for (let i = 0; i <= 4; i++) {
        if (Number(digits[i]) > Number(digits[i + 1])) {
            return false;
        }
    }
    return true;
};

const possiblePasswordsCount = (limit) => {
    let count = 0;
    let array = [];
    // const num = 122454;
    for (let num = limit.lower; num <= limit.upper; num++) {
        if (inAscendingOrder(num) && hasAdjacentEqualDigits(num)) {
            array.push(num);
            count++;
        }
    }

    return count;
};

const limit = { lower: 137683, upper: 596253 };

console.log(possiblePasswordsCount(limit));

class Calculator {

    add(a, b) {
        this.validateNumbers(a, b);
        return a + b;
    }

    subtract(a, b) {
        this.validateNumbers(a, b);
        return a - b;
    }

    multiply(a, b) {
        this.validateNumbers(a, b);
        return a * b;
    }

    divide(a, b) {
        this.validateNumbers(a, b);

        if (b === 0) {
            throw new Error("Cannot divide by zero");
        }

        return a / b;
    }

    power(a, b) {
        this.validateNumbers(a, b);
        return a ** b;
    }

    squareRoot(a) {
        this.validateNumber(a);

        if (a < 0) {
            throw new Error("Negative number not allowed");
        }

        return Math.sqrt(a);
    }

    modulus(a, b) {
        this.validateNumbers(a, b);
        return a % b;
    }

    validateNumbers(a, b) {

        if (typeof a !== "number" || typeof b !== "number") {
            throw new Error("Inputs must be numbers");
        }

    }

    validateNumber(a) {

        if (typeof a !== "number") {
            throw new Error("Input must be a number");
        }

    }

}

module.exports = Calculator;
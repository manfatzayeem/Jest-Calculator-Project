const Calculator = require('./calculator');

describe("Calculator", () => {

    let calculator;

    beforeEach(() => {
        calculator = new Calculator();
    });

    describe("Addition", () => {

        test("adds two positive numbers", () => {
            expect(calculator.add(5, 3)).toBe(8);
        });

        test("adds negative numbers", () => {
            expect(calculator.add(-5, -3)).toBe(-8);
        });

    });

    describe("Subtraction", () => {

        test("subtracts correctly", () => {
            expect(calculator.subtract(10, 4)).toBe(6);
        });

    });

    describe("Multiplication", () => {

        test("multiplies correctly", () => {
            expect(calculator.multiply(4, 5)).toBe(20);
        });

    });

    describe("Division", () => {

        test("divides correctly", () => {
            expect(calculator.divide(20, 4)).toBe(5);
        });

        test("throws divide by zero error", () => {
            expect(() => {
                calculator.divide(10, 0);
            }).toThrow("Cannot divide by zero");
        });

    });

    describe("Power", () => {

        test("calculates power", () => {
            expect(calculator.power(2, 4)).toBe(16);
        });

    });

    describe("Square Root", () => {

        test("returns square root", () => {
            expect(calculator.squareRoot(25)).toBe(5);
        });

        test("throws for negative number", () => {
            expect(() => {
                calculator.squareRoot(-4);
            }).toThrow("Negative number not allowed");
        });

    });

    describe("Modulus", () => {

        test("returns remainder", () => {
            expect(calculator.modulus(17, 5)).toBe(2);
        });

    });

    describe("Validation", () => {

        test("throws if first input is string", () => {
            expect(() => {
                calculator.add("10", 5);
            }).toThrow("Inputs must be numbers");
        });

        test("throws if second input is string", () => {
            expect(() => {
                calculator.subtract(5, "2");
            }).toThrow("Inputs must be numbers");
        });

        test("throws if input is null", () => {
            expect(() => {
                calculator.multiply(null, 5);
            }).toThrow("Inputs must be numbers");
        });

        test("throws if input is undefined", () => {
            expect(() => {
                calculator.divide(undefined, 2);
            }).toThrow("Inputs must be numbers");
        });

    });

});
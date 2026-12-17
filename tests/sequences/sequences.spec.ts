import Sequences from "../../src/sequences/sequences";

describe('Sequences Test', () => {

    beforeAll(() => {
    });

    beforeEach(() => {
    });

    afterEach(async () => {
    });

    it('Fibonacci - result for position 5', async () => {

        const expectedResult = Sequences.fibonacci(5);

        expect(expectedResult).toBe(5);
    });

    it('Factorial - result for 5 numbers', async () => {

        const expectedResult = Sequences.factorial(5);

        expect(expectedResult).toBe(120);
    });
});

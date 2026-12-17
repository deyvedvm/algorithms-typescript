export default class Sequences {

    static fibonacci(number: number): number {

        return (number <= 2) ? 1 : this.fibonacci(number - 1) + this.fibonacci(number - 2);
    }

    static factorial(number: number): number {
        if (number < 2) return 1;

        return number * this.factorial(number - 1);
    }
}

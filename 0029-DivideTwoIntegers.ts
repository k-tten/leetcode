function divide(dividend: number, divisor: number): number {
    const MAX = 2147483647;
    const MIN = -2147483648;

    if (dividend === MIN && divisor === -1)
        return MAX;

    const negative = (dividend < 0) !== (divisor < 0);

    let remaining = Math.abs(dividend);
    const d = Math.abs(divisor);

    const values: number[] = [];
    const counts: number[] = [];

    let value = d;
    let count = 1;

    while (value <= remaining) {
        values.push(value);
        counts.push(count);

        if (value > remaining - value)
            break;

        value += value;
        count += count;
    }

    let quotient = 0;

    for (let i = values.length - 1; i >= 0; i--) {
        if (values[i] <= remaining) {
            remaining -= values[i];
            quotient += counts[i];
        }
    }

    return negative ? -quotient : quotient;
}

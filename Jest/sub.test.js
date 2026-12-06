const sub = require('./sub');

test('subtracts 2 - 1 to equal 1', () => {
    expect(sub(1, 2)).toBe(1);
});

test('subtracts 5 - 2 to equal 3', () => {
    expect(sub(2, 5)).toBe(3);
});

test('subtracts 8 - 8 to equal 0', () => {
    expect(sub(8, 8)).toBe(0);
});
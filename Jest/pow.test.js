const pow = require('./pow');

test('2 power of 2 is 4', () => {
    expect(pow(2, 2)).toBe(4);
});

test('3 power of 2 is 9', () => {
    expect(pow(3, 2)).toBe(9);
});

test('5 power of 3 is 125', () => {
    expect(pow(5, 3)).toBe(125);
});
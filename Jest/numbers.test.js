test('2 + 2', () => {
    const val = 2 + 2;
    expect(val).toBeGreaterThan(3);
    expect(val).toBeGreaterThanOrEqual(2.5);
    expect(val).toBeLessThan(5.5);
    expect(val).toBeLessThanOrEqual(4);

    // equivalent matchers
    expect(val).toBe(4);
    expect(val).toEqual(4);
});

test('adding floating numbers', () => {
    const val = 0.2 + 0.1;
    // expect(val).toBe(0.3);
    // expect(val).toEqual(0.3);
    expect(val).toBeCloseTo(0.3);
})

test('-2 * 5', () => {
    const val = (-2) * 5;
    expect(val).toBeGreaterThan(-11);
    expect(val).toBeGreaterThanOrEqual(-10);
    expect(val).toBeLessThan(-9);
    expect(val).toBeLessThanOrEqual(-10);
    expect(val).toBe(-10);
    expect(val).toEqual(-10);
    expect(val).toBeCloseTo(-10.0);
})
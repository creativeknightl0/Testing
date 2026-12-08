test('null', () => {
    const n = null;
    expect(n).toBeNull();
    expect(n).not.toBeUndefined();
    expect(n).not.toBeTruthy();
    expect(n).toBeFalsy();
    expect(n).toBeDefined();
})

test('zero', () => {
    const z = 0;
    expect(z).toBeFalsy();
    expect(z).not.toBeTruthy();
    expect(z).not.toBeUndefined();
    expect(z).toBeDefined();
    expect(z).not.toBeNull();
})

test('undefined', () => { let u;
    expect(u).toBeUndefined();
    expect(u).not.toBeDefined();
    expect(u).toBeFalsy();
    expect(u).not.toBeTruthy();
    expect(u).not.toBeNull();
})
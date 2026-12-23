const forEach = require('./forEach');

const mockCallback = jest.fn(x => 42 + x);

test('forEach mock function', () => {
    forEach([0, 1], mockCallback);

    console.log(mockCallback);
    console.log(mockCallback.mock);

    // the mock function was called twice
    console.log(mockCallback.mock.calls);
    expect(mockCallback.mock.calls).toHaveLength(2);

    // the first argument of the first call to the function was 0
    console.log(mockCallback.mock.calls[0][0]);
    expect(mockCallback.mock.calls[0][0]).toBe(0);

    // the first argument of the second call to the function was 1
    console.log(mockCallback.mock.calls[1][0]);
    expect(mockCallback.mock.calls[1][0]).toBe(1);

    // the return value of the first call to the function was 42
    console.log(mockCallback.mock.results[0]);
    console.log(mockCallback.mock.results[0].value);
    expect(mockCallback.mock.results[0].value).toBe(42);
})
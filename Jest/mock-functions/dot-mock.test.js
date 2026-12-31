const dotMock = require('./dot-mock');

const someMockFunc = jest.fn((firstArg, secondArg) => {
    return 'return value';
})

test('.mock test', () => {
    const myMock1 = jest.fn();
    const a = new myMock1();
    console.log(myMock1.mock);
    console.log(myMock1.mock.instances);

    const myMock2 = jest.fn();
    const b = {};
    const bound = myMock2.bind(b);
    bound();
    console.log(myMock2.mock);
    console.log(myMock2.mock.contexts);

    // mockFn.mock.contexts example
    // const mockFn = jest.fn();
    // const boundMockFn = mockFn.bind({});
    // boundMockFn('a', 'b');
    // mockFn.call({}, 'a', 'b');
    // mockFn.apply({}, ['a', 'b']);

    // console.log('mockFn: ', mockFn.mock)

    const element = {name: 'test'};
    const element2 = {drinkingCapacity: 5};

    dotMock(element, someMockFunc);

    console.log(someMockFunc.mock);
    
    // the function was called exactly once
    expect(someMockFunc.mock.calls).toHaveLength(1);

    // the first arg of the first call to the function was 'first arg'
    expect(someMockFunc.mock.calls[0][0]).toBe('first arg');

    // the second arg of the first call to the function was 'second arg'
    expect(someMockFunc.mock.calls[0][1]).toBe('second arg');

    // the return value of the first call to the function was 'return value'
    expect(someMockFunc.mock.results[0].value).toBe('return value');

    // the function was called with a certain `this` context: the `element` object
    expect(someMockFunc.mock.contexts[0]).toBe(element);

    // this function was instantiated exactly twice
    expect(someMockFunc.mock.instances.length).toBe(2);

    // the object returned by the first instantiation of this function had a `name` rroperty whose value was set to 'test'
    expect(someMockFunc.mock.instances[0].name).toBe('test');

    // the first argument of the last call to the function was 'test'
    expect(someMockFunc.mock.lastCall[0]).toBe('test');
})
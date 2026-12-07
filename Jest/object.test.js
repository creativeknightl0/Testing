test('object assignment', () => {
    const data = {one: 1};
    data.two = 2;
    expect(data).toEqual({one: 1, two: 2}); // toStrictEqual also can be used which accounts for object keys which the toEqual ignores with taking its value as undefined 
})
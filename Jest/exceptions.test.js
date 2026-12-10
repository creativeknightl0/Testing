function convertTextToASCII() {
    throw new Error('you are using wrong ASCII function!');
}

test('your conversion works as expected', () => {
    expect(() => convertTextToASCII()).toThrow();
    expect(() => convertTextToASCII()).toThrow(Error);

    // You can also use a string that must be contained in the error message or a regxp
    expect(() => convertTextToASCII()).toThrow('you are using wrong ASCII function');
    expect(() => convertTextToASCII()).toThrow(/ASCII/);

    // Or you can match an exact error message using a regxp like below
    // expect(() => convertTextToASCII()).toThrow(/^you are using wrong ASCII function$/);
    expect(() => convertTextToASCII()).toThrow(/^you are using wrong ASCII function!$/);
})
function dotMock(firstArg, secondArg, callback) {
    console.log(firstArg);
    callback(firstArg, secondArg);
}

module.exports = dotMock;
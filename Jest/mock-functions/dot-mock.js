function dotMock(element, callback) {
    callback.apply(element, ['first arg', 'second arg']);
    callback.call(element, 'test');
}

module.exports = dotMock;
function dotMock(element, callback) {
    callback.apply(element, ['first arg', 'second arg']);
}

module.exports = dotMock;
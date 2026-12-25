function christmasCarols(carols, callback) {
    for(const carol of carols) {
        callback(carol.carolName, carol.singerName);
    }
}

module.exports = christmasCarols;
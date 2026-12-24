function christmasCarols(carols, callback) {
    for(const carol in carols) {
        callback(carol.carolName, carol.singerName);
    }
}

module.exports = christmasCarols;
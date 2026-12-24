const christmasCarols = require('./christmas-carols');

const carolsFakeDB = [
    {
        carolName: 'Angels From The Realms Of Glory',
        singerName: 'Tim Laurio'
    },
    {
        carolName: "The Babe in Bethlehem's Manger Laid",
        singerName: 'Hannah Hoyt'
    },
    {
        carolName: 'The Holly and the Ivy',
        singerName: 'Charlotte Mason'
    }
]

const mockFuncForCarolValidity = jest.fn((carolName, singerName) => {
    for(const carol of carolsFakeDB) {
        if(carol.carolName === carolName && carol.singerName === singerName) {
            return true;
        }
        else {
            return false;
        }
    }
})
;
test('testing the validity of the Christmas Carol', () => {
    christmasCarols({carolName: "The Babe in Bethlehem's Manger Laid", singerName: 'Hannah Hoyt'}, mockFuncForCarolValidity);

    console.log(mockFuncForCarolValidity.mock);
})
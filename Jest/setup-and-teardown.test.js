const initializeCityDatabase = () => {
    return new Promise((resolve, reject) => {
        try {
            resolve({city: 'Vienna'});
        }
        catch(err) {
            reject('error: ' + err);
        }
    })
}

const clearCityDatabase = () => {
    return new Promise((resolve, reject) => {
        try {
            dataReturned = '';
            resolve('The database is cleared: ' + dataReturned);
        }
        catch(err) {
            reject('Error occurred: ' + err);
        }
    })
}

let dataReturned;

const isCity = (cityName) => {
    if(dataReturned.city === cityName) {
        return true;
    }
    else {
        return false;
    }
}

// 1. beforeEach and afterEach
// beforeEach - does its defined work before running each test
// beforeEach(async() => {
//     dataReturned = await initializeCityDatabase();
//     console.log(dataReturned);
// })

// // afterEach - does its defined work after running each test
// afterEach(async() => {
//     const clearedLog = await clearCityDatabase();
//     console.log(clearedLog);
// })

// 2. beforeAll and afterAll
// beforeAll - does its defined work once before running any test at all
beforeAll(async() => {
    dataReturned = await initializeCityDatabase();
    console.log(dataReturned);
})

// afterAll - does its defined work once after running any test at all
afterAll(async() => {
    dataReturned = await clearCityDatabase();
    console.log(dataReturned);
})


test('city database has Vienna', () => {
    expect(isCity('Vienna')).toBeTruthy();
})

test("city database doesn't have Adelaide", () => {
    expect(isCity('Adelaide')).toBeFalsy();
})
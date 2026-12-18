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

beforeEach(async() => {
    dataReturned = await initializeCityDatabase();
    console.log(dataReturned);
})


afterEach(async() => {
    const clearedLog = await clearCityDatabase();
    console.log(clearedLog);
})

test('city database has Vienna', () => {
    expect(isCity('Vienna')).toBeTruthy();
})

test("city database doesn't have Adelaide", () => {
    expect(isCity('Adelaide')).toBeFalsy();
})
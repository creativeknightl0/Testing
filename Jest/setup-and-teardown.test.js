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

const initializeChristmasMainSpotDatabase = () => {
    return new Promise((resolve, reject) => {
        try {
            resolve({city: 'Vienna', christmasSpot: 'Wiener Christkindlmarkt'});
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

const isValidCityChristmasSpotPair = (cityName, christmasSpotName) => {
    if(dataReturned.city === cityName && dataReturned.christmasSpot === christmasSpotName) {
        return true;
    }
    else {
        return false;
    }
}

// 1. beforeEach and afterEach
// beforeEach - does its defined work before running each test
beforeEach(async() => {
    dataReturned = await initializeCityDatabase();
    console.log(dataReturned);
})

// afterEach - does its defined work after running each test
afterEach(async() => {
    const clearedLog = await clearCityDatabase();
    console.log(clearedLog);
})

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

// 3. Scoping - inside describe and outside describe setup functions
// Applies to all tests
beforeEach(async() => {
    dataReturned = await initializeCityDatabase();
    console.log(dataReturned);
})

test('city database has Vienna', () => {
    expect(isCity('Vienna')).toBeTruthy();
})

test("city database doesn't have Adelaide", () => {
    expect(isCity('Adelaide')).toBeFalsy();
})

describe('matching cities to their main Christmas Spots', () => {
    // Applies only to tests in this desctibe block
    beforeEach(async() => {
        dataReturned = await initializeChristmasMainSpotDatabase();
        console.log(dataReturned);
    })

    test('Vienna has a very sweet Christmas spot', () => {
        expect(isValidCityChristmasSpotPair('Vienna', 'Wiener Christkindlmarkt')).toBe(true);
    });

    test("Adelaide's Christmas spot is not present in database", () => {
        expect(isValidCityChristmasSpotPair('Adelaide', 'Victoria Square')).toBe(false);
    })
})

// 4. Order of Execution
describe('describe outer', () => {
    console.log('describe outer-a');

    describe('describe inner 1', () => {
        console.log('describe inner 1');

        test('test 1', () => console.log('test 1'));
    })

    console.log('describe outer-b');

    test('test 2', () => console.log('test 2'));

    describe('describe inner 2', () => {
        console.log('describe inner 2');

        test('test 3', () => console.log('test 3'));
    });

    console.log('describe outer-c');
})

beforeEach(() => console.log('connection setup'));
beforeEach(() => console.log('database setup'));

afterEach(() => console.log('database teardown'));
afterEach(() => console.log('connection teardown'));

test('test 1', () => console.log('test 1'));

describe('extra', () => {
    beforeEach(() => console.log('extra database setup'));
    afterEach(() => console.log('extra database teardown'));

    test('test 2', () => console.log('test 2'));
});

// 5. General advice - test.only
test.only('this will be only test that runs', () => {
    expect(false).toBe(false);
})

test('this test will not run', () => {
    expect('A').toBe('A');
});
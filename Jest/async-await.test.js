const fetchData = () => {
    return new Promise((resolve, reject) => {
        resolve('chicken teriyaki salad');
    })
}

const fetchData2 = () => {
    return new Promise((resolve, reject) => {
        reject('chicken teriyaki salad is not available');
    })
}

test('the salad I ate today was chicken teriyaki (with southwest chipotle, mint mayo and red chilli)', async() => {
    const data = await fetchData();
    expect(data).toBe('chicken teriyaki salad');
})

test('the fetch fails with an error', async() => {
    expect.assertions(1);
    try {
        await fetchData2();
    }
    catch(err) {
        expect(err).toMatch('chicken teriyaki salad is not available');
    }
})

const monaLisa = () => {
    return new Promise((resolve, reject) => {
        try {
            resolve('Spiderman is accepted by Gwen Stacy');
        }
        catch(err) {
            reject('Spiderman is rejected by Gwen Stacy', err);
        }
    })
}

test('Mona Lisa Song', async() => {
    const data = await monaLisa();
    expect(data).toBe('Spiderman is accepted by Gwen Stacy');
})

// combining async and await with .resolves and .rejects
test('the salad I ate today was chicken teriyaki (with southwest chiptotle, mint mayo and red chilli) using .resolves', async() => {
    await expect(fetchData()).resolves.toBe('chicken teriyaki salad');
})

test('the fetch data fails with an error', async() => {
    await expect(fetchData2()).rejects.toMatch('chicken teriyaki salad is not available');
})

test('Mona Lisa song with resolves', async() => {
    await expect(monaLisa()).resolves.toBe('Spiderman is accepted by Gwen Stacy');
})

// test('Mona Lisa song with rejects', async() => {
//     await expect(monaLisa()).rejects.toMatch('Spiderman is rejected by Gwen Stacy');
// }) // shows promise resolved instead of rejected, resolved to value: 'Spiderman is accepted by Gwen Stacy'

// .catch
test('the fetch fails with an error', async() => {
    expect.assertions(1);
    return await fetchData2().catch(error => expect(error).toMatch('chicken teriyaki salad is not available'));
})

// test('request of spiderman is rejected', async() => {
//     expect.assertions(1);
//     return await monaLisa().catch(err => expect(err).toMatch('Spiderman is rejected by Gwen Stacy'));
// }) // Failed with error: Expected one assertion to be called but received zero assertion calls (we know because we don't have anything to expect positive result of try)

// Callbacks
// it's incorrect as we can see the fetchData returns resolve data of chicken teriyaki salad and this below test passes the peanut butter data in the test what a joke... , actually its because the jest test ends at the end of execution and it happens the moment fetchData function gets finished executing which doesn't allow it to go to the callback function which defines the test part makes it an illusion for jest that test passed
// test('the data is chicken teriyaki salad with callback function', () => {
//     function callback(err, data) {
//         if(err) {
//             throw err;
//         }
//         expect(data).toBe('peanut butter');
//     }
//     fetchData(callback);
// })

// to fix the above problem we use done and with it jest waits until done is called and if it didn't get called then returns timeout error
// done not getting called and timeout error showing for this
// test('the data is chicken teriyaki salad with callback function and done', async(done) => {
//     function callback(err, data) {
//         if(err) {
//             done(err);
//             return;
//         }
//         try {
//             expect(data).toBe('chicken teriyaki salad');
//             done();
//         }
//         catch(err) {
//             done(err);
//         }
//     }

//     await fetchData(callback);
// })

// .resolves and .rejects
// .resolves
test('the data is chicken teriyaki salad with .resolves method', async() => {
    return await expect(fetchData()).resolves.toBe('chicken teriyaki salad');
})

test('the data is chicken teriyaki salad not available with .rejects method', async() => {
    return await expect(fetchData2()).rejects.toMatch('chicken teriyaki salad is not available');
})
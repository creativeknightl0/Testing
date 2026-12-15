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
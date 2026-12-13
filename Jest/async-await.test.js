const fetchData = () => {
    return new Promise((resolve, reject) => {
        resolve('chicken teriyaki salad');
    })
}

test('the salad I ate today was chicken teriyaki (with southwest chipotle, mint mayo and red chilli)', async() => {
    const data = await fetchData();
    expect(data).toBe('chicken teriyaki salad');
})

test('the fetch fails with an error', async() => {
    expect.assertions(1);
    try {
        await fetchData();
    }
    catch(err) {
        expect(err).toMatch('err');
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
const fetchData = () => {
    return new Promise((resolve, reject) => {
        resolve('peanut butter');
    })
}

test('the data is peanut butter', () => {
    return fetchData().then((data) => {
        expect(data).toBe('peanut butter');
    })
})

const monaLisa = () => {
    return new Promise((resolve, reject) => {
        try {
            resolve('Accepted request of Spiderman by Gwen Stacy');
        } catch(e) {
            reject('Rejected request of Spiderman by Gwen Stacy', e);
        }
    })
}

test('Mona Lisa Song', () => {
    return monaLisa().then((data) => {
        expect(data).toBe('Accepted request of Spiderman by Gwen Stacy');
    })
})
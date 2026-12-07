// have to fix the issue for failure
// test('adding positive numbers is not zero', () => {
//     for(let i=0; i<10; i++) {
//         for(let j=0; j<10; j++) {
//             expect(i+j).not.toBe(0);
//         }
//     }
// })

test('Multiplying two -ve numbers result in positive number only', () => {
    expect((-5)*(-5)).not.toBe(-25);
    expect((-7)*(-2)).not.toBe(-14);
})
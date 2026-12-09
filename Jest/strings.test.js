test('there is no I in team', () => {
    expect('team').not.toMatch(/I/);
})

test('but there is a "stop" in Christoph', () => {
    expect('Christoph').toMatch(/stop/);
})

test('There is mention of an "ass" in assholes and no mention of a "head" in douchebag', () => {
    expect('assholes').toMatch(/ass/);
    expect('douchebag').not.toMatch(/head/);
})
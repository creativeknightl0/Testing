const shoppingList = [
    'diapers',
    'kleenex',
    'trash bags',
    'paper towels',
    'milk'
];

test('the shopping list has milk on it', () => {
    expect(shoppingList).toContain('milk');
    expect(new Set(shoppingList)).toContain('milk');
});

const sevenConsecutiveDaysWalkDistance = [
    1.73,
    3.52,
    1.57,
    2.87,
    2.21,
    1.12,
    1.00
];

test('seven days walk distance on a particular day is not 5.00 and is 3.52', () => {
    expect(sevenConsecutiveDaysWalkDistance).not.toContain(5.00);
    expect(sevenConsecutiveDaysWalkDistance).toContain(3.52);
})
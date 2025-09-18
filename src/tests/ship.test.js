import Ship from './ship.js';

test('should be created with a given length', () => {
    const ship = new Ship(3);
    expect(ship.length).toBe(3);
});
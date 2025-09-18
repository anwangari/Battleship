import Ship from '../ship.js';

describe('Ship', () => {
  test('should be created with a given length', () => {
    const ship = new Ship(3);
    expect(ship.length).toBe(3);
  });

  test('should start with 0 hits', () => {
    const ship = new Ship(4);
    expect(ship.hits).toBe(0);
  });

  test('should not be sunk initially', () => {
    const ship = new Ship(2);
    expect(ship.isSunk()).toBe(false);
  });

  test('should increase hits when hit() is called', () => {
    const ship = new Ship(3);
    ship.hit();
    expect(ship.hits).toBe(1);
    
    ship.hit();
    expect(ship.hits).toBe(2);
  });

  test('should be sunk when hits equal length', () => {
    const ship = new Ship(2);
    ship.hit();
    expect(ship.isSunk()).toBe(false);
    
    ship.hit();
    expect(ship.isSunk()).toBe(true);
  });

  test('should still be sunk if hit more times than length', () => {
    const ship = new Ship(1);
    ship.hit();
    ship.hit(); // Extra hit
    expect(ship.isSunk()).toBe(true);
  });
});
import Gameboard from '../gameboard.js';

describe('Gameboard', () => {
  let gameboard;

  beforeEach(() => {
    gameboard = new Gameboard();
  });

  test('should be created', () => {
    expect(gameboard).toBeDefined();
  });

  test('should place a ship at given coordinates horizontally', () => {
    const result = gameboard.placeShip(3, 0, 0, 'horizontal');
    expect(result).toBe(true); // Successful placement
  });

  test('should place a ship at given coordinates vertically', () => {
    const result = gameboard.placeShip(2, 1, 1, 'vertical');
    expect(result).toBe(true);
  });

  test('should not place ship if it goes out of bounds horizontally', () => {
    const result = gameboard.placeShip(5, 8, 0, 'horizontal');
    expect(result).toBe(false);
  });

  test('should not place ship if it goes out of bounds vertically', () => {
    const result = gameboard.placeShip(4, 0, 8, 'vertical');
    expect(result).toBe(false);
  });

  test('should not place overlapping ships', () => {
    gameboard.placeShip(3, 2, 2, 'horizontal');
    const result = gameboard.placeShip(2, 3, 1, 'vertical');
    expect(result).toBe(false);
  });

  test('should receive attack and hit ship', () => {
    gameboard.placeShip(3, 1, 1, 'horizontal');
    const result = gameboard.receiveAttack(2, 1);
    expect(result).toBe('hit');
  });

  test('should receive attack and miss', () => {
    gameboard.placeShip(2, 0, 0, 'horizontal');
    const result = gameboard.receiveAttack(5, 5);
    expect(result).toBe('miss');
  });

  test('should track missed attacks', () => {
    gameboard.receiveAttack(3, 4);
    expect(gameboard.missedAttacks.has('3,4')).toBe(true);
  });

  test('should not allow attacking same coordinate twice', () => {
    gameboard.receiveAttack(1, 1);
    const result = gameboard.receiveAttack(1, 1);
    expect(result).toBe('already-attacked');
  });

  test('should report when all ships are sunk', () => {
    gameboard.placeShip(1, 0, 0, 'horizontal');
    gameboard.placeShip(1, 2, 2, 'horizontal');
    
    expect(gameboard.allShipsSunk()).toBe(false);
    
    gameboard.receiveAttack(0, 0); // Hit first ship
    expect(gameboard.allShipsSunk()).toBe(false);
    
    gameboard.receiveAttack(2, 2); // Hit second ship
    expect(gameboard.allShipsSunk()).toBe(true);
  });

  test('should report false when no ships placed', () => {
    expect(gameboard.allShipsSunk()).toBe(false);
  });
});
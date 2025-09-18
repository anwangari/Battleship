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
});